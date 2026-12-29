---
title: "Planner: new Planner app in Teams for GCC High tenants"
slug: "planner-new-microsoft-planner-app-for-teams-for-customers-in-gcc-h"
roadmapId: 490567
topic: "modern-work"
products: ["Microsoft Project","Microsoft To Do","Planner"]
summary: "Microsoft plans to bring the new Planner app in Teams, which combines To Do, Planner and Project, to GCC High. The target (May CY2025) has passed while the item is In development; no admin step is announced."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Desktop","Teams and Surface Devices","Web"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Users with a Microsoft 365 licence are entitled to the Planner app, and the Office 365 US Government service description lists Microsoft Planner in G1, G3, G5 and F3. Premium capabilities need Planner Plan 1, Project Plan 3 or Project Plan 5."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["planner","teams","microsoft-to-do","app-management","licensing","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 490567"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=490567"
    kind: "roadmap"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Prerequisites for making Planner changes in Windows PowerShell"
    url: "https://learn.microsoft.com/planner/prerequisites-for-powershell"
    kind: "learn"
  - title: "Learn about Planner subscriptions"
    url: "https://learn.microsoft.com/planner/licensing"
    kind: "learn"
  - title: "Office 365 Government"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government"
    kind: "learn"
  - title: "Microsoft Project for the web service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/project-online-service-description/project-web-service-description"
    kind: "learn"
  - title: "Whether the Planner app is available in Teams for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["planner-refreshed-experience-and-new-capabilities-gcc-high","planner-tab-support-for-shared-and-private-channels-in-microsoft-teams-in-gcc-gcc-h-and-do","app-management","planner-my-tasks-redesign"]
controls:
  - governs: "Whether the Planner app is available in Teams for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "If the app is not listed as Planner, search for Tasks by Planner and To Do."
  - governs: "Whether Planner is turned on for the whole organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin; applies to basic plans in the Planner app in Teams and web and to other Planner endpoints. Premium plans and To Do lists are governed elsewhere."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-04-22T21:15:17"
changes:
  - date: "2026-12-09"
    note: "New briefing for the new Planner app in Teams in GCC High, with licensing, the Project for the web caveat and the two documented availability controls."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 58
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "5cb016377d23d4129b747f1d39de3a1b"
---

## What's changing

Microsoft plans to make the new Planner app in Teams available to customers in the GCC High cloud. The roadmap item describes it as a single work management experience that brings together the simplicity of To Do, the collaboration of Planner and the power of Project, covering individual, collaborative and enterprise work management.

Microsoft's Teams admin page for the Planner app describes what users see when they open it: **My Day** (tasks due today), **My Tasks** (private tasks, tasks assigned to the user from Teams meeting notes, Microsoft Loop, Planner and Planner premium, and emails flagged in Outlook), **My Plans** (To Do lists, basic plans and premium plans) and **New plan**. The page notes that the app was named Tasks by Planner and To Do before March 2024. That page is not specific to GCC High, and Microsoft has not stated whether GCC High users get the new app in place of their existing one automatically.

The roadmap item is **In development** with a target of **May CY2025**, for General Availability on Desktop, Teams and Surface Devices, and Web, in GCC High. The target date has passed and the record has not been modified since it was created in April 2025, so treat the timing as unknown.

## Why it matters

For GCC High tenants this is the work management surface users will see inside Teams, and it brings tasks from several stores into one view: private tasks and flagged emails from Exchange, basic plans from the Planner service, and premium plans from Project for the web. Expect questions about where a task lives, and about premium plan features, because Microsoft's Project for the web service description says Project for the web is not yet available in GCC High.

Microsoft has not stated what happens on arrival in GCC High. The useful preparation is to decide whether the Planner app should be available to everyone in Teams, and to brief the service desk on the new views before users find them.

## Risk assessment

**Data exposure**
- The app shows data stored in existing services: private tasks and their attachments in Exchange, basic plans and their tasks in Azure under the Planner service, and basic plan attachments in the group's SharePoint location. The Office 365 US Government service description lists Microsoft Planner plans among the customer content stored at rest only in US datacentres.
- Tasks assigned to a user from Loop, meeting notes and Planner appear together in **My Tasks**, so users see assignments from several sources in one list.

**Security & identity**
- No change to report: Microsoft's Teams admin page describes no new identity, permission or consent for the app.

**Autonomy & actions**
- No change: the roadmap item describes task and plan management by users, with no automated actions.

**Change & support**
- Users who know the Tasks by Planner and To Do app may not recognise the Planner name; the Teams admin page tells admins to search for the old name if the Planner app does not appear in the app list.
- On Teams mobile, users only see plans that are added to a tab in a channel, which is likely to generate support calls.
- Premium plans rely on Project for the web, which Microsoft's service description says is not yet available in GCC High, so the enterprise work management part of the roadmap description may not be usable there yet.

## Cost and licensing

- **Licence:** Microsoft's Teams admin page says users with a Microsoft 365 licence are entitled to the Planner app ([Manage the Planner app](https://learn.microsoft.com/microsoftteams/manage-planner-app)). The Office 365 US Government service description lists Microsoft Planner in Office 365 Government G1, G3, G5 and F3. The Planner subscriptions page says Planner in Teams requires a subscription that includes Microsoft Teams.
- **Premium features:** the Teams admin page says users with a Planner premium licence such as Planner Plan 1, Project Plan 3 or Project Plan 5 can use the premium capabilities; other Microsoft 365 users can collaborate on premium plans without the premium features.
- **GCC High caveat:** the Project for the web service description says Project for the web is available in commercial, education and GCC subscriptions and is not yet available in GCC High and DoD, with no firm timeframe.
- **Meter:** no meter is documented for this app at the time of writing (December 2026).
- **Indirect cost:** admin time to decide availability and service desk time to explain the new views.

## Scope

- **Clouds:** GCC High, as the roadmap record lists it.
- **Platforms:** Desktop, Teams and Surface Devices, and Web, per the record. Microsoft's Teams admin page says functionality is limited on Teams mobile.
- **Users:** Teams users with a licence that includes Microsoft Planner; premium plan features need a Planner premium licence.
- **Roles:** the Planner Tenant Admin PowerShell commands need a global admin.
- **Settings carry over:** the Teams admin page says settings and policies configured for Planner for the web also apply to Planner in Teams.
- **Premium plans:** dependent on Project for the web, which Microsoft lists as not yet available in GCC High.

## Governance guidance

### Before rollout
- Check whether the Planner app (or Tasks by Planner and To Do) is allowed in Teams admin center > Teams apps > Manage apps, and block it there if the organisation does not want it in Teams.
- Decide whether Planner should be turned off for the whole organisation with Set-PlannerConfiguration -IsPlannerAllowed, run by a global admin, which affects basic plans in Teams and on the web.
- Brief the service desk that premium plans depend on Project for the web, which Microsoft lists as not yet available in GCC High.

### At rollout
- Watch Message center for a GCC High notice for roadmap item 490567 that gives the rollout window and default.
- Tell users where private tasks, assigned tasks and flagged emails appear (My Day, My Tasks, My Plans) and that Teams mobile shows only plans added as channel tabs.

### After rollout
- Confirm eDiscovery searches cover where the app's content is stored: Exchange mailboxes for private tasks and comments, and the group's SharePoint location for basic plan attachments.
- Run Get-PlannerConfiguration after any change to confirm the tenant setting holds.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">If the app is not listed as Planner, search for Tasks by Planner and To Do.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is turned on for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global admin; applies to basic plans in the Planner app in Teams and web and to other Planner endpoints. Premium plans and To Do lists are governed elsewhere.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Blocking the app in the Teams admin center removes the app from Teams; Set-PlannerConfiguration -IsPlannerAllowed $false turns off Planner itself, which Microsoft's page says applies to basic plans in the Planner app in Teams and on the web and to other Planner endpoints. To allow or block the app for specific users, Microsoft's Teams admin page points to custom app permission policies ([Use app permission policies to control user access to apps](https://learn.microsoft.com/microsoftteams/teams-app-permission-policies)). The Planner Tenant Admin PowerShell commands are a separate download and need a global admin.

## Open questions

- Will GCC High users get the new Planner app in place of Tasks by Planner and To Do automatically, and when? Watch Message center and the roadmap item, whose May CY2025 target has passed.
- Will premium plans work in the new app in GCC High while Project for the web is not yet available there? Watch the Project for the web service description.
- Does the Planner Tenant Admin PowerShell module (Set-PlannerConfiguration) run against GCC High tenants? Watch the Planner PowerShell prerequisites page.

<!-- rationale
risk: Low. The app works with task and plan data that Planner and To Do already hold, and the Planner app can be blocked for the organisation in the Teams admin center.
cost: Low. The Office 365 US Government service description lists Microsoft Planner in G1, G3, G5 and F3; premium features need a Planner premium licence, and Project for the web is not yet available in GCC High.
impact: Medium. Teams users who track tasks see a new app with My Day, My Tasks and My Plans; admins and the service desk field the questions.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: flagged emails from Exchange / behaviour: The email underlying Planner's flagged-email tasks comes from Exchange. | Found: Microsoft Exchange Online is a hosted messaging solution that delivers email, calendar, contacts, and tasks from PCs, the web, and mobile devices. | Fix: Cite https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description for the Exchange email-storage premise in Why it matters. | Source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description
- [supported, minor] front matter: licensing.notes; Cost and licensing: Premium features; Scope: Users; rationale: cost / licensing: Premium capabilities require a premium licence such as Planner Plan 1, Project Plan 3 or Project Plan 5. | Found: Users with a Planner premium license such as Planner Plan 1, Project Plan 3, or Project Plan 5, can use the premium capabilities in Planner. | Fix: Replace the named subscriptions wherever they occur with 'Planner Plan 1, Planner and Project Plan 3, or Planner and Project Plan 5'. These are the names in the already-cited https://learn.microsoft.com/office365/servicedescriptions/project-online-service-description/project-web-service-description; the Teams article retains the older names. | Source: https://learn.microsoft.com/microsoftteams/manage-planner-app
- [supported, minor] Governance controls prose: specific users / applicability: The Teams Planner article points to custom app permission policies for allowing or blocking specific users. | Found: To allow or block specific users in your organization from using Planner, make sure Planner is turned on for your organization on the Manage apps page, and then create a custom policy for app permissions and assign it to those users. | Fix: Add: 'Permission policies no longer apply after an organisation moves to app centric management; organisations where policies are still available can continue using them.' The qualification is on the already-linked https://learn.microsoft.com/microsoftteams/teams-app-permission-policies. | Source: https://learn.microsoft.com/microsoftteams/manage-planner-app
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The eDiscovery check in the governance checklist is represented in the controls table. | Found: After rollout: 'Confirm eDiscovery searches cover where the app's content is stored'. The controls table lists only Teams app availability and the organisation-wide Planner switch. | Fix: Remove the 'Confirm eDiscovery searches cover...' checklist bullet. Keep the separately supported content-storage facts; do not add a control row.
-->
