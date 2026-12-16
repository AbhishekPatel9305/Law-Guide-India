# Law Guide India

**Know your rights. Understand your laws.**

Law Guide India is an independent, responsive legal-awareness and learning website designed to help citizens, students and families explore Indian law in simpler language and find authoritative public resources.

## What the website includes

- A searchable library of 16 introductory legal subject areas.
- Constitutional rights and civic-awareness section.
- Plain-language starter guides for common legal questions.
- Starting points for major legislation, with links to the official India Code repository.
- Language selector listing all 22 languages in the Eighth Schedule. An optional Google Translate layer is provided for languages supported by that service; it is machine translation and must not be treated as an authoritative legal translation.
- Links to public institutions and official services, including India Code, NALSA, eCourts, Supreme Court of India, National Cyber Crime Portal, National Consumer Helpline and RTI Online.
- Responsive navigation, search filtering and accessible page structure.

## Language access

The language selector lists all 22 Eighth Schedule languages. Browser-side machine translation is available only for languages supported by the translation provider and may not be available for every listed language. For authoritative legal material and official multilingual access, users should consult [India Code](https://www.indiacode.nic.in/) and the relevant government portal. A translated summary is not a substitute for the enacted text.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Google Translate website widget (optional third-party service)

## Run locally

Open `index.html` in a browser, or run a local static server:

```bash
npx serve .
```

## Important legal disclaimer

This project is an independent educational resource. It is not a government website, law firm, legal aid authority or legal advice service. Legal information can change and applicability depends on facts, jurisdiction, state rules, amendments and commencement notifications. Verify current law through official sources and consult a qualified advocate or appropriate legal services authority for advice on a specific matter.

## Official starting points

- [India Code](https://www.indiacode.nic.in/)
- [Legislative Department](https://legislative.gov.in/)
- [NALSA](https://nalsa.gov.in/)
- [eCourts Services](https://ecourts.gov.in/)
- [Supreme Court of India](https://www.sci.gov.in/)
- [National Cyber Crime Portal](https://cybercrime.gov.in/)
- [National Consumer Helpline](https://consumerhelpline.gov.in/)
- [RTI Online](https://rtionline.gov.in/)

## Repository

[AbhishekPatel9305/Law-Guide-India](https://github.com/AbhishekPatel9305/Law-Guide-India)

## Additional learning tools

- `acts.html`: searchable starter directory of major Central Acts with links to the official India Code portal.
- `state-laws.html`: navigation guide for all 28 States and 8 Union Territories, with entries linking to official legislation resources.
- `glossary.html`: searchable plain-language glossary of common legal terms.
- `legal-help.html`: signposting to NALSA, eCourts, cybercrime reporting, consumer support, RTI and emergency services.
- Browser-local reading list: users can save guide cards and glossary entries on their own device.
- Read-aloud controls: uses the browser's built-in speech synthesis for selected guide and glossary cards.

## Scope and accuracy

The Acts and glossary pages are curated starter material, not an exhaustive database. Each Act card links to the official India Code portal rather than reproducing statutory text. State law availability and formats vary; readers should verify the relevant Gazette, amendments, rules, notifications and commencement. The site does not provide personalised legal advice.

## Language access

The site lists the 22 languages in the Eighth Schedule and provides a browser translation convenience layer where supported. On 13 August 2026, the Government of India announced the revamped India Code portal with AI-assisted multilingual access across the 22 scheduled languages. Users should use the official portal for legislative search and verify the authoritative text; machine-translated summaries are not legal authority.

- `legal-navigator.html`: interactive topic selector that routes visitors to official information and support channels without offering legal advice.
- `case-law.html`: directory of official Supreme Court, High Court, eCourts and legislation research sources.
\n\n## Law Guide India 2.0 — new tools\n\n- `ai-assistant.html`: AI-powered legal-information interface connected to the secure Vercel serverless endpoint in `api/ask.js` when the required API environment variable is configured. It provides general educational information and links to official sources, not legal advice.\n- `search.html`: client-side search over a curated starter index of Acts and official services. It does not claim exhaustive coverage of Indian legislation.\n- `documents.html`: local draft generator for RTI requests, consumer grievances and general police complaints. Drafts are editable starter text, not prescribed forms, legal opinions or automatic filings.\n- `languages.html`: selector listing all 22 Eighth Schedule languages, with browser translation where the provider supports it. Machine translation is not authoritative legal translation.\n- `platform.css`: shared responsive styles for the new tools.\n\n### Important implementation boundaries\n\nThis repository is a static front-end project. No user data is sent to a backend by these new tools. The AI assistant uses a server-side API integration (never expose API keys in browser JavaScript). Full source-grounded retrieval from official legislation, persistent rate limits, privacy safeguards, human-reviewed content and robust testing remain future work. Full-text smart search across all current Central and State laws will require a maintained statutory data pipeline or authorised API/source ingestion. The document generator creates local text files only; it does not file applications or complaints.\n

## Secure AI assistant backend (Vercel)

The api/ask.js serverless function connects the Legal Assistant page to the OpenAI Responses API. The API key is read only from a server-side environment variable and is never sent to browser JavaScript.

### Required deployment configuration

1. Deploy this repository through Vercel (the static GitHub Pages workflow cannot execute the /api/ask serverless function).
2. In Vercel → Project Settings → Environment Variables, add OPENAI_API_KEY with an API key from your OpenAI Platform project.
3. Optionally add OPENAI_MODEL if you want to select a different model enabled for that API project. The current default is gpt-6.3-astra.
4. Redeploy after adding or changing environment variables.
5. Open /ai-assistant.html on the Vercel deployment and test a general question.

The OpenAI API is usage-billed separately from a ChatGPT subscription. Set project usage limits and monitor API usage before sharing the assistant publicly.

### Legal-source limitations

The assistant provides links to official public sources, including https://www.indiacode.gov.in/ and https://nalsa.gov.in/. India Code's official portal is the place to verify enacted Central legislation and related documents. This initial backend does not crawl or retrieve the full text of India Code, State Acts, rules, Gazette notifications or judgments at answer time. It must not be described as a fully grounded legal RAG/search system. Do not rely on an AI-generated answer without checking the current official source.

The API endpoint does not intentionally store question text. Hosting providers and the AI API provider may process request metadata under their respective policies. Avoid submitting personal or sensitive information. Production deployment still needs persistent rate limiting, abuse monitoring, security review, privacy notice/consent, source ingestion with version tracking, evaluation and legal expert review.
