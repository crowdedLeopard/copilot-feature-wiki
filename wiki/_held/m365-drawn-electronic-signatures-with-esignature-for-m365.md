---
title: "eSignature for Microsoft 365: signers can draw their signature as well as type it"
slug: "m365-drawn-electronic-signatures-with-esignature-for-m365"
roadmapId: 548670
topic: "modern-work"
products: ["Microsoft 365","SharePoint","Word"]
summary: "People signing eSignature requests can draw their signature with a stylus, touch or mouse instead of typing it. No admin switch for the signature method is documented; tell signers and check the option fits your signing policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "consumption"
  notes: "eSignature needs an Azure subscription linked to pay-as-you-go billing and is billed at $2.00 per request created, with up to 10 recipients per request. Microsoft publishes no separate licence or charge for drawn signatures."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["esignature","sharepoint","word","pay-as-you-go","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 548670"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=548670"
    kind: "roadmap"
  - title: "Review and sign a signature request in eSignature"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-review-sign-requests"
    kind: "learn"
  - title: "Overview of eSignature"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-overview"
    kind: "learn"
  - title: "Set up eSignature"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup"
    kind: "learn"
  - title: "Pay-as-you-go pricing for document processing for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services"
    kind: "learn"
  - title: "Create a signature request from Word"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-create-request-word"
    kind: "learn"
  - title: "Audit records of eSignature activity, including signing (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Audit records of eSignature activity, including signing (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchange/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["sharepoint-esignature-for-m365-recipient-groups","m365-esignature-smart-tagging-for-electronically-signed-documents","auditing"]
controls:
  - governs: "Whether people in the organisation can use eSignature at all"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > eSignature > Let people in your organization use eSignature"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup"
    api: null
    note: "SharePoint Administrator or Global Administrator. Turns the whole service on or off; it is not a switch for drawn signatures."
  - governs: "Which SharePoint sites can use eSignature"
    scope: "site"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > eSignature > Where can eSignature be used? > All sites or Selected sites (up to 100)"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup"
    api: null
    note: "Choose All sites or Selected sites (up to 100), by picking sites or uploading a CSV."
  - governs: "Which signature methods (typed or drawn) signers may use"
    scope: "tenant"
    ui: null
    api: null
    note: "Not yet documented on either surface; the signing guide presents typing and drawing as the signer's choice."
  - governs: "Audit records of eSignature activity, including signing"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -Operations <operation names>"
      docs: "https://learn.microsoft.com/powershell/module/exchange/search-unifiedauditlog"
    note: "Audit Logs or View-Only Audit Logs role; run the cmdlet in Exchange Online PowerShell. Search for eSignature* in Activities - operation names."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-29T22:30:02"
changes:
  - date: "2026-12-11"
    note: "First briefing: drawn signatures in eSignature for Microsoft 365, launched with a March CY2026 target, with the existing eSignature controls and meter."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 54 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "4eb40a89ea33cd8578fbb1fdc321cdbb"
---

## What's changing

Signers of eSignature for Microsoft 365 requests can now draw their signature on the PDF with a stylus, touch or mouse, as well as type it. The roadmap item describes drawing as an addition to the existing typed signature option.

Microsoft Learn's signing guide ([Review and sign a signature request in eSignature](https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-review-sign-requests)) now reads "To add your signature, type or draw your name", and says a signer who draws can choose a different ink colour before drawing. Signing happens in a document viewer that opens in a new browser tab after the signer agrees to the eSignature terms and conditions. Requests started from Word are signed the same way: recipients get a link to sign a PDF copy of the Word document.

The roadmap item is **Launched**, with a target of March CY2026, for General Availability on the Web in the Worldwide (Standard Multi-Tenant) cloud. Products listed are Microsoft 365, SharePoint and Word.

## Why it matters

The choice between typing and drawing belongs to each signer: the signing guide presents both on the same screen, and Microsoft Learn documents no admin setting that offers or withholds either. In any tenant where eSignature is already turned on, signers will see the draw option without an administrator doing anything. Where eSignature is not turned on, nothing reaches users, because the service itself needs an administrator to set it up first.

The practical questions are legal and procedural rather than technical. Microsoft states that the eSignature service uses simple electronic signatures as defined under applicable law, including the eIDAS Regulation, and that has not changed with drawing. Teams that have written signing procedures, templates or guidance around a typed signature, or that receive signed PDFs from other organisations, should expect drawn signatures to start appearing and decide whether their guidance needs updating.

## Risk assessment

**Data exposure**
- No change: drawing is an input method on the existing signing screen. Who can open the document is still decided by the sharing link eSignature creates and by guest access for external recipients.

**Security & identity**
- No change to how signers reach the document: external recipients still come in as guests through Microsoft Entra ID, and Conditional Access can still block an external signer, as the Set up eSignature page describes.
- After everyone signs, eSignature appends an audit trail to the signed PDF and digitally signs it with a Microsoft certificate; a drawn signature goes through the same step.

**Autonomy & actions**
- No change: nothing acts on its own; each signer chooses to type or draw and then submits.

**Change & support**
- Signers may ask which method to use, or whether a drawn signature carries more weight. Microsoft describes the service as using simple electronic signatures either way; any stricter internal rule has to be communicated, because no setting enforces one (see the controls table).

## Cost and licensing

- **Licence and meter.** eSignature is a pay-as-you-go service. The [Overview of eSignature](https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-overview) says an Azure subscription must first be linked to pay-as-you-go billing, and the [pay-as-you-go pricing page](https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services) bills eSignature at **$2.00/request**, counting "the number of electronic signature requests created", with up to 10 recipients in each request. Charges appear on the Azure subscription named when pay-as-you-go billing was set up.
- **Signers.** The signing guide says a recipient doesn't need a SharePoint licence or a Microsoft account to sign.
- **This feature.** Because the meter counts requests created, the choice of typed or drawn signature is not what is billed. Microsoft publishes no separate licence or charge for drawn signatures.
- **Indirect cost.** Updating signing guidance and answering signer questions.

## Scope

- **Who sees it:** recipients signing a request sent with the eSignature service, internal or external. Requests sent through Adobe Acrobat Sign or Docusign go through those providers, which Learn says facilitate the signing process.
- **Where:** the eSignature document viewer in the browser (the roadmap lists Web), for PDFs in SharePoint and for PDF copies of Word documents.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record. Learn says the eSignature service is available worldwide excluding Indonesia, and only in the home geo for multi-geo tenants.
- **Prerequisite:** eSignature must be set up in the Microsoft 365 admin center by a SharePoint Administrator or Global Administrator, with pay-as-you-go billing linked.

## Governance guidance

### Before rollout
- Check whether eSignature is turned on (Microsoft 365 admin center > Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > eSignature); if it is off, this change does not reach anyone.
- Review which sites are allowed under **Where can eSignature be used?**, since those are the libraries where drawn signatures will be added to documents.
- Ask legal or compliance whether drawn signatures are acceptable for the agreements your organisation sends, bearing in mind that Microsoft describes the service as using simple electronic signatures.

### At rollout
- Tell frequent senders and signers that the signing screen offers both typing and drawing, and say which your organisation prefers if it has a view.
- Update any internal signing instructions or screenshots that show only the typed option.

### After rollout
- Search the Purview audit log for **eSignature\*** operations to follow requests and signing activity in the libraries that use the service.
- Watch the Set up eSignature page and Message center for a setting that restricts the signature method, which Microsoft Learn does not document today.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether people in the organisation can use eSignature at all</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or Global Administrator. Turns the whole service on or off; it is not a switch for drawn signatures.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Document &amp; image services › eSignature › Let people in your organization use eSignature <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites can use eSignature</strong><br><small>Site</small><br><small class="controls__note">Choose All sites or Selected sites (up to 100), by picking sites or uploading a CSV.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Document &amp; image services › eSignature › Where can eSignature be used? › All sites or Selected sites (up to 100) <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which signature methods (typed or drawn) signers may use</strong><br><small>Tenant</small><br><small class="controls__note">Not yet documented on either surface; the signing guide presents typing and drawing as the signer's choice.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit records of eSignature activity, including signing</strong><br><small>Tenant</small><br><small class="controls__note">Audit Logs or View-Only Audit Logs role; run the cmdlet in Exchange Online PowerShell. Search for eSignature* in Activities - operation names.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -Operations &lt;operation names&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchange/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The eSignature settings in the Microsoft 365 admin center need the SharePoint Administrator or Global Administrator role. They govern the eSignature service as a whole: turning eSignature off or limiting it to selected sites removes drawn and typed signing alike. Microsoft Learn documents no admin setting that chooses between typed and drawn signatures at the time of writing (December 2026), and no PowerShell or Microsoft Graph equivalent for the eSignature settings panel. The overview's list of logged activities includes "Document was signed by the recipient" and names no separate activity for the signature method. Searching the audit log needs the Audit Logs or View-Only Audit Logs role.

## Open questions

- Will Microsoft add a setting to limit signers to typed signatures, or to drawn ones, for organisations with a house rule? Watch the [Set up eSignature](https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup) page.
- Do the audit log record or the audit trail appended to the signed PDF show whether a signature was typed or drawn?
- Is a drawn signature kept for reuse in later requests, or captured afresh each time? The signing guide does not say.
- Does drawing behave the same on every browser and device a guest signer might use, including phones? Watch the signing guide and Message center.

<!-- rationale
risk: Low. Drawing is a second way for a signer to add their signature on the existing eSignature signing screen, inside requests that the existing eSignature settings already govern.
cost: Low. The eSignature meter ($2.00 per request) counts signature requests created, not how each recipient signs, so the cost of this change is telling senders and signers about it.
impact: Medium. Everyone who signs an eSignature request from your tenant, inside or outside the organisation, sees the new option on the signing screen; nobody else notices.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Change & support / applicability: No setting enforces a stricter internal rule about whether signers type or draw. | Found: Searched: 'eSignature admin setting restrict drawn signatures typed only signature method', '"eSignature" "draw" "admin"', Graph 'eSignature' settings; opened esignature-setup and esignature-review-sign-requests, searched Set-SPOTenant. Silence does not establish that no setting exists. | Fix: Replace 'any stricter internal rule has to be communicated, because no setting enforces one (see the controls table)' with 'communicate any stricter internal rule; Microsoft Learn does not document a setting that restricts signers to typing or drawing (see the controls table)'.
-->
