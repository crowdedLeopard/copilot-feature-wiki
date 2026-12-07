---
title: "Outlook: Copilot meeting preparation in classic Outlook for Windows"
slug: "outlook-prepare-for-meetings-with-copilot-in-classic-outlook-for-windows"
roadmapId: 542186
topic: "modern-work"
products: ["Outlook"]
summary: "Users with a Microsoft 365 Copilot licence can ask Copilot in classic Outlook for Windows to summarise a meeting's context, tasks and documents. It has launched; admins mainly need to brief licensed users and helpdesk."
status: "launched"
releasePhase: ["Current Channel","General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
previewDate: "January CY2026"
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Microsoft's release note says the feature requires a Microsoft 365 Copilot licence. The licence options page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans. No price specific to meeting preparation is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","m365-copilot","licensing","auditing","group-policy","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 542186"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542186"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot and on-premises mailboxes"
    url: "https://learn.microsoft.com/exchange/hybrid-deployment/exchange-hybrid-and-copilot-behaviour"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that meeting preparation requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that meeting preparation requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot features, including those in Outlook, are available on Windows devices (Group Policy Management)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Audit search for Copilot interactions, Outlook included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-prepare-with-copilot-from-a-meeting-invitation","m365-copilot-meeting-prepare-from-up-next","outlook-new-copilot-entry-point-in-classic-outlook","oversharing","auditing"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot licence that meeting preparation requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License Administrator or User Administrator. Removing the licence removes all Microsoft 365 Copilot features, not only this one."
  - governs: "Whether Copilot features, including those in Outlook, are available on Windows devices"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy usercontentdisabled=dword:00000002"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Turns off Copilot in Excel, OneNote, Outlook, PowerPoint and Word together, plus other content-analysing experiences. Registry value 2 = Disabled."
  - governs: "Tenant or user switch for meeting preparation alone in classic Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no feature-specific switch at the time of writing (December 2026)."
  - governs: "Audit search for Copilot interactions, Outlook included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Copilot interactions are logged as part of Audit (Standard) when auditing is enabled."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-04-15T23:00:31"
changes:
  - date: "2026-12-07"
    note: "New briefing: Copilot meeting preparation in classic Outlook for Windows, with licence, connected-experiences policy and audit controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 40
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "b8ebaa52a80ad20e2546183a67710c2e"
---

## What's changing

Copilot can now prepare a user for a meeting from inside classic Outlook for Windows. The roadmap item describes Copilot summarising relevant context, tasks, documents and other resources for a meeting, and a chat in which the user can ask follow-up questions. Microsoft's release note says the feature was already available in new Outlook for Windows, Outlook on the web, Mac and mobile, and now extends to classic Outlook.

The release note describes the user's side only: open classic Outlook for Windows, select a meeting, open Copilot, review the summary and chat with Copilot for more detail. It lists no admin step. Both the roadmap item and the release note say the feature requires a Microsoft 365 Copilot licence.

The roadmap record shows the item as **Launched**, with a preview date of January CY2026 and a target of March CY2026, for Desktop in the Worldwide (Standard Multi-Tenant) cloud, with release phases Current Channel, General Availability and Preview. The Microsoft 365 Copilot release notes list it in the August 11, 2026 entry, covering updates released between July 28, 2026 and August 11, 2026, so the two sources give different months.

## Why it matters

For tenants that already license Microsoft 365 Copilot, this closes a gap between Outlook clients rather than adding a new kind of access: users who stayed on classic Outlook get the meeting summary that new Outlook users already had. Expect licensed users to find it on their own, because the release note describes it as something a user opens from a meeting, with no admin step.

The practical consequence is support load and expectation management. Unlicensed users on classic Outlook will not get it, and licensed users whose mailbox is still on-premises see a dimmed Copilot icon. A summary built from documents and messages is only as well scoped as the permissions behind them, so tenants with oversharing in SharePoint or OneDrive will see it surface in meeting summaries.

## Risk assessment

**Data exposure**
- The summary draws on context, tasks and documents related to the meeting. Microsoft states that Copilot only surfaces organisational data to which the user has at least view permissions, so a file the user can reach only because it is overshared can appear in a meeting summary. See /concepts/oversharing/.

**Security & identity**
- Nothing new is described: the release note names no new connection, account or consent step for meeting preparation.

**Autonomy & actions**
- The release note describes summarising and chatting; it describes no action taken on the user's behalf, such as sending mail or changing the meeting.

**Change & support**
- Users with a Microsoft 365 Copilot licence but an on-premises mailbox see the Copilot icon in Outlook (Microsoft 365 Apps) dimmed, with no experience available. Expect helpdesk calls from them and from unlicensed users who hear about the feature from colleagues.

## Cost and licensing

- **Licence:** the release note states "It requires a Microsoft 365 Copilot license." Microsoft's licence options page states that Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 subscription plans.
- **Meter:** Microsoft describes no meter for this feature; the release note ties it to the per-user licence.
- **Indirect costs:** communication to licensed classic Outlook users and helpdesk briefing.
- **Not yet published:** a price or licence term specific to meeting preparation. Microsoft publishes it only as part of the Microsoft 365 Copilot licence.

## Scope

- **Users:** those assigned a Microsoft 365 Copilot licence who use classic Outlook for Windows. Microsoft's requirements page states the user must have an Exchange Online mailbox for mailbox-grounded experiences; with an on-premises mailbox the Copilot icon in Outlook (Microsoft 365 Apps) is dimmed.
- **Roles:** assigning licences needs at least the License Administrator or User Administrator role.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant) only.
- **Platforms and channels:** Desktop; release phases Current Channel, General Availability and Preview, per the record.
- **Other clients:** new Outlook for Windows, Outlook on the web, Mac and mobile already had the feature, per the release note.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center > Users > Active users), since that licence decides who gets meeting preparation.
- Check whether your devices disable *Allow the use of connected experiences in Office that analyze content*; if they do, Copilot features, this one included, are unavailable in Outlook.
- Identify licensed users whose mailboxes are still on-premises and tell them the Copilot icon in classic Outlook will be dimmed.

### At rollout
- Brief licensed classic Outlook users that they can select a meeting and open Copilot for a summary of context, tasks and documents.
- Brief the helpdesk that unlicensed users and on-premises mailboxes will not get the feature.

### After rollout
- Search the audit log for *CopilotInteraction* records to see Copilot use in Outlook (Microsoft Purview portal > Audit).
- Review sharing on sites and files that commonly appear in meeting summaries, using the oversharing guidance at /concepts/oversharing/.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that meeting preparation requires</strong><br><small>User</small><br><small class="controls__note">Needs at least License Administrator or User Administrator. Removing the licence removes all Microsoft 365 Copilot features, not only this one.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features, including those in Outlook, are available on Windows devices</strong><br><small>User</small><br><small class="controls__note">Turns off Copilot in Excel, OneNote, Outlook, PowerPoint and Word together, plus other content-analysing experiences. Registry value 2 = Disabled.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy usercontentdisabled=dword:00000002</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or user switch for meeting preparation alone in classic Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no feature-specific switch at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, Outlook included</strong><br><small>Tenant</small><br><small class="controls__note">Copilot interactions are logged as part of Audit (Standard) when auditing is enabled.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting that turns off meeting preparation alone in classic Outlook at the time of writing (December 2026). The documented controls act on Copilot as a whole: the licence decides who has it, and the connected-experiences policy removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word together.
- The connected-experiences policy also turns off other experiences that analyse content, such as PowerPoint Designer and Translator. Microsoft states that if the policy is not configured, these experiences are available. It can be set through Group Policy or Cloud Policy.
- Copilot interaction audit records are part of Audit (Standard); Microsoft states pay-as-you-go audit billing does not apply to Microsoft applications.

## Open questions

- Will Microsoft add a setting to turn off meeting preparation alone in classic Outlook, separate from Copilot as a whole? Watch the Microsoft 365 Copilot release notes and Message center.
- Which *AppHost* value do meeting-preparation interactions carry in the *CopilotInteraction* audit record: *Outlook* or *OutlookSidepane*? The audit page does not name this feature.
- Which minimum classic Outlook build carries the feature, and does it reach Monthly Enterprise Channel as well as Current Channel?
- Why does the release note list the feature in August 2026 when the roadmap targeted March CY2026, and did all Current Channel users receive it by then?

<!-- rationale
risk: Low. It brings an existing Copilot capability to another Outlook client, and Microsoft states Copilot only surfaces organisational data the user can already view.
cost: Medium. It needs the Microsoft 365 Copilot licence, an add-on for eligible plans or part of Microsoft 365 E7; no price specific to meeting preparation is published.
impact: Medium. Only users who hold a Microsoft 365 Copilot licence and work in classic Outlook for Windows notice it.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; rendered licence row / applicability: Removing the licence removes all Microsoft 365 Copilot features, not only meeting preparation. | Found: Microsoft 365 Copilot (Basic) refers to users without the Copilot add-on license, but who have access to Copilot capabilities inside apps (for example, Word or Excel). | Fix: In controls[0].note and the rendered licence row, replace 'Removing the licence removes all Microsoft 365 Copilot features, not only this one.' with 'Meeting preparation requires a Microsoft 365 Copilot licence.' The existing release-notes source supports this narrower statement. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview#copilot-features-in-microsoft-365-apps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The checklist asks administrators to review site and file sharing, but that control has no corresponding controls-table row. | Found: Review sharing on sites and files that commonly appear in meeting summaries ... Table rows cover licence assignment, connected experiences, the feature-specific switch gap and audit search, not sharing. | Fix: Remove the After rollout checklist bullet 'Review sharing on sites and files that commonly appear in meeting summaries, using the oversharing guidance at /concepts/oversharing/.' Keep the existing oversharing discussion in Risk assessment; do not add an unverified control row.
-->
