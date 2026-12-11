---
title: "Microsoft Copilot Chat: select SharePoint lists in the Context IQ menu to ground prompts"
slug: "m365-copilot-lists-in-context-iq"
roadmapId: 422308
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users with a Microsoft Copilot licence can pick a SharePoint list from the Context IQ menu in Copilot Chat on the web. No admin switch is documented, so the decision is which widely shared lists to fix or restrict."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Comes with the Microsoft Copilot licence, which needs a qualifying prerequisite licence. Microsoft's support article says users without a Microsoft Copilot licence can reference only files. No separate charge for list references is published."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["copilot-chat","m365-copilot","sharepoint-lists","context-iq","oversharing","restricted-content-discovery","work-iq","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 422308"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=422308"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Refer to specific files and more in Microsoft Copilot"
    url: "https://support.microsoft.com/en-us/topic/using-context-iq-to-refer-to-specific-files-people-and-more-in-microsoft-365-copilot-272ac2c1-c5f7-49c9-8a42-2a8a87846fa0"
    kind: "docs"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that list references come with (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that list references come with (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether a site's content is discoverable by Microsoft Copilot (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
videos: []
related: ["restricted-content-discovery","oversharing","m365-copilot-sharepoint-list-agent","work-iq","licensing"]
controls:
  - governs: "Which users hold the Microsoft Copilot licence that list references come with"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License Administrator or User Administrator. Governs the whole Microsoft Copilot licence, not list references alone."
  - governs: "Whether a site's content is discoverable by Microsoft Copilot"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Needs Copilot licensing and SharePoint Advanced Management. Covers Copilot discovery scenarios; the page does not say whether it covers lists picked from the references menu."
  - governs: "Tenant-wide switch for referencing SharePoint lists in Copilot Chat"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented in Copilot settings or the Microsoft Graph Copilot admin settings at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-06-02T23:00:40"
changes:
  - date: "2026-12-04"
    note: "New briefing: SharePoint lists in the Context IQ menu of Copilot Chat, with licence gating, list limits and Restricted Content Discovery as the site-level control."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the note on product names: the roadmap item already uses the new name Microsoft Copilot; only the release notes use the older names."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 45
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "a61bc756df4d6d0973a12531cbcdabd0"
---

## What's changing

Users can now search for and select a SharePoint list from the Context IQ menu in Microsoft Copilot Chat on the web, so that Copilot answers a prompt from that list. Microsoft's release notes for July 29, 2026 give three steps: open Copilot Chat and click the Context IQ menu, search for a list by name, and select it to scope the prompt. They say that previously users could not directly access SharePoint lists within Context IQ.

Microsoft's support article calls this the references menu, opened by typing **/** in the compose box. Copilot displays the SharePoint sites, pages and lists that the user has recently interacted with or that were shared with them. Copilot supports referencing up to 20,000 list items at a time, and attachment columns and lookup columns aren't supported. The same article says only files are available to reference for users without a Microsoft Copilot licence, and only files when a licensed user turns off the **Work IQ** button in chat.

The roadmap item lists the change as Launched, at general availability, for the Web platform in the Worldwide (Standard Multi-Tenant) cloud, with a target date of March CY2026. Microsoft has since renamed Microsoft 365 Copilot to Microsoft Copilot and Microsoft 365 Copilot Chat to Microsoft Copilot Chat; the release notes use the older names.

## Why it matters

Lists often hold structured records that never sat in documents: HR trackers, incident logs, asset registers, approval queues. This change puts a whole list, up to 20,000 items, one selection away from a Copilot summary for any licensed user who can open it, including lists shared with them that they have forgotten about. Microsoft's overview says Copilot access is scoped by user permissions, so the feature does not widen what a user is permitted to open; it makes an over-shared list much easier to read in bulk.

The item is launched and Microsoft documents no admin setting for list references, so licensed users on the web can use them now. The decisions for a service owner are which sites hold widely shared sensitive lists, and whether to restrict those sites with Restricted Content Discovery while owners correct permissions.

## Risk assessment

**Data exposure**
- A selected list grounds the answer in up to 20,000 items at once, so a sensitive list shared with a large group can be summarised by anyone in that group. Copilot access is scoped by user permissions. Restricted Content Discovery limits Copilot discovery of a site's content, but its page does not say whether a list picked from the references menu is affected.

**Security & identity**
- No new identity is described: Microsoft's overview says Copilot access is scoped by the user's permissions, with security and compliance enforced.

**Autonomy & actions**
- No change described: the release notes and support article describe selecting a list to ground a prompt, and describe no changes to list items.

**Change & support**
- Expect questions when answers leave out data held in attachment or lookup columns, which aren't supported, or come from a list larger than the 20,000 items Copilot supports referencing at a time.
- Users without a Microsoft Copilot licence, and licensed users who turn off **Work IQ** in chat, see only files to reference; help desk scripts should say so.

## Cost and licensing

**Licence.** List references come with the Microsoft Copilot licence (formerly Microsoft 365 Copilot). The support article says only files are available to reference for users without a Microsoft Copilot licence, and the Microsoft Copilot requirements page says users need a Microsoft Copilot licence and a qualifying prerequisite licence.

**Meter.** Microsoft publishes no separate charge or meter for referencing lists at the time of writing (December 2026).

**Indirect costs.** Admin and site-owner time to review permissions on sites that hold sensitive lists. Restricted Content Discovery, the per-site control in the table, can be configured where the organisation is licensed for Copilot and has SharePoint Advanced Management available; the requirements page says SharePoint Advanced Management is available as part of Microsoft 365 Copilot or as an add-on.

## Scope

- **Users:** Microsoft Copilot licence holders, per the support article; users without the licence can reference only files.
- **Platforms:** Web, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud listed on the roadmap item.
- **In chat:** with the **Work IQ** button turned off, only files are available to reference.
- **Limits:** up to 20,000 list items per reference; attachment and lookup columns aren't supported.
- **Roles:** at least License Administrator or User Administrator to assign licences; by default only SharePoint administrators manage Restricted Content Discovery.

## Governance guidance

### Before rollout
- Identify sites that hold sensitive lists with broad sharing; the Restricted Content Discovery page points to Data Access Governance reports and the content management assessment for finding sites that need review.
- Confirm which users hold a Microsoft Copilot licence (Microsoft 365 admin center > Users > Active users), since list references come with that licence.

### At rollout
- Turn on **Restrict content from Microsoft Copilot** for sites whose lists are under permissions review, and test from a licensed account whether those lists still appear in the references menu, because the page does not say.
- Tell licensed users about the 20,000-item limit and the unsupported attachment and lookup columns.

### After rollout
- Remove Restricted Content Discovery from each site once its owners have corrected permissions; Microsoft describes it as a temporary governance control.
- Recheck the Copilot settings page and Message center for an admin setting for list references.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that list references come with</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. Governs the whole Microsoft Copilot licence, not list references alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a site's content is discoverable by Microsoft Copilot</strong><br><small>Site</small><br><small class="controls__note">Needs Copilot licensing and SharePoint Advanced Management. Covers Copilot discovery scenarios; the page does not say whether it covers lists picked from the references menu.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for referencing SharePoint lists in Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Not documented in Copilot settings or the Microsoft Graph Copilot admin settings at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no tenant setting, policy or Microsoft Graph property that turns list references off in Copilot Chat at the time of writing (December 2026). Who can reference a list is decided by the Microsoft Copilot licence and by the user's own permissions on the list.
- The licence row governs the whole Microsoft Copilot licence, not list references alone.
- By default only SharePoint administrators can manage Restricted Content Discovery; `Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true` lets site administrators manage it for their own sites. For sites with more than 500,000 items, a change could take more than a week to reflect in search and Copilot.
- The **Work IQ** button in chat is the user's choice; with it off, only files are available to reference.

## Open questions

- Does Restricted Content Discovery keep a restricted site's lists out of the Context IQ references menu, or only out of Copilot's own discovery? Watch the Restricted Content Discovery page.
- Will Microsoft add an admin setting to turn off list references in Copilot Chat? Watch Message center and the Copilot settings page.
- Which items does Copilot use when a list holds more than 20,000 items? Watch the support article.
- Will list references reach Copilot Chat outside the web, which the roadmap item does not list? Watch the roadmap item.

<!-- rationale
risk: Medium. Copilot can answer from up to 20,000 items of any list a user can open, so over-shared lists become easy to read in bulk; access stays within user permissions and site-level Restricted Content Discovery exists.
cost: Low. List references come with the Microsoft Copilot licence and Microsoft publishes no separate charge or meter for them; the cost is admin and site-owner time on list permissions.
impact: Medium. Users with a Microsoft Copilot licence on the web notice a new list option in the references menu; users without the licence can reference only files.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence / licensing: A Microsoft Copilot licence needs a qualifying prerequisite licence, as stated by the requirements page. | Found: Users need a Microsoft Copilot license. You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. Users need licenses for the Microsoft 365 apps and services where they plan to use Copilot. | Fix: In licensing.notes and the Licence paragraph, replace the qualifying-prerequisite requirement with: 'Users need a Microsoft Copilot licence. Microsoft says it can be purchased without a qualifying Microsoft 365 subscription; users need licences for the Microsoft 365 apps and services where they plan to use Copilot.' Keep the remaining list-reference licensing statements unchanged. Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: At rollout / admin-path: Restricted Content Discovery is under SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot. | Found: expand **Sites** and select **Active sites**. ... Select the site you want to configure. ... Open the **Settings** tab, and then turn **Restrict content from Microsoft Copilot** on. | Fix: Keep the cited path. Add: 'Microsoft's readiness guidance at https://learn.microsoft.com/sharepoint/get-ready-copilot-sharepoint-advanced-management#step-3-prevent-accidental-oversharing instead labels the setting Restrict content discovery > On.' | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
-->
