---
title: "OneNote: Microsoft Purview sensitivity labels on notebook sections"
slug: "onenote-microsoft-purview-sensitivity-labels-in-onenote"
roadmapId: 500020
topic: "modern-work"
products: ["OneNote"]
summary: "Users can apply Microsoft Purview sensitivity labels to OneNote sections, but only after a tenant administrator opts in with SharePoint Online PowerShell. Nothing changes until then; decide whether and when to enable it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Manual Sensitivity Labeling as included in Microsoft 365 E5/A5/G5/E3/A3/G3/F1/F3/Business Premium, Office 365 E5/A5/E3/A3, EMS E3/E5 and other plans. Nothing licence-specific to OneNote is published."
audiences: ["m365-admin","compliance","service-owner"]
tags: ["onenote","sensitivity-labels","purview","information-protection","powershell","sharepoint","encryption","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 500020"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500020"
    kind: "roadmap"
  - title: "Enable sensitivity labels for files in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
  - title: "Minimum versions for sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-versions"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    kind: "docs"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Create and configure sensitivity labels and their policies"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Which sensitivity labels are published to users (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchange/new-labelpolicy"
    kind: "learn"
  - title: "Searching audit records of label activity (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching audit records of label activity (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["sensitivity-labels","encryption","auditing"]
controls:
  - governs: "Whether users can apply sensitivity labels to OneNote sections"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableSensitivityLabelforOneNote $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    note: "SharePoint Online administrator. Default False. Needs SharePoint Online Management Shell 16.0.26914.12004 or later; repeat per geo-location in Multi-Geo."
  - governs: "Whether SharePoint and OneDrive support sensitivity labels for Office files"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Sensitivity labels > Turn on now"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableAIPIntegration $true"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    note: "Learn documents the OneNote step as additional to this one. The portal route needs a global administrator; Multi-Geo tenants must use PowerShell."
  - governs: "Which sensitivity labels are published to users"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > Publish label"
      docs: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    api:
      kind: "powershell"
      call: "New-LabelPolicy -Name <policy name> -Labels <label names>"
      docs: "https://learn.microsoft.com/powershell/module/exchange/new-labelpolicy"
    note: "Security & Compliance PowerShell. Governs labels in all apps that support them, not only OneNote. Allow 24 hours for changes to propagate."
  - governs: "Default label and mandatory labelling for OneNote sections"
    scope: "tenant"
    ui: null
    api: null
    note: "The minimum versions page lists Apply a default label and Require users to apply a label as Not available in OneNote on every platform."
  - governs: "Searching audit records of label activity"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <start date> -EndDate <end date> -Operations <operation names>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "The OneNote capability table lists auditing of label-related user activity as supported; OneNote-specific activity names are not stated."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-06T00:00:43"
changes:
  - date: "2026-12-02"
    note: "New briefing: OneNote section labelling is launched and stays off until a SharePoint administrator opts in with Set-SPOTenant."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 65
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9055d86d07d90bd2fabbf7e3f13044bb"
---

## What's changing

OneNote supports Microsoft Purview sensitivity labels at the section level, so users can classify a notebook section with the labels the organisation publishes for Office apps. The roadmap item says labels will let users "classify and protect OneNote Sections" and that content will be "encrypted, access-controlled, and compliant".

It is off until a tenant administrator opts in. Microsoft Learn's [minimum versions page](https://learn.microsoft.com/purview/sensitivity-labels-versions#sensitivity-label-capabilities-in-onenote) states that tenant admins must opt in to enable sensitivity labels in OneNote, and the [Set-SPOTenant reference](https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps) gives `EnableSensitivityLabelforOneNote` a default of False. Once enabled, the scenario the reference names is to manually apply a sensitivity label in OneNote across endpoints.

The OneNote capability table lists manual apply, change and remove, content markings, required justification to change a label, the sensitivity bar, co-authoring and AutoSave for labelled and encrypted documents, and auditing as supported. It lists default labels, mandatory labelling, auto-labelling, **Assign permissions now**, user-assigned permissions, Double Key Encryption, dynamic watermarks and **Prevent connected experiences that analyze content** as Not available on every platform. The roadmap's mention of encryption and the table's "Not available" for both permission options do not obviously agree; this briefing reports both.

The roadmap record shows the item as Launched, General Availability, with a February CY2026 target, for Worldwide, GCC, GCC High and DoD, on Android, Desktop, iOS, Mac and Web.

## Why it matters

Enabling this lets notebooks carry the same classification as Office files and email, but only by manual labelling. With default labels, mandatory labelling and auto-labelling listed as Not available in OneNote, coverage depends on users choosing to label sections.

If nobody acts, the setting stays off and OneNote behaves as today. The decision is whether to enable it, and how to tell users which labels to use in OneNote given that admin-assigned encryption permissions are listed as Not available there.

## Risk assessment

**Data exposure**
- No change until the tenant opts in. After that, a label marks a section, but OneNote applies no default or mandatory label, so unlabelled sections stay common unless users act.
- The capability table lists **Assign permissions now** as Not available, so do not assume a label that encrypts Word files restricts access to a OneNote section in the same way; test it.

**Security & identity**
- Enabling needs a SharePoint Online administrator to run `Set-SPOTenant`; the Purview portal route for SharePoint and OneDrive labels needs a global administrator.

**Autonomy & actions**
- No change: labels are applied manually by users, and auto-labelling is listed as Not available in OneNote.

**Change & support**
- Labels need minimum client versions: Windows Current Channel and Monthly Enterprise Channel 16.0.19426+, Mac and iOS 16.103+, Android 16.0.19426+.
- Microsoft advises allowing 24 hours for label and label policy changes to propagate.

## Cost and licensing

**Licence.** The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-information-protection-sensitivity-labeling) lists Manual Sensitivity Labeling as Included for Microsoft 365 E5/A5/G5/E3/A3/G3/F1/F3/Business Premium, OneDrive for Business (Plan 2), Enterprise Mobility + Security E3/E5, Office 365 E5/A5/E3/A3 and AIP Plan 1 and Plan 2. The same section also states that sensitivity labelling, including automatic or policy-based labelling, requires Microsoft 365 E5 or Microsoft 365 Information Protection and Governance; both statements are on the page. [Manage sensitivity labels in Office apps](https://learn.microsoft.com/purview/sensitivity-labels-office-apps) states that labels in Office apps need a subscription edition of Office.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to update the SharePoint Online Management Shell, run the opt-in, test labels in OneNote and brief users.

**Not yet published.** Anything licence-specific to OneNote section labelling.

## Scope

- **Users:** those included in a sensitivity label policy, on supported OneNote versions: Windows Current Channel and Monthly Enterprise Channel 16.0.19426+, Mac 16.103+, iOS 16.103+, Android 16.0.19426+, and OneNote on the web.
- **Roles:** SharePoint Online administrator to run `Set-SPOTenant`; permissions to create and manage sensitivity labels to publish label policies (see [Create and configure sensitivity labels](https://learn.microsoft.com/purview/create-sensitivity-labels)).
- **Prerequisites:** SharePoint Online Management Shell version 16.0.26914.12004 or later. Microsoft Learn documents the OneNote step as an additional `Set-SPOTenant` run after enabling sensitivity labels for SharePoint and OneDrive. In Microsoft 365 Multi-Geo, repeat it for each geo-location.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Unit labelled:** the notebook section.

## Governance guidance

### Before rollout
- Check whether sensitivity labels for SharePoint and OneDrive are already enabled in the tenant (Microsoft Purview portal > Solutions > Information Protection > Sensitivity labels).
- Update the SharePoint Online Management Shell to 16.0.26914.12004 or later on the workstation the SharePoint administrator will use.
- Test in a pilot how your published labels behave on a OneNote section, especially labels that apply encryption, since **Assign permissions now** is listed as Not available in OneNote.
- Confirm users' OneNote clients meet the minimum versions for their platform.

### At rollout
- Run `Set-SPOTenant -EnableSensitivityLabelforOneNote $true` as a SharePoint administrator, once per geo-location in Multi-Geo tenants.
- Publish or adjust the label policy that gives OneNote users the labels you want them to use.
- Tell users that labels apply per section and that OneNote will not apply a label for them.

### After rollout
- Search the audit log in the Microsoft Purview portal for label activity to see whether sections are being labelled.
- Review help desk reports of sections users cannot open or edit after labelling.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can apply sensitivity labels to OneNote sections</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Online administrator. Default False. Needs SharePoint Online Management Shell 16.0.26914.12004 or later; repeat per geo-location in Multi-Geo.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableSensitivityLabelforOneNote $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether SharePoint and OneDrive support sensitivity labels for Office files</strong><br><small>Tenant</small><br><small class="controls__note">Learn documents the OneNote step as additional to this one. The portal route needs a global administrator; Multi-Geo tenants must use PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › Turn on now <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAIPIntegration $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which sensitivity labels are published to users</strong><br><small>User</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Governs labels in all apps that support them, not only OneNote. Allow 24 hours for changes to propagate.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › Publish label <a href="https://learn.microsoft.com/purview/create-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-LabelPolicy -Name &lt;policy name&gt; -Labels &lt;label names&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchange/new-labelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default label and mandatory labelling for OneNote sections</strong><br><small>Tenant</small><br><small class="controls__note">The minimum versions page lists Apply a default label and Require users to apply a label as Not available in OneNote on every platform.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of label activity</strong><br><small>Tenant</small><br><small class="controls__note">The OneNote capability table lists auditing of label-related user activity as supported; OneNote-specific activity names are not stated.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;start date&gt; -EndDate &lt;end date&gt; -Operations &lt;operation names&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The OneNote switch is a SharePoint tenant setting run in PowerShell: Microsoft Learn says enabling labels for OneNote "requires an additional step that uses PowerShell", separate from the portal's **Turn on now** for SharePoint and OneDrive. Multi-Geo tenants must use PowerShell for each geo-location.

Label policies decide which labels users see in Office apps. The label policy settings for a default label and for mandatory labelling are listed as Not available in OneNote, so they do not enforce coverage there. Setting `EnableSensitivityLabelforOneNote` to `$false` disables support; what then happens to sections that already carry a label is not documented.

## Open questions

- Can a label that applies encryption be applied to a OneNote section, and who can then open it, given that the capability table lists **Assign permissions now** as Not available? Watch the [minimum versions page](https://learn.microsoft.com/purview/sensitivity-labels-versions#sensitivity-label-capabilities-in-onenote).
- What happens to labelled sections if `EnableSensitivityLabelforOneNote` is later set back to `$false`?
- Which audit activity names does OneNote record when a section is labelled, relabelled or unlabelled?
- Is the Semi-Annual Enterprise Channel of OneNote for Windows supported, given that the table gives versions only for Current Channel and Monthly Enterprise Channel?
- Does the E5 statement in the Purview service description apply to manual labelling in OneNote, or only to automatic labelling?

<!-- rationale
risk: Low. Labels in OneNote stay off until an administrator runs Set-SPOTenant -EnableSensitivityLabelforOneNote $true, so OneNote content keeps today's exposure until someone opts in.
cost: Low. Manual sensitivity labelling is listed as included in Microsoft 365 E3/E5, Office 365 E3/E5 and other plans; the known cost is admin time to enable, test and communicate it.
impact: Low. Only administrators notice until the tenant opts in; after that, users covered by a label policy can label OneNote sections.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Microsoft Purview portal > Solutions > Information Protection > Publishing policies > Publish label is the route for selecting which labels to publish. | Found: On the **Choose sensitivity labels to publish** page, select the **Choose sensitivity labels to publish** link. Select the labels that you want to make available in apps and to services, and then select **Add**. | Fix: Extend controls[2].ui.path and the matching rendered path to 'Solutions > Information Protection > Publishing policies > Publish label > Choose sensitivity labels to publish > Choose sensitivity labels to publish > labels > Add'. The existing path reaches the correct wizard but stops before label selection, as documented at https://learn.microsoft.com/purview/create-sensitivity-labels. | Source: https://learn.microsoft.com/purview/create-sensitivity-labels
-->
