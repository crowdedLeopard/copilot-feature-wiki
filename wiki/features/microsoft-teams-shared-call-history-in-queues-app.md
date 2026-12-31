---
title: "Microsoft Teams: shared call history for call queues in the Queues app"
slug: "microsoft-teams-shared-call-history-in-queues-app"
roadmapId: 530579
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Queues app users on Teams desktop and Mac can see a call queue's shared history of missed, answered and outbound calls once an admin assigns a Shared Call History template. Needs Teams Premium and Teams Phone; review who should see it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Shared call history requires the Queues app. Microsoft Learn says users must have a Teams Phone and a Teams Premium licence to use the Queues app. No separate price or meter for shared call history is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-phone","call-queues","queues-app","shared-call-history","teams-premium"]
sources:
  - title: "Microsoft 365 Roadmap 530579"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=530579"
    kind: "roadmap"
  - title: "Planning - Shared Call History for voice applications"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-plan-shared-call-history"
    kind: "learn"
  - title: "Setup - Shared Call History template for Call Queue"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history"
    kind: "learn"
  - title: "Setup - Call Queue"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue"
    kind: "learn"
  - title: "Manage Queues app for Microsoft Teams in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    kind: "learn"
  - title: "Reference - Voice applications prerequisites and licensing"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-reference-prerequisites-licensing"
    kind: "learn"
  - title: "Setup - Authorized Users"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-authorized-users"
    kind: "learn"
  - title: "Who sees a call queue's missed calls and its answered and outbound calls in shared call history (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps"
    kind: "learn"
  - title: "Which call queues use a Shared Call History template (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps"
    kind: "learn"
videos: []
related: ["microsoft-teams-shared-call-history-in-the-queues-app-on-mobile","teams-premium","microsoft-teams-intelligent-call-recaps-in-queues-app","microsoft-teams-automatic-recording-and-transcription-for-teams-call-queues","calling-policy"]
controls:
  - governs: "Who sees a call queue's missed calls and its answered and outbound calls in shared call history"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Templates and resources > Templates > Shared call history > Add > Incoming missed calls permission"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history"
    api:
      kind: "powershell"
      call: "New-CsSharedCallHistoryTemplate -Name <String> -Description <String> -IncomingMissedCalls AuthorizedUsersOnly -AnsweredAndOutboundCalls AuthorizedUsersOnly"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps"
    note: "The form also sets the Answered and outbound calls permission level. Supported values for both: None, AuthorizedUsersOnly, AuthorizedUsersAndAgents; default None."
  - governs: "Which call queues use a Shared Call History template"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Call queues > call queue > General info > Shared call history template"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history"
    api:
      kind: "powershell"
      call: "Set-CsCallQueue -Identity <Guid> -SharedCallQueueHistoryTemplateId <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps"
    note: "Conference mode must be on; not available when a Teams channel is used for queue membership. The page's change log says template assignment moved to the Templates step."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-18T00:00:38"
changes:
  - date: "2026-12-07"
    note: "First briefing for this roadmap item, covering the Shared Call History template, its permission levels, call queue assignment and Queues app licensing."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 59 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 63 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 63 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 67 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 65
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "f9660722c7c6094518778bc2e6f4521f"
---

## What's changing

The Queues app in Teams can show a shared history of a call queue's missed, incoming and outgoing calls, so the people working a queue see the same call record instead of only their own. The roadmap item states that a Teams admin enables shared history and chooses whether all members of the queue or only authorized users get access.

Microsoft Learn documents this as Shared Call History for call queues. When enabled, authorized users and representatives can see the queue's missed calls (callers who abandon, or callers sent to shared voicemail on timeout, overflow or the no-agents treatment), shared voicemails, the status of each call log (in progress, resolved or unresolved), call times and duration, and call participants. Representatives can call back customers whose calls they missed or who left voicemails. Learn says the history shows the last 3,000 entries, or 6 months of calls, per voice application.

Access is set by a Shared Call History template with two permission levels: **Incoming missed calls permission** and **Answered and outbound calls permission**. The PowerShell reference gives the values None, AuthorizedUsersOnly and AuthorizedUsersAndAgents for each, with None as the default. One template can be used by several call queues, and changing a template changes every queue that references it. If a call is redirected from queue A to queue B by exception handling, its history is associated with queue B.

The roadmap item is Launched, with a target of January CY2026, release phases General Availability and Targeted Release, for Desktop and Mac, in Worldwide (Standard Multi-Tenant).

## Why it matters

Shared call history puts caller details, voicemails and call outcomes in front of everyone the template allows, so the decision an admin takes is who sees what. Setting a category to AuthorizedUsersAndAgents shows it to every representative in the queue, not only to supervisors. For queues that handle sensitive callers (HR, patient or legal lines), that is a data-sharing decision for the service owner, not just a convenience setting.

The roadmap item states that a Teams admin enables shared history, and the template parameters default to None, so queues without a template keep today's behaviour. Because a template change applies to every queue that uses it, a shared template edited for one team can widen access for others.

## Risk assessment

**Data exposure**

- Shared call history shows call participants, call times and duration, missed calls, shared voicemails and call status to the users the template allows. The two template permission levels are the control; AuthorizedUsersAndAgents exposes a category to representatives as well as authorized users.
- Editing a shared template changes every call queue that references it, so a wider setting meant for one queue can reach others.

**Security & identity**

- Access is tied to existing roles in the queue: representatives (agents) and authorized users. Authorized users are named per call queue (up to 15) and need a Teams voice applications policy to make changes; Learn says all authorized users must be Enterprise Voice enabled.

**Autonomy & actions**

- No automated actions. Users can see and update the status of call logs, and representatives can call customers back; a status change is visible to others who share the history.

**Change & support**

- Shared call history is not available when a Teams channel is used for queue membership, and conference mode must be on for the queue; expect questions from teams whose queues do not meet those prerequisites.
- Learn says a newly licensed Teams Premium user can wait up to 48 hours for the Queues app to appear.

## Cost and licensing

Shared call history requires the Queues app (Learn: Setup - Shared Call History template for Call Queue). The Manage Queues app page says users must have a Teams Phone and a Teams Premium licence to use the Queues app, and the voice applications licensing page says all Queues app users require a Teams Premium licence. Call queues themselves need at least one Teams Phone licence in the tenant and a free Microsoft Teams Phone Resource Account licence for each resource account.

No separate price or meter for shared call history is published at the time of writing (December 2026). Where queue staff already hold Teams Phone and Teams Premium, the cost is admin time to design templates and staff time for training. Where they do not, budget for [Teams Premium](/concepts/teams-premium/) for each Queues app user.

## Scope

**Who:** representatives (agents) and authorized users of call queues that have a Shared Call History template, who use the Queues app. Users must be in at least one call queue to use the Queues app.

**Licences:** Teams Phone and Teams Premium for each Queues app user.

**Platforms:** the roadmap item lists Desktop and Mac. Learn says the Queues app is supported on Teams desktop, Mac, VDI, Teams phones (touch devices only) and iOS and Android mobile clients, and is not supported on web clients.

**Cloud:** the roadmap item lists Worldwide (Standard Multi-Tenant).

**Prerequisites:** conference mode enabled on the call queue; the queue must not use a Teams channel for membership.

**Also covers auto attendants:** Learn says the Shared Call History template is used for both call queues and auto attendants; this briefing covers the call queue settings.

## Governance guidance

### Before rollout

- List the call queues whose staff would benefit from a shared history, and confirm each has conference mode on and does not use a Teams channel for membership.
- Decide, per queue, whether missed calls and answered and outbound calls should be visible to authorized users only or to representatives as well, and agree it with the service owner for queues that take sensitive calls.
- Create one Shared Call History template per distinct access pattern in the Teams admin center, rather than one shared template edited for each team.

### At rollout

- Assign the template to each chosen call queue in the Teams admin center, or with Set-CsCallQueue for bulk changes.
- Tell representatives and supervisors what they will see and how the in progress, resolved and unresolved statuses are used in their queue.

### After rollout

- Check which call queues reference each template before editing it, because the change applies to all of them.
- Ask supervisors whether missed calls are now being followed up once, and widen or narrow the template permission levels on that evidence.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who sees a call queue's missed calls and its answered and outbound calls in shared call history</strong><br><small class="controls__note">The form also sets the Answered and outbound calls permission level. Supported values for both: None, AuthorizedUsersOnly, AuthorizedUsersAndAgents; default None.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Templates and resources › Templates › Shared call history › Add › Incoming missed calls permission <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsSharedCallHistoryTemplate -Name &lt;String&gt; -Description &lt;String&gt; -IncomingMissedCalls AuthorizedUsersOnly -AnsweredAndOutboundCalls AuthorizedUsersOnly</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which call queues use a Shared Call History template</strong><br><small class="controls__note">Conference mode must be on; not available when a Teams channel is used for queue membership. The page's change log says template assignment moved to the Templates step.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Call queues › call queue › General info › Shared call history template <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsCallQueue -Identity &lt;Guid&gt; -SharedCallQueueHistoryTemplateId &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

A template does nothing until it is assigned to a call queue, and the two rows work together: the first decides who sees each category, the second decides which queues use it. The template setup page's steps put the template on the **General info** tab, but the same page's change log (August 17, 2026) says assigning templates to a call queue has moved to the new **Templates** step, and the call queue setup page shows the template under Step 7 - Templates; expect to find it there. AuthorizedUsersOnly depends on who is an authorized user of the queue, which is set in the call queue's Authorized users step and needs a Teams voice applications policy; see [Setup - Authorized Users](https://learn.microsoft.com/microsoftteams/aa-cq-setup-authorized-users).

## Open questions

- Will shared call history become available for call queues that use a Teams channel for membership? Watch the Set-CsCallQueue reference.
- Is there an audit event when an admin changes a Shared Call History template's permission levels? Watch the Teams auditing documentation.
- Will the template setup page's General info steps be updated to match the Templates step its change log describes? Watch the Setup - Shared Call History template for Call Queue page.

<!-- rationale
risk: Low. Nothing is shared until an admin creates a Shared Call History template and assigns it to a call queue; the template decides whether authorized users only, or representatives too, see each category of calls.
cost: Low. Shared call history needs the Queues app, which Microsoft Learn says requires Teams Phone and Teams Premium licences; no separate price or meter for shared call history is published, so the direct cost is admin and training time where those licences are already held.
impact: Medium. Call queue representatives and supervisors who use the Queues app notice it, and only in queues where an admin has assigned a template.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Shared call history has no automated actions. | Found: Searched: "shared call history" "automated actions"; "shared call history" "automatically". Opened Shared Call History planning, template setup and View call history in the Queues app; none states this blanket exclusion. | Fix: Remove "No automated actions." Retain the documented statements about viewing and updating call-log status and representatives calling customers back.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: instead of only their own; Why it matters: today's behaviour / default: Personal call history is the default and shows only the user's own calls. | Found: Personal call history (default) Personal call history shows only your own calls. | Fix: Cite https://support.microsoft.com/en-us/teams/calling/view-call-history-in-the-queues-app-in-microsoft-teams for the personal-history default and add that URL to sources. | Source: https://support.microsoft.com/en-us/teams/calling/view-call-history-in-the-queues-app-in-microsoft-teams
- [supported, minor] Risk assessment: Autonomy & actions; Governance guidance: At rollout / behaviour: Users can update call-log status. | Found: You can update call status to track your progress: - Missed calls start as Unresolved. - Update the status to In progress when you are working on a follow-up. - Change the status to Resolved when the issue is handled. | Fix: Cite https://support.microsoft.com/en-us/teams/calling/view-call-history-in-the-queues-app-in-microsoft-teams for status updates and add that URL to sources. | Source: https://support.microsoft.com/en-us/teams/calling/view-call-history-in-the-queues-app-in-microsoft-teams
- [supported, minor] controls[1].note; Risk assessment: Change & support; Scope; Governance guidance; Open questions / applicability: Shared call history is unavailable when a Teams channel is used for queue membership. | Found: Shared call history is not availble when using a Teams channel for queue membership - `-ChannelId` and `-ChannelUserObjectId` are set. | Fix: Add: "Microsoft's supported configurations table lists Shared Call History as supported for channel-based call queues, whereas the Set-CsCallQueue reference says it is unavailable; the documentation disagrees." Cite https://learn.microsoft.com/microsoftteams/aa-cq-reference-limits-supported-configurations#call-queues and add that URL to sources. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks administrators to check conference mode and channel-based membership, but neither setting has its own controls row. | Found: confirm each has conference mode on and does not use a Teams channel for membership. | Controls: Who sees a call queue's missed calls and its answered and outbound calls in shared call history; Which call queues use a Shared Call History template | Fix: The prerequisite checks have no controls rows. Remove "and confirm each has conference mode on and does not use a Teams channel for membership" from the first Before rollout bullet; retain the separately documented prerequisites.
-->
