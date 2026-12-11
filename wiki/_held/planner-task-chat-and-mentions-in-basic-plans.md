---
title: "Planner: task chat with @mentions in basic plans"
slug: "planner-task-chat-and-mentions-in-basic-plans"
roadmapId: 512432
topic: "modern-work"
products: ["Planner"]
summary: "Planner basic plans get a chat on each task, with rich text and @mentions that notify teammates. It is included with Planner licences; Microsoft documents no switch for task chat alone, so brief users and confirm compliance coverage."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included: the Planner service description lists Task chat with @Mentions for Planner in Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, currently in unified plans. Planner in Teams needs a Microsoft Teams licence."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["planner","comments","notifications","ediscovery","microsoft-graph","teams"]
sources:
  - title: "Planner: Task chat and mentions in basic plans"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=512432"
    kind: "roadmap"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "plannerTaskChatMessage resource type"
    url: "https://learn.microsoft.com/graph/api/resources/plannertaskchatmessage?view=graph-rest-beta"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Microsoft Planner support in Microsoft Purview"
    url: "https://learn.microsoft.com/planner/planner-in-purview"
    kind: "learn"
videos: []
related: ["planner-task-details-side-pane-experience","planner-task-history","microsoft-purview-compliance-portal-data-lifecycle-management-apply-a-retention-policy-to","ediscovery"]
controls:
  - governs: "Tenant-wide switch for task chat on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no task chat setting in the Teams admin center or in Set-PlannerConfiguration at the time of writing (December 2026)."
  - governs: "Whether Planner is available at all (coarse alternative; not specific to task chat)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Blocking the Teams app affects Planner in Teams; the PowerShell page describes turning off Planner for the organisation as a global admin task."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-23T23:15:05"
changes:
  - date: "2026-12-11"
    note: "New briefing: task chat with @mentions in Planner basic plans, its licensing, the missing task-chat switch and the open eDiscovery question."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 41
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "475dcc09c3f2ef4c57050aab0ea8eb39"
---

## What's changing

Planner basic plans are getting task chat: a conversation attached to each task, where plan members write with rich text and formatting and @mention teammates to notify them about what needs attention. The roadmap item lists Planner on the web and in Teams.

Microsoft Learn has no page for task chat itself, so what follows about its behaviour is the roadmap's description and the Planner service description. The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists **Task chat with @Mentions** and notes that it is currently available only in unified plans; [Microsoft Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) says basic plans are now unified plans. Microsoft Graph has a beta [plannerTaskChatMessage](https://learn.microsoft.com/graph/api/resources/plannertaskchatmessage?view=graph-rest-beta) resource that represents a chat message associated with a Planner task, with operations to list, create, update and delete messages. Microsoft states that beta APIs are not supported for use in production applications.

The roadmap item has the status Rolling out, release phase General Availability, with a target of January CY2026. Microsoft updated it on 23 April 2026 to say the feature is still rolling out. Microsoft has not stated whether task chat appears for users without admin action, or whether it replaces the existing comments on basic-plan tasks.

## Why it matters

Task chat puts conversation about work inside the task, so discussion that might otherwise sit in a Teams channel or an email thread sits beside the task. For a service owner the question is where those messages are kept and whether compliance tools reach them. Microsoft documents that Planner comments are stored in Exchange as email threads and are supported in eDiscovery, but its Planner pages do not yet say where task chat messages are stored or whether eDiscovery and retention cover them.

Microsoft has not stated what happens on arrival, and no source says existing Planner behaviour changes. Expect questions from users about @mention notifications, and from compliance teams about search and holds, once task chat appears in your tenant.

## Risk assessment

**Data exposure**
- Task chat holds free text about work in every basic plan where people use it. Microsoft has not documented who can read a task's chat; confirm that it follows plan membership before teams discuss sensitive matters there.
- Microsoft's Planner eDiscovery page lists tasks, comments and attachments as supported content and does not mention task chat messages, so whether holds and searches capture them is not yet documented.

**Security & identity**
- Microsoft Graph beta exposes list, create, update and delete operations for task chat messages, and each message records who created it and whom it mentions. Scripts and apps can therefore reach task chat through Graph as well as through the Planner interface.

**Autonomy & actions**
- No change: the roadmap describes a messaging feature written by people, with no automated actions.

**Change & support**
- @mentions notify teammates, according to the roadmap, so expect a new stream of notifications and questions about where they arrive.
- Microsoft has not said whether task chat replaces existing task comments in basic plans; users who rely on comments will need to be told what to expect.

## Cost and licensing

**Licence.** The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) marks **Task chat with @Mentions** as available in all four of its columns: Microsoft Planner included in Microsoft 365, Planner Plan 1, Planner and Project Plan 3, and Microsoft 365 Copilot. Its footnote says the feature is currently available only in unified plans, and that all users with Microsoft 365, Planner Plan 1, Planner and Project Plan 3 or Microsoft 365 Copilot can use unified plans. [Microsoft Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) lists the suites that include Planner: Microsoft 365 Business Basic, Business Standard with Copilot, Business Premium with Copilot, Office 365 E1, E3 and E5, and Microsoft 365 A1.

**Teams.** The service description says Planner's Teams integration requires a Microsoft Teams licence.

**Meters.** The service description publishes no separate price or meter for task chat. It notes that some Planner APIs in Microsoft Graph are metered.

**Indirect costs.** Admin and compliance time to brief users and to confirm how task chat is retained and searched.

## Scope

- **Users:** members of basic plans (now unified plans) who hold a licence that includes Planner.
- **Platforms:** Teams and Surface Devices, and Web, as the roadmap lists them.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap item.
- **Release:** General Availability, status Rolling out, target January CY2026.
- **Settings:** Microsoft's Teams documentation says settings and policies configured for Planner for web also apply to Planner in Teams.

## Governance guidance

### Before rollout
- Ask Microsoft, through a support request, where task chat messages are stored and whether eDiscovery holds and retention policies cover them, before teams use task chat for regulated matters.
- Decide whether you can accept that Microsoft documents no setting for task chat alone; the Planner off switches it documents remove Planner as a whole.
- Prepare a short note for plan owners on what task chat is and how @mentions notify colleagues.

### At rollout
- Check in a pilot plan, on the web and in Teams, whether existing task comments still show beside task chat, and update user guidance to match.
- Tell users to keep sensitive or regulated discussion out of task chat until your compliance team has confirmed how it is captured.

### After rollout
- Watch Message center for Planner posts about task chat storage, retention or eDiscovery.
- Re-read [Microsoft Planner support in Microsoft Purview](https://learn.microsoft.com/planner/planner-in-purview) for a mention of task chat, and add it to your eDiscovery procedures once it is documented.
- Review the beta plannerTaskChatMessage reference before any script or integration relies on it, since Microsoft says beta APIs are not supported in production applications.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for task chat on its own</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no task chat setting in the Teams admin center or in Set-PlannerConfiguration at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is available at all (coarse alternative; not specific to task chat)</strong><br><small>Tenant</small><br><small class="controls__note">Blocking the Teams app affects Planner in Teams; the PowerShell page describes turning off Planner for the organisation as a global admin task.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns task chat off on its own at the time of writing (December 2026). The row that does exist removes Planner as a whole, in Teams or for the organisation, and is listed as a coarse alternative only. To limit Planner in Teams to some users, Microsoft's [Planner app page](https://learn.microsoft.com/microsoftteams/manage-planner-app) points to a custom app permission policy assigned to those users. For compliance, [Microsoft Planner support in Microsoft Purview](https://learn.microsoft.com/planner/planner-in-purview) lists tasks, comments and attachments as supported content and says comments are stored in Exchange; it does not mention task chat messages.

## Open questions

- Where are task chat messages stored, and do Microsoft Purview eDiscovery holds and retention policies cover them as they cover Planner comments? Watch the Planner Purview page.
- Does task chat replace the existing comments on basic-plan tasks, and what happens to comments already posted? Watch Message center.
- Who can read a task's chat: every member of the plan, or a narrower group? Watch Microsoft Planner for admins.
- Will Microsoft add an admin setting to turn task chat off or limit it, for example a Set-PlannerConfiguration parameter? Watch the Planner admin documentation.
- When will the plannerTaskChatMessage API in Microsoft Graph move from beta to v1.0?

<!-- rationale
risk: Medium. Task chat adds a new place for work conversation, and Microsoft's Planner eDiscovery page names tasks, comments and attachments but not task chat messages, so compliance coverage needs confirming.
cost: None. Microsoft's Planner service description lists task chat with @mentions as included with Planner in Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot.
impact: Medium. People who work in shared Planner plans on the web and in Teams see a chat on each task and can be notified through @mentions.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft Learn has no page for task chat itself. | Found: the new Task chat that you're seeing is a part of new rollout Planner experience in Teams/Planner on the web and the old task comments experience is replaced with Task chat for basic plans. | Fix: Remove 'Microsoft Learn has no page for task chat itself, so what follows about its behaviour is the roadmap's description and the Planner service description.' A Microsoft External Staff moderator discusses the feature and its rollout on Microsoft Learn Q&A at https://learn.microsoft.com/answers/a/12781571; the briefing also already cites its beta API reference. | Source: https://learn.microsoft.com/answers/a/12781571
- [contradicted, blocker] front matter: defaultState; What's changing; Why it matters / default: The default is unknown because Microsoft has not stated whether task chat appears without admin action. | Found: Since it is described as an automatic rollout with "no admin action required", unfortunately there is no official setting or admin action that can be done to disable Task chat or revert the comment feature back. | Fix: Set defaultState to 'on'. Replace the claims that Microsoft has not stated what happens on arrival with: 'A Microsoft External Staff moderator on Microsoft Learn Q&A describes task chat as an automatic rollout with no admin action required.' Cite https://learn.microsoft.com/answers/a/12781571. Keep the separately attributed roadmap status and target unchanged. | Source: https://learn.microsoft.com/answers/a/12781571
- [contradicted, blocker] What's changing; Why it matters; Risk assessment: Change & support; Open questions / absence: Microsoft has not said whether task chat replaces existing basic-plan comments, and no source says existing Planner behaviour changes. | Found: the old task comments experience is replaced with Task chat for basic plans. | Fix: Replace the absence statements with: 'A Microsoft External Staff moderator on Microsoft Learn Q&A says task chat replaces the old task comments experience in basic plans.' Cite https://learn.microsoft.com/answers/a/12781571. Remove 'Does task chat replace the existing comments on basic-plan tasks' from Open questions; keep the narrower question about what happens to comments already posted. | Source: https://learn.microsoft.com/answers/a/12781571
- [contradicted, blocker] controls[1].governs, note; Governance guidance: Before rollout; Governance controls / applicability: The documented off-switches remove Planner as a whole in Teams or for the organisation. | Found: Basic plans in the Planner app in Teams and Web All plans in other Planner endpoints (including Planner mobile, and Planner connectors). For premium plans, see Disable Project for the web or Roadmap from Microsoft 365. | Fix: Replace 'the Planner off switches it documents remove Planner as a whole' and the equivalent governance prose with: 'Blocking the Teams app removes access to Planner in Teams. The PowerShell article covers basic plans in Teams and on the web, and all plans in other Planner endpoints, including mobile and connectors; it points to separate guidance for premium plans.' Set controls[1].governs to 'Planner app access in Teams, or basic-plan access in Teams and Web (coarse alternatives)' and give the same PowerShell scope qualification in its note. Keep the documented UI path and command unchanged. Source: https://learn.microsoft.com/planner/disable-planner. | Source: https://learn.microsoft.com/planner/disable-planner
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: action; Why it matters / consistency: The review action rating treats task chat as an optional capability with no documented change to existing behaviour. | Found: the old task comments experience is replaced with Task chat for basic plans. Since it is described as an automatic rollout with "no admin action required" | Fix: Change action from 'review' to 'act-now': the roadmap says Rolling out, the briefing rates risk medium and asks for a compliance decision, and the Microsoft Learn Q&A response describes automatic arrival replacing existing comments. Remove the rationale that no source says existing behaviour changes. Cite https://learn.microsoft.com/answers/a/12781571. | Source: https://learn.microsoft.com/answers/a/12781571
-->
