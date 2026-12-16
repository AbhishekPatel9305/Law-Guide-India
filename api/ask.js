const crypto = require("node:crypto");

const WINDOW_SECONDS = 60;
const MAX_REQUESTS = 12;
const localBuckets = new Map();
const OFFICIAL_DOMAINS = [
  "indiacode.nic.in", "indiacode.gov.in", "legislative.gov.in",
  "nalsa.gov.in", "ecourts.gov.in", "sci.gov.in", "main.sci.gov.in",
  "cybercrime.gov.in", "consumerhelpline.gov.in", "e-jagriti.gov.in",
  "rtionline.gov.in", "rti.dopt.gov.in", "rbi.org.in", "mha.gov.in",
  "labour.gov.in", "ncw.nic.in", "112.gov.in", "gov.in"
];

function jsonError(res, status, error, extra = {}) {
  return res.status(status).json({ error, ...extra });
}

function getClientIp(req) {
  // Vercel supplies x-real-ip. Fall back to the first forwarded address.
  const value = req.headers["x-real-ip"] ||
    String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    "unknown";
  return String(value).slice(0, 100);
}

async function enforceRateLimit(req) {
  const ipHash = crypto.createHash("sha256").update(getClientIp(req)).digest("hex").slice(0, 32);
  const bucket = Math.floor(Date.now() / (WINDOW_SECONDS * 1000));
  const key = `law-guide:ask:${ipHash}:${bucket}`;

  // Use a shared store in production so limits apply across serverless instances.
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    const base = process.env.UPSTASH_REDIS_REST_URL.replace(/\/$/, "");
    const response = await fetch(`${base}/incr/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` },
      signal: AbortSignal.timeout(2500)
    });
    if (!response.ok) throw new Error("Rate-limit store unavailable");
    const data = await response.json();
    const count = Number(data.result);
    if (!Number.isFinite(count)) throw new Error("Invalid rate-limit response");
    if (count === 1) {
      await fetch(`${base}/expire/${encodeURIComponent(key)}/${WINDOW_SECONDS}`, {
        headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` },
        signal: AbortSignal.timeout(2500)
      });
    }
    return { allowed: count <= MAX_REQUESTS, remaining: Math.max(0, MAX_REQUESTS - count) };
  }

  // Best-effort fallback for local testing only; serverless instances do not share memory.
  const now = Date.now();
  for (const [k, value] of localBuckets) if (value.expiresAt <= now) localBuckets.delete(k);
  const current = localBuckets.get(ipHash);
  if (!current || current.expiresAt <= now) {
    localBuckets.set(ipHash, { count: 1, expiresAt: now + WINDOW_SECONDS * 1000 });
    return { allowed: true, remaining: MAX_REQUESTS - 1 };
  }
  current.count += 1;
  return { allowed: current.count <= MAX_REQUESTS, remaining: Math.max(0, MAX_REQUESTS - current.count) };
}

function collectSources(data) {
  const found = new Map();
  for (const item of data.output || []) {
    if (item.type === "web_search_call") {
      for (const source of item.action?.sources || []) {
        if (source.url && /^https:\/\//i.test(source.url)) {
          found.set(source.url, { title: source.title || new URL(source.url).hostname, url: source.url });
        }
      }
    }
    if (item.type === "message") {
      for (const part of item.content || []) {
        for (const annotation of part.annotations || []) {
          const citation = annotation.url_citation || annotation;
          if (citation.url && /^https:\/\//i.test(citation.url)) {
            found.set(citation.url, { title: citation.title || new URL(citation.url).hostname, url: citation.url });
          }
        }
      }
    }
  }
  return [...found.values()].slice(0, 8);
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return jsonError(res, 405, "Method not allowed.");
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return jsonError(res, 403, "Request origin not allowed.");
    } catch {
      return jsonError(res, 403, "Invalid request origin.");
    }
  }

  const length = Number(req.headers["content-length"] || 0);
  if (length > 12000) return jsonError(res, 413, "Request is too large.");
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return jsonError(res, 503, "The AI service is not configured. Add OPENAI_API_KEY in Vercel Environment Variables.");
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const question = typeof body.question === "string" ? body.question.trim() : "";
  const language = typeof body.language === "string" ? body.language.trim().slice(0, 40) : "";
  if (!question || question.length > 6000) {
    return jsonError(res, 400, "Please enter a question of up to 6,000 characters.");
  }

  try {
    const limit = await enforceRateLimit(req);
    res.setHeader("X-RateLimit-Limit", String(MAX_REQUESTS));
    res.setHeader("X-RateLimit-Remaining", String(limit.remaining));
    if (!limit.allowed) {
      res.setHeader("Retry-After", String(WINDOW_SECONDS));
      return jsonError(res, 429, "You've reached the question limit. Please wait a minute and try again.");
    }
  } catch {
    // Fail closed if the configured shared rate-limit store is unavailable.
    if (process.env.UPSTASH_REDIS_REST_URL || process.env.UPSTASH_REDIS_REST_TOKEN) {
      return jsonError(res, 503, "The assistant is temporarily unavailable. Please try again shortly.");
    }
  }

  const instructions = `You are Law Guide India's Indian-law legal information assistant, not a lawyer.
Respond in ${language || "the same language as the user's question"}.
Give general educational information only. Never claim to represent the user, give a definitive legal opinion, predict a case outcome, or create an advocate-client relationship.

SOURCE AND ACCURACY RULES:
- Use the web_search tool for current or specific legal questions. Search only the official-domain allowlist configured for this assistant.
- Prefer primary legislation, official Gazette/ministry/court sources and official legal-services authorities. Cite the exact sources you actually used with clear source links in the answer.
- Distinguish enacted law, rules, notifications, judgments and explanatory guidance. Do not imply a source says something unless the retrieved page supports it.
- Never invent Acts, sections, judgments, deadlines, fees, forms, procedures or eligibility. If official sources do not establish an answer, say what remains unverified.
- Flag commencement dates, amendments, state-specific rules, jurisdiction and factual uncertainty. A web result is not proof that a law is currently in force.
- For section-level questions, verify the exact provision in an official primary source before stating it. If you cannot, give the Act name only and say the section needs verification.
- Do not treat unofficial blogs, law-firm marketing pages, forums or social posts as legal authority.
- Ask at most one concise follow-up if a missing fact materially changes the answer. Never request Aadhaar, PAN, bank details, passwords, OTPs or unnecessary identifying information.
- For immediate danger, advise calling 112. For cyber financial fraud, advise contacting the bank immediately and using https://cybercrime.gov.in/ or helpline 1930.
- Do not encourage evasion, retaliation, evidence destruction or unlawful conduct.
- Structure the answer: plain-language explanation; safe practical next steps; sources actually checked; concise disclaimer.
- For non-Indian law, clearly state that this assistant is scoped to Indian law.
- Keep answers clear and concise. Legal information can be high stakes: recommend a qualified advocate or appropriate legal services authority for case-specific decisions.`;

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
        reasoning: { effort: "low" },
        instructions,
        input: question,
        tools: [{
          type: "web_search",
          search_context_size: "medium",
          filters: { allowed_domains: OFFICIAL_DOMAINS }
        }],
        tool_choice: "auto",
        include: ["web_search_call.action.sources"],
        max_tool_calls: 3,
        max_output_tokens: 1400
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const status = upstream.status === 429 ? 429 : 502;
      return jsonError(res, status, upstream.status === 429
        ? "The AI service is busy or its usage limit has been reached. Please try again later."
        : "The AI service could not complete the request. Check the model and API project configuration, then try again.");
    }

    const answer = typeof data.output_text === "string"
      ? data.output_text.trim()
      : (data.output || [])
          .filter(item => item.type === "message")
          .flatMap(item => item.content || [])
          .filter(part => part.type === "output_text")
          .map(part => part.text || "")
          .join("\n")
          .trim();

    if (!answer) return jsonError(res, 502, "The AI service returned an empty answer. Please try again.");

    const sources = collectSources(data);
    return res.status(200).json({
      answer,
      sources,
      sourceNote: sources.length
        ? "These are sources retrieved during this response. Open them and verify the current official text."
        : "No official web source was retrieved for this answer. Treat it as an unverified general explanation and check India Code or the relevant authority.",
      disclaimer: "General educational information only — not legal advice. Laws and procedures change and depend on facts and jurisdiction. Verify the current official text and consult a qualified advocate for advice on your situation."
    });
  } catch (error) {
    return jsonError(res, 502, "Unable to reach the AI service right now. Please try again later.");
  }
};
