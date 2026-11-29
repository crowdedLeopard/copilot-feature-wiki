---
title: "Universal Print: badge-to-user mapping and a Badge API for releasing print jobs at the printer"
slug: "universal-print-badge-api"
roadmapId: 561921
topic: "modern-work"
products: ["Universal Print"]
summary: "Microsoft plans a Universal Print model in which admins map employee badges (card or NFC) to user identities so users release held jobs with a tap. Preview is targeted for March CY2027; nothing to configure yet."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Developer","Web"]
targetDate: "June CY2027"
previewDate: "March CY2027"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Users and IT administrators need a Universal Print eligible licence (for example Microsoft 365 E3, E5, F3, Business Premium, Windows 10/11 Enterprise E3, E5, or Universal Print standalone). Nothing licensing-specific to the badge mapping or Badge API is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["universal-print","authentication","identity","microsoft-graph","admin-controls","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 561921"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561921"
    kind: "roadmap"
  - title: "What's new in Universal Print"
    url: "https://learn.microsoft.com/universal-print/whats-new"
    kind: "learn"
  - title: "Using Badge Release for Universal Print Anywhere"
    url: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-badge-release-integration"
    kind: "learn"
  - title: "Job Release Settings for Universal Print anywhere and Secure Release"
    url: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-configure-job-release-settings"
    kind: "learn"
  - title: "Share printers using Azure Portal"
    url: "https://learn.microsoft.com/universal-print/reference/portal/share-printers"
    kind: "learn"
  - title: "Integrating Partner Cloud Pull Print Solutions with Universal Print Anywhere"
    url: "https://learn.microsoft.com/universal-print/hardware/universal-print-anywhere-partner-cloud-integration-guide"
    kind: "learn"
  - title: "Universal Print Anywhere OEM Badge Release Integration"
    url: "https://learn.microsoft.com/universal-print/hardware/universal-print-oem-badge-release"
    kind: "learn"
  - title: "Get access to Universal Print"
    url: "https://learn.microsoft.com/universal-print/get-access-to-universal-print"
    kind: "learn"
  - title: "Universal Print Administrator Roles"
    url: "https://learn.microsoft.com/universal-print/administrator-roles"
    kind: "learn"
  - title: "Use the Universal Print API"
    url: "https://learn.microsoft.com/graph/api/resources/print-overview?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether print jobs sent to a printer share are held until the user releases them at the printer (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["universal-print-audit-logging","authentication","licensing"]
controls:
  - governs: "Whether print jobs sent to a printer share are held until the user releases them at the printer"
    scope: "other"
    ui:
      surface: "Universal Print portal"
      path: "Printer shares > printer share > Enable holding jobs until secure release"
      docs: "https://learn.microsoft.com/universal-print/fundamentals/universal-print-configure-job-release-settings"
    api:
      kind: "graph"
      call: "PATCH /v1.0/print/shares/{printerShareId}"
      docs: "https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0"
    note: "Set per printer share. The request body sets holdJobsForSecureRelease. Delegated PrinterShare.ReadWrite.All permission; application permissions not supported."
  - governs: "Tenant-managed mapping of badge credentials to user identities"
    scope: "tenant"
    ui: null
    api: null
    note: "Planned. The roadmap item and the Universal Print what's new page describe admin-managed badge-to-UPN mapping and a new API; neither surface is documented yet."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-06-30T22:57:58"
changes:
  - date: "2026-11-29"
    note: "New briefing on the planned Universal Print badge-to-user mapping and Badge API, with today's secure release controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 69 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 61
  unconfirmed: 4
  contradicted: 4
  attempts: 1
  hash: "43346e909bfd4cc32f11c1f1fda6e8df"
---

## What's changing

Microsoft plans to let Universal Print administrators map employee badge credentials (card or NFC) to user identities, so that a user can release their held print jobs at a compatible printer with a tap and no app, PIN or sign-in at the device. The roadmap item describes this as a standardised, cloud-based identity mapping model integrated with Microsoft 365 that enhances the badge-based release that exists today. Microsoft Learn does not describe the feature yet, so what follows about its behaviour is the roadmap's description and a one-line entry in the Universal Print what's new page: "Centralized badge‑to‑UPN mapping managed by tenant admins in Universal Print, plus a new API enabling badge‑based user resolution at the printer."

Today, badge release in Universal Print anywhere (pull printing) comes from printer manufacturers. The partner integration guide says the partner's cloud solution "is responsible for mapping the user's authentication credential (badge ID, PIN, etc.) to their Azure AD User Principal Name (UPN)". The planned change moves that mapping into Universal Print itself, under tenant admins. Microsoft has not stated what happens on arrival, how mappings are created or imported, or how existing manufacturer mappings carry over.

The roadmap item is **In development**, with preview targeted for **March CY2027** and general availability for **June CY2027**, on the Developer and Web platforms. The what's new entry gives a different, earlier milestone ("Engineering preview Summer 2026"); the roadmap record is the later statement of the public preview target.

## Why it matters

The mapping table becomes an identity store: whoever holds a mapped badge can pull every job held for that user on any printer that resolves badges through it. Because the roadmap promises release with no PIN or sign-in at the device, the badge is a single factor, and the security of held printouts rests on how quickly a lost badge's mapping is removed and on who can edit mappings. Expect the badge lifecycle (issue, replace, revoke) to need a link to Universal Print that does not exist when a manufacturer holds the mapping.

Microsoft has not stated what happens on arrival, and no source says existing secure release behaviour will change. The feature also only matters where printer shares hold jobs for secure release, which is a per-share setting that is off by default.

## Risk assessment

**Data exposure**
- Held jobs are released to whoever presents a mapped badge; the roadmap describes no PIN or sign-in at the device, so a lost or cloned badge exposes that user's printouts until the mapping is changed. Microsoft has not documented how mappings are removed.
- The mapping links badge identifiers to user principal names in the Universal Print service; where that data is stored and who can read it is not yet documented.

**Security & identity**
- Managing the mapping is described as a tenant admin task; which Universal Print or Microsoft Entra role will be able to create or change mappings is not yet documented. Today's Universal Print roles are Global Administrator, Printer Administrator and Printer Technician.
- The new API resolves badges to users at the printer; which identity calls it (the printer's device token, a partner application with admin consent) is not yet documented.

**Autonomy & actions**
- No change: the feature releases jobs a user has already sent and takes no other action.

**Change & support**
- Where a printer manufacturer already maps badges, plan for two possible sources of truth during migration; Microsoft has not said how the new model and manufacturer mappings coexist.
- The current badge release integration is not supported for printers managed by Universal Print connector; whether the Badge API keeps that limit is not stated.

## Cost and licensing

**Licence.** The Get access to Universal Print page says both end users and IT administrators need one of the Universal Print eligible licences to print and manage printing. For commercial tenants it lists Microsoft 365 Enterprise E3, E5, F3, Windows 10/11 Enterprise E3, E5, Microsoft 365 Business Premium and Universal Print (standalone); it lists separate government and education subscriptions. Nothing licensing-specific to the badge mapping or Badge API is published.

**Print volume.** Each licence adds print volume to the tenant pool. The same page says a job is counted when it is delivered to a printer, "even if it is not picked up from the printer by the user who may be using a secure release mechanism like badge release". Additional volume is sold in packs of 500 jobs ($25/mo) and 10,000 jobs ($300/mo) for commercial customers, charged monthly with an annual commitment. If the included volume is exceeded, users can continue to print and the administrator of record receives an alert, so this is not a cap.

**Indirect costs.** For today's manufacturer badge release, Microsoft's OEM integration page says the manufacturer may charge a fee to activate the capability, outside the scope of Universal Print. Whether compatible printers for the new model need such a fee is not yet published. Budget admin time to load and maintain badge mappings.

## Scope

- **Users:** people with a Universal Print eligible licence who print to printer shares set to hold jobs for secure release.
- **Printers:** the roadmap says compatible printers; which models or firmware qualify is not yet published.
- **Clouds (roadmap record):** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.
- **Platforms (roadmap record):** Developer and Web.
- **Release phases (roadmap record):** Preview, targeted for March CY2027; General Availability, targeted for June CY2027.
- **Roles:** Universal Print management today uses Global Administrator, Printer Administrator or Printer Technician; the role for managing badge mappings is not yet documented.

## Governance guidance

### Before rollout
- Inventory which printer shares have **Enable holding jobs until secure release** turned on in the Universal Print portal, since badge release only applies where jobs are held.
- Check, in the Universal Print portal under **Printers**, which printers list badge release as a job release method and whether it is marked "Pull-print Supported".
- Identify where badge-to-user mappings live today (the printer manufacturer's or print partner's cloud) and who in facilities or security owns badge issuing and revocation.
- Decide whether a badge alone is an acceptable release factor for shares that print sensitive documents.

### At rollout
- Assign the people who will maintain mappings the least privileged role Microsoft documents for the task once it is published.
- Pilot the preview on a small set of secure-release shares before moving users off manufacturer mappings.
- Tell users that their badge will release their held jobs and that a lost badge must be reported at once.

### After rollout
- Remove or update a user's badge mapping as part of the badge revocation process when a badge is lost or a person leaves.
- Review the secure release setting on new printer shares, because it is off by default.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether print jobs sent to a printer share are held until the user releases them at the printer</strong><br><small class="controls__note">Set per printer share. The request body sets holdJobsForSecureRelease. Delegated PrinterShare.ReadWrite.All permission; application permissions not supported.</small></td><td data-label="Admin UI"><strong>Universal Print portal</strong><br>Printer shares › printer share › Enable holding jobs until secure release <a href="https://learn.microsoft.com/universal-print/fundamentals/universal-print-configure-job-release-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/print/shares/{printerShareId}</code> <a href="https://learn.microsoft.com/graph/api/printershare-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-managed mapping of badge credentials to user identities</strong><br><small>Tenant</small><br><small class="controls__note">Planned. The roadmap item and the Universal Print what's new page describe admin-managed badge-to-UPN mapping and a new API; neither surface is documented yet.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Badge release as a method is configured on the physical printer: the job release settings page says hardware-dependent methods such as badge release are configured at the printer, and admins review them in the Universal Print portal under **Printers**. QR code release is always enabled for all registered printers.
- Holding jobs is set per printer share, not per printer, so one physical printer can serve both a secure-release share and an immediate-print share.
- Updating a printer share through Microsoft Graph needs the delegated PrinterShare.ReadWrite.All permission; application permissions are not supported for that call.
- The Printer Administrator role can manage all printers, configure global settings and assign access to printers; Printer Technician manages a specific list of printers through delegated administration. Neither role is yet documented as governing badge mappings.

## Open questions

- Which role will be able to create, change and delete badge-to-user mappings, and can it be scoped to a site or set of printers? Watch the Universal Print administrator roles page.
- How are mappings loaded and revoked: one at a time in the portal, by bulk import, or only through the Badge API, and is a Microsoft Graph endpoint planned for the mapping table?
- Can a tenant require a second factor (PIN) alongside the badge for some printer shares, given the roadmap's "no PIN or sign-in" description?
- How will existing manufacturer badge mappings coexist with or migrate to the Universal Print mapping, and will printers managed by Universal Print connector be supported?
- Will mapping changes and badge-based releases appear in the Microsoft Purview unified audit log? Watch Message center and the Universal Print what's new page.

<!-- rationale
risk: Medium. A badge becomes the only thing needed to release a user's held print jobs, with no PIN or sign-in at the device, so a lost or shared badge exposes that user's printouts until its mapping is removed.
cost: Low. Universal Print comes with the Microsoft 365 and Windows Enterprise subscriptions Microsoft lists; the costs the sources show are admin time and any fee a printer manufacturer charges for badge release. Licensing specific to this feature is not yet published.
impact: Medium. Users who print to secure-release printer shares at badge-capable printers notice a new way to release jobs; other users and printers are unaffected.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / absence: Where badge mapping data in Universal Print is stored is not yet documented. | Found: Universal Print stores all customer data in the geography the customer's tenant was created in. Customer data is not stored or moved outside the tenant's geography. | Fix: Replace the storage absence with 'Universal Print stores all customer data in the geography the tenant was created in; customer data is not stored or moved outside that geography.' Cite https://learn.microsoft.com/universal-print/data-handling. Retain only the separate question about who can read badge mappings. | Source: https://learn.microsoft.com/universal-print/data-handling
- [unsupported, major] Why it matters / behaviour: A mapped badge can pull every job held for its user on any printer that resolves badges through the mapping. | Found: Searched: Universal Print badge every job any printer; opened whats-new, OEM badge-release and partner-cloud-integration-guide; the new API announcement gives no job-reach rule, while existing job retrieval is restricted to direct jobs or associated pull-print printers. | Fix: Replace the first sentence with 'The planned mapping associates badge credentials with user identities in Universal Print.' Do not claim every held job is reachable from any printer using it.
- [contradicted, blocker] Cost and licensing: Print volume / licensing: Each licence adds print volume to the tenant pool. | Found: Only paid student licenses contribute print jobs to the pool. Licenses provided through the Student Use Benefit program do not contribute additional print jobs to the pool. | Fix: Add the qualification: 'Student Use Benefit licences do not contribute additional print jobs; only paid student licences contribute jobs to the pool.' Keep the existing licensing-page citation. | Source: https://learn.microsoft.com/universal-print/get-access-to-universal-print
- [contradicted, blocker] Cost and licensing: Print volume / licensing: Users can continue printing after exceeding included volume, without stating the accompanying compliance requirement. | Found: users can continue to print. ... To remain in compliance, the appropriate number of additional licenses or add-ons must be purchased to cover your organization’s ongoing print usage. | Fix: After the existing overage sentence add: 'To remain in compliance, the appropriate number of additional licences or add-ons must be purchased to cover the organisation's ongoing print usage.' Keep the existing licensing-page citation. | Source: https://learn.microsoft.com/universal-print/get-access-to-universal-print
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action other than releasing jobs the user has already sent. | Found: Searched: Universal Print Badge API default actions; opened whats-new and Graph print-overview beta; the new feature announcement does not state an exhaustive action boundary. | Fix: Replace the bullet with 'The roadmap describes users releasing secure print jobs with a badge tap; further actions of the new API are not yet documented.'
- [unsupported, major] Why it matters / behaviour: A link between badge lifecycle management and Universal Print does not exist when a manufacturer holds the mapping. | Found: Searched: Universal Print badge lifecycle revocation; opened whats-new and partner-cloud-integration-guide; neither establishes that existing manufacturer-managed badge lifecycles have no Universal Print integration. | Fix: Remove 'that does not exist when a manufacturer holds the mapping' from Why it matters.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: table / admin-path: The secure-release control is at Universal Print portal > Printer shares > printer share > Enable holding jobs until secure release. | Found: Navigate to Printer shares in the Universal Print portal. Select the printer share you want to configure. Toggle "Enable holding jobs until secure release" on or off based on your requirements. | Fix: The cited page supports the printed route, but https://learn.microsoft.com/universal-print/reference/portal/share-printers additionally says to select the Job release settings tab. Use 'Printer shares > printer share > Job release settings > Enable holding jobs until secure release' to carry that additional documented step. | Source: https://learn.microsoft.com/universal-print/fundamentals/universal-print-configure-job-release-settings
- [unsupported, minor] rationale: impact / behaviour: Other users and printers are unaffected by the planned feature. | Found: Searched: Universal Print Badge API default actions; opened whats-new and partner-cloud-integration-guide; neither establishes an unaffected-user or unaffected-printer boundary for the planned feature. | Fix: Remove '; other users and printers are unaffected' from the impact rationale.
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist tells admins to check printer job-release methods, but the controls table has no row for that check. | Found: Check, in the Universal Print portal under Printers, which printers list badge release as a job release method ... Controls rows cover holding jobs on shares and tenant-managed badge mapping, not printer release methods. | Fix: Remove the Before rollout bullet beginning 'Check, in the Universal Print portal under Printers'. Its printer-method check has no corresponding controls row; do not add an unchecked row.
-->
