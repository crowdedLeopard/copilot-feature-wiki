---
title: "Universal Print: scan on multifunction printers with an email when the scan is ready"
slug: "universal-print-scan-with-universal-print"
roadmapId: 519572
topic: "modern-work"
products: ["Universal Print"]
summary: "Microsoft plans scanning through Universal Print: users scan on their multifunction printer and get an email when the scan is ready to download. Preview targeted December CY2026; no scanning control or default is documented yet."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "June CY2027"
previewDate: "December CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Universal Print Get access page states that all Universal Print features are included with every eligible licence (for example Microsoft 365 E3, E5, F3, Business Premium or Universal Print standalone). Nothing specific to scanning is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["universal-print","data-residency","notifications","microsoft-graph","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Universal Print: Scan with Universal Print"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=519572"
    kind: "roadmap"
  - title: "What's new in Universal Print"
    url: "https://learn.microsoft.com/universal-print/whats-new"
    kind: "learn"
  - title: "Get access to Universal Print"
    url: "https://learn.microsoft.com/universal-print/get-access-to-universal-print"
    kind: "learn"
  - title: "Data handling in Universal Print"
    url: "https://learn.microsoft.com/universal-print/data-handling"
    kind: "learn"
  - title: "Configure tenant-wide settings using Azure Portal"
    url: "https://learn.microsoft.com/universal-print/reference/portal/settings"
    kind: "learn"
  - title: "Partner Integrations"
    url: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-partner-integrations"
    kind: "learn"
  - title: "Use the Universal Print API"
    url: "https://learn.microsoft.com/graph/api/resources/print-overview?view=graph-rest-beta"
    kind: "learn"
  - title: "Which users and groups can use a printer share (print access today) (Azure portal)"
    url: "https://learn.microsoft.com/universal-print/reference/portal/share-printers"
    kind: "learn"
  - title: "Which users and groups can use a printer share (print access today) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["universal-print-universal-print-portal","universal-print-audit-logging","universal-print-logs-and-alerts","universal-print-badge-api","data-residency"]
controls:
  - governs: "Whether users can scan through Universal Print"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting or API for Universal Print scanning at the time of writing (December 2026)."
  - governs: "Which users and groups can use a printer share (print access today)"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Universal Print > Printer Shares > printer share > Access control > Allow access to everyone in my organization"
      docs: "https://learn.microsoft.com/universal-print/reference/portal/share-printers"
    api:
      kind: "graph"
      call: "PATCH /v1.0/print/shares/{printerShareId}"
      docs: "https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0"
    note: "The request body sets allowAllUsers. Governs printing to the share; Microsoft has not said whether it governs scanning."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-05-07T23:15:02"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned scanning through Universal Print with email notification; preview targeted December CY2026, general availability June CY2027."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 46
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "a621eed68071bb9bc131f303ab924c83"
---

## What's changing

Microsoft plans to let users scan documents on the scanning-capable multifunction printers they already use, through Universal Print (Microsoft's cloud print service), and to email them when the scan is ready to download. Microsoft Learn describes this feature in one changelog line only, so what follows about its behaviour is the roadmap's description.

The roadmap item states that a user can scan "using my regular scanning capable multi-functional-printer" and "will get an email notification that my scan is ready to download". Microsoft Learn does not yet document where a scan is held, who receives the email, how long the download stays available or which printers qualify. The March 2026 entry on the Universal Print What's new page announces "Cloud scanning": serverless scan support "allowing organizations to scan documents directly through the cloud without additional on-premises scan servers".

The roadmap item is In development, with preview targeted for December CY2026 and general availability targeted for June CY2027. The two Microsoft sources give different preview timings: the What's new entry says private preview is planned for summer 2026, and the roadmap's preview target is December CY2026.

## Why it matters

Scanning through Universal Print would put paper documents (contracts, HR forms, identity documents) into Microsoft's cloud and announce them by email. For a service owner that is a new place where sensitive scans wait for download, a new email users must learn to trust, and a route alongside whatever scan-to-email or scan-to-folder setup the organisation runs today. The benefit Microsoft names is scanning without on-premises scan servers.

Microsoft has not stated what happens on arrival: whether scanning becomes available to everyone who can reach a printer share, or needs an administrator to switch it on. No source says existing printing behaviour changes. The decision now is whether to pilot scanning during the preview, on which printers and for which documents.

## Risk assessment

**Data exposure**
- Scanned documents become cloud content waiting for download, and Microsoft Learn does not yet say where or for how long. If scans are held in Universal Print, the Data handling page states that Universal Print stores all customer data in the geography the tenant was created in, encrypted at rest and in transit.
- The notification email points a user to a download. Confirm who can open that download, and whether a forwarded email gives others access, before piloting with sensitive documents.

**Security & identity**
- Universal Print access is granted per printer share, to named users and groups or to everyone in the organisation. Microsoft has not said whether scanning follows the same share permissions, so treat the share's Access control setting as a print control until it does.
- An email that links to a download is a pattern phishing imitates. Show users the genuine message once Microsoft publishes it.

**Autonomy & actions**
- No change: the roadmap describes a scan a user starts at the printer; nothing acts without a person.

**Change & support**
- Organisations already using a vendor scan route may run two side by side: the Universal Print Partner integrations page, for example, lists Canon devices that provide "scan to myself while using Universal Print". Decide which route users are told to use.

## Cost and licensing

**Licence.** The Universal Print Get access page states that "All Universal Print features are included with every eligible license", and that end users and IT administrators need one of the eligible licences to print and manage printing. The commercial list is Microsoft 365 Enterprise E3, E5, F3; Windows 10/11 Enterprise E3, E5; Microsoft 365 Business Premium; and Universal Print (standalone). Education and government lists are on the same page. Nothing specific to scanning is published.

**Meter.** Universal Print measures usage by print jobs, drawn from a tenant-wide monthly pool that each eligible licence adds to. If the organisation exceeds its included volume, users can continue to print, the IT administrator of record receives an alert, and further licences or add-ons must be bought to remain in compliance. Whether a scan counts as a job against that pool is not yet published.

**Indirect costs.** Admin time to run a pilot on chosen printers, communication to users about the notification email, and any work to retire existing scan servers.

## Scope

- **Users and licences:** users with a Universal Print eligible licence (Get access page); whether scanning needs anything further is not yet published.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.
- **Platforms:** the record lists Desktop, Mac and Web.
- **Release phase:** Preview and General Availability, per the record.
- **Prerequisites:** a scanning-capable multifunction printer, in the roadmap's words. Which printer models qualify is not yet documented.

## Governance guidance

### Before rollout
- List the multifunction printers registered in Universal Print that people scan on today, and the scan route each one uses now.
- Check which printer shares have Allow access to everyone in my organization turned on (Azure portal > Universal Print > Printer Shares > printer share > Access control), so you know who could reach those printers if scanning follows share access.
- Decide which kinds of document stay off a cloud scan route until Microsoft documents where scans are held and for how long.

### At rollout
- Pilot scanning on one or two printer shares with a named group when the preview reaches your tenant.
- Brief pilot users on what the ready-to-download email looks like and who sends it, once Microsoft publishes it.

### After rollout
- Watch Message center and the Universal Print What's new page for the scanning documentation, its default, controls and licensing.
- Revisit printer share access lists once Microsoft states whether they govern scanning.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can scan through Universal Print</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting or API for Universal Print scanning at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use a printer share (print access today)</strong><br><small class="controls__note">The request body sets allowAllUsers. Governs printing to the share; Microsoft has not said whether it governs scanning.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Universal Print › Printer Shares › printer share › Access control › Allow access to everyone in my organization <a href="https://learn.microsoft.com/universal-print/reference/portal/share-printers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/print/shares/{printerShareId}</code> <a href="https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide setting and no Microsoft Graph operation for Universal Print scanning at the time of writing (December 2026). The tenant-wide Settings page covers macOS support and document conversion, and the Universal Print API overview covers printers, shares, print jobs, pull printing and usage reports.

The printer share row is today's control over who can print to a share; Microsoft has not said whether it will also decide who can scan. Turning on Allow access to everyone in my organization overrides the individual users and groups listed on the share. The Graph update call needs the delegated PrinterShare.ReadWrite.All permission; the reference lists application permissions as not supported.

## Open questions

- Is scanning on by default for users who can reach a printer share, or does an administrator enable it per tenant or per printer? Watch Message center and the Universal Print documentation.
- Where are scans held before download, for how long, and does the residency statement on the Universal Print Data handling page cover them?
- Does a scan count as a job against the tenant's monthly print-job pool?
- Which printers can scan through Universal Print: Universal Print ready models only, or also printers registered through the Universal Print connector?
- Who receives the notification email, and can anyone it is forwarded to open the download?

<!-- rationale
risk: Medium. Scans become cloud content announced by email, and Microsoft Learn documents neither a default nor a control for scanning yet; Universal Print's residency and encryption statements cover its stored data generally.
cost: Low. The Get access page states all Universal Print features are included with every eligible licence; whether a scan draws on the monthly print-job pool is not yet published, so the known cost is pilot and admin time.
impact: Medium. Users who scan on office multifunction printers would notice a new scan route and a ready-to-download email; Microsoft has not stated whether it reaches them without admin action.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure and Security & identity / behaviour: The scanning notification email contains a link pointing the user to the download. | Found: Searched: 'Universal Print scan email download'. Read the roadmap and What's new and search results. The roadmap promises notification that a scan is ready to download, not a link in that email. | Fix: Replace 'The notification email points a user to a download' with 'The roadmap promises an email notification when the scan is ready to download'. Replace 'An email that links to a download is a pattern phishing imitates' with 'Treat the planned notification email as a phishing-awareness topic'. Keep the existing advice to confirm download access.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing in the scanning feature acts without a person. | Found: Searched: 'Universal Print cloud scanning automatic user'. Read the roadmap and What's new and search results. A person scanning is described, but no source establishes the blanket assurance that nothing acts without a person. | Fix: Replace the bullet with 'The roadmap describes a user scanning documents at a multifunction printer.'
- [contradicted, blocker] Cost and licensing: Meter / cost: Each eligible licence adds print jobs to the tenant's monthly pool. | Found: Only paid student licenses contribute print jobs to the pool. Licenses provided through the Student Use Benefit program do not contribute additional print jobs to the pool. | Fix: Replace the first Meter sentence with 'Universal Print measures usage by print jobs, drawn from a tenant-wide monthly pool.' This removes the unqualified assertion that every eligible licence contributes volume. | Source: https://learn.microsoft.com/universal-print/get-access-to-universal-print
-->
