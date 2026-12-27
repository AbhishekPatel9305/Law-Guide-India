/* Law Guide India — Unified Client-Side Legal Search Engine
 * Searches Acts, Sections, Constitution Articles, Legal Guides, Case Law, Glossary & Templates.
 * Privacy-first: runs 100% in the browser; no query is sent to any external server.
 */
(function () {
  "use strict";

  const STOP = new Set(["what", "is", "an", "a", "the", "how", "to", "can", "my", "me", "i", "do", "if", "for", "of", "in", "on", "and", "or", "with", "about", "after", "when", "does", "should", "which", "who", "are", "from", "by", "be", "without"]);

  function tokenize(q) {
    return q
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(w => w.length > 1 && !STOP.has(w));
  }

  function scoreText(hay, rawQ, tokens) {
    if (!rawQ) return 0;
    const h = hay.toLowerCase();
    if (h.includes(rawQ)) return 10;
    if (!tokens.length) return 0;
    let hits = 0;
    for (const t of tokens) if (h.includes(t)) hits++;
    return hits === tokens.length ? 6 : (hits > 0 ? hits : 0);
  }

  function searchAll(query) {
    const raw = String(query || "").trim().toLowerCase();
    const compact = raw.replace(/\s+/g, "");
    const tokens = tokenize(raw);
    const paymentFraudQuery =
      /\b(?:upi|online|cyber|digital|payment|bank(?:ing)?)\b/.test(raw) &&
      /\b(?:fraud|scam|phish(?:ing)?|cheat(?:ing)?|stolen|unauthori[sz]ed)\b/.test(raw);
    const results = [];

    // 1. Legal Guides (high relevance for citizen questions)
    (window.LGI_GUIDES || []).forEach(g => {
      const hay = [g.title, g.category, g.summary, g.background, (g.rights || []).join(" "), (g.faqs || []).map(f => f.q).join(" ")].join(" ");
      const sc = scoreText(hay, raw, tokens);
      if (sc > 0) {
        results.push({
          type: "Guide",
          title: g.title,
          meta: g.category + " · " + g.readTime,
          snippet: g.summary,
          href: "guides.html?slug=" + encodeURIComponent(g.slug),
          score: sc + (g.title.toLowerCase().includes(raw) ? 8 : 2)
        });
      }
    });

    // 2. Constitution Articles
    (window.LGI_CONSTITUTION?.articles || []).forEach(a => {
      const artMatch = /^art(icle)?\s*(\d+[a-z]?)$/i.exec(raw);
      const exactArt = artMatch && a.number.toLowerCase().includes(artMatch[2].toLowerCase());
      const hay = ["article " + a.number, a.group, a.subGroup, a.title, a.summary, a.explanation, a.keyCase].join(" ");
      const sc = exactArt ? 20 : scoreText(hay, raw, tokens);
      if (sc > 0) {
        results.push({
          type: "Constitution",
          title: "Article " + a.number + " — " + a.title,
          meta: a.group + " · " + a.subGroup,
          snippet: a.summary,
          href: "constitution.html#article-" + encodeURIComponent(a.number.replace(/[^a-zA-Z0-9]+/g, "-")),
          score: sc + 3
        });
      }
    });

    // 3. Landmark Case Law
    (window.LGI_CASES || []).forEach(c => {
      const hay = [c.title, c.citation, c.altCitation, c.category, c.issue, c.summary, (c.principles || []).join(" ")].join(" ");
      const sc = scoreText(hay, raw, tokens);
      if (sc > 0) {
        results.push({
          type: "Case Law",
          title: c.title,
          meta: c.citation + " · " + c.year,
          snippet: c.summary,
          href: "case-law.html#" + encodeURIComponent(c.id),
          score: sc + (c.title.toLowerCase().includes(raw) ? 7 : 1)
        });
      }
    });

    // 4. Acts & Sections
    const codeMatch = compact.match(/^(bns|bnss|bsa|ipc|crpc)(\d+[a-z]?)$/i);
    const secMatch = /^sec(tion)?\s+(\d+[a-z]?)$/i.exec(raw);

    (window.INDIAN_LAWS?.acts || []).forEach(act => {
      const actHay = [act.title, act.shortName, act.year, act.category, act.jurisdiction, act.state || "", act.overview, (act.replaces || []).join(" ")].join(" ");
      const fraudActMatch = paymentFraudQuery && ["bns-2023", "it-2000"].includes(act.id);
      const actSc = fraudActMatch ? 17 : scoreText(actHay, raw, tokens);
      if (actSc > 0) {
        results.push({
          type: "Act",
          title: act.title,
          meta: act.jurisdiction + (act.state ? " (" + act.state + ")" : "") + " · " + act.year + " · " + act.sections.length + " sections",
          snippet: act.overview,
          href: "act-reader.html?id=" + encodeURIComponent(act.id),
          score: actSc + (act.shortName?.toLowerCase() === raw || act.title.toLowerCase().includes(raw) ? 7 : 0)
        });
      }

      (act.sections || []).forEach((s, idx) => {
        const sNum = String(s.sectionNumber || "").toLowerCase();
        const codeHit = codeMatch && String(act.shortName || "").toLowerCase().startsWith(codeMatch[1].toLowerCase()) && sNum === codeMatch[2].toLowerCase();
        const secHit = secMatch && sNum === secMatch[2].toLowerCase();
        const fraudSectionMatch = paymentFraudQuery &&
          ((act.id === "bns-2023" && sNum === "318") || (act.id === "it-2000" && sNum === "66d"));
        const sHay = [act.shortName, s.sectionNumber, s.title, s.simpleExplanation, s.keywords, s.mapping || ""].join(" ");
        const sc = fraudSectionMatch ? 24 : (codeHit ? 25 : (secHit ? 16 : scoreText(sHay, raw, tokens)));
        if (sc >= (tokens.length > 1 ? 2 : 1)) {
          results.push({
            type: "Section",
            title: (act.shortName || act.title) + " · § " + s.sectionNumber + ": " + s.title,
            meta: act.title + " (" + act.year + ")",
            snippet: s.simpleExplanation,
            href: "act-reader.html?id=" + encodeURIComponent(act.id) + "#section-" + idx,
            score: sc
          });
        }
      });
    });

    // 5. Legal Glossary
    (window.LGI_GLOSSARY || []).forEach(g => {
      const hay = [g.term, g.category, g.simple, g.example, g.related].join(" ");
      const sc = scoreText(hay, raw, tokens);
      if (sc > 0) {
        results.push({
          type: "Glossary",
          title: g.term,
          meta: g.category + " · Legal Term",
          snippet: g.simple,
          href: "glossary.html?q=" + encodeURIComponent(g.term),
          score: sc + (g.term.toLowerCase().includes(raw) ? 8 : 0)
        });
      }
    });

    // 6. Document Templates & Checklists
    (window.LGI_DOCUMENTS || []).forEach(d => {
      const hay = [d.title, d.category, d.shortDesc, d.lawRef].join(" ");
      const sc = scoreText(hay, raw, tokens);
      if (sc > 0) {
        results.push({
          type: "Template",
          title: d.title,
          meta: d.category + " · " + (d.isChecklist ? "Checklist" : "Editable Draft"),
          snippet: d.shortDesc,
          href: "documents.html?id=" + encodeURIComponent(d.id),
          score: sc + 1
        });
      }
    });

    return results.sort((a, b) => b.score - a.score);
  }

  window.LGI_SEARCH = { searchAll, tokenize };
})();
