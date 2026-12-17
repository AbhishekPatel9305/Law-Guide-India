# Legal Data Quality Audit

Last reviewed: 17 December 2026

## Scope

The local `indian-laws-data.js` file is a curated discovery catalogue. It is not a complete repository of Indian law, a complete transcription of the Acts it lists, or a guarantee that every entry reflects the latest amendment or commencement position.

The official Government of India repository is [India Code](https://www.indiacode.nic.in/). It contains Central Acts, State Acts, Union Territory legislation and subordinate legislation. The Government announced a revamped portal on 13 August 2026 with improved search, amendment-history navigation and links between Acts and subordinate legislation.

## Current audit findings

- The catalogue has 75 Act/instrument records after the Lakshadweep 2022 Regulation was added and the repealed 1994 Regulation retained as historical.
- State and Union Territory entries are intended as starter coverage. A jurisdiction having one local-governance entry does not mean all its legislation is covered.
- Several records still have an empty local `sections` array. Priority candidates include Chhattisgarh Panchayat Raj Adhiniyam and additional expansion of the Himachal Pradesh Panchayati Raj Act index. Ladakh and Chandigarh applicability pointers have now been checked against official Ministry/UT sources; they remain applicability records rather than separate enactments. Tripura and Lakshadweep now have selected section-heading indexes; Assam, Goa, Sikkim, Haryana and Andaman and Nicobar Islands also have selected indexes, all partial.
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
- Chhattisgarh Panchayat Raj Avam Gram Swaraj Adhiniyam, 1993 — primary Act scan/contents verification remains pending; do not use the mismatched India Code bitstream/OCR copy as a heading source.

Second priority — deepen verified local-governance coverage:
- Chhattisgarh principal Act source and section-heading verification
- Continue expanding the Himachal Pradesh Panchayati Raj Act selected index; its official consolidated English text lists amendments through H.P. Act No. 1 of 2026, but later Gazette updates and rules still need checking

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


## Update — 17 December 2026 (Odisha and West Bengal section indexes)

- Added 10 verified initial section-heading/navigation records for the Orissa Grama Panchayats Act, 1964, using the official India Code-hosted Act/manual PDF. The source is a scanned/manual compilation; later Gazette amendments must be checked separately.
- Added 30 selected section-heading/navigation records for the Orissa Panchayat Samiti Act, 1959, using the Odisha Panchayati Raj & Drinking Water Department PDF. That document states it is modified up to 28 February 2005; it is not a current consolidated text.
- Added 51 selected section-heading/navigation records for the West Bengal Panchayat Act, 1973, using the State-hosted Act PDF. The West Bengal department separately lists amendments since 2010; the base document and amendment list must be read together and do not establish a fully consolidated current text.
- The Orissa Zilla Parishad Act, 1991 remains catalogue-only: the official department PDF is currently available as a scan whose contents/section headings have not yet been manually verified. No headings were guessed from third-party OCR.
- All added entries are navigation metadata, not full statutory text. Check the latest Gazette, amendments, rules, commencement notifications and territorial applicability before legal reliance. No Vercel deployment or hosting configuration was changed.

Sources:
- Odisha Grama Panchayats Act: https://www.indiacode.nic.in/bitstream/123456789/13736/1/orissa_grama_panchayats.pdf
- Odisha Panchayat Samiti Act (modified up to 28 February 2005): https://panchayat.odisha.gov.in/sites/default/files/2021-05/ORISSA%20PS%20ACT%201960.pdf
- Odisha Zilla Parishad Act scan: https://panchayat.odisha.gov.in/sites/default/files/2021-05/ORISSA%20ZP%20ACT%201991.pdf
- West Bengal Panchayat Act: https://www.indiacode.nic.in/bitstream/123456789/14529/1/act41.pdf
- West Bengal department Act/amendment listing: https://prd.wb.gov.in/acts-and-rules


## Update — 17 December 2026 (Odisha Zilla Parishad section index)

- Added 55 section-heading/navigation entries for the Orissa Zilla Parishad Act, 1991 from the official Odisha Panchayati Raj & Drinking Water Department PDF table of contents.
- The indexed headings include inserted provisions such as sections 6-A, 31-A and 33-A; section 17 is omitted in the source table of contents and was not fabricated.
- The Act PDF reproduces the Gazette text and amendment notes, but it is not a guarantee of a fully consolidated current version. Check later State Gazette amendments, rules, notifications and commencement orders.
- The earlier scan-verification queue item is closed for section-heading indexing only. This does not certify every provision's current amended wording.
- No Vercel deployment or hosting configuration was changed.

Official source: https://panchayat.odisha.gov.in/sites/default/files/2021-05/ORISSA%20ZP%20ACT%201991.pdf
India Code Act record: https://www.indiacode.nic.in/indiacode/handle/123456789/13730?view_type=browse


## Update — 17 December 2026 (Assam Panchayat Act section index)

- Added 76 selected section-heading/navigation records for the Assam Panchayat Act, 1994, covering Gaon Panchayat, Anchalik Panchayat, Zilla Parishad, elections, finance, oversight and rule-making.
- Headings were transcribed from the Act contents page in the PRS-hosted copy and cross-checked against the Government of Assam Legislative Department's principal-Act listing. The State-hosted official scan remains the controlling source.
- The PRS copy notes appended amendment Acts 3 of 2018, 51 of 2023 and 27 of 2025. The index is not a consolidated current text; each section's current wording must be checked against these and any later Gazette amendments.
- This is selected navigation metadata, not full statutory text. No Vercel deployment or hosting configuration was changed.

Sources:
- Government of Assam Legislative Department: https://legislative.assam.gov.in/documents-detail/the-assam-panchayat-act-1994-assam-act-noxviii-of-1994
- Government of Assam Panchayat & Rural Development Department (Act with Rules, 2008): https://pnrd.assam.gov.in/documents-detail/the-assam-panchayat-act-1994-with-rules-2008
- PRS-hosted Act contents and appended amendments: https://prsindia.org/files/bills_acts/acts_states/assam/1994/1994Assam17.pdf


## Nationwide Panchayat section-index batch — 17 December 2026

A consolidated source-verification pass expanded section-heading navigation for ten state Acts in one batch:

- Himachal Pradesh Panchayati Raj Act, 1994 — 18 headings (official Himachal/IndiaCode-hosted Act contents).
- Punjab Panchayati Raj Act, 1994 — 42 headings (India Code-hosted Act contents).
- Bihar Panchayat Raj Act, 2006 — 10 initial headings (India Code Act text; this is a starter index, not full coverage).
- Madhya Pradesh Panchayat Raj Avam Gram Swaraj Adhiniyam, 1993 — 10 initial headings (India Code Act contents).
- Telangana Panchayat Raj Act, 2018 — 20 headings (India Code Act contents).
- Uttarakhand Panchayati Raj Act, 2016 — 32 headings (India Code Act index).
- Kerala Panchayat Raj Act, 1994 — 23 initial headings (India Code-hosted Act contents; the contents scan has OCR irregularities, verify the exact numbering in the PDF).
- Tamil Nadu Panchayats Act, 1994 — 32 headings (State Rural Development & Panchayat Raj Department contents / Act PDF).
- Rajasthan Panchayati Raj Act, 1994 — 3 initial headings (India Code-hosted Act text).
- Sikkim Panchayat Act, 1993 — 48 headings (official Sikkim Gazette contents pages).

These additions are selected navigation metadata only. They are not complete Act transcriptions or consolidated current law. The source copies have different amendment cut-offs; check each State Gazette, amendment Acts, rules and notifications before relying on a provision. A heading's presence does not establish that its text remains unchanged or in force.

The following state catalogue records still have no section index because adequate primary-source section-heading verification is not yet complete: Chhattisgarh and Tripura. Goa now has a selected section index, but its Manual of Goa Laws copy records amendments only through 2007; later amendments and current operative wording require separate verification. Other states retain their previous starter/selected indexes and should not be treated as comprehensively indexed. UT records are tracked separately. Do not mark the nationwide coverage task complete until every applicable state Act has been checked against a primary source.

Sources used:
- Himachal Pradesh official Panchayati Raj Department: https://panchayat.hp.gov.in/sites/default/files/THE%20HIMACHAL%20PRADESH%20PANCHAYATI%20RAJ%20ACT%2C%201994hindi%28final%29_0.pdf
- Himachal Pradesh / Ministry document listing: https://panchayat.gov.in/document/the-himachal-pradesh-panchayati-raj-act-1994/
- Punjab Act (India Code): https://upload.indiacode.nic.in/showfile?actid=AC_CH_60_925_00001_00001_1549013759517&filename=punjab-panchayati-raj-act-1994.pdf&type=actfile
- Bihar Act (India Code): https://www.indiacode.nic.in/bitstream/123456789/11212/1/act_bihar_panchayat_raj_act_2006_-_english.pdf
- Madhya Pradesh Act (India Code): https://www.indiacode.nic.in/bitstream/123456789/3586/1/Act_1993.pdf
- Telangana Act (India Code): https://www.indiacode.nic.in/bitstream/123456789/8492/1/Act%205%20of%202018.pdf
- Uttarakhand Act (India Code): https://www.indiacode.nic.in/bitstream/123456789/4679/1/panchayat_raj_.pdf
- Kerala Act (India Code): https://www.indiacode.nic.in/bitstream/123456789/17251/1/the-kerala-panchayat-raj-act-1994.pdf
- Tamil Nadu State department: https://www.tnrd.tn.gov.in/pract/tnpa_index_new.html
- Tamil Nadu Act / amendments (State department): https://tnrd.tn.gov.in/rdweb_newsite/project/reports/Public/TNPanchayatsAct.php
- Rajasthan Act (India Code): https://www.indiacode.nic.in/bitstream/123456789/18832/1/the_rajasthan_panchayati.pdf
- Sikkim official Gazette: https://www.sikkim.gov.in/uploads/Gazette/PART_1_1993_THE_SIKKIM_PANCHAYAT_ACT_20221105.pdf

No Vercel deployment or hosting configuration was changed.


## Update — 17 December 2026 (Goa Panchayat Raj Act section index)

- Added 296 section-heading/navigation entries for the Goa Panchayat Raj Act, 1994, including lettered provisions shown in the Arrangement of Sections (for example 47-A, 112-A to 112-F, 115-A to 115-Z-F, 201-A, 239-A to 239-C, 241-A and 244-A to 244-B).
- Headings were indexed from the Government of Goa Department of Printing & Stationery's Manual of Goa Laws, Vol. III, which reproduces the Act and its Arrangement of Sections.
- The amendment list in that manual copy runs through the 2007 amendment. This is not proof of current consolidation or in-force wording; check all later Goa Gazette amendments, rules and commencement notifications.
- Section 10-A appears in the contents with no title; it is not given an invented heading. The index is navigation metadata only, not statutory text.

Official source: https://goaprintingpress.gov.in/gpp/acts/Panchayat_Raj_Act.pdf


## Update — 17 December 2026 (Tripura and Lakshadweep section indexes)

- Added 64 selected section-heading/navigation entries for the Tripura Panchayats Act, 1993, based on the contents pages in the official Tripura State Election Commission-hosted PDF. The contents scan has OCR/typographical irregularities and amendment markers; section numbers/headings are a selected index, not a verified consolidated current text. Check the latest Tripura Gazette and amendments before legal reliance.
- Added 32 section-heading/navigation entries for the Lakshadweep Panchayat Regulation, 2022, using the Gazette of India Extraordinary, No. 24, dated 19 September 2022 (Regulation No. 5 of 2022). The official Gazette source is now linked directly from the catalogue. The Regulation's commencement is by notification of the Administrator; users must verify the relevant commencement notification and later Lakshadweep Gazette amendments.
- Chhattisgarh remains unindexed. The previously discovered IndiaCode-style page exposed a scan/OCR of a 2003 amending Act rather than a verifiable contents page for the principal 1993 Act. No section headings were inferred from that mismatched source.
- All entries are navigation metadata only, not full statutory text or proof of current in-force wording. No Vercel configuration or deployment was changed.

Official sources:
- Tripura Panchayats Act, 1993 (Tripura State Election Commission): https://sec.tripura.gov.in/sites/default/files/2022-05/The%20Tripura%20Panchayats%20Act%2C%201993.pdf
- Lakshadweep Panchayat Regulation, 2022 (Gazette of India Extraordinary, 19 September 2022): https://cdnbbsr.s3waas.gov.in/s32b8eba3cb0d0f1d761cb74d94a5ace36/uploads/2024/08/202408271408443684.pdf


## Update — 17 December 2026 (Chhattisgarh source-pointer correction)

- Rechecked the Chhattisgarh Panchayat Raj Avam Gram Swaraj Adhiniyam, 1993 source before indexing. The India Code bitstream previously linked in the catalogue did not open as a verifiable principal-Act contents source; its related OCR landing page exposes text for the Chhattisgarh Panchayat Raj (Sanshodhan) Adhiniyam, 2003 and shows corrupted/mixed preamble text. A separate India Code-hosted scan returned Madhya Pradesh Panchayat Raj Avam Gram Swaraj Act contents, not Chhattisgarh. These are not safe sources for transcribing Chhattisgarh principal-Act headings.
- Replaced the misleading direct bitstream URL in the catalogue with the Ministry of Panchayati Raj's official State Panchayati Raj Acts listing, which identifies the Chhattisgarh principal Act and notes the 2008 amendment.
- No Chhattisgarh section headings were added. The index remains pending until a legible official Chhattisgarh Gazette/department principal-Act scan and relevant amendments can be checked. This is an intentional quality hold, not a missing-work claim.
- No Vercel configuration or deployment was changed.

Sources:
- Ministry of Panchayati Raj State Acts listing: https://panchayat.gov.in/state-panchayati-raj-acts-rules-regulations/
- eCourtsIndia OCR landing page (discovery/cross-check only; not used for headings): https://indiacode.ecourtsindia.com/chhattisgarh-panchayat-raj-avam-gram-swaraj-adhiniyam-1993/
- Mismatched India Code bitstream (not used): https://www.indiacode.nic.in/server/api/core/bitstreams/a706d837-29dc-4b34-962f-37f72093ae70/content


## Update — 17 December 2026 (Ladakh and Chandigarh applicability verification)

- **Ladakh:** The Ministry of Panchayati Raj's State Panchayati Raj Acts/Rules/Regulations listing expressly identifies the Jammu and Kashmir Panchayati Raj Act, 1989 for Ladakh and states that the newly created Union Territories of Jammu and Kashmir and Ladakh adopted its provisions after 31 October 2019. The Law Department-hosted Act copy is adapted to refer to the Union Territory of Jammu and Kashmir in its extent clause; it is therefore linked as the underlying Act, while the Ministry listing is recorded separately as the Ladakh applicability source. No separate Ladakh Panchayati Raj Act or Ladakh-specific section headings have been invented.
- **Chandigarh:** The Chandigarh Administration's State Election Commission page hosts the Punjab Panchayati Raj Act, 1994 and its Rules. The Act PDF reproduces MHA notification G.S.R. 368(E), dated 23 April 1994, issued under section 87 of the Punjab Reorganisation Act, 1966, extending the Act to Chandigarh with modifications and commencement from that date. The catalogue retains this as an extension/applicability record, not a separate Chandigarh enactment, and now links the Chandigarh-hosted Act PDF as a companion source.
- These checks verify the underlying framework/extension, not the completeness of later amendments, rules, local notifications or current section wording. No separate section indexes were added for either applicability record.
- No Vercel configuration or deployment was changed.

Sources:
- Ministry of Panchayati Raj State Acts listing (Ladakh and J&K): https://panchayat.gov.in/state-panchayati-raj-acts-rules-regulations/
- Jammu and Kashmir Panchayati Raj Act, 1989 (Law Department copy): https://law.jk.gov.in/jklawData/StaActs/Panchayati%20Raj%20Act%2C%201989.pdf
- Chandigarh State Election Commission (Act and Rules): https://chandigarh.gov.in/state-election-commission
- Punjab Panchayati Raj Act, 1994, Chandigarh-hosted PDF including G.S.R. 368(E): https://chandigarh.gov.in/sites/default/files/documents/Punjab-Panchayati-Act-1994.pdf


## Update — 17 December 2026 (Himachal Pradesh section index expansion)

- Expanded the selected navigation index for the Himachal Pradesh Panchayati Raj Act, 1994 from 18 to 70 selected section headings. Added selected entries covering Panchayat Samitis, Zila Parishads, finance, taxation, budgets, elections, administration, planning and rule-making.
- The source is the Himachal Pradesh Government-hosted consolidated English Act PDF. Its amendment history lists H.P. Act No. 14 of 2025 and H.P. Act No. 1 of 2026 (published 9 January 2026). The index remains selected, not exhaustive; check later Gazette amendments, commencement notifications and rules before relying on current law.
- **Chhattisgarh remains unindexed.** The India Code bitstream previously associated with the Chhattisgarh Act opens the Madhya Pradesh Panchayat Raj Avam Gram Swaraj Adhiniyam, 1993, not the Chhattisgarh principal Act. The eCourtsIndia discovery page's OCR/contents material is also unreliable for principal-Act headings, exposing amendment material and corrupted/mixed references. The Ministry of Panchayati Raj listing is retained only as a discovery pointer; no headings have been guessed. A legible official Chhattisgarh principal-Act Gazette/consolidated text is still required.
- No Vercel configuration or deployment was changed.

Sources:
- Himachal Pradesh Government consolidated Act PDF: https://dms.hp.gov.in/ViewPDF.aspx?fn=b1yWycx67rktY%2FfkeUsCAO9zB8NGJ%2B%2BWZ0m1onV5u9yHZslStvYYQyz7trYJDID7&ot=2LiD6ggCMIp9mzvYCQJmrg%3D%3D
- Ministry of Panchayati Raj listing for Chhattisgarh: https://panchayat.gov.in/state-panchayati-raj-acts-rules-regulations/
- Chhattisgarh eCourtsIndia OCR discovery page (not used for headings): https://indiacode.ecourtsindia.com/chhattisgarh-panchayat-raj-avam-gram-swaraj-adhiniyam-1993/
- Mismatched India Code bitstream (not used): https://www.indiacode.nic.in/bitstream/123456789/12801/1/the_chhattisgarh_panchayat_raj_avam_gram_swaraj_adhiniyam%2C_1993_no._1_of_1994_date_24.01.1994.pdf
