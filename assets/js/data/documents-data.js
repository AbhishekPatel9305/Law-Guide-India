/* Law Guide India — Editable Local Starter Document Templates & Checklists
 * Everything executes strictly in the visitor's browser. Nothing is transmitted or filed.
 */
window.LGI_DOCUMENTS = [
  {
    id: "rti",
    category: "Governance & RTI",
    title: "RTI Information Request",
    shortDesc: "Request public records or status information from a Central or State Public Information Officer under the RTI Act, 2005.",
    lawRef: "Indicative reference: RTI Act, 2005 (Sections 6 & 7). Verify State rules & fees.",
    actId: "rti-2005",
    heading: "APPLICATION UNDER THE RIGHT TO INFORMATION ACT, 2005",
    toLabel: "The Central / State Public Information Officer",
    subjectPlaceholder: "e.g., Certified copy of road repair work order / status of grievance",
    requestLabel: "Specific information requested (numbered points)",
    buildBody: v => `To,
The Central / State Public Information Officer
${v.authority}

Subject: Application seeking information under the RTI Act, 2005 — ${v.subject}

Sir/Madam,

I am a citizen of India seeking the following information under the Right to Information Act, 2005.

Brief context / reference:
${v.facts}

Information requested:
${v.request}

I am willing to pay the prescribed application fee / copying charges as applicable under the relevant RTI Rules. If any part of this application pertains to another public authority, please transfer it under Section 6(3) of the Act and inform me accordingly.

Please furnish the reply within the statutory period and provide the name and address of the First Appellate Authority.`
  },
  {
    id: "consumer",
    category: "Consumer",
    title: "Consumer Grievance Notice",
    shortDesc: "Formal written grievance to a seller, platform, or service provider regarding a defective product, deficiency in service, or refund delay.",
    lawRef: "Indicative reference: Consumer Protection Act, 2019 (Sections 35, 38, 39).",
    actId: "consumer-2019",
    heading: "CONSUMER GRIEVANCE — WRITTEN COMPLAINT (STARTER DRAFT)",
    toLabel: "The Grievance Officer / Customer Support",
    subjectPlaceholder: "e.g., Refund pending for defective product — Order #[Number]",
    requestLabel: "Specific remedy requested (refund, replacement, compensation)",
    buildBody: v => `To,
The Grievance Officer / Customer Care Head
${v.authority}

Subject: Consumer Grievance regarding ${v.subject}

Dear Sir/Madam,

I am writing to formally lodge a grievance concerning a defective product / deficiency in service.

Transaction details & chronology:
${v.facts}

Resolution requested:
${v.request}

I have preserved copies of the tax invoice, order confirmation, payment receipt, warranty card, and prior correspondence. Please acknowledge this complaint and provide a written resolution within [7 / 15] days, failing which I may approach the National Consumer Helpline (1915) or the appropriate Consumer Disputes Redressal Commission under the Consumer Protection Act, 2019.`
  },
  {
    id: "police",
    category: "Police & Criminal",
    title: "General Police Complaint",
    shortDesc: "Clear chronological written complaint for submission to a Police Station / SHO requesting diary entry and appropriate legal action.",
    lawRef: "Indicative reference: BNSS, 2023 (Section 173 for cognizable offences / FIR).",
    actId: "bnss-2023",
    heading: "WRITTEN POLICE COMPLAINT — STARTER DRAFT",
    toLabel: "The Station House Officer (SHO)",
    subjectPlaceholder: "e.g., Written complaint regarding theft / threat / cheating",
    requestLabel: "Action requested",
    buildBody: v => `To,
The Station House Officer (SHO)
${v.authority}

Subject: Written complaint regarding ${v.subject}

Sir/Madam,

I respectfully submit the following factual statement for your kind attention and appropriate action in accordance with law:

Chronology of facts (date, time, place, persons involved):
${v.facts}

Request:
${v.request}

I am prepared to cooperate with the inquiry/investigation and provide copies of supporting records (while retaining originals). Kindly register my complaint as appropriate under law and provide a signed/stamped acknowledgement or FIR/NCR copy with reference number.`
  },
  {
    id: "cyber",
    category: "Cyber & Banking",
    title: "Cybercrime / Online Fraud Report",
    shortDesc: "Structured incident summary to prepare details before submitting via official cybercrime reporting channels (1930) or Cyber Cell.",
    lawRef: "Indicative reference: IT Act, 2000 & BNS, 2023. Call 1930 immediately for financial fraud.",
    actId: "it-2000",
    heading: "CYBERCRIME / ONLINE FRAUD INCIDENT SUMMARY (DRAFT)",
    toLabel: "The Cyber Crime Police Station / Nodal Officer",
    subjectPlaceholder: "e.g., Unauthorised UPI / phishing transfer of Rs. [Amount]",
    requestLabel: "Relief / investigation requested",
    buildBody: v => `To,
The Officer-in-Charge, Cyber Crime Cell
${v.authority}

Subject: Report regarding online / cyber incident — ${v.subject}

Sir/Madam,

I wish to report the following cyber incident / suspected online fraud:

Incident details (date, time, platform/app, UTR/Transaction IDs, suspect phone/handle/URL):
${v.facts}

Action requested:
${v.request}

NOTE FOR SENDER: Do NOT paste passwords, OTPs, CVVs, or full card numbers. Attach copies of bank statements, SMS alerts, screenshots of chats/links, and the complaint acknowledgement number (if already reported via 1930 / cybercrime portal).`
  },
  {
    id: "banking",
    category: "Cyber & Banking",
    title: "Banking / UPI Grievance",
    shortDesc: "First-level written escalation to a bank's Branch Manager or Principal Nodal Officer for unauthorised debits, failed UPI, or wrong charges.",
    lawRef: "Escalate further to RBI Ombudsman (cms.rbi.org.in) if unresolved within 30 days.",
    actId: "consumer-2019",
    heading: "BANKING / PAYMENT GRIEVANCE — ESCALATION DRAFT",
    toLabel: "The Branch Manager / Grievance Redressal Officer",
    subjectPlaceholder: "e.g., Failed UPI / unauthorised debit — Txn Ref #[ID]",
    requestLabel: "Resolution requested (reversal, charge waiver, written reply)",
    buildBody: v => `To,
The Branch Manager / Principal Nodal Officer
${v.authority}

Subject: Formal banking grievance regarding ${v.subject}

Dear Sir/Madam,

I am an account holder / customer writing regarding the following unresolved transaction or service issue:

Account reference (masked, e.g., ending XXXX) & transaction chronology:
${v.facts}

Resolution requested:
${v.request}

Please treat this as a formal written complaint, share the complaint ticket number, and provide a written response with transaction reconciliation records. If unresolved within 30 days, I reserve my right to escalate the matter under the Reserve Bank — Integrated Ombudsman Scheme.`
  },
  {
    id: "employment",
    category: "Employment",
    title: "Salary / Employment Grievance",
    shortDesc: "Polite formal record requesting unpaid wages, full-and-final settlement, relieving letter, or statutory payslips from an employer.",
    lawRef: "Indicative reference: Code on Wages / applicable State Shops & Establishments Act.",
    actId: "wages-2019",
    heading: "EMPLOYMENT / UNPAID DUES REQUEST — STARTER DRAFT",
    toLabel: "The HR Head / Authorised Signatory",
    subjectPlaceholder: "e.g., Request for pending salary / F&F settlement for [Month/Year]",
    requestLabel: "Specific dues / documents requested",
    buildBody: v => `To,
The Human Resources Department / Authorised Representative
${v.authority}

Subject: Request regarding pending dues / employment records — ${v.subject}

Dear Sir/Madam,

I am writing to formally place on record my request concerning my employment / exit settlement:

Employment details & chronology (role, joining/exit date, pending months):
${v.facts}

Request:
${v.request}

I have fulfilled my handover obligations (or am willing to complete any documented pending formality). Kindly share a written breakup and clear timeline for settlement within [7 / 15] working days.`
  },
  {
    id: "legal-notice-checklist",
    category: "Checklists",
    title: "Checklist: Responding to a Legal Notice",
    shortDesc: "Step-by-step verification checklist before replying to a lawyer's notice — helps avoid impulsive mistakes or missed deadlines.",
    lawRef: "Educational checklist only; consult a qualified advocate for case-specific replies.",
    actId: "contract-1872",
    isChecklist: true,
    items: [
      "Note the exact date you received the notice and keep the original envelope / email header.",
      "Check the stated deadline (commonly 15 or 30 days) — do not ignore statutory notices (e.g. cheque bounce / recovery).",
      "Verify the sender's identity, advocate details, and whether the claim names the correct person/entity.",
      "Gather all underlying agreements, invoices, bank transfers, emails, and WhatsApp messages in date order.",
      "Do NOT send angry emotional replies or admit disputed facts over phone/messages.",
      "Check whether the claim involves limitation-period issues, jurisdiction, or arbitration clauses.",
      "Consult a qualified advocate (or DLSA/NALSA if eligible for free legal aid) before dispatching a formal reply."
    ]
  },
  {
    id: "rental-checklist",
    category: "Property & Rent",
    title: "Checklist: Before Signing a Rental Agreement",
    shortDesc: "Practical clause-by-clause review checklist for tenants and landlords across India (subject to applicable State Rent/Tenancy laws).",
    lawRef: "Check State-specific Rent Control / Tenancy Acts (e.g. UP, Punjab, Maharashtra, Haryana).",
    actId: "tp-1882",
    isChecklist: true,
    items: [
      "Verify landlord's ownership proof (registered deed / latest property tax or electricity bill) and government ID.",
      "Confirm monthly rent, due date, payment mode (prefer bank transfer / UPI with receipt), and annual escalation %.",
      "Check security deposit amount, permissible deductions, and exact refund timeline after handing over keys.",
      "Review lock-in period and notice period (confirm both landlord and tenant obligations are clearly balanced).",
      "List who pays society maintenance, electricity, water, and major vs minor structural repairs.",
      "Attach an inventory sheet (furniture, appliances, meter readings, dated condition photos).",
      "Verify whether registration / e-stamping is required in your State (leases exceeding 11/12 months typically require registration)."
    ]
  }
];
