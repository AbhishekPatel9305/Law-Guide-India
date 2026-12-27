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


## Law Guide India 2.0 — free browser tools

- `legal-pathway.html`: expanded offline legal pathway finder with curated guides for cybercrime, consumer complaints, police/FIR, RTI, employment, women's safety, harassment/stalking/blackmail, legal aid, property, family, banking/UPI, insurance, education, road accidents, medical grievances, child rights, disability, senior citizens, traffic challans and public-service/corruption grievances.
- Keyword matching includes English, Hindi and Hinglish phrases. If no topic is confidently identified, the tool still displays general safety steps, topic shortcuts and official starting points.
- An optional State/Union Territory selector reminds visitors that territorial laws, authorities and procedures can differ. It does not automatically determine state-specific law.
- A verified public-resource directory links to India Code, e-Gazette, eCourts, Supreme Court of India, NALSA, emergency 112, cybercrime reporting, National Consumer Helpline, e-Jagriti, RBI CMS, RTI Online and Labour SAMADHAN.
- All issue matching and guide display happen in the visitor's browser. The text entered into the Legal Pathway Finder is not sent to an AI service or application backend.
- `search.html`: client-side search over a curated starter index of Acts and official services; it is not exhaustive.
- `documents.html`: local draft generator for RTI requests, consumer grievances and general police complaints. Drafts are editable starting points, not prescribed forms or automatic filings.
- `languages.html`: selector listing all 22 Eighth Schedule languages, with browser translation where supported. Machine translation is not authoritative.
- `acts.html`, `state-laws.html`, `case-law.html`, `legal-help.html`, `legal-navigator.html` and `glossary.html` provide additional introductory guides and official-resource directories.

## Official research sources used by the Legal Pathway Finder

The resource directory prioritises primary government and court portals:
- India Code — Central and State legislation, subordinate legislation and notifications: https://www.indiacode.nic.in/
- e-Gazette — official Gazette publications: https://egazette.gov.in/
- eCourts — court services, case status, cause lists, orders and judgments: https://ecourts.gov.in/
- NALSA — free legal services, eligibility and application routes; legal aid helpline 15100: https://nalsa.gov.in/legal-aid/
- National Cyber Crime Reporting Portal; cyber financial fraud helpline 1930: https://cybercrime.gov.in/
- National Consumer Helpline 1915: https://consumerhelpline.gov.in/
- e-Jagriti — consumer commission filing information: https://e-jagriti.gov.in/
- RBI Complaint Management System: https://cms.rbi.org.in/
- RTI Online — Central public authorities only; State public authorities require the relevant State route: https://rtionline.gov.in/
- Ministry of Labour & Employment SAMADHAN: https://samadhan.labour.gov.in/
- Emergency Response Support System 112: https://112.gov.in/

## Dynamic Indian Acts and Sections Library

- `indian-laws-data.js` is the shared structured dataset used by the Acts Library, homepage live search, Smart Legal Search and Act Reader.
- `acts.html` now supports instant search, the site's 16 exact homepage subject categories, Central/State jurisdiction, State/UT selection and Active/Replaced status.
- `act-reader.html?id=<act-id>` provides a sticky section/article contents list, simple-language explanations, official-source mode and copy-citation actions.
- `search.html` searches Act names, abbreviations, years, section numbers, section headings, explanatory terms and keywords. Combined references such as `BNS 318` and `Section 138` are supported.
- Homepage topic cards link directly to the corresponding filtered Acts Library. Homepage Smart Legal Search shows live Act/section suggestions.
- Document drafts add indicative statutory references: RTI Act sections 6–7, Consumer Protection Act sections 35/38/39, or BNSS section 173 for a general police-information request. These are prompts to verify, not conclusions that the provision applies.

### State and Union Territory source navigation

The State/UT directory lists all 28 States and 8 Union Territories (36 jurisdictions). It links to verified India Code jurisdiction collections where a collection handle has been confirmed (including Andhra Pradesh, Assam, Bihar, Chandigarh, Goa, Gujarat, Haryana, Himachal Pradesh, Kerala, Madhya Pradesh, Manipur, Maharashtra, Mizoram, Nagaland, Odisha, Punjab and Uttar Pradesh); other jurisdictions open an India Code location-filtered search. The directory is a source-navigation layer, not a claim that this project has locally indexed every Act or section for every jurisdiction. India Code records are supplied by the relevant Ministries/Departments and State/UT administrations; coverage, currency and document formats vary. Confirm the exact Act, amendments, rules, notifications and Gazette text before relying on it. Section-level content in this project remains a curated selection, not a complete State/UT law database. Collection links and handles can change. Other State/UT cards fall back to the official India Code portal rather than inventing a browse identifier. In the local Acts filter, an empty State result now offers the matching official State source where a verified collection URL is available. This is official-source navigation, not a claim that every State's sections have been ingested into Law Guide India's own dataset.

### Live government structured-source integration

The Acts Library now includes a separate live catalogue loader for NeGD's Nyaykosh (Law as Code) read-only API, and Smart Legal Search can query that catalogue independently of the local curated index. The Act Reader can check whether a matching Act is available and fetch a provision on demand. API base: `https://lawascode.negd.in/laac-api/v1`; developer documentation: https://lawascode.negd.in/api-docs. The documented read endpoints include `GET /laws`, `GET /laws/{slug}`, `GET /laws/{slug}/provisions`, and `GET /laws/{slug}/provisions/{provision}`, plus PDF and XML endpoints.

This integration is read-only and does not require a secret key according to the published API documentation. It depends on the upstream service being online and permitting browser cross-origin requests; when unavailable, the site falls back to its curated local index and official India Code links. The current Nyaykosh catalogue is not a complete all-India corpus, so a missing law is not evidence that the law does not exist. Its API response is structured government-hosted material, but the Official Gazette remains the authoritative legal publication. The UI keeps that distinction visible.

NeGD describes Nyaykosh as publishing Acts and Rules in citizen-readable form, official PDF, LegalDocML/Akoma Ntoso XML and versioned REST APIs. See [NeGD project description](https://negd.gov.in/our_projects/nyaykosh-law-as-code/), [Nyaykosh portal](https://lawascode.negd.in/) and [API documentation](https://lawascode.negd.in/api-docs).

### Dataset coverage and source integrity

The current dataset is a curated educational starter library, not an exhaustive statutory database. It includes the Constitution, BNS, BNSS, BSA, key civil/family/property/consumer/cyber/labour/business/tax/environment/RTI/education/traffic laws and selected State legislation from Punjab, Haryana, Bihar, Uttar Pradesh and Maharashtra. The dataset currently holds 75 Act/instrument records (30 Central, 37 State and 8 Union Territory) spanning 34 of 36 States/UTs with 1,482 curated section/article entries. Meghalaya and Delhi do not yet have local Act records in the starter dataset, and four entries remain catalogue-only (`sections: []`). Coverage is starter-level and must be verified against official consolidated Acts, rules and Gazettes.

Each Act record includes a source URL and curated section/article headings, explanations and search terms. The `officialText` field is intentionally null where an exact current statutory transcription has not been ingested and verified. The Act Reader's “Official Bare Act Text” mode therefore links users to the official source instead of fabricating or labelling summaries as enacted text. This is deliberate: a verified official-text ingestion pipeline, amendment/version tracking and section-level source citations are required before displaying a full bare-act transcription.

The predecessor references for IPC/CrPC/Indian Evidence Act and Income-tax Act, 1961 are transition research aids. They are not guaranteed one-to-one section equivalences. The Income-tax Act, 2025 came into force on 1 April 2026; the 1961 Act may remain relevant for earlier tax years and preserved proceedings. The DPDP Act has phased commencement, so verify the commencement notification for the provision and date in question.

Primary sources include [India Code](https://www.indiacode.nic.in/), [Legislative Department](https://legislative.gov.in/), [Ministry of Home Affairs — new criminal laws](https://www.mha.gov.in/), [Income Tax Department](https://www.incometaxindia.gov.in/), [MeitY](https://www.meity.gov.in/) and the relevant State Government/Gazette. See the official [BNS Act record](https://www.indiacode.nic.in/handle/123456789/20062), [BSA Act record](https://www.indiacode.nic.in/handle/123456789/20063), [Income-tax Act 2025 commencement release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2248005) and [DPDP commencement notification information](https://indiacode.ecourtsindia.com/rules/enforcement-timeline-for-the-dpdp-act-e1be0965/).

## Accuracy, safety and legal limitations

This is an independent educational signposting project, not a government website, law firm or legal advice service. The Legal Pathway Finder is a deterministic keyword matcher over a curated set of topics; it is not generative AI, legal reasoning, a lawyer-client service or a complete legal database. A keyword match is not a finding that an offence occurred or that a particular remedy is available.

The guides intentionally avoid promising outcomes or asserting a legal section where applicability depends on facts. Before acting, users should:
1. Verify the current text, amendments, commencement, rules, notifications and territorial applicability on the relevant official portal.
2. Check the correct State/UT authority, court, tribunal and limitation period for their facts.
3. Preserve original evidence and complaint acknowledgements safely.
4. Contact emergency services if there is immediate danger and seek a qualified advocate or Legal Services Authority for case-specific advice.

The State/UT selector is a reminder to verify local law, not a state-law determination engine. The official-resource links are external portals and their availability, eligibility rules, fees and procedures can change. This project does not file complaints, contact authorities, check case status automatically or guarantee a response.

## Privacy and billing

The OpenAI-powered assistant and its Vercel serverless endpoint have been removed. The static site does not require `OPENAI_API_KEY`, `OPENAI_MODEL` or paid AI API usage. Once the replacement deployment is live, the old OpenAI environment variable can be removed from Vercel and the old key revoked in the OpenAI Platform. Never publish API keys.

The Legal Pathway Finder does not transmit the typed description to the application backend. Users should still avoid entering sensitive identifiers or private documents into any public website.

Last reviewed for this implementation: 17 December 2026. Official portals and legal rules can change; verify at the source before relying on them.


### Punjab State-law expansion (Phase 3)

- Added a section-level learning guide for the **Punjab Rent Act, 1995** (Punjab Act No. 13 of 2012), including selected provisions on tenancy agreements, rent, receipts, repairs, eviction protection, Rent Authorities and appeals.
- The linked Government of Punjab bare-act PDF is marked amended up to **15 September 2025**. The section headings and plain-language notes in the site are navigational summaries, not a substitute for the complete enacted text.
- Official source: https://indiacode.gov.in/server/api/core/bitstreams/3f0b031d-c9db-40a6-bb5a-3413252cc498/content
- This adds one Punjab Act to the curated starter index; it does not mean Punjab legislation is exhaustively indexed. Verify later amendments, rules, notifications, commencement and territorial applicability against the official Gazette and government sources.


### Combined State-law expansion — Haryana and Uttar Pradesh

- **Haryana Urban (Control of Rent and Eviction) Act, 1973:** expanded the curated guide to 26 selected section entries, adding recovery of rent, local-authority rate increases, residential-use conversion, special procedures, finality, witnesses, costs, execution, applications, transfer of proceedings, particulars and penalties.
- **Uttar Pradesh Revenue Code, 2006:** expanded the curated guide to 44 selected section entries, covering land records, mutation, tenure classes, bhumidhar rights, land-use declarations, transfer restrictions, partition, ejectment, declaratory suits, revenue-court jurisdiction, appeals and copies.
- Haryana official government-hosted bare-act PDF: https://www.indiacode.nic.in/bitstream/123456789/18272/1/the_haryana_urban_%28control_of_rent_and_eviction%29_act%2C_1973_%2811_of_1973%29_-_revenue%5B1%5D.pdf
- Uttar Pradesh official India Code PDF: https://www.indiacode.nic.in/bitstream/123456789/17001/1/revcodeenglish.pdf
- **Source limitations:** The Haryana PDF reflects the Act and amendments listed in that publication; the UP PDF identifies amendments through U.P. Act No. 10 of 2026. The website's entries are selected educational summaries, not complete reproductions. Verify the latest Gazette, amendments, rules, notifications and applicability before relying on any provision.


### State Act catalogue expansion — batch 1

Five additional State Act records have been added to the searchable local catalogue:
- Punjab — The Punjab Panchayati Raj Act, 1994
- Haryana — The Haryana Panchayati Raj Act, 1994
- Bihar — The Bihar Panchayat Raj Act, 2006
- Maharashtra — The Maharashtra Village Panchayats Act, 1959
- Uttar Pradesh — The Uttar Pradesh Regulation of Urban Premises Tenancy Act, 2021

Each record links to an official India Code source or jurisdiction catalogue. Section headings and plain-language notes are included only where they were checked against the official Act record/text. The Haryana entry is catalogue-only and intentionally has no locally indexed sections yet. These additions are a first curated batch, not a complete State law inventory; amendments, rules, commencement and Gazette notifications must still be checked.


### State Act catalogue expansion — batch 2

Five additional State Acts have been added to the searchable local catalogue:
- Gujarat — The Gujarat Panchayats Act, 1993
- Karnataka — The Karnataka Municipalities Act, 1964
- Kerala — The Kerala Panchayat Raj Act, 1994
- Tamil Nadu — The Tamil Nadu Panchayats Act, 1994
- Rajasthan — The Rajasthan Panchayati Raj Act, 1994

Each entry links to an official India Code-hosted Act document. Selected section headings and navigation summaries are included where visible in the linked official text; these are not a complete transcription or a guarantee that all later amendments are consolidated. Check State Gazette publications, current rules, commencement notifications and amendments. This is another curated batch, not a complete catalogue for these States.


### State Act catalogue expansion — batch 3

Seven additional State Act records have been added for five States:
- Madhya Pradesh — The Madhya Pradesh Panchayat Raj Avam Gram Swaraj Adhiniyam, 1993
- Andhra Pradesh — The Andhra Pradesh Panchayat Raj Act, 1994
- Telangana — The Telangana Panchayat Raj Act, 2018
- Odisha — The Orissa Grama Panchayats Act, 1964; The Orissa Panchayat Samiti Act, 1959; The Orissa Zilla Parishad Act, 1991
- West Bengal — The West Bengal Panchayat Act, 1973

The records link to Ministry of Panchayati Raj-hosted documents/pages or an official State department PDF/India Code record. Only selected Andhra Pradesh and Telangana/Madhya Pradesh section entries are locally indexed where headings could be checked. Odisha and West Bengal remain catalogue-only pending direct section-text verification. Some linked consolidated texts have stated amendment cut-off dates; check subsequent State Gazette amendments, rules and notifications. These entries do not constitute complete or current consolidated bare Acts.


### State Act catalogue expansion — batch 4

Five additional State Act records have been added:
- Assam — The Assam Panchayat Act, 1994 (Ministry-hosted Act with Rules, 2008)
- Jharkhand — The Jharkhand Panchayati Raj Act, 2001
- Chhattisgarh — The Chhattisgarh Panchayat Raj Avam Gram Swaraj Adhiniyam, 1993
- Himachal Pradesh — The Himachal Pradesh Panchayati Raj Act, 1994
- Uttarakhand — The Uttarakhand Panchayati Raj Act, 2016

Official Ministry of Panchayati Raj listings and the official Jharkhand State Election Commission/India Code-hosted texts are linked. Selected Jharkhand and Uttarakhand section headings are included where checked against available text. Assam, Chhattisgarh and Himachal Pradesh remain catalogue-only pending direct verification of section text against the official scans. The linked Uttarakhand text identifies amendments through 2021; check later State Gazette amendments, rules, notifications and commencement. These are curated catalogue records, not complete consolidated bare Acts.


### Remaining State local-governance coverage — consolidated batch

Seven additional State-level local-governance instruments have been added:
- Goa — The Goa Panchayat Raj Act, 1994
- Manipur — The Manipur Panchayati Raj Act, 1994
- Sikkim — The Sikkim Panchayat Act, 1993
- Tripura — The Tripura Panchayat Act, 1993
- Arunachal Pradesh — The Arunachal Pradesh Panchayat Raj Act, 1997
- Nagaland — The Nagaland Village and Area Councils Act, 1978 (traditional local bodies; not a Part IX Panchayati Raj Act)
- Mizoram — The Mizoram (Village Councils) Act, 2025 (traditional village councils; applies in non-Sixth Schedule areas)

**Meghalaya coverage note:** Meghalaya does not have a general Part IX Panchayati Raj Act. Rural/local self-government is structured through the three Sixth Schedule Autonomous District Councils (Khasi, Jaintia and Garo Hills) and their laws/rules. This batch does not invent a single statewide Panchayat Act or mislabel District Council rules as an Act. See the Meghalaya District Council Affairs Department for the official framework.

This completes a State-level local-governance starter entry for all 28 States across the catalogue batches, while respecting distinct Sixth Schedule/traditional systems. It does not mean every State Act, amendment, rule or local body instrument has been exhaustively indexed. Some entries are catalogue-only pending direct section-text verification. Verify current Gazette amendments, commencement, rules and notifications before legal reliance.


### Union Territory local-governance coverage

Seven Union Territory-specific catalogue records have been added:
- Andaman and Nicobar Islands — Andaman and Nicobar Islands (Panchayats) Regulation, 1994
- Lakshadweep — Lakshadweep Panchayats Regulation, 1994
- Puducherry — Puducherry Village and Commune Panchayats Act, 1973
- Dadra and Nagar Haveli and Daman and Diu — combined Panchayat Regulation, 2012 (adapted in 2020)
- Jammu and Kashmir — Jammu and Kashmir Panchayati Raj Act, 1989
- Ladakh — jurisdiction-specific pointer to the same 1989 Act framework; not a separate enactment
- Chandigarh — Punjab Panchayati Raj Act, 1994 as extended by MHA notification G.S.R. 398(E), dated 23 April 1994

**Delhi note:** The Government of India UT governance report states that NCT Delhi does not have Panchayats. Delhi is therefore not assigned a fictional Panchayat Act entry; urban local government is governed through separate municipal legislation.

Official sources include the Ministry of Panchayati Raj's State/UT Act listing, India Code, the DNH & DD Official Gazette, and the Ministry of Home Affairs extension notification for Chandigarh. Selected Puducherry and DNH & DD section headings are included where verified; other new entries remain catalogue-only or applicability pointers pending direct text verification. These are not complete consolidated legal texts. Check current adaptations, amendments, rules, commencement and Gazette notifications before legal reliance.


### Source-code data correction and section indexing — 17 December 2026

- Added 25 section-heading/navigation records for the Haryana Panchayati Raj Act, 1994, checked against the Haryana Development and Panchayats Department's official Act PDF.
- Added 20 section-heading/navigation records for the Andaman and Nicobar Islands (Panchayats) Regulation, 1994, checked against the Andaman and Nicobar Gazette PDF.
- Corrected Lakshadweep's legal status: the UT Directorate of Panchayats expressly states that the 1994 Regulation was repealed and replaced by the Lakshadweep Panchayat Regulation, 2022. The 1994 record is now marked `Replaced`; a separate 2022 current-law record has been added. Its link currently points to the official UT Directorate page because a direct Regulation PDF URL was not verified.
- No Vercel deployment or hosting configuration was changed.

Sources:
- Haryana Department PDF: https://www.haryanadp.gov.in/wp-content/uploads/2024/12/Haryana-Panchayati-Raj-Act-1994-English-1.pdf
- Andaman and Nicobar Gazette PDF: https://rdpri.andamannicobar.gov.in/docs/Panchayat_Regulation.pdf
- Lakshadweep Directorate of Panchayats (repeal/replacement confirmation): https://lakshadweep.gov.in/departments-new/directorate-of-panchayats/

Section headings are navigation metadata, not full statutory text. The source PDFs and subsequent Gazette amendments remain controlling.


### Odisha and West Bengal section-index expansion — 17 December 2026

- Added 10 verified initial section-heading/navigation records for the Orissa Grama Panchayats Act, 1964, from the official India Code-hosted Act/manual PDF.
- Added 30 selected section-heading/navigation records for the Orissa Panchayat Samiti Act, 1959. The Odisha department PDF states it is modified up to 28 February 2005; later amendments must be checked separately.
- Added 51 selected section-heading/navigation records for the West Bengal Panchayat Act, 1973. The State department separately lists amendments since 2010, so the base Act PDF must not be treated as a fully consolidated current text.
- The Orissa Zilla Parishad Act, 1991 remains catalogue-only pending manual verification of the official scanned PDF; no section headings were guessed from third-party OCR.
- These entries are navigational summaries only. Verify current Gazette amendments, rules, notifications, commencement and applicability. No Vercel deployment or hosting configuration was changed.

Official sources:
- Odisha Grama Panchayats Act: https://www.indiacode.nic.in/bitstream/123456789/13736/1/orissa_grama_panchayats.pdf
- Odisha Panchayat Samiti Act: https://panchayat.odisha.gov.in/sites/default/files/2021-05/ORISSA%20PS%20ACT%201960.pdf
- Odisha Zilla Parishad Act: https://panchayat.odisha.gov.in/sites/default/files/2021-05/ORISSA%20ZP%20ACT%201991.pdf
- West Bengal Panchayat Act: https://www.indiacode.nic.in/bitstream/123456789/14529/1/act41.pdf
- West Bengal Act and amendment listing: https://prd.wb.gov.in/acts-and-rules


### Odisha Zilla Parishad section-index expansion — 17 December 2026

- Added 55 section-heading/navigation entries for the Orissa Zilla Parishad Act, 1991, based on the table of contents in the official Odisha Panchayati Raj & Drinking Water Department PDF.
- Inserted headings 6-A, 31-A and 33-A are included; section 17 is not listed as an operative heading in the source contents and has not been invented.
- The PDF contains the Act and amendment notes but should not be treated as proof of a fully consolidated current version. Verify later Gazette amendments, rules, notifications and commencement orders.
- No Vercel deployment or hosting configuration was changed.

Official source: https://panchayat.odisha.gov.in/sites/default/files/2021-05/ORISSA%20ZP%20ACT%201991.pdf


### Assam Panchayat Act section-index expansion — 17 December 2026

- Added 76 selected section-heading/navigation records for the Assam Panchayat Act, 1994, covering the three Panchayat tiers, elections, finance, oversight and rule-making.
- Headings are based on the Act contents page in the PRS-hosted copy and cross-checked with the Government of Assam Legislative Department's official Act listing.
- The PRS copy notes appended amendments 3 of 2018, 51 of 2023 and 27 of 2025. This is not a consolidated current text; check the latest State Gazette and amendments before relying on any provision.
- No Vercel deployment or hosting configuration was changed.

Official sources:
- Assam Legislative Department: https://legislative.assam.gov.in/documents-detail/the-assam-panchayat-act-1994-assam-act-noxviii-of-1994
- Assam Panchayat & Rural Development Department: https://pnrd.assam.gov.in/documents-detail/the-assam-panchayat-act-1994-with-rules-2008
- Act contents / amendment compilation: https://prsindia.org/files/bills_acts/acts_states/assam/1994/1994Assam17.pdf


### Nationwide Panchayat section-index batch — 17 December 2026

Expanded ten state Acts in one consolidated source-verification batch: Himachal Pradesh (18 headings), Punjab (42), Bihar (10), Madhya Pradesh (10), Telangana (20), Uttarakhand (32), Kerala (23), Tamil Nadu (32), Rajasthan (3) and Sikkim (48). These are selected section-heading navigation entries, not full or consolidated legal texts. Check the relevant State Gazette, amendments, rules and notifications for current law.

Chhattisgarh and Tripura still need primary-source section verification; Goa now has a selected section-heading index, subject to the amendment-cutoff caveat in the audit. Other states' existing indexes also remain partial. See `LEGAL-DATA-QUALITY-AUDIT.md` for the sources and scope limitations. No Vercel deployment or hosting configuration was changed.


### Goa Panchayat Raj Act section index

Added 296 section-heading navigation entries for the Goa Panchayat Raj Act, 1994, from the Government of Goa's Manual of Goa Laws, Vol. III. Its listed amendment history runs through 2007, so later amendments and current operative wording must be checked against the latest Goa Gazette. This is a navigation index, not a consolidated bare Act. See `LEGAL-DATA-QUALITY-AUDIT.md` for source and limitations.


### Tripura and Lakshadweep section indexes

Added 64 selected section-heading navigation entries for the Tripura Panchayats Act, 1993, and 32 for the Lakshadweep Panchayat Regulation, 2022. Tripura headings come from the State Election Commission-hosted Act contents; Lakshadweep headings come from the 2022 Gazette of India Regulation. These are navigation aids, not consolidated current legal text. Chhattisgarh remains pending because the discovered scan was an amending Act, not a reliable contents source for the principal Act. See `LEGAL-DATA-QUALITY-AUDIT.md` for source and amendment caveats.


### Chhattisgarh source verification note

The Chhattisgarh Panchayat Raj Avam Gram Swaraj Adhiniyam, 1993 remains catalogue-only. A source audit found that the previously linked India Code bitstream and related OCR landing page did not provide a verifiable contents page for the principal Act; the visible scan/OCR included amendment material and mismatched references. The record now points to the Ministry of Panchayati Raj's official State Acts listing instead. No section headings have been inferred. See `LEGAL-DATA-QUALITY-AUDIT.md`.


### Ladakh and Chandigarh local-governance applicability verification — 17 December 2026

- **Ladakh:** The Ministry of Panchayati Raj lists the Jammu and Kashmir Panchayati Raj Act, 1989 as the adopted framework for Ladakh after the 31 October 2019 reorganisation. The catalogue links the underlying Act and separately records the Ministry's applicability listing. This is not a separate Ladakh enactment; verify Ladakh-specific notifications and later changes.
- **Chandigarh:** MHA notification G.S.R. 368(E), dated 23 April 1994, extends the Punjab Panchayati Raj Act, 1994 to Chandigarh with modifications. The Chandigarh Administration hosts the Act and Panchayat Rules on its State Election Commission page. This is an extension record, not a separate Chandigarh Act.
- No section headings were inferred for either applicability record. See `LEGAL-DATA-QUALITY-AUDIT.md` for source and currency limitations.
- No Vercel configuration or deployment was changed.

Sources: https://panchayat.gov.in/state-panchayati-raj-acts-rules-regulations/ ; https://chandigarh.gov.in/state-election-commission ; https://chandigarh.gov.in/sites/default/files/documents/Punjab-Panchayati-Act-1994.pdf


### Himachal Pradesh Panchayati Raj Act index expansion — 17 December 2026

Expanded the selected section-heading navigation index using the Himachal Pradesh Government-hosted consolidated English text. The amendment history lists H.P. Act No. 14 of 2025 and H.P. Act No. 1 of 2026. The index is partial; check later Gazette amendments, commencement notifications and rules. Chhattisgarh remains catalogue-only because the candidate India Code bitstream is actually the Madhya Pradesh Act and the available OCR is not reliable for the Chhattisgarh principal Act.

Source: https://dms.hp.gov.in/ViewPDF.aspx?fn=b1yWycx67rktY%2FfkeUsCAO9zB8NGJ%2B%2BWZ0m1onV5u9yHZslStvYYQyz7trYJDID7&ot=2LiD6ggCMIp9mzvYCQJmrg%3D%3D


### Maintenance fixes — 27 December 2026

- Removed a stray comma in `indian-laws-data.js` that created a sparse array hole at index 67 and broke `search.html` as well as `act-reader.html` for Union Territory Acts.
- Fixed the `acts.html` jurisdiction and State/UT filters to support Union Territory entries (added the `Union Territory` dropdown option and stopped forcing `jurisdiction="State"` for `?state=` links).
- Standardized the primary navigation bar across all HTML pages with `aria-current="page"` indicators.
- Removed duplicate `DM Sans` / `Playfair Display` Google Fonts imports where `theme.css` already loads `Source Sans 3` and `Source Serif 4`.
- Removed the unused `banner-image-1.jpg` asset.
- Added canonical, Open Graph, and Twitter Card metadata across pages, plus `404.html`, `robots.txt`, and `sitemap.xml`.
