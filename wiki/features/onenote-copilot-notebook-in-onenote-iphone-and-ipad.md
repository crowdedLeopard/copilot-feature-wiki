---
title: "OneNote on iPhone and iPad: Copilot Notebooks in the mobile app"
slug: "onenote-copilot-notebook-in-onenote-iphone-and-ipad"
roadmapId: 511794
topic: "modern-work"
products: ["OneNote"]
summary: "Copilot Notebooks are available in OneNote on iPhone and iPad for users licensed for them. The existing Cloud Policy setting for Notebooks decides who can create them; check its scope and tell iOS users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "per-user"
  notes: "Microsoft's requirements page lists a Microsoft Copilot license for Copilot Notebooks; its licence section says users need the Microsoft Copilot or Copilot Chat license. Microsoft Copilot is available with Microsoft 365 E7 or as an add-on. No iOS-specific licence is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["onenote","copilot-notebooks","ios","mobile","cloud-policy","m365-copilot"]
sources:
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/release-notes"
    kind: "learn"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-licensing"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 511794"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=511794"
    kind: "roadmap"
  - title: "Which users hold the licence Copilot Notebooks require (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the licence Copilot Notebooks require (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["copilot-notebooks","onenote-multimodal-capture-in-copilot-notebooks-iphone","onenote-copilot-notebook-in-onenote-on-mac","cloud-policy","onenote-summary-and-q-and-a-in-onenote-mobile-with-copilot-iphone"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Default Enabled; Not configured also leaves Notebooks available. Applies to Copilot Notebooks across apps. Office Apps Administrator is the recommended role."
  - governs: "Which users hold the licence Copilot Notebooks require"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License Administrator or User Administrator. Decides entitlement in every app, not the iOS app specifically."
  - governs: "A setting for Copilot Notebooks in OneNote on iPhone and iPad separate from other apps"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents only the cross-app Cloud Policy setting above at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-29T23:15:48"
changes:
  - date: "2026-12-11"
    note: "New briefing: Copilot Notebooks in OneNote on iPhone and iPad, with the Cloud Policy setting, licence requirement and storage descriptions."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 61 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 65 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 60
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "1fe0b555c4bec9209f34d32b497ce613"
---

## What's changing

Copilot Notebooks are now part of OneNote on iPhone and iPad. Microsoft's [Microsoft 365 Copilot release notes](https://learn.microsoft.com/copilot/release-notes) for July 01, 2026 say users can now access Copilot Notebooks directly within OneNote on iPhone and iPad, and describe the steps as opening OneNote, selecting or creating a notebook to open the Copilot Notebook workspace, and using the AI tools to organise and analyse notes.

Microsoft Learn has no admin page specific to the iOS app, so what follows about the iOS experience is the release note's and the roadmap's description. What Learn documents for Copilot Notebooks applies wherever they are opened: the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** decides whether users can create them, its default is Enabled, and when it is **Not configured** creation is available to users.

The roadmap record lists the item as Launched, General Availability, for the Worldwide (Standard Multi-Tenant) cloud on iOS, with a target of April CY2026. No Message Center post was supplied for this item.

## Why it matters

Where Copilot Notebooks are already allowed, licensed users get them on iPhone and iPad with no admin action, because the creation setting is on unless an administrator has disabled it. The question for a service owner is not whether to switch on something new but whether the existing Cloud Policy scope still reflects the organisation's decision now that Notebooks are on phones and tablets, including personal ones.

Expect support questions about why some colleagues see Notebooks in OneNote on iOS and others do not: that follows from the licence, the Cloud Policy scope and, for users whose OneDrive creation is disabled, the fact that they cannot create Notebooks whatever the policy says.

## Risk assessment

**Data exposure**
- Microsoft's pages describe Copilot Notebook storage in two ways. The [storage page](https://learn.microsoft.com/microsoft-365/loop/cpcn-storage) says notebooks are stored in OneDrive for Business and count against the user's OneDrive storage limit, while notebooks created before November 2025 stay in a user-owned SharePoint Embedded container. The [admin policies](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration) and [requirements](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) pages describe the SharePoint Embedded container and the organisation's SharePoint quota. Either way, notebooks created on iOS land in the same store as those created elsewhere.
- The [compliance summary](https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary) says Information Barriers are not supported for content in SharePoint Embedded containers and suggests disabling Copilot Pages and Copilot Notebooks where Information Barriers are required. It lists DLP as supported with policy tips, and says Copilot Notebooks don't have container sensitivity labels.

**Security & identity**
- No new identity or permission mechanism is described for the iOS app. Real-time collaboration in Notebooks needs WebSocket traffic to `*.svc.ms` and `*.office.com`.

**Autonomy & actions**
- No change: Microsoft describes a workspace the user works in; nothing is described as acting without the user.

**Change & support**
- If an administrator disables the Cloud Policy setting, existing notebooks are not deleted, but sharing links to Copilot Notebooks stop working and the Notebooks module is hidden in the Microsoft Copilot app.
- Policy changes take up to 90 minutes to apply where policy configurations already exist, and up to 24 hours where none existed before.

## Cost and licensing

**Licence.** The [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) lists a Microsoft Copilot license for Copilot Notebooks in its summary table, and its licence section says users need the Microsoft Copilot or Copilot Chat license. The two wordings differ; see Open questions. The [licensing page](https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-licensing) says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 subscription plans.

**Meter.** Microsoft documents no meter for Copilot Notebooks on these pages.

**Indirect costs.** Notebooks consume OneDrive or SharePoint storage depending on which description applies (see Risk assessment). Expect helpdesk time explaining who gets Notebooks on iOS.

**Not yet published.** A licence or price specific to OneNote on iPhone and iPad.

## Scope

- **Users:** OneNote users on iPhone and iPad who hold the licence Copilot Notebooks require and whose Cloud Policy scope leaves the setting Enabled or Not configured.
- **Prerequisites:** users whose OneDrive creation is disabled can't create Copilot Pages or Copilot Notebooks. An Exchange Online mailbox is needed for full functionality including @mentions.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy; License Administrator or User Administrator at least for licence assignment.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** iOS (iPhone and iPad). Status Launched, target April CY2026.

## Governance guidance

### Before rollout
- Check the Cloud Policy configurations that set **Create and view Copilot Pages and Copilot Notebooks** and confirm which groups have it Enabled, Disabled or Not configured.
- Decide whether organisations that require Information Barriers should disable Copilot Notebooks, as the compliance summary suggests.
- Confirm which users hold the Microsoft Copilot licence that Copilot Notebooks require.

### At rollout
- Tell licensed iPhone and iPad users that Copilot Notebooks are in OneNote and where their notebooks are stored.
- Brief the helpdesk that Notebooks depend on the licence, the Cloud Policy scope and an existing OneDrive.

### After rollout
- Allow up to 90 minutes, or 24 hours for a first policy configuration, before checking a policy change on devices.
- Search Microsoft Purview audit data for Copilot Notebook activity, which the compliance summary says creates and updates `.pod` files.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Default Enabled; Not configured also leaves Notebooks available. Applies to Copilot Notebooks across apps. Office Apps Administrator is the recommended role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold the licence Copilot Notebooks require</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. Decides entitlement in every app, not the iOS app specifically.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A setting for Copilot Notebooks in OneNote on iPhone and iPad separate from other apps</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents only the cross-app Cloud Policy setting above at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy setting governs Copilot Notebooks across apps; Microsoft documents no setting specific to OneNote on iPhone and iPad at the time of writing (December 2026). Cloud Policy settings reach iOS devices, but Microsoft notes that not all policy settings are available for all operating systems, and the Notebooks page does not list platforms for this setting. Where two policy configurations apply to the same users, the one with the higher priority wins (0 is the highest). Licence assignment decides entitlement for every app, not the iOS app alone.

## Open questions

- Does the Cloud Policy platform filter list iOS for **Create and view Copilot Pages and Copilot Notebooks**? Watch the [admin policies page](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration).
- Is a Copilot Chat licence enough for Copilot Notebooks in OneNote on iOS, or is a Microsoft Copilot licence required? The requirements page gives both.
- Are notebooks created on iOS stored in OneDrive for Business or in the SharePoint Embedded container? Microsoft's storage and admin policies pages describe them differently.
- Will Microsoft publish an iOS-specific control, separate from the cross-app setting? Watch Message center.

<!-- rationale
risk: Low. This extends Copilot Notebooks to another app; the notebooks use the same storage and the same Cloud Policy creation setting that already governs them elsewhere.
cost: Low. Copilot Notebooks need the Microsoft Copilot licence Microsoft already requires for them; no iOS-specific licence or meter is published, so the cost is admin and helpdesk time.
impact: Medium. Licensed users who work in OneNote on iPhone or iPad notice a new workspace; other users see no change.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance guidance: At rollout / behaviour: Copilot Notebooks depend on an existing OneDrive. | Found: Searched: Copilot Notebooks existing OneDrive prerequisite. Read requirements, admin policies, storage and general Copilot requirements excerpt. An active OneDrive site is explicit for Pages; the Notebooks text instead restricts users whose OneDrive creation is disabled. | Fix: Replace the helpdesk bullet with: "Brief the helpdesk that Notebooks depend on the licence and Cloud Policy scope, and that users whose OneDrive creation is disabled cannot create Notebooks." The restriction is documented at https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The audit-search checklist instruction has a corresponding controls-table row. | Found: Checklist: "Search Microsoft Purview audit data for Copilot Notebook activity". Table rows: creation policy, licence assignment and an undocumented iOS-specific setting; no audit-search row. | Fix: Remove the final audit-search bullet under Governance guidance > After rollout; it directs use of a control that has no row in the controls table.
-->
