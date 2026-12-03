---
title: "Microsoft Teams Rooms Pro Management portal: AI assistant for admins"
slug: "microsoft-teams-ai-assistant-for-admins-in-the-pro-management-portal"
roadmapId: 489821
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Admins in the Teams Rooms Pro Management portal get a chat assistant that answers product questions and queries room health and inventory data. It needs Teams Rooms Pro, not a Microsoft 365 Copilot licence, and answers only read data."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Included with Teams Rooms Pro: the roadmap item says so, and the Learn page lists a valid Teams Pro licence as the prerequisite. The roadmap item states no Microsoft 365 Copilot licence is required."
audiences: ["m365-admin","service-owner"]
tags: ["teams-rooms","pro-management-portal","ai","admin-center"]
sources:
  - title: "AI Assistant for the Teams Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-aiassistant"
    kind: "learn"
  - title: "Role-based access control in the Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 489821"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489821"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-pro-management-portal-analytics-and-reports-design-refresh","microsoft-teams-building-level-insights-on-the-pro-management-portal-recommended-actions-p","microsoft-teams-standard-and-basic-licensed-teams-rooms-on-windows-in-the-pro-management-p"]
controls:
  - governs: "Which rooms each portal user's assistant answers cover (Pro portal role assignment and scope)"
    scope: "user"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > role > Assignments > Add assignment"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    api: null
    note: "Needs Global Administrator, Teams Administrator, Teams Rooms Pro Manager or a custom role with role management permissions. The assistant limits results to the user's role assignment and scope."
  - governs: "Tenant-wide switch to turn the AI assistant off"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-06-23T23:15:26"
changes:
  - date: "2026-12-03"
    note: "New briefing: AI assistant in the Teams Rooms Pro Management portal, its Teams Rooms Pro prerequisite and role-scoped answers."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 47
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "f174916df0c81408337fa8c7a2f7a262"
---

## What's changing

The Teams Rooms Pro Management portal (Microsoft's cloud portal for monitoring and managing Teams Rooms devices) now has an AI assistant that administrators open from the portal's top banner and question in everyday language.

Microsoft's Learn page describes two kinds of question. **Knowledge queries** answer what, where and how-to questions about features, using the latest Teams documentation. **Data queries** extract data about the organisation's rooms on two topics: health and inventory. The page's example prompts include diagnostic questions ("How do I resolve the disk health issue?") and data analysis ("Show me how many rooms were enrolled in the last two weeks, broken down by manufacturers and locations"). Microsoft states the assistant "provides information, does NOT yet perform actions", and that it is not officially Copilot because it does not yet meet all requirements.

A user opens it by selecting the AI assistant icon on the top right banner; the Learn page's steps for enabling it contain no administrator step. It answers in the language the user has set for the portal, using automatic translation. Responses can be rated with thumbs up or down, and when a response is rated Microsoft captures the previous input and the response to improve quality.

The roadmap item is **Rolling out**, General Availability, with a target of June CY2025, for the Worldwide (Standard Multi-Tenant) cloud on the web. The Learn page says it is generally available in the Public environment and is not currently enabled in GCC, GCC-H and Sovereign cloud environments.

## Why it matters

For a rooms team this is a faster way to answer fleet questions (which rooms are unhealthy, what was enrolled recently) without building reports, and to find how-to answers without leaving the portal. The roadmap item states it needs no Microsoft 365 Copilot licence.

The points to weigh are accuracy and feedback data. Microsoft warns that AI-generated content can contain mistakes, so a technician who acts on a wrong diagnostic answer can misdirect a fix. Rating a response sends the prompt and response to Microsoft for quality improvement. If nobody acts, the icon is available to portal users and each user decides whether to use it; Microsoft Learn documents no tenant setting to turn it off at the time of writing (December 2026).

## Risk assessment

**Data exposure**
- The assistant reads room health and inventory data that the user could already see in the portal; Microsoft states it limits results based on the role assignment and scope of the user, so Pro portal role scopes (Settings > Roles) are the boundary.
- Rating a response captures the previous input and the response for Microsoft's quality work. Technicians who paste room names, locations or user details into prompts share them if they rate the answer.

**Security & identity**
- Entra roles such as Global Reader give read-only access to the portal; the assistant's data answers follow the role assignment and scope of whoever is signed in, so review who holds these roles.

**Autonomy & actions**
- No change: Microsoft documents that the assistant provides information and does not yet perform actions.

**Change & support**
- Answers can be wrong; Microsoft asks users to check accuracy before using them. Plan for technicians to confirm diagnostic answers before changing a room.

## Cost and licensing

**Licence.** The roadmap item states the assistant "is available with Teams Rooms Pro and does not require a Microsoft 365 Copilot license". The [AI assistant page](https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-aiassistant) lists "a valid Teams Pro license" as its prerequisite. The [Teams Rooms licences page](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) shows Teams Rooms Basic also includes Pro Management Portal enrollment and inventory, so tenants on Basic alone see the portal but do not meet the assistant's prerequisite.

**Meter.** Neither the roadmap item nor the Learn page describes a meter or usage charge for the assistant.

**Indirect costs.** Admin time to brief rooms staff on checking answers and on what rating a response shares.

## Scope

- **Who:** users who can sign in to the Teams Rooms Pro Management portal; answers are limited by each user's role assignment and scope.
- **Licence:** a valid Teams Pro licence, per the Learn page.
- **Roles:** portal access comes from Entra roles (Global Administrator, Teams Administrator, Teams Device Administrator, Global Reader) or Pro portal roles (Teams Rooms Pro Manager, Site Lead, Site Technician, or a custom role).
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The Learn page says the assistant is not currently enabled in GCC, GCC-H and Sovereign cloud environments.
- **Platform:** web.
- **Language:** the language the user has set for the portal, with automatic translation.

## Governance guidance

### Before rollout
- Confirm which rooms are on Teams Rooms Pro, since the Learn page lists a valid Teams Pro licence as the prerequisite.
- Review Pro portal role assignments and their room scopes under Settings > Roles, because the assistant limits its answers to them.
- Check who holds Global Reader or Teams Device Administrator in Microsoft Entra, as those roles open the portal and so the assistant's health and inventory answers.

### At rollout
- Tell rooms technicians that answers can be wrong and must be checked before acting on them.
- Tell them that rating a response sends the prompt and response to Microsoft, and agree what may not go into prompts.

### After rollout
- Compare a sample of the assistant's inventory answers with the portal's own inventory reports before relying on them.
- Watch the AI assistant Learn page for action capabilities, which Microsoft says it does not yet have.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which rooms each portal user's assistant answers cover (Pro portal role assignment and scope)</strong><br><small>User</small><br><small class="controls__note">Needs Global Administrator, Teams Administrator, Teams Rooms Pro Manager or a custom role with role management permissions. The assistant limits results to the user's role assignment and scope.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › role › Assignments › Add assignment <a href="https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn the AI assistant off</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Pro portal role assignments are the only documented control that shapes what the assistant returns: Microsoft states it limits results to the user's role assignment and scope. Creating or assigning Pro portal roles needs Global Administrator, Teams Administrator, Teams Rooms Pro Manager, or a custom role with role management permissions. Entra built-in roles that give portal access are assigned in the Microsoft Entra admin center, not in the portal. Microsoft Learn documents no tenant setting to turn the assistant off, and no setting for the feedback that ratings send, at the time of writing (December 2026).

## Open questions

- Will Microsoft add a tenant setting to turn the AI assistant off, or to stop rating feedback being sent? Watch the AI assistant Learn page and Message center.
- Does "a valid Teams Pro license" mean every room in the user's scope must be on Teams Rooms Pro, or one Pro licence in the tenant?
- Where are prompts and responses processed and how long are rated conversations kept?
- When the assistant gains actions, will they follow the Pro portal's read-write permissions?
- When will it be enabled in GCC, GCC-H and Sovereign clouds?

<!-- rationale
risk: Low. Microsoft documents the assistant as information-only (it does not perform actions) and limits its results to each user's portal role assignment and scope.
cost: None. The roadmap item states the assistant is available with Teams Rooms Pro and does not require a Microsoft 365 Copilot licence; tenants with only Teams Rooms Basic would need Pro.
impact: Low. Only administrators and technicians who use the Teams Rooms Pro Management portal see it; meeting room users notice nothing.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: Creating or assigning Pro portal roles / role: A custom role with role management permissions is also a documented way to obtain permission to create Pro portal roles. | Found: To create a role, you must be a Global Administrator/ Teams Administrator or Teams Rooms Pro Manager role. | Fix: Replace 'Creating or assigning Pro portal roles needs' with 'Assigning Pro portal roles needs'. The custom-role permission is documented under Assign a role, not Create a custom role, at https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [contradicted, blocker] Scope: Roles / role: Teams Administrator grants portal access without a qualification about assignment scope. | Found: Teams Administrator or Teams Devices Administrator assigned to an Administrative Unit (AU), can't access the Teams Rooms Pro Management portal, as AUs aren't currently supported. | Fix: Add to Scope: Roles: 'Teams Administrator and Teams Device Administrator assignments scoped to an Administrative Unit do not grant portal access, because Administrative Units are not currently supported.' Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [contradicted, blocker] Scope: Roles; Governance guidance: Before rollout / role: Teams Device Administrator grants portal access and access to the assistant's room-data answers without a qualification about assignment scope. | Found: Teams Administrator or Teams Devices Administrator assigned to an Administrative Unit (AU), can't access the Teams Rooms Pro Management portal, as AUs aren't currently supported. | Fix: Apply the Administrative Unit qualification in Scope: Roles, and replace the checklist clause 'as those roles open the portal and so the assistant's health and inventory answers' with 'because Global Reader grants read-only portal access, and Teams Device Administrator grants portal access unless its assignment is scoped to an Administrative Unit'. Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: opening parenthesis / behaviour: Teams Rooms Pro Management is Microsoft's cloud service for monitoring and managing Teams Rooms devices. | Found: The Microsoft Teams Rooms Pro Management service is a cloud-based management solution that proactively monitors and updates Microsoft Teams Rooms devices and their peripherals. | Fix: Add https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-management to sources for the description of the cloud management service. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-management
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Portal role assignments and their room scopes are configured through Settings > Roles > role > Assignments > Add assignment. | Found: Select the role you want to assign. In the role pane, select Assignments > Add assignment. | Fix: The printed route correctly reaches the assignment wizard but stops before its room scope. Extend controls[0].ui.path and the rendered table to 'Settings > Roles > role > Assignments > Add assignment > General settings > Members > Scope', following https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac#assign-a-role. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [contradicted, minor] Governance guidance: Before rollout, Entra role review; controls / consistency: The governance checklist asks readers to review Entra Global Reader and Teams Device Administrator assignments, but the controls table has no corresponding Entra assignment row. | Found: Check who holds Global Reader or Teams Device Administrator in Microsoft Entra The controls table lists only Pro portal role assignment and scope, and a tenant-wide assistant off switch. | Fix: The checklist step 'Check who holds Global Reader or Teams Device Administrator in Microsoft Entra' has no corresponding controls-table row. Remove this separate checklist step; do not treat the Pro portal assignment row as the Entra role assignment interface.
-->
