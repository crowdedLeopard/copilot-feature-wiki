---
title: "Planner: Planner app with tasks, plans and Planner Agent in Outlook"
slug: "planner-available-in-outlook"
roadmapId: 513278
topic: "modern-work"
products: ["Planner"]
summary: "Planner, with its tasks, plans and Planner Agent, is available as an app in Outlook on the web and new Outlook for Windows. Users add and pin it themselves; admins should check the existing Planner app and Planner Agent settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Planner is included with Microsoft 365 and Office 365 plans such as Business Basic and Office 365 E1, E3 and E5 (Microsoft Planner for admins). Planner Agent needs a Microsoft Copilot licence. Nothing licensed separately for the Outlook app is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["planner","outlook","new-outlook","app-management","agents","admin-controls","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 513278"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513278"
    kind: "roadmap"
  - title: "What's new in Microsoft Planner | September 2026"
    url: "https://techcommunity.microsoft.com/blog/plannerblog/whats-new-in-microsoft-planner--september-2026/4560866"
    kind: "blog"
  - title: "Get Planner set up for your organization"
    url: "https://learn.microsoft.com/planner/get-planner-set-up-for-your-organization"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Turn off or restrict access to Planner Agent and Planner Agent chat in Planner"
    url: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    kind: "learn"
  - title: "Understand how disabling Loop affects Planner"
    url: "https://learn.microsoft.com/planner/understand-how-disabling-loop-affects-planner"
    kind: "learn"
  - title: "Frequently asked questions for admins about Microsoft Planner"
    url: "https://learn.microsoft.com/planner/faq-for-planner-admins"
    kind: "learn"
  - title: "Microsoft Teams apps App usage report"
    url: "https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-teams-apps-usage"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps-across-m365"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Whether the Planner app is available to users (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Whether Planner is turned on for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
videos: []
related: ["m365-copilot-planner-agent-in-m365-copilot","planner-planner-agent-chat-in-basic-plans","microsoft-teams-unified-agent-and-app-availability-management-across-m365-and-teams-admin","app-management"]
controls:
  - governs: "Whether the Planner app is available to users"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Teams Administrator or Global Administrator. Microsoft states Planner is supported on Teams, Outlook and the Microsoft 365 app; whether the block removes it from Outlook is not stated."
  - governs: "Whether Planner is turned on for the organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin. The page covers basic plans in Teams and web and other Planner endpoints; it does not name Outlook."
  - governs: "Who can use Planner Agent (basic and premium plans) and its chat (premium plans): all users or one group"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -AllowPlannerCopilot $true -PlannerCopilotAllowedGroupId <security group id>"
      docs: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    note: "Up to an hour to take effect. Planner Agent in Microsoft Copilot is managed separately in the Microsoft 365 admin center."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-19T22:58:06"
changes:
  - date: "2026-11-29"
    note: "New briefing: Planner app in Outlook on the web and new Outlook for Windows, with the Planner app block and Planner Agent PowerShell controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 63 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: removed unsupported statements that the app never appears by itself and adds no new data; narrowed the Planner Agent control to what its page covers; fixed the pilot command and the one-hour timing; cited basic-plan storage."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 75
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "c475822782b035fdcd6bba97220a020e"
---

## What's changing

Planner is now available as an app inside Outlook, bringing a user's tasks and plans, together with Planner Agent, into the inbox. Microsoft's Planner blog describes it as supporting both personal task tracking and shared plans, so users can track progress and coordinate work without leaving Outlook.

Microsoft's instructions are that users of **Outlook on the web** or the new **Outlook for Windows** select **Apps**, search for **Planner**, then add and pin it. Microsoft Learn has no page for Planner in Outlook itself at the time of writing (November 2026); the admin pages for the Planner app say that Planner is supported on Teams, Outlook and the Microsoft 365 app.

The roadmap item (513278) is **Launched**, General Availability, with a target of August CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. No Message center post was supplied for this item.

## Why it matters

This is a new place to reach Planner. Tasks and plans users already have, and Planner Agent for those licensed for it, become reachable from the mailbox, which is likely to raise Planner use among people who live in Outlook and seldom open Teams.

For the service owner, the practical questions are whether the existing Planner switches behave as expected in Outlook and whether help desk staff know how users add the app. Microsoft documents that Planner Agent tasks and status reports fail when Loop is disabled for the tenant, so tenants that have turned Loop off should test Planner Agent in Outlook before users report errors.

## Risk assessment

**Data exposure**
- The app shows the same Planner content users already reach: Microsoft's Planner FAQ says tasks in To Do and Outlook are stored in Exchange, and Microsoft's [Planner app admin page](https://learn.microsoft.com/microsoftteams/manage-planner-app) says basic plans and their tasks are stored in Azure. Microsoft does not describe any new storage for the Outlook app.

**Security & identity**
- Microsoft describes the Outlook app as bringing existing tasks and plans into the inbox and publishes no separate permission or consent step for it at the time of writing (November 2026).

**Autonomy & actions**
- Planner Agent arrives in the inbox for users with a Microsoft Copilot licence. Access to Planner Agent task execution and status reporting in basic and premium plans, and to Planner Agent chat in premium plans, is set tenant-wide or for one security group with `Set-PlannerConfiguration -AllowPlannerCopilot` (see the controls table); that page does not name Outlook, so confirm the setting takes effect there.
- Planner Agent checks for Loop access as part of the user's Microsoft 365 Copilot licence, and Loop must be enabled for the tenant. With Loop off, tasks assigned to Planner Agent fail with an **Error** label.

**Change & support**
- Blocking an app in the Teams admin center stops users installing or launching it in Teams, but Microsoft's app usage FAQ says it does not block passive exposure or usage in Outlook or the Microsoft 365 app, and advises blocking in both the Teams admin center and the Microsoft 365 admin center. Tenants that block Planner in Teams should check Outlook too.
- Users add and pin the app themselves, so expect questions about where to find it.

## Cost and licensing

- **Licence:** Planner in Microsoft 365 is included with Microsoft 365 Business Basic, Microsoft 365 Business Standard with Copilot, Microsoft 365 Business Premium with Copilot, Office 365 E1, E3 and E5, and Microsoft 365 A1 ([Microsoft Planner for admins](https://learn.microsoft.com/planner/planner-for-admins)).
- **Planner Agent:** users need a Microsoft Copilot licence ([Turn off or restrict access to Planner Agent](https://learn.microsoft.com/planner/turn-off-planner-agent)). Microsoft Planner for admins lists Planner Agent among the capabilities included with Microsoft Copilot.
- **Meter:** Microsoft documents no meter for Planner in Outlook at the time of writing.
- **Indirect costs:** admin time to check the Planner app and Planner Agent settings, and user communication.
- **Not yet published:** any licence or charge specific to the Outlook app.

## Scope

- **Users:** users with a Microsoft 365 or Office 365 plan that includes Planner; Planner Agent only for users with a Microsoft Copilot licence.
- **Clients:** the roadmap lists Desktop and Web; Microsoft's instructions name Outlook on the web and the new Outlook for Windows. Classic Outlook for Windows and Outlook mobile are not mentioned.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Roles:** Teams Administrator or Global Administrator to allow or block the Planner app; Global admin to turn Planner off with PowerShell.
- **Prerequisites:** Loop enabled for the tenant for Planner Agent tasks and status reports.

## Governance guidance

### Before rollout
- Check the **Planner** entry in Teams admin center > **Teams apps** > **Manage apps** and confirm its status matches your intent for Outlook as well as Teams.
- Run `Get-PlannerConfiguration` to confirm `IsPlannerAllowed` and `AllowPlannerCopilot` are set as intended.
- Restrict Planner Agent task execution and status reporting in basic and premium plans, and Planner Agent chat in premium plans, to a pilot security group with `Set-PlannerConfiguration -AllowPlannerCopilot $true -PlannerCopilotAllowedGroupId <security group id>` if you are not ready for every Copilot-licensed user to use it from the inbox, and test with a pilot account whether the restriction applies in Outlook.

### At rollout
- Tell users how to add the app: in Outlook on the web or new Outlook for Windows, select **Apps**, search for **Planner**, then add and pin it.
- Brief the help desk that Planner Agent errors in Outlook may come from Loop being disabled for the tenant.

### After rollout
- If Planner is blocked in the Teams admin center, test with a pilot account whether Planner still appears under **Apps** in Outlook.
- Watch the Planner Learn pages and Message center for Outlook-specific admin guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Planner app is available to users</strong><br><small>Tenant</small><br><small class="controls__note">Teams Administrator or Global Administrator. Microsoft states Planner is supported on Teams, Outlook and the Microsoft 365 app; whether the block removes it from Outlook is not stated.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is turned on for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global admin. The page covers basic plans in Teams and web and other Planner endpoints; it does not name Outlook.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can use Planner Agent (basic and premium plans) and its chat (premium plans): all users or one group</strong><br><small>Tenant</small><br><small class="controls__note">Up to an hour to take effect. Planner Agent in Microsoft Copilot is managed separately in the Microsoft 365 admin center.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -AllowPlannerCopilot $true -PlannerCopilotAllowedGroupId &lt;security group id&gt;</code> <a href="https://learn.microsoft.com/planner/turn-off-planner-agent" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents these controls for Planner and Planner Agent generally; none of their pages names Planner in Outlook. The Teams admin center block is the documented way to turn the Planner app off; Microsoft's app usage FAQ says a Teams block does not stop passive exposure in Outlook and advises blocking in both admin centres, which sync where the tenant uses unified app management. Allowing or blocking Planner needs Teams Administrator or Global Administrator. Planner Agent access policy changes can take up to an hour to take effect. Microsoft Learn documents no admin setting to pin Planner in Outlook at the time of writing (November 2026); admin pinning is documented for the Teams app bar.

## Open questions

- Does blocking the Planner app in the Teams admin center, or setting `IsPlannerAllowed` to `$false`, remove Planner from **Apps** in Outlook? Watch the Planner admin pages on Microsoft Learn.
- Does `AllowPlannerCopilot` with `PlannerCopilotAllowedGroupId` restrict Planner Agent inside Outlook as it does in Planner?
- Will classic Outlook for Windows or Outlook mobile get Planner, and on what timeline?
- Can administrators pin Planner in Outlook for users, as they can in the Teams app bar?

<!-- rationale
risk: Low. The app brings existing Planner tasks, plans and Planner Agent into Outlook, and Planner and Planner Agent already have documented tenant switches.
cost: Low. Planner is included in the Microsoft 365 and Office 365 plans Microsoft lists, and Planner Agent needs a Microsoft Copilot licence; Microsoft publishes no separate charge for the Outlook app. The cost is admin time and user communication.
impact: Medium. Any Outlook on the web or new Outlook for Windows user can add Planner from Apps, so task-heavy teams and Copilot-licensed users who use Planner Agent are the ones who notice.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Governance controls / applicability: Microsoft's app usage FAQ advises blocking an app in both Teams admin center and Microsoft 365 admin center. | Found: Block the app in both the Teams admin center and the Microsoft 365 admin center. | Fix: Replace the blanket blocking advice in Risk assessment and Governance controls with: 'Microsoft's app usage FAQ advises blocking in both admin centres; its app-management overview clarifies that tenants not migrated to unified app management must block in both, while migrated tenants can block in either. Synchronization does not prevent passive usage.' Cite https://learn.microsoft.com/microsoftteams/manage-apps-across-m365 alongside the existing app usage FAQ. | Source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-teams-apps-usage
- [supported, minor] controls[0].note; Governance controls; Open questions / applicability: The briefing presents the correctly documented Planner app block's effect on Outlook availability as unconfirmed. | Found: Ensures org-wide defaults for both admin centers are in sync and governs agent and app availability and installation across Teams, Outlook, and Microsoft Copilot apps | Fix: Replace the final sentence of controls[0].note and its table counterpart, and the repeated Outlook-availability caveat after the table, with: 'For tenants migrated to unified agent and app management, app status, availability and installation settings synchronize between Teams admin center and Microsoft 365 admin center and govern availability and installation across Teams, Outlook and Microsoft Copilot apps; synchronization does not prevent passive usage.' Cite https://learn.microsoft.com/microsoftteams/uam-tac-mac alongside the existing app usage FAQ. Preserve the role qualifier. Replace the first Open question with: 'After blocking Planner, does passive Planner content remain visible in Outlook? Does setting IsPlannerAllowed to $false remove Planner from Apps in Outlook?' | Source: https://learn.microsoft.com/microsoftteams/uam-tac-mac
-->
