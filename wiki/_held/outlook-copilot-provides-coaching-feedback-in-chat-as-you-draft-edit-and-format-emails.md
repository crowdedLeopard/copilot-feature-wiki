---
title: "Outlook: Copilot coaching on email drafts moves into Copilot chat, with suggestions applied one by one"
slug: "outlook-copilot-provides-coaching-feedback-in-chat-as-you-draft-edit-and-format-emails"
roadmapId: 559418
topic: "m365-copilot"
products: ["Outlook","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot coaching for Outlook drafts now opens in the Copilot chat pane, where users pick which suggestions Copilot applies to the email in place. Launched on all Outlook platforms. No coaching-only admin switch; tell users and the service desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview lists coaching tips in Outlook among the in-app features of Microsoft 365 Copilot (Basic), and says Microsoft 365 Copilot (Premium) includes everything in Basic. Some features are subject to fair use limits. Nothing specific to the chat-based version is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["outlook","copilot-chat","m365-copilot","app-management","group-policy","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 559418"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559418"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
  - title: "Office 365 Management Activity API schema"
    url: "https://learn.microsoft.com/office/office-365-management-api/office-365-management-activity-api-schema"
    kind: "learn"
  - title: "Whether the Copilot app, which provides Copilot Chat in Outlook, is blocked for the organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Whether Copilot features in Office apps, Outlook included, are available (connected experiences that analyse content) (Group Policy Management)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Audit search for Copilot interactions, Outlook included (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Audit search for Copilot interactions, Outlook included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["outlook-draft-edit-and-format-emails-conversationally-with-copilot-in-outlook-552595","outlook-inline-chat-for-email-drafting","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","m365-copilot-summarize-email-with-copilot-chat-in-outlook"]
controls:
  - governs: "Whether the Copilot app, which provides Copilot Chat in Outlook, is blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins only. Blocks the Copilot app across Outlook, licensed users included; not a coaching-only control."
  - governs: "Which users can self-install and use the Copilot app in Outlook"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins only. Does not affect apps an admin has already deployed."
  - governs: "Whether Copilot features in Office apps, Outlook included, are available (connected experiences that analyse content)"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy usercontentdisabled = 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Registry value 1=Enabled, 2=Disabled. If not configured, the experiences are available. Covers Copilot in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android."
  - governs: "Separate switch for Copilot coaching in Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Not in the Copilot settings page or the Set-OwaMailboxPolicy reference at the time of writing (December 2026)."
  - governs: "Audit search for Copilot interactions, Outlook included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -RecordType CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Outlook interactions carry AppHost Outlook. Logged as part of Audit (Standard)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-18T23:00:06"
changes:
  - date: "2026-12-03"
    note: "New briefing: Outlook coaching moves into Copilot chat with per-suggestion apply; lists the existing Copilot in Outlook controls and audit search."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "d7e6ec1c4a7ee80bf4f56cac878e2907"
---

## What's changing

Copilot's coaching feedback on email drafts in Outlook now appears in the Copilot chat pane, and Copilot applies the suggestions the user picks directly to the message. Microsoft's release notes describe the difference: previously, Outlook users got coaching feedback in the canvas and could only apply all suggestions at once; now Copilot chat offers the suggestions, users choose which to apply and can refine them, and Copilot chat updates the email content in place.

The user starts it. Microsoft's steps are to start composing an email and select **Get Coaching**, after which the Copilot chat pane opens with coaching suggestions.

The roadmap item is **Launched**, General Availability, with a target of May CY2026, for Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS, Mac and Web. The Microsoft 365 Copilot release notes list it in the release of August 11, 2026 (updates released between July 28, 2026, and August 11, 2026), for Android, Windows, iOS, Mac and Web.

## Why it matters

This is a redesign of coaching that users already have, so it reaches them without an administrator doing anything; what changes is where the feedback appears and how much say the user has over it. Applying suggestions one at a time, and refining them in chat, gives users finer control than the old apply-all approach, and moves coaching into the Copilot chat pane.

Expect questions from users who learned the old canvas experience, and update guidance or training that shows the old coaching screens. Where the organisation already limits Copilot in Outlook, confirm how those existing controls affect the new pane; Microsoft documents no coaching-only control.

## Risk assessment

**Data exposure**
- Coaching gives feedback on the draft the user is writing; the roadmap describes no new data source. Microsoft's privacy page states that personal data collected from connected experiences in Microsoft 365 isn't used to train large language models, including those used by Copilot.

**Security & identity**
- No change: the roadmap describes no new connector, permission or sign-in.

**Autonomy & actions**
- Copilot chat edits the email in place, but with the suggestions the user chooses, according to the release notes. The user still decides what is sent.

**Change & support**
- The old canvas experience applied all suggestions at once; the new one works in the chat pane. Expect support questions and update internal guides.
- Microsoft documents no coaching-only switch. The documented controls, the Copilot app in Integrated Apps and the connected-experiences policy, act on Copilot in Outlook as a whole (rows 1 to 3).

## Cost and licensing

- **Licence:** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) lists "use the coaching tips to improve clarity, sentiment and tone" among the Outlook in-app features of **Microsoft 365 Copilot (Basic)**, which it describes as users without the Copilot add-on licence who have access to Copilot capabilities inside apps. **Microsoft 365 Copilot (Premium)**, the add-on licence, includes everything in Basic. The same page says Basic doesn't include full chat integration; how that applies to coaching now that it runs in the chat pane is not yet published.
- **Limits:** the overview says some features are subject to fair use limits.
- **Meter:** the release notes and the overview describe no meter or charge for coaching.
- **Indirect costs:** user communication and updated training material for the new coaching flow.

## Scope

- **Users:** Outlook users with access to Copilot coaching; see Cost and licensing for the licence tiers Microsoft lists.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Android, Desktop, iOS, Mac and Web on the roadmap; the release notes list Android, Windows, iOS, Mac and Web.
- **Rollout:** Launched; listed in the Microsoft 365 Copilot release notes of August 11, 2026.
- **Roles:** the Integrated Apps controls are only available to Global Admins, according to Microsoft's Integrated Apps page.

## Governance guidance

### Before rollout
- Confirm whether the Copilot app is available, scoped or blocked for Outlook users in Integrated Apps (rows 1 and 2).
- Check whether the policy for connected experiences that analyse content is disabled for any users; Microsoft says Copilot features in Outlook are then unavailable on Windows, Mac, iOS and Android (row 3).
- Update user guides and training that show the old canvas coaching and its apply-all approach.

### At rollout
- Tell users that **Get Coaching** now opens the Copilot chat pane, that they choose which suggestions to apply, and that they remain responsible for the email they send.
- Brief the service desk on the new flow so that requests to restore the old canvas experience get a consistent answer.

### After rollout
- Review CopilotInteraction audit records with AppHost Outlook in Microsoft Purview Audit to see how Copilot in Outlook is used (row 5).
- Watch the Microsoft 365 Copilot release notes and Message center for a coaching-specific setting (row 4).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app, which provides Copilot Chat in Outlook, is blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admins only. Blocks the Copilot app across Outlook, licensed users included; not a coaching-only control.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app in Outlook</strong><br><small>Group</small><br><small class="controls__note">Global Admins only. Does not affect apps an admin has already deployed.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features in Office apps, Outlook included, are available (connected experiences that analyse content)</strong><br><small>User</small><br><small class="controls__note">Registry value 1=Enabled, 2=Disabled. If not configured, the experiences are available. Covers Copilot in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy usercontentdisabled = 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Copilot coaching in Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Not in the Copilot settings page or the Set-OwaMailboxPolicy reference at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, Outlook included</strong><br><small>Tenant</small><br><small class="controls__note">Outlook interactions carry AppHost Outlook. Logged as part of Audit (Standard).</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -RecordType CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no setting that turns coaching off on its own: the Copilot settings page in the Microsoft 365 admin center and the Set-OwaMailboxPolicy reference list no Outlook coaching setting at the time of writing (December 2026). The controls that reach it are broader.

**Integrated Apps (rows 1 and 2).** Microsoft's Manage Copilot Chat page says the Copilot app provides Copilot Chat in Outlook (web, desktop, mobile), and that blocking it through Integrated Apps blocks it across Outlook, including for users with a Microsoft 365 Copilot licence. The availability setting does not affect apps an admin has deployed. Whether the block removes the **Get Coaching** button in compose is not stated.

**Connected experiences (row 3).** Disabling *Allow the use of connected experiences in Office that analyze content* makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android, not only coaching. Microsoft says the policy can also be set with Cloud Policy. The page's list of devices does not include Outlook on the web.

**Audit (row 5).** Copilot interactions are logged as part of Audit (Standard), with no extra configuration where auditing is enabled.

## Open questions

- Does blocking or scoping the Copilot app in Integrated Apps also remove the **Get Coaching** button from Outlook compose? Watch the Manage Copilot Chat page.
- Do Microsoft 365 Copilot (Basic) users keep coaching now that it runs in the chat pane, given that Basic does not include full chat integration? Watch the Copilot overview.
- Will Microsoft add a coaching-specific setting, or a way to remove coaching from Outlook on the web other than the Copilot app block? Watch Message center.
- Can coaching interactions be told apart from other Copilot in Outlook interactions in the audit log?

<!-- rationale
risk: Low. Coaching works on the draft the user has open and changes it only with the suggestions the user picks; the existing Copilot controls for Outlook still apply.
cost: Low. Microsoft lists Outlook coaching among the in-app features of Microsoft 365 Copilot (Basic), which Premium includes; the cost the sources show is communication and support time.
impact: Medium. Everyone who uses Get Coaching in Outlook sees a redesigned experience: suggestions arrive in the chat pane and are applied one by one instead of all at once.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].note; Governance controls table; Governance guidance: After rollout / behaviour: Outlook interactions carry AppHost Outlook. | Found: OutlookOnCanvas | Copilot inline in Outlook compose. ... OutlookSidepane | Copilot in Outlook side pane. ... This value explicitly captures that side pane interaction. | Fix: Replace 'Outlook interactions carry AppHost Outlook' with 'Microsoft documents Outlook, OutlookOnCanvas and OutlookSidepane AppHost values; the mapping specific to chat-based coaching is not stated.' In After rollout, replace 'with AppHost Outlook' with 'using the documented Outlook-related AppHost values'. Retain https://learn.microsoft.com/purview/audit-copilot. | Source: https://learn.microsoft.com/purview/audit-copilot
- [unsupported, blocker] Risk assessment: Change & support; Governance controls introduction; rationale: risk / applicability: The Integrated Apps controls act on Copilot in Outlook as a whole and are established controls over the new coaching experience. | Found: Searched: Outlook Get Coaching block Integrated; Outlook Copilot coaching Get Coaching disable admin policy PowerShell coaching chat. Read Manage Copilot Chat and Integrated Apps: they establish control of the Copilot app/Chat, not all Outlook Copilot features or coaching. | Fix: Replace the Risk assessment sentence about rows 1 to 3 with 'Integrated Apps governs the Copilot app and Copilot Chat in Outlook; its effect on Get Coaching is not stated. The connected-experiences policy governs Copilot features in the supported Outlook apps.' Replace 'The controls that reach it are broader' with 'The documented controls below have broader scopes; their documented reach is described separately.' In the risk rationale replace 'the existing Copilot controls for Outlook still apply' with 'Microsoft documents broader connected-experiences controls for Copilot features in Outlook'. Retain the Manage Copilot Chat and privacy-page citations.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Governance guidance: At rollout / behaviour: Microsoft's new coaching instructions say to compose an email and click Get Coaching to open the chat pane. | Found: Open Outlook and start composing a new email. ... Click Get Coaching. 3 The Copilot chat pane automatically opens with coaching suggestions. | Fix: Add: 'Microsoft's Support article still describes Copilot > Coaching by Copilot and Apply all suggestions, rather than the chat flow described in the release notes.' Cite https://support.microsoft.com/office/email-coaching-with-copilot-in-outlook-91a3cd56-1586-4a31-85c7-2eb8cdb02405. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes
- [supported, minor] Risk assessment: Autonomy & actions; Governance guidance: At rollout / behaviour: The user decides when to send the coached email. | Found: Once you're satisfied, send your email. | Fix: Add https://support.microsoft.com/office/email-coaching-with-copilot-in-outlook-91a3cd56-1586-4a31-85c7-2eb8cdb02405 to sources for the statement that the user sends the email. | Source: https://support.microsoft.com/office/email-coaching-with-copilot-in-outlook-91a3cd56-1586-4a31-85c7-2eb8cdb02405
- [supported, minor] controls[2].note; Governance guidance: Before rollout; Governance controls: Connected experiences / applicability: Disabling connected experiences that analyze content makes Copilot unavailable in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS and Android. | Found: If you turn off connected experiences that analyze your content ... Microsoft Copilot features won't be available ... Excel ... OneNote ... Outlook ... PowerPoint ... Word ... running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: Add 'when running the most current version of these apps' to the cross-platform applicability sentence and controls[2].note, retaining the existing privacy-page citation. | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
-->
