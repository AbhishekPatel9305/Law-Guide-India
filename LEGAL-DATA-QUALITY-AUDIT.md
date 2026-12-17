# Legal Data Quality Audit

Last reviewed: 17 December 2026

## Scope

The local `indian-laws-data.js` file is a curated discovery catalogue. It is not a complete repository of Indian law, a complete transcription of the Acts it lists, or a guarantee that every entry reflects the latest amendment or commencement position.

The official Government of India repository is [India Code](https://www.indiacode.nic.in/). It contains Central Acts, State Acts, Union Territory legislation and subordinate legislation. The Government announced a revamped portal on 13 August 2026 with improved search, amendment-history navigation and links between Acts and subordinate legislation.

## Current audit findings

- The catalogue has 75 Act/instrument records after the Lakshadweep 2022 Regulation was added and the repealed 1994 Regulation retained as historical.
- State and Union Territory entries are intended as starter coverage. A jurisdiction having one local-governance entry does not mean all its legislation is covered.
- Several records still have an empty local `sections` array. Priority candidates include the three Odisha Panchayat Acts, West Bengal Panchayat Act, Assam Panchayat Act, Chhattisgarh Panchayat Raj Adhiniyam, Himachal Pradesh Panchayati Raj Act, Goa Panchayat Raj Act, Sikkim Panchayat Act, Tripura Panchayat Act, current Lakshadweep Panchayat Regulation, 2022, and the Ladakh and Chandigarh applicability pointers. Haryana and Andaman and Nicobar Islands now have selected section-heading indexes.
- An empty local section array means the project has not indexed section headings locally. It does not mean the source Act has no sections.
- Several records are applicability pointers to a law enacted elsewhere, rather than separate enactments (for example Ladakh and Chandigarh). Keep these distinctions explicit.

## Source hierarchy

1. State/Union Territory Gazette or official e-Gazette publication, including amending Acts and commencement notifications.
2. Government of India India Code repository and official State/UT department repositories.
3. Official department-hosted scans where the portal has no machine-readable text.
4. Independent legal databases only as discovery and cross-checking aids. Never label their OCR or editorial text as official statutory text.

India Code itself warns that State uploads and section-level availability vary. Where an Act is available only as a scan, transcription must be checked against the image. OCR output must be labelled as OCR and must not silently replace the Gazette text.

## Section-indexing workflow

For each Act selected for expansion:

1. Confirm the exact short title, Act number, year, jurisdiction and enactment status.
2. Locate the official Act and all available amending Acts, adaptation orders and commencement notifications.
3. Record the exact official source URL and the source's stated amendment cut-off.
4. Transcribe only section number and heading when those are legible and verified. Do not invent a heading or paraphrase a provision as if it were the statutory text.
5. Mark the provenance: official HTML/text, official scan manually checked, or OCR pending manual verification.
6. Record last verification date and known amendment limitations.
7. Add a regression check for unique IDs, valid category references, URLs and section-array shape before merging.

## Priority queue

First priority — empty section indexes where official sources can be checked:
- Orissa Grama Panchayats Act, 1964
- Orissa Panchayat Samiti Act, 1959
- Orissa Zilla Parishad Act, 1991
- West Bengal Panchayat Act, 1973
- Assam Panchayat Act, 1994
- Chhattisgarh Panchayat Raj Avam Gram Swaraj Adhiniyam, 1993
- Himachal Pradesh Panchayati Raj Act, 1994
- Goa Panchayat Raj Act, 1994
- Sikkim Panchayat Act, 1993
- Tripura Panchayat Act, 1993
- Lakshadweep Panchayat Regulation, 2022 (current Regulation; direct bare-text URL still to be verified)

Second priority — verify applicability and current adaptations:
- Jammu and Kashmir Panchayati Raj Act, 1989 as applied/adapted for Ladakh
- Punjab Panchayati Raj Act, 1994 as extended to Chandigarh

Third priority — broaden beyond Panchayati Raj:
- Add missing State and UT Acts across criminal, civil, family, tenancy, land/revenue, labour, education, municipal, consumer, environment and welfare domains.
- Add subordinate legislation (rules, regulations, notifications and orders) as separately typed instruments, linked to their parent Act.
- Track repealed, spent, amended and in-force status distinctly.

## Important limitations

- Do not claim that all Indian laws are present merely because all 28 States and 8 Union Territories have a starter local-governance entry.
- Do not treat the independent eCourtsIndia corpus as the official India Code portal. It may be useful for discovering Acts and section headings, but any OCR-derived material must be checked against official scans and Gazette publications.
- A legal information catalogue is not legal advice. Users should consult the latest Gazette and qualified counsel for legal reliance.


## Update — 17 December 2026

The Haryana Panchayati Raj Act, 1994 and Andaman and Nicobar Islands (Panchayats) Regulation, 1994 now have selected section headings indexed from official department/Gazette PDFs. The Lakshadweep Administration confirms the 1994 Regulation has been repealed and replaced by the Lakshadweep Panchayat Regulation, 2022. The catalogue now marks the 1994 instrument as Replaced and adds the 2022 instrument as Active; the direct 2022 bare-Regulation PDF remains to be located. No deployment configuration was changed.
