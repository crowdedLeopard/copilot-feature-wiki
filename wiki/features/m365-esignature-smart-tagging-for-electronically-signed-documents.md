---
title: "Microsoft 365 eSignature: automatic 'Signed' tags and signature columns for e-signed files in SharePoint"
slug: "m365-esignature-smart-tagging-for-electronically-signed-documents"
roadmapId: 500873
topic: "modern-work"
products: ["Microsoft 365"]
summary: "In tenants with eSignature enabled, SharePoint is planned to tag e-signed files as 'Signed', including existing ones, and offer two optional library columns. No setting is documented; check flows and tell library owners."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "consumption"
  notes: "The roadmap ties the feature to eSignature, which needs an Azure subscription linked to pay-as-you-go billing and is billed per signature request ($2.00 USD per request). No separate charge for tagging is published."
audiences: ["m365-admin","service-owner","compliance","end-user"]
tags: ["esignature","sharepoint","pay-as-you-go","auditing"]
sources:
  - title: "Microsoft 365 Roadmap item 500873"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500873"
    kind: "roadmap"
  - title: "Overview of eSignature"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-overview"
    kind: "learn"
  - title: "Set up eSignature"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup"
    kind: "learn"
  - title: "Pay-as-you-go pricing for document processing for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["auditing"]
controls:
  - governs: "Whether eSignature, which the roadmap says this feature requires, is available in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > eSignature > Let people in your organization use eSignature"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup"
    api: null
    note: "SharePoint Administrator or Global Administrator. Governs eSignature; Microsoft has not said whether turning it off stops the tagging."
  - governs: "Which sites eSignature can be used on"
    scope: "site"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > eSignature > Where can eSignature be used?"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup"
    api: null
    note: "All sites or Selected sites (up to 100). Not stated whether tagging follows this scope."
  - governs: "Which signature providers users can send requests through"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > eSignature > Which signature providers can be used?"
      docs: "https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup"
    api: null
    note: "Governs sending requests, not which signed files are tagged."
  - governs: "Switch for automatic 'Signed' tagging and the retroactive update of existing files"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this feature is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-01-15T00:15:15"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned automatic 'Signed' tagging and two optional signature columns for e-signed files in eSignature-enabled tenants."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 62
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fd0038c04bf923bb6f94de7aad268405"
---

## What's changing

Microsoft plans to have SharePoint recognise documents that have been electronically signed and tag them as 'Signed' when they are uploaded. The roadmap item states that this also applies retroactively: existing e-signed files will be updated with the tag. Microsoft is also introducing two optional metadata columns for document libraries: **Electronically Signed**, which indicates whether a document has been eSigned, and **Signature Provider**, which shows the service used for the eSignature. The roadmap describes the feature as available exclusively to tenants with eSignature enabled.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. The service it builds on is documented: eSignature lets users send signature requests from PDF and Word documents in SharePoint, and it integrates with Adobe Acrobat Sign and Docusign eSignature, saving a copy of the fully signed document back to SharePoint. Learn also notes that from September 2025, rolling out through November 2025, signed documents are saved back to the original folder rather than a separate *Apps\Signed documents\Provider* folder.

The roadmap item is **In development**, targeted for **December CY2026**, with a release phase of General Availability, on the Web, in Worldwide (Standard Multi-Tenant). No Message center post about it was supplied.

## Why it matters

Because signed copies now land in the same folder as the originals, a tag and a column that mark which file is the executed version are useful to contract, HR and records teams who build views or processes on signed documents. The roadmap wording is that tagging happens automatically, on upload and for existing files, in every tenant that has eSignature enabled; it describes the two columns as optional, and Microsoft has not said whether they appear in libraries without someone adding them.

The part to plan for is the retroactive update. Microsoft has not said whether writing the tag to existing files changes their Modified date, creates a new version or counts as an edit for flows that run when a file changes. Confirm this before the change reaches libraries where automation reacts to file updates.

## Risk assessment

**Data exposure**
- The tag and the Signature Provider column show whether a file was signed and with which service. The roadmap describes no new access to content; confirm who can see the columns before relying on them in libraries that hold confidential agreements.

**Security & identity**
- No change described: the roadmap item covers tagging only, not signing, sharing or guest access.

**Autonomy & actions**
- The service writes metadata to existing e-signed files without a user acting, according to the roadmap. Microsoft has not said whether this updates versions or modification dates, so flows triggered on file changes may need checking. No switch for the tagging is documented.

**Change & support**
- Users may ask why files show 'Signed', and records teams may want to rely on the tag. Microsoft has not said whether files signed outside eSignature and then uploaded are detected, so the tag should not yet be treated as a complete register of signed documents.

## Cost and licensing

- **Licence.** The roadmap ties the feature to tenants with eSignature enabled. The [eSignature overview](https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-overview) states that before you can use eSignature you must link your Azure subscription to pay-as-you-go billing, and that billing is based on the type and number of transactions.
- **Meter.** The [pay-as-you-go pricing page](https://learn.microsoft.com/microsoft-365/documentprocessing/syntex-pay-as-you-go-services) counts the number of electronic signature requests created, with up to 10 recipients in each request, at $2.00 (USD) per request, billed to the linked Azure subscription. The [Set up eSignature](https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup) page states that you aren't charged for using other signature providers.
- **Tagging.** The pricing page publishes no separate meter or charge for tagging signed files or for the two columns at the time of writing (December 2026).
- **Indirect costs.** Admin time to check flows on affected libraries, and library owners' time to add the columns and build views.

## Scope

- **Tenants:** those with eSignature enabled, according to the roadmap item.
- **Who configures eSignature:** the Set up eSignature page requires a SharePoint Administrator or Global Administrator.
- **Sites:** eSignature can be set for **All sites** or **Selected sites (up to 100)**. Microsoft has not said whether tagging follows that scope.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists. Learn states eSignature is available worldwide (excluding Indonesia) via the Microsoft 365 public cloud, and in the home geo only for multi-geo tenants.
- **Platform:** Web.
- **Rollout:** In development, targeted for December CY2026; no rollout window has been published.

## Governance guidance

### Before rollout
- Check whether eSignature is turned on, and which sites and signature providers it allows, in the Microsoft 365 admin center under Pay-as-you-go services (SharePoint Administrator or Global Administrator).
- List Power Automate flows that run when files change in libraries holding signed agreements, and confirm with Microsoft how the retroactive tagging updates existing files.
- Tell owners of contract, HR and procurement libraries that the Electronically Signed and Signature Provider columns are coming and that they are optional.

### At rollout
- Add the two columns to a test library and compare the tags on files signed through eSignature, Adobe Acrobat Sign and Docusign eSignature.
- Upload a file signed outside eSignature and check whether it is tagged before records teams rely on the tag.

### After rollout
- Build library views filtered on the Electronically Signed column for teams that track executed agreements.
- Watch Message center for a post on roadmap item 500873 giving the rollout window and any setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether eSignature, which the roadmap says this feature requires, is available in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or Global Administrator. Governs eSignature; Microsoft has not said whether turning it off stops the tagging.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Document &amp; image services › eSignature › Let people in your organization use eSignature <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which sites eSignature can be used on</strong><br><small>Site</small><br><small class="controls__note">All sites or Selected sites (up to 100). Not stated whether tagging follows this scope.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Document &amp; image services › eSignature › Where can eSignature be used? <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which signature providers users can send requests through</strong><br><small>Tenant</small><br><small class="controls__note">Governs sending requests, not which signed files are tagged.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Pay-as-you-go services › Settings › Document &amp; image services › eSignature › Which signature providers can be used? <a href="https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch for automatic 'Signed' tagging and the retroactive update of existing files</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this feature is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The roadmap ties this feature to eSignature being enabled, so the eSignature settings are the nearest documented controls. They govern eSignature itself; Microsoft has not said whether clearing **Let people in your organization use eSignature** or narrowing the site list stops or limits the tagging. The SharePoint Online `Set-SPOTenant` reference lists site-scope parameters for other document processing services but none for eSignature at the time of writing (December 2026). eSignature activities are logged in the Purview Audit log and can be found by searching for eSignature* in the **Activities - operation names** field; the activities Learn lists cover requests and documents, and none is a tagging activity.

## Open questions

- Does the tagging, including the retroactive update, start automatically in every eSignature-enabled tenant, and will there be a tenant or library switch? Watch Message center and the Set up eSignature page.
- Does writing the tag to existing files change their Modified date, create a version or trigger flows that run on file changes?
- Are documents signed outside eSignature and then uploaded detected and tagged, and which providers can appear in the Signature Provider column?
- Does tagging follow the eSignature **Selected sites (up to 100)** scope, or apply across all sites?
- Is any tagging activity billed against the eSignature meter or written to the audit log?

<!-- rationale
risk: Low. The roadmap describes metadata added to files that already sit in SharePoint; the open point is how the retroactive update touches existing files, which Microsoft has not described.
cost: Low. No charge for the tagging is published; eSignature itself already bills $2.00 (USD) per signature request through pay-as-you-go, so the known cost is admin and library-owner time.
impact: Medium. People who handle signed agreements in eSignature-enabled tenants see the tags and can add the columns; other users are not described as affected.
-->

<!-- verifier-findings (2026-12-20, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: eSignature lets users send signature requests from Word documents stored in SharePoint. | Found: The document is stored in a SharePoint site that is enabled for eSignature. ... Open a document from a eSignature enabled site in Word (Desktop). | Fix: Cite https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-create-request-word for the Word background and clarify the existing sentence to say 'eSignature lets users send requests from PDFs in SharePoint and from Word documents stored in SharePoint using Word (Desktop)'. | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-create-request-word
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed site-scope path reaches Where can eSignature be used? on the eSignature panel through the documented Microsoft 365 admin center navigation. | Found: On the eSignature panel, in the Where can eSignature be used? section, select All sites or Selected sites (up to 100). | Fix: Extend controls[1].ui.path and its rendered table entry to 'Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > eSignature > Where can eSignature be used? > All sites or Selected sites (up to 100)' as documented at https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup. | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The printed provider path reaches Which signature providers can be used? on the eSignature panel through the documented Microsoft 365 admin center navigation. | Found: On the eSignature panel, in the Which signature providers can be used? section, select the providers you want to use. You can choose 1 provider, all providers or a combination of providers. | Fix: Extend controls[2].ui.path and its rendered table entry to 'Settings > Org settings > Pay-as-you-go services > Settings > Document & image services > eSignature > Which signature providers can be used? > providers', using 'providers' as the selection placeholder, as documented at https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup. | Source: https://learn.microsoft.com/microsoft-365/documentprocessing/esignature-setup
-->
