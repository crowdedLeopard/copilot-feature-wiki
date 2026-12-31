---
title: "Microsoft Teams: Copilot Chat in chats, channels, calls and meetings"
slug: "microsoft-teams-copilot-chat-for-teams-chats-channels-calling-and-meetings"
roadmapId: 501107
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat, including for users without a Microsoft 365 Copilot licence, is reachable from Teams chats, channels, calls and meetings. It is launched; decide who gets the Copilot app in Teams and set its availability."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's Teams AI overview lists the Copilot Chat app with Microsoft Business or Microsoft 365 (E3/E5/F1/F3/A3/A5/G3/G5) plus Teams Enterprise, with no extra licence. The Copilot requirements page says a Microsoft Copilot licence isn't required for Copilot Chat."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","copilot-chat","app-management","unlicensed-users","usage-reports"]
sources:
  - title: "Microsoft 365 Roadmap 501107"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501107"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Overview of AI in Microsoft Teams for IT admins"
    url: "https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Pin Microsoft Copilot Chat in the Microsoft 365 apps"
    url: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "copilotReportRoot: getMicrosoft365CopilotUsageUserDetail"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/reports/copilotreportroot-getmicrosoft365copilotusageuserdetail"
    kind: "learn"
  - title: "November 2026 announcements"
    url: "https://learn.microsoft.com/partner-center/announcements/2026-november"
    kind: "learn"
  - title: "Whether the Copilot app, which provides Copilot Chat in Teams, is allowed or blocked for the organisation (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Copilot app, which provides Copilot Chat in Teams, is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Which users and groups can use the Copilot app in Teams (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Copilot Chat usage in Teams by users without a Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage"
    kind: "learn"
videos: []
related: ["microsoft-teams-copilot-chat-for-chats-channels-calls-and-meetings-in-gcc-gcc-high-and-dod","app-management","m365-copilot-access-copilot-chat-in-your-m365-apps","enterprise-data-protection","usage-reports"]
controls:
  - governs: "Whether the Copilot app, which provides Copilot Chat in Teams, is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "A single Copilot app is managed for all users regardless of licence (Manage Copilot Chat)."
  - governs: "Which users and groups can use the Copilot app in Teams"
    scope: "group"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -AppAssignmentType UsersAndGroups -OperationType Add -Groups <group-ids>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "App centric management. Changes take up to 24 hours, rarely up to six days, to reach clients."
  - governs: "Copilot Chat usage in Teams by users without a Microsoft Copilot licence"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Reports > Usage > Reports > Microsoft Copilot > Copilot Chat"
      docs: "https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage"
    api: null
    note: "Report includes a Last activity date of Teams column. Graph reports APIs exclude unlicensed Copilot Chat usage; Microsoft points to the Purview audit log instead."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-05"
roadmapModified: "2026-03-24T23:15:57"
changes:
  - date: "2026-12-04"
    note: "New briefing: Copilot Chat in Teams chats, channels, calls and meetings, with the Teams admin center controls for who gets it."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the cost rationale to scope pay-as-you-go work-data agents to Copilot Chat (Basic) users, reworded the opening of Why it matters, the help desk briefing step and the pinning note, and completed two admin paths."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the meters paragraph to scope included web-grounded agents and pay-as-you-go custom agents to the Copilot Chat (Basic) experience, as the Copilot overview states."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 62
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "799ab4350d830b21ece1a6f3216295d9"
---

## What's changing

Microsoft Copilot Chat can now be opened from Teams chats, channels, calls and meetings, not only from its own app in Teams. Microsoft's Copilot release notes (April 7, 2026) say Copilot Chat "is now accessible across Teams chats, channels, calling, and meetings", on Windows, Mac and web, "with mobile support coming soon".

Copilot Chat is the chat experience Microsoft includes with Microsoft 365 for users who do not hold a Microsoft 365 Copilot licence. Microsoft's Teams AI overview says that without a Microsoft Copilot licence, Copilot's responses in the Copilot Chat app are only grounded in public web data. Microsoft's Copilot overview adds that Copilot Chat in apps such as Teams and Outlook is aware of the content a user has open and can use it. Microsoft Learn does not yet describe what Copilot Chat does inside a chat, channel, call or meeting in more detail than that.

The roadmap item is **Launched**, with a target of February CY2026, for Desktop, Mac and Web in the Worldwide (Standard Multi-Tenant) cloud, in General Availability and Targeted Release. The release notes list the change among updates released between March 24 and April 7, 2026. A separate briefing covers [GCC, GCC High and DoD](/features/microsoft-teams-copilot-chat-for-chats-channels-calls-and-meetings-in-gcc-gcc-high-and-dod/).

## Why it matters

This brings Copilot Chat into Teams chats, channels, calls and meetings, including for users without a Microsoft 365 Copilot licence. Copilot Chat is pinned by default in Microsoft 365 apps, so tenants that have not restricted the Copilot app in Teams should expect users without a Copilot licence to start pasting or pointing Copilot at chat and meeting content.

The decision for service owners is who gets it. Microsoft's Manage Copilot Chat page describes one Copilot app in Teams for all users regardless of licence, managed in the Teams admin center. Tenants that want Copilot Chat in Teams only for Microsoft 365 Copilot licence holders have to set that app's availability; otherwise it stays with everyone it already reaches. Expect help desk questions about why answers differ between licensed and unlicensed colleagues and about usage limits.

## Risk assessment

**Data exposure**
- Copilot Chat in Teams can use the content a user has open, according to Microsoft's Copilot overview, so chat, channel and meeting content the user can already see may go into prompts.
- Microsoft's Teams AI overview says prompts, files and responses using the Copilot Chat app never leave the organisation's Microsoft 365 service boundary, including those that access public web data.

**Security & identity**
- Who can reach Copilot Chat in Teams is decided by the Copilot app's status and availability in the Teams admin center (rows 1 and 2).

**Autonomy & actions**
- The release notes describe asking questions and generating insights. Microsoft Learn does not describe Copilot Chat taking actions in chats or meetings on its own.

**Change & support**
- Two Microsoft pages disagree on whether blocking the Copilot app in Integrated Apps in the Microsoft 365 admin center also blocks it in Teams (see the notes under the controls). Use the Teams admin center for Teams.
- Microsoft introduced fair use limits for more Copilot Chat features in November 2026 for users without a Microsoft 365 Copilot licence; admins can't view or adjust them, so expect users to meet limits the help desk cannot lift.

## Cost and licensing

**Licence.** Microsoft's [Teams AI overview](https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview) lists the Copilot Chat app among Teams AI features that don't require extra licences, just a Microsoft 365 subscription and a Teams licence (Microsoft Business Basic, Standard or Premium, or Microsoft 365 E3/E5/F1/F3/A3/A5/G3/G5, with Teams Enterprise or Teams Enterprise (EEA)). The [Copilot requirements page](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) says a Microsoft Copilot licence isn't required for Copilot Chat. A Microsoft Copilot licence upgrades the experience to one grounded in work data.

**Meters.** For the Copilot Chat (Basic) experience, Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says declarative agents grounded in instructions and public websites are included, and access to custom or other agents is pay-as-you-go only. No charge specific to using Copilot Chat in Teams chats or meetings is published.

**Limits.** Microsoft's [November 2026 partner announcement](https://learn.microsoft.com/partner-center/announcements/2026-november#copilot-chat-limits-for-users-without-a-microsoft-365-copilot-license) says fair use limits for additional Copilot Chat features apply to users without a Microsoft 365 Copilot licence using Copilot Chat on web, desktop and mobile apps, that admins can't view or adjust them, and that Microsoft doesn't publish the specific limits.

**Indirect costs.** Admin time to set app availability and brief the help desk.

## Scope

- **Users:** users with Microsoft Business (Basic, Standard, Premium) or Microsoft 365 (E3/E5/F1/F3/A3/A5/G3/G5) and Teams Enterprise, per the Teams AI overview; Microsoft 365 Copilot licence holders get the work-data experience.
- **Surfaces:** Teams chats, channels, calling and meetings.
- **Platforms:** Desktop, Mac and Web per the roadmap record; the release notes say mobile support is coming soon.
- **Cloud:** Worldwide (Standard Multi-Tenant) per the roadmap record.
- **Release phase:** General Availability and Targeted Release.
- **Rollout of admin changes:** app availability changes take up to 24 hours, and in rare cases up to six days, to reach clients.

## Governance guidance

### Before rollout
- Decide whether Copilot Chat in Teams should reach all users or only Microsoft 365 Copilot licence holders, using the steps on Microsoft's Manage Copilot Chat page.
- Check the Copilot app's status in the Teams admin center under Teams apps > Manage apps (row 1).
- Set the Copilot app's availability to a group of licensed users if you are restricting it, on the app's Users and groups tab (row 2).
- Brief the help desk that the Teams AI overview describes public-web-only grounding, while the Copilot overview also documents using open Teams content without the Copilot add-on; fair use limits cannot be raised by admins.

### At rollout
- Allow up to 24 hours, and in rare cases six days, for availability changes to reach Teams clients before testing.
- Tell users that Copilot Chat in a chat or meeting can use the content they have open, so they know what they are sharing with it.

### After rollout
- Review the Copilot Chat usage report's Last activity date of Teams column to see unlicensed use (row 3).
- Watch the Copilot release notes and Message center for mobile support and any Teams-specific setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app, which provides Copilot Chat in Teams, is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">A single Copilot app is managed for all users regardless of licence (Manage Copilot Chat).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use the Copilot app in Teams</strong><br><small>Group</small><br><small class="controls__note">App centric management. Changes take up to 24 hours, rarely up to six days, to reach clients.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -AppAssignmentType UsersAndGroups -OperationType Add -Groups &lt;group-ids&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot Chat usage in Teams by users without a Microsoft Copilot licence</strong><br><small>Tenant</small><br><small class="controls__note">Report includes a Last activity date of Teams column. Graph reports APIs exclude unlicensed Copilot Chat usage; Microsoft points to the Purview audit log instead.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Reports › Usage › Reports › Microsoft Copilot › Copilot Chat <a href="https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft's [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat) page says Copilot Chat in Teams is managed through the Copilot app in the Teams admin center, with a single Copilot app for all users regardless of licence. To keep it to licensed users, the page says to allow Copilot Chat in Teams only for them and not to pin the Copilot app in app setup policies for unlicensed users.
- Row 2 uses [app centric management](https://learn.microsoft.com/microsoftteams/app-centric-management). The Teams app management page says the older app permission policies are deprecated.
- Pinning in Teams is changed only through app setup policies in the Teams admin center, according to the [pinning page](https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar); selecting Do not pin Copilot in the Microsoft 365 admin center does not override a Copilot-pinned Teams app setup policy.
- The Integrated Apps **Block app** control in the Microsoft 365 admin center is described two ways. The Manage Copilot Chat page says it blocks Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web. The [Integrated Apps page](https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365) says a block there applies only in the Microsoft Copilot application and Outlook, and Teams keeps the Teams admin center setting.
- Microsoft Graph usage report APIs return data only for licensed users. The [Graph report page](https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/reports/copilotreportroot-getmicrosoft365copilotusageuserdetail) points to the Purview audit log, Search-UnifiedAuditLog or the Office 365 Management Activity API for unlicensed Copilot Chat data.

## Open questions

- Is there a setting that turns off Copilot Chat's entry points inside chats, channels and meetings while leaving the Copilot app itself available? Watch the Manage Copilot Chat page.
- Does Copilot Chat in a meeting use the meeting transcript or chat for users without a Microsoft 365 Copilot licence, given the Teams overview says their responses are grounded only in public web data?
- Do the November 2026 fair use limits apply to Copilot Chat inside Teams chats and meetings in the same way as elsewhere?
- When will mobile support arrive, and will it follow the same Teams admin center settings? Watch Message center and the Copilot release notes.

<!-- rationale
risk: Medium. Copilot Chat can use content a user has open in Teams, but it stays inside the Microsoft 365 service boundary and is governed by the Copilot app's allow, block and availability settings in the Teams admin center.
cost: Low. Microsoft's Teams AI overview lists the Copilot Chat app among features that need no extra licence beyond Microsoft 365 and Teams; the cost is admin time. For Copilot Chat (Basic) users without the Copilot add-on, work-data agents are pay-as-you-go.
impact: High. Copilot Chat is pinned by default in Microsoft 365 apps and now appears where most users spend their day: Teams chats, channels, calls and meetings.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Governance controls: Integrated Apps note / applicability: The Integrated Apps article says blocking there affects the Copilot application and Outlook, while Teams honours its Teams admin center setting. | Found: The app is only be blocked in the Microsoft Copilot application and Outlook. Teams continues to honor the current setting for Teams Apps made in the Teams admin center | Fix: Keep the attributed disagreement. Add: 'The unified agent and app management documentation says that, after a tenant is unified, app status and availability changes in either admin centre synchronise with the other.' Cite https://learn.microsoft.com/microsoftteams/uam-tac-mac, which states 'After your tenant is unified, all changes to org-wide settings, agent app, status, or availability and installation in TAC are automatically synchronized in MAC and vice versa.' | Source: https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365
- [supported, minor] controls[2].governs; Governance guidance: After rollout / applicability: The Copilot Chat usage report supports monitoring Teams use by users without a Microsoft Copilot licence. | Found: The report currently supports only users without a Microsoft Copilot license who interact with Copilot Chat in Teams, Outlook, m365.cloud.microsoft/chat, Microsoft Copilot (app), Microsoft Edge, Word, Excel, PowerPoint, and OneNote. | Fix: Keep the control and path. Add to its note: 'The usage report page says it currently supports only users without a Microsoft Copilot licence; the Copilot overview describes the report as applying to all licences.' Cite https://learn.microsoft.com/copilot/plan/copilot-overview, whose Track and increase Copilot adoption section says 'applies to all licenses'. | Source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage
-->
