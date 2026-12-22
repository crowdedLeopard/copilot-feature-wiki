---
title: "Outlook on the web: inline Copilot chat for drafting emails without opening the sidebar"
slug: "outlook-inline-chat-for-email-drafting"
roadmapId: 570440
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans an inline Copilot chat in the Outlook on the web compose window, so users can draft with Copilot without opening the Copilot Chat sidebar (target December CY2026). Admins mainly need to brief users and check who has the Copilot app."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview lists \"Outlook: Draft emails\" among Microsoft 365 Copilot (Basic) in-app features, and says Microsoft 365 Copilot (Premium) includes everything in Basic. Nothing specific to inline chat is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","m365-copilot","copilot-chat","app-management","auditing"]
sources:
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 570440"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570440"
    kind: "roadmap"
  - title: "Audit records of Copilot interactions in Outlook (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
  - title: "Release Notes for Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Office 365 Management Activity API schema"
    url: "https://learn.microsoft.com/office/office-365-management-api/office-365-management-activity-api-schema"
    kind: "learn"
videos: []
related: ["outlook-draft-edit-and-format-emails-conversationally-with-copilot-in-outlook","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-enterprise","app-management"]
controls:
  - governs: "Whether the Copilot app, which provides Copilot Chat in Outlook, is blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator only. Microsoft documents this as blocking the Copilot app in Outlook, including licensed users."
  - governs: "Which users can self-install and use the Copilot app in Outlook"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator only. Microsoft suggests assigning a group of licensed users to keep the app from unlicensed users. Availability settings do not affect admin-deployed apps; existing admin deployments remain honoured."
  - governs: "Separate switch for the inline chat in Outlook on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "The Copilot settings page and the Set-OwaMailboxPolicy reference list no Outlook drafting or inline chat setting at the time of writing (November 2026)."
  - governs: "Audit records of Copilot interactions in Outlook"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <start date> -EndDate <end date> -RecordType CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Logged as part of Audit (Standard). Filter exported results on AppHost (Outlook, OutlookOnCanvas)."
confidence: "medium"
created: "2026-11-27"
updated: "2026-11-27"
roadmapModified: "2026-11-05T23:59:28"
changes:
  - date: "2026-11-27"
    note: "First briefing for the inline Copilot chat in Outlook on the web compose, with the Copilot app controls and audit records that apply today."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-27"
    note: "Corrected the Premium data-grounding statement to include the Work IQ setting, narrowed the data-access claim in Why it matters, and noted that app availability settings do not affect admin-deployed Copilot apps."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-27"
    note: "Corrected the rollout-mechanics statement using the Copilot release notes' safe deployment model, and stated that whether Copilot app access controls remove the new inline chat from compose is not documented."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-22"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 65
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "de072087fb00275a8bbcd0e86985039e"
---

## What's changing

Microsoft plans to add an inline chat component to email drafting in Outlook, so that users can work with Copilot on a draft without opening Copilot Chat in the sidebar. The roadmap item says this replaces opening Copilot Chat every time a user wants Copilot's help to draft a message.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The item does not say where in the compose window the chat appears, what Copilot can change in the draft, whether the user approves each change, or whether the sidebar remains available alongside it.

The roadmap item lists the Web platform and Worldwide (Standard Multi-Tenant) only. Its status is In development, the release phase is General Availability and the target is December CY2026. That is a target, not a shipped date. No Message Center post for this item was supplied.

## Why it matters

The roadmap describes a new way to reach Copilot while writing mail in Outlook on the web; it does not specify the inline chat's data-access scope. Microsoft has not stated what happens on arrival, and no source says the sidebar is removed. Expect users who already draft with Copilot to see a new chat inside compose from about the December CY2026 target, and expect questions from people who did not ask for it.

The decisions are small: who should have the Copilot app in Outlook, what users are told about checking Copilot's text before they send, and whether audit records from Outlook drafting matter to your compliance team. Microsoft documents no switch for the inline chat on its own; the documented app-level controls govern Copilot app access, not a confirmed switch for this new compose component.

## Risk assessment

**Data exposure**
- The roadmap describes a new entry point, not new data sources. Microsoft's Copilot overview says Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) can use open content in Outlook but not organisational data through Microsoft Graph, while Premium can automatically use Microsoft Graph and Work IQ; when Work IQ is off, responses are not grounded in Microsoft Graph and Work IQ. Which of these applies to the inline chat is not stated; confirm in a pilot what it draws on.

**Security & identity**
- No new connector, agent or permission is described. Blocking the Copilot app in Integrated Apps needs the Global Administrator role on Microsoft's page.

**Autonomy & actions**
- The roadmap says users interact with Copilot inline to draft a message. It does not say whether Copilot writes into the draft directly or whether it can send; test this before describing the feature to users.

**Change & support**
- Expect service desk questions where the chat appears in compose for users who never opened the sidebar, and confusion about whether the sidebar has gone.

## Cost and licensing

**Licence.** Microsoft's Copilot overview lists "Outlook: Draft emails, summarize threads, and use the coaching tips to improve clarity, sentiment and tone" among the in-app features of Microsoft 365 Copilot (Basic), which it describes as users without the Copilot add-on licence who have access to Copilot capabilities inside apps. It says Microsoft 365 Copilot (Premium) includes everything in Basic. The same page lists Copilot Chat in Outlook among the ways to reach Copilot Chat (Basic). No page states which of these covers the inline chat.

**Meter.** A price or meter specific to inline chat is not yet published at the time of writing (November 2026). The overview says some features are subject to fair use limits; it does not say whether this one is.

**Audit.** Microsoft's audit page says Copilot activities are logged as part of Audit (Standard), and that pay-as-you-go audit billing does not apply to Microsoft applications.

**Indirect costs.** Admin time for a pilot, user communication and service desk briefing.

## Scope

**Who and where.** The roadmap lists Outlook on the Web, Worldwide (Standard Multi-Tenant), status In development, General Availability, target December CY2026. Other Outlook clients and the US Government clouds are not listed on the item.

**Licences.** See Cost and licensing: the overview places Outlook email drafting in Microsoft 365 Copilot (Basic); the licence for inline chat is not stated.

**Roles.** Integrated Apps controls are available only to Global Administrators on Microsoft's page. For Copilot settings in the Microsoft 365 admin center, Microsoft's page says to use an appropriate admin role, such as AI Administrator.

**Rollout mechanics and prerequisites.** The roadmap gives no item-specific rollout window. Microsoft's Copilot release notes describe gradual deployment to a subset of users within a tenant before expansion across the organisation. Item-specific prerequisites are not stated.

## Governance guidance

### Before rollout
- Check both Copilot app availability and existing admin deployments in Integrated Apps; restricting self-installation does not remove admin-deployed access (rows 1 and 2).
- Decide with the compliance team whether Copilot use in Outlook needs reviewing in the audit log (row 4).
- Draft a user note that a Copilot chat may appear inside the compose window and that the sender remains responsible for the email.

### At rollout
- Test the inline chat with a pilot mailbox in Outlook on the web to see whether it writes into the draft directly and whether the sidebar remains.
- Brief the service desk that Microsoft documents no switch for the inline chat on its own (row 3). Microsoft documents Copilot app access controls, but whether they remove this new inline chat from compose is not stated.

### After rollout
- Search the audit log for Copilot interactions and look at the AppHost values Outlook and OutlookOnCanvas to see how drafting use is recorded (row 4).
- Watch the roadmap item and the Copilot release notes for the shipped behaviour and any new admin setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app, which provides Copilot Chat in Outlook, is blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator only. Microsoft documents this as blocking the Copilot app in Outlook, including licensed users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app in Outlook</strong><br><small>Group</small><br><small class="controls__note">Global Administrator only. Microsoft suggests assigning a group of licensed users to keep the app from unlicensed users. Availability settings do not affect admin-deployed apps; existing admin deployments remain honoured.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the inline chat in Outlook on the web</strong><br><small>Tenant</small><br><small class="controls__note">The Copilot settings page and the Set-OwaMailboxPolicy reference list no Outlook drafting or inline chat setting at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit records of Copilot interactions in Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Logged as part of Audit (Standard). Filter exported results on AppHost (Outlook, OutlookOnCanvas).</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;start date&gt; -EndDate &lt;end date&gt; -RecordType CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Blocking the Copilot app in Integrated Apps is tenant-wide: Microsoft's Manage Copilot Chat page says it blocks Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web, including for users with a Microsoft 365 Copilot licence. Microsoft describes the block as applying to the Copilot app in Outlook.

To keep Copilot Chat from unlicensed users without blocking it for everyone, Microsoft's page says to choose **Specific users/group in the organization can install** and assign a group of licensed users. Availability settings do not affect admin-deployed apps; existing admin deployments remain honoured. The Integrated Apps controls need the Global Administrator role.

Microsoft Graph documents a beta block operation for Copilot packages, which needs a Microsoft Agent 365 licence; its page does not say that the Copilot app itself is blocked through it.

Microsoft's audit page lists an AppHost value OutlookOnCanvas for "Copilot inline in Outlook compose", described as the on-canvas helper in the compose window as opposed to a separate Copilot pane. Whether the new inline chat is recorded under that value or under Outlook is not stated.

## Open questions

- Does the inline chat replace the Copilot Chat sidebar in Outlook on the web, or sit alongside it? Watch the roadmap item and the Microsoft 365 Copilot release notes.
- Which licence covers inline chat: Copilot Chat (Basic), Microsoft 365 Copilot (Basic) or Premium, and does it use organisational data for Premium users?
- Does blocking or scoping the Copilot app in Integrated Apps also remove the inline chat from compose?
- Will Microsoft add a separate admin or user setting for the inline chat, for example in Outlook on the web mailbox policies?
- Are inline chat interactions audited under AppHost OutlookOnCanvas or Outlook?

<!-- rationale
risk: Low. The roadmap describes a new place to talk to Copilot while drafting, not new data access or new actions, and the Copilot app's Integrated Apps block covers Copilot in Outlook.
cost: Low. Microsoft's Copilot overview lists Outlook email drafting among Microsoft 365 Copilot (Basic) in-app features; no price or meter for inline chat is published, so the known cost is admin and support time.
impact: Medium. Users who draft email with Copilot in Outlook on the web notice a new inline chat in compose; other users and other Outlook clients are not named in the roadmap item.
-->

<!-- verifier-findings (2026-12-22, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: first paragraph after table / applicability: Manage Copilot Chat says the block covers the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web. | Found: This setting blocks Copilot in the Microsoft Copilot app, Teams, Outlook, and Copilot Chat on the web for all users. | Fix: Append: 'Microsoft guidance differs on Teams: the Integrated Apps article says the app is blocked only in the Microsoft Copilot application and Outlook, while Teams continues to honor its Teams admin center settings (https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365#how-to-block-an-app).' | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
- [supported, minor] Risk assessment: Data exposure / behaviour: The overview says Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) cannot use organizational data through Microsoft Graph. | Found: Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) can't use organizational data via Microsoft Graph when interacting with Copilot Chat. | Fix: After the Basic/Premium comparison, add: 'Microsoft documentation differs on Outlook work-data access: the July 1, 2026 Copilot release notes say affected Outlook users gain reasoning over their inbox, calendar, meetings and other enterprise data without requiring a Microsoft 365 Copilot licence (https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-01,-2026). Neither source identifies the data scope of this new inline chat.' | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
