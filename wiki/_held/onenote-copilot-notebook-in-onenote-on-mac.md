---
title: "OneNote on Mac: Copilot Notebooks arrive in the desktop app"
slug: "onenote-copilot-notebook-in-onenote-on-mac"
roadmapId: 565863
topic: "modern-work"
products: ["OneNote"]
summary: "Copilot Notebooks, Copilot workspaces built on reference material, are rolling out to OneNote on Mac. The existing Cloud Policy setting for Notebooks is the control; communicate the change to licensed Mac users."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "per-user"
  notes: "Microsoft's requirements page lists a Microsoft Copilot license for Copilot Notebooks, and its body says users need the Microsoft Copilot or Copilot Chat license. Microsoft Copilot is available with Microsoft 365 E7 or as an add-on. No Mac-specific licence is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["onenote","copilot-notebooks","macos","cloud-policy","m365-copilot","onedrive","licensing"]
sources:
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-licensing"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 565863"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565863"
    kind: "roadmap"
  - title: "Which users hold the licence Copilot Notebooks require (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the licence Copilot Notebooks require (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["copilot-notebooks","cloud-policy","onenote-copilot-notebooks-available-in-onenote-on-web","onenote-multimodal-capture-in-copilot-notebooks-windows","licensing"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Default Enabled. Applies to Copilot Notebooks generally; Cloud Policy reaches macOS, but not every setting is available on every OS. Office Apps Administrator recommended."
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
    note: "At least License Administrator or User Administrator. Decides entitlement, not the Mac app specifically."
  - governs: "A setting for Copilot Notebooks in OneNote on Mac separately from other apps"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents only the cross-app Cloud Policy setting above at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-26T22:50:58"
changes:
  - date: "2026-12-08"
    note: "New briefing: Copilot Notebooks rolling out to OneNote on Mac, with the Cloud Policy setting, licence requirement and storage location."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 42
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "7e7c02e709ac958af1a9431f8855974c"
---

## What's changing

Copilot Notebooks are coming to OneNote on Mac. The roadmap item describes a Copilot Notebook as an AI-powered workspace for a project or topic built on reference materials, so that a user can bring together the work context behind a project in one place.

Microsoft Learn documents Copilot Notebooks as a service across apps but has no page on the Mac app's version of it at the time of writing (December 2026), so what follows about the Mac experience is the roadmap's description. What Learn does say applies to Notebooks wherever they are opened: notebooks are stored in OneDrive for Business, and the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** decides whether users can create them. Microsoft gives that setting's default as Enabled, and when it is **Not configured** Notebooks are available to users.

The roadmap record lists the item as Rolling out, General Availability, for the Worldwide (Standard Multi-Tenant) cloud on Mac, with a target of August CY2026. No Message Center post was supplied for this item.

## Why it matters

For most tenants this is a new entry point rather than a new capability. Where Copilot Notebooks are already allowed, licensed Mac users get them in OneNote as the rollout reaches them, with no admin action, and the notebooks they create are stored in their OneDrive. Where an organisation has deliberately held Notebooks back, the decision sits in Cloud Policy, and the point to check is whether that policy is set and scoped to the Mac users concerned.

The support load is the more likely cost: Mac users will ask why Notebooks appear for some colleagues and not others, which follows from the licence and from the Cloud Policy scope. Users whose OneDrive creation is disabled cannot create Notebooks whatever the policy says.

## Risk assessment

**Data exposure**
- Notebooks are stored in OneDrive for Business and count against the user's OneDrive storage limit, so the content they hold sits under the OneDrive retention, deletion and recycle-bin rules the tenant already applies.
- Microsoft has not described which sources the Mac app lets a user add as references; confirm before telling users what they can attach.

**Security & identity**
- No new identity or permission mechanism is described for the Mac app. Real-time collaboration in Notebooks needs WebSocket traffic to `*.svc.ms` and `*.office.com`, which Mac network filtering must allow.

**Autonomy & actions**
- No change: the roadmap describes a workspace the user works in; nothing is described as acting without the user.

**Change & support**
- If a tenant disables the Cloud Policy setting, existing notebooks are not deleted and sharing links to Copilot Notebooks stop working, which Mac users who received such links will report as broken.
- Policy changes take up to 90 minutes to apply where policy configurations already exist, and up to 24 hours where none existed before.

## Cost and licensing

**Licence.** Microsoft's [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) lists a Microsoft Copilot license for Copilot Notebooks in its summary table, and its licence section says users need the Microsoft Copilot or Copilot Chat license. The two wordings differ; see Open questions. The [licensing page](https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-licensing) says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 plans.

**Meter.** Microsoft documents no meter for Copilot Notebooks on these pages.

**Indirect costs.** Notebooks count against each user's OneDrive storage limit, according to the [storage page](https://learn.microsoft.com/microsoft-365/loop/cpcn-storage). Expect some helpdesk time explaining who gets Notebooks on Mac.

**Not yet published.** A licence or price specific to OneNote on Mac.

## Scope

- **Users:** Mac users of OneNote who hold the licence Copilot Notebooks require (see Cost and licensing) and whose Cloud Policy scope leaves the setting Enabled or Not configured.
- **Prerequisites:** a OneDrive; users whose OneDrive creation is disabled cannot create Copilot Pages or Copilot Notebooks. An Exchange Online mailbox is needed for full functionality including @mentions.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy; License Administrator or User Administrator at least for licence assignment.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** Mac. Rollout status is Rolling out, target August CY2026.

## Governance guidance

### Before rollout
- Check the **Create and view Copilot Pages and Copilot Notebooks** setting in each Cloud Policy configuration in the Microsoft 365 Apps admin center, and note which groups have it Disabled.
- Use the platform filter on the **Configure Settings** page to confirm the setting is listed for macOS before relying on it to hold Notebooks back on Mac.
- Confirm which licence your Mac users hold against the requirements page, and list who will and will not see Notebooks.

### At rollout
- Tell Mac users of OneNote where Notebooks are stored (their OneDrive) and that deleted notebooks go to the OneDrive recycle bin.
- Allow WebSocket traffic to `*.svc.ms` and `*.office.com` on Mac network filtering, so that live collaboration works.

### After rollout
- Search the audit log in the Microsoft Purview portal for Cloud Policy changes, so that a change to the Notebooks setting has a recorded owner.
- Watch the Microsoft 365 Copilot release notes and Message center for a Mac-specific post on this item.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Default Enabled. Applies to Copilot Notebooks generally; Cloud Policy reaches macOS, but not every setting is available on every OS. Office Apps Administrator recommended.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold the licence Copilot Notebooks require</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. Decides entitlement, not the Mac app specifically.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A setting for Copilot Notebooks in OneNote on Mac separately from other apps</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents only the cross-app Cloud Policy setting above at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents the Cloud Policy setting as the control over creating and viewing Copilot Notebooks. Office Apps Administrator is the recommended role for Cloud Policy. Disabling the setting stops creation but does not delete existing notebooks, and it breaks sharing links to Copilot Notebooks. Cloud Policy delivers settings to macOS, but Microsoft says not all policy settings are available for all operating systems, so check the platform column for this setting. Licence assignment decides who is entitled to Notebooks at all.

## Open questions

- Is the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting enforced in OneNote on Mac? Watch the Cloud Policy settings list and the admin policies page.
- Does Copilot Notebooks on Mac need a Microsoft Copilot licence, or is a Copilot Chat licence enough? The requirements page gives both wordings.
- Which reference sources can a Mac user add to a notebook, and does it match OneNote on Windows and the web? Watch the Microsoft 365 Copilot release notes.
- Which minimum OneNote for Mac version carries Notebooks? No version is published.

<!-- rationale
risk: Low. This brings an existing Copilot feature to one more client; notebooks are stored in the user's OneDrive and the existing Cloud Policy setting for Copilot Notebooks governs creation.
cost: Low. Copilot Notebooks already require a Microsoft Copilot licence per Microsoft's requirements page, and no Mac-specific charge is published; the indirect cost is OneDrive storage and user communication.
impact: Medium. Mac users of OneNote who hold the licence Copilot Notebooks require will notice a new workspace; other users see no change.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: At rollout; Risk assessment: Data exposure / behaviour: Deleted Copilot Notebooks go to the OneDrive recycle bin. | Found: Copilot Pages and Copilot Notebooks created before November 2025 ... haven't moved to OneDrive for Business. ... There is no end-user recycle bin for Copilot Notebooks. Neither administrators nor end users can recover individually deleted Copilot Notebooks. | Fix: Replace the rollout advice with 'Tell Mac users that new notebooks are stored in OneDrive and deleted new notebooks can be found in the OneDrive recycle bin. Legacy notebooks created before November 2025 remain in SharePoint Embedded and individually deleted legacy notebooks cannot be recovered.' Narrow the Data exposure recycle-bin statement the same way. Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api / absence: No group-scoped API or automation is documented for the Copilot Pages and Copilot Notebooks creation control. | Found: Searched: 'Cloud Policy Create and view Copilot Pages Copilot Notebooks Microsoft Graph API PowerShell officeClientConfiguration'; opened utcm-remediation-applyonce-resources and read utcm-copilot-resources excerpts. TCM supports tenant-level policies only, not group-level policies. | Fix: Qualify this group-scoped row rather than imply no automation exists: keep api null and add to its note, 'No group-scoped automation is documented. Preview Tenant Configuration Management supports tenant-level microsoft.copilot.copilotpagesnotebooks through remediation and applyOnce, but fails if this setting is configured in any group-level policy.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources and https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources. These pages document properties.value as the strings '0' (disabled) and '1' (enabled), not group-targeted policy changes.
- [supported, minor] What's changing; Why it matters; Risk assessment; Governance guidance; rationale: risk / behaviour: Copilot Notebooks are stored in OneDrive for Business. | Found: Pages and Notebooks are stored in OneDrive for Business: the same visible file system where Word, Excel, and PowerPoint files live. | Fix: Narrow the storage statements to 'New Copilot Notebooks are stored in OneDrive for Business; notebooks created before November 2025 remain in SharePoint Embedded.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. Add: 'The requirements and admin policies pages still describe SharePoint Embedded storage, in contrast to the storage page's newer-versus-legacy distinction.' | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage
- [supported, minor] Risk assessment: Data exposure; Cost and licensing / cost: Copilot Notebooks count against the user's OneDrive storage limit. | Found: Quota | Counts against user's OneDrive storage limit | Fix: Replace both unqualified quota statements with 'New notebooks count against the user's OneDrive storage limit; notebooks created before November 2025 count against the organisation's SharePoint storage quota.' The distinction is documented at https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage
- [supported, minor] Governance guidance: After rollout / behaviour: Cloud Policy configuration changes can be searched in the Microsoft Purview audit log. | Found: When auditing is enabled, events such as the creation, deletion, modification of policy configurations, changes to configured policy settings, and adjustments to priority order are tracked. | Fix: Begin the audit-log checklist item 'When auditing is enabled, search the audit log in the Microsoft Purview portal for Cloud Policy changes'. The cited overview explicitly conditions recording on auditing being enabled. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The governance checklist tells readers to search Cloud Policy audit records, but the controls table has no audit-search row. | Found: Search the audit log in the Microsoft Purview portal for Cloud Policy changes ... Controls rows: Notebooks creation; licence assignment; Mac-specific setting. | Fix: The After rollout audit-search step has no corresponding controls-table row. Remove this checklist step to resolve the mismatch without adding an unverified control row.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The governance checklist instructs administrators to allow WebSocket traffic, but the controls table has no network-control row. | Found: Allow WebSocket traffic to *.svc.ms and *.office.com on Mac network filtering ... Controls rows: Notebooks creation; licence assignment; Mac-specific setting. | Fix: The At rollout network-filtering step has no corresponding controls-table row. Remove it from the checklist; keep the verified endpoint requirement in Risk assessment.
-->
