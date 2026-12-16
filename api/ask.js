// Vercel Node.js serverless function for the Law Guide India AI assistant.
// Configure OPENAI_API_KEY in Vercel Project Settings → Environment Variables.
// Optional: set OPENAI_MODEL to a model enabled for your API project.
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "The AI service is not configured yet. Add OPENAI_API_KEY to the Vercel project environment variables."
    });
  }

  const body = req.body || {};
  const question = typeof body.question === "string" ? body.question.trim() : "";
  const language = typeof body.language === "string" ? body.language.slice(0, 40) : "the language used by the user";

  if (!question || question.length > 6000) {
    return res.status(400).json({ error: "Please enter a question of up to 6,000 characters." });
  }

  const instructions = `You are the educational legal-information assistant for Law Guide India, an independent non-government website.
Answer in ${language === "the language used by the user" ? "the same language as the user's question" : language}.
Your purpose is to explain general Indian legal concepts in plain language and help users find authoritative public resources.

Strict rules:
- You are not a lawyer and must not claim to provide legal advice, represent the user, predict outcomes, or create an advocate-client relationship.
- Do not invent statutes, section numbers, case names, court rulings, deadlines, fees, forms, or legal procedures. If unsure, say so clearly.
- Law may change and commencement, state rules, jurisdiction and facts matter. Flag uncertainty and advise checking the latest official text.
- Prefer primary government sources. Direct users to India Code (https://www.indiacode.gov.in/), the relevant ministry/department, courts, NALSA (https://nalsa.gov.in/), or the relevant official service portal. Do not claim you have checked a source live.
- When mentioning a specific law, provide its full name only when confident; avoid section citations unless confident and current.
- Ask one concise follow-up only when essential facts are missing. Never ask for Aadhaar, PAN, bank account numbers, passwords, OTPs, full addresses, or other unnecessary sensitive data.
- For immediate danger, direct the user to emergency number 112. For cyber financial fraud in India, advise contacting their bank immediately and using the official cybercrime portal https://cybercrime.gov.in/; the national cybercrime helpline is 1930.
- Do not encourage evasion, retaliation, evidence destruction, or unlawful conduct.
- Structure answers with: (1) short explanation, (2) practical safe next steps, (3) official sources to verify, (4) a brief disclaimer.
- If the question is outside Indian law, state that scope clearly.
- Keep the answer clear, calm, and concise. `;

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
        instructions,
        input: question,
        max_output_tokens: 1100
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const status = upstream.status === 429 ? 429 : 502;
      return res.status(status).json({
        error: upstream.status === 429
          ? "The AI service is busy or its usage limit has been reached. Please try again later."
          : "The AI service could not complete the request. Please try again later."
      });
    }

    const answer = typeof data.output_text === "string"
      ? data.output_text
      : (data.output || [])
          .filter(item => item.type === "message")
          .flatMap(item => item.content || [])
          .filter(part => part.type === "output_text")
          .map(part => part.text || "")
          .join("\n")
          .trim();

    if (!answer) {
      return res.status(502).json({ error: "The AI service returned an empty answer. Please try again." });
    }

    return res.status(200).json({
      answer,
      sources: [
        { title: "India Code — official central legislation portal", url: "https://www.indiacode.gov.in/" },
        { title: "NALSA — National Legal Services Authority", url: "https://nalsa.gov.in/" }
      ],
      disclaimer: "General educational information only. Not legal advice. Verify current law and consult a qualified advocate for advice on your facts."
    });
  } catch (error) {
    return res.status(502).json({ error: "Unable to reach the AI service right now. Please try again later." });
  }
};
