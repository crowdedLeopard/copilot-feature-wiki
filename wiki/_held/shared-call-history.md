---
kind: "concept"
title: "Shared Call History templates: who sees a call queue's or auto attendant's call history in the Queues app?"
slug: "shared-call-history"
summary: "A Shared Call History template is a Teams admin center template, assigned to call queues and auto attendants, that decides which parts of their missed, answered and voicemail history the Queues app shows, and whether authorised users alone or queue staff too see it."
created: "2026-12-10"
updated: "2026-12-10"
version: 1
tags: ["shared-call-history","call-queues","auto-attendants","queues-app","shared-voicemail","teams-phone","teams-premium"]
covers: []
sources:
  - title: "Planning - Shared Call History for voice applications"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-plan-shared-call-history"
    kind: "learn"
  - title: "Setup - Shared Call History template for Call Queue"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history"
    kind: "learn"
  - title: "Setup - Shared Call History template for Auto Attendant"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history"
    kind: "learn"
  - title: "New-CsSharedCallHistoryTemplate"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps"
    kind: "learn"
  - title: "Set-CsCallQueue"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps"
    kind: "learn"
  - title: "New-CsAutoAttendantCallableEntity"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csautoattendantcallableentity?view=teams-ps"
    kind: "learn"
  - title: "Setup - Call Queue"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue"
    kind: "learn"
  - title: "Setup - Authorized Users"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-authorized-users"
    kind: "learn"
  - title: "Reference - Voice applications prerequisites and licensing"
    url: "https://learn.microsoft.com/microsoftteams/aa-cq-reference-prerequisites-licensing"
    kind: "learn"
  - title: "Manage Queues app for Microsoft Teams in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-queues-app"
    kind: "learn"
related: ["microsoft-teams-shared-call-history-in-queues-app","microsoft-teams-view-and-manage-auto-attendant-shared-voicemails-directly-in-the-queues-ap","teams-premium","licensing"]
controls:
  - governs: "Who sees a call queue's missed calls and shared voicemails, and its answered and outbound calls"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Templates and resources > Templates > Shared call history > Add > Incoming missed calls permission"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history"
    api:
      kind: "powershell"
      call: "New-CsSharedCallHistoryTemplate -Name <String> -Description <String> -IncomingMissedCalls AuthorizedUsersOnly -AnsweredAndOutboundCalls AuthorizedUsersOnly"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps"
    note: "Answered and outbound calls permission is set on the same page. Each takes None, AuthorizedUsersOnly or AuthorizedUsersAndAgents. Applies to every queue that uses the template."
  - governs: "Who sees an auto attendant's shared voicemail history"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Templates and resources > Templates > Shared Call History > Add > Auto attendant and shared voicemails permissions"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history"
    api:
      kind: "powershell"
      call: "New-CsSharedCallHistoryTemplate -Name <String> -Description <String> -IncomingRedirectedCalls AuthorizedUsersAndGroupMembers"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps"
    note: "Values: None, AuthorizedUsersOnly or AuthorizedUsersAndGroupMembers. Left undefined, it is none."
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
    note: "The call queue setup page says template assignment has moved to a Templates step in the queue wizard. Conference mode must be on."
  - governs: "Which auto attendant shared voicemail destinations use a Shared Call History template"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Auto attendants > auto attendant > Shared Call History template"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history"
    api:
      kind: "powershell"
      call: "New-CsAutoAttendantCallableEntity -Identity <String> -SharedVoicemailHistoryTemplateId <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csautoattendantcallableentity?view=teams-ps"
    note: "Shown wherever a call flow redirects calls to Voicemail. One template per shared voicemail destination across business hours, after hours and holiday flows."
  - governs: "Who the authorised users of a call queue are, the audience for AuthorizedUsersOnly"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Call queues > Add > Authorized users > Add"
      docs: "https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue"
    api:
      kind: "powershell"
      call: "Set-CsCallQueue -Identity <Guid> -AuthorizedUsers <List>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps"
    note: "Step 8 of the call queue wizard. A maximum of 15 authorised users per call queue."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-10"
    note: "New concept page: what Shared Call History templates are, the three visibility permissions, how templates are assigned to call queues and auto attendants, and what they need in licences."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 63 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 59
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "91a55ffb7dd7dbc84eda9060bf046ec0"
---

## What it is

**Shared Call History** is a shared log of a Teams Phone voice application's calls (missed calls, shared voicemails, call status, times and participants) that representatives and supervisors see together in the Queues app, so that someone calls each missed caller back. A **Shared Call History template** decides which parts of that log exist for a queue or auto attendant and who can see each part.

### How it works

An administrator creates a template in the Teams admin center or with `New-CsSharedCallHistoryTemplate`, then assigns it to call queues, to auto attendants, or to both: one template type serves both. Microsoft describes the template as defining "which roles can access Shared Call History and which parts of the history are visible to them". It holds three permissions:

| Permission (PowerShell parameter) | What it covers | Values |
|---|---|---|
| Incoming missed calls (`-IncomingMissedCalls`) | Call queue missed calls and shared voicemails | None, AuthorizedUsersOnly, AuthorizedUsersAndAgents |
| Answered and outbound calls (`-AnsweredAndOutboundCalls`) | Calls answered by representatives, and outbound calls made on behalf of the queue | None, AuthorizedUsersOnly, AuthorizedUsersAndAgents |
| Auto attendant and shared voicemails (`-IncomingRedirectedCalls`) | Auto attendant shared voicemail events | None, AuthorizedUsersOnly, AuthorizedUsersAndGroupMembers |

A permission left undefined in PowerShell is none. **Missed calls** are abandoned calls and calls whose timeout, overflow or no-agents treatment sends them to shared voicemail. **Authorised users** are people an administrator lists on the queue or auto attendant so they can change it; they need no admin role. **Agents** are the queue's representatives; **group members** are the members of the auto attendant's shared voicemail group.

One template can serve many queues and auto attendants, and editing it changes every one that references it. The Queues app shows the last 3,000 entries or 6 months of calls per voice application.

## Why it matters

The template is the one place that decides how widely a queue's caller list travels. The history includes call participants, call times and shared voicemails, so choosing AuthorizedUsersAndAgents shows every representative on the queue who called and when. That suits a support desk that shares callbacks; it is a poor fit for a queue that takes calls from patients, staff with HR matters or customers whose identity is sensitive. Microsoft presents the template as an optional step in queue setup and as the way to give a queue shared call history, so a queue nobody has assigned a template to is outside this mechanism.

Templates are also shared objects. An administrator who widens a template for one queue widens it for every queue and auto attendant that uses it, without any of them being opened.

## Cost and licensing

Microsoft publishes no separate price or meter for Shared Call History. Its planning page lists two licensing requirements, both on the [voice applications licensing page](https://learn.microsoft.com/microsoftteams/aa-cq-reference-prerequisites-licensing):

- **Auto Attendant and Call Queue base licensing**: at least one Teams Phone licence to enable the services, and a free Microsoft Teams Phone Resource Account licence for each resource account.
- **Queues App**: every Queues app user needs a Teams Premium licence. The Queues app management page says users need both Teams Phone and Teams Premium, and that the app can take up to 48 hours to appear after Teams Premium is assigned.

The cost therefore falls on the people who read the history: each representative, supervisor or group member who should see it needs the two licences. See [Teams Premium](/concepts/teams-premium/) and [licence assignment](/concepts/licensing/).

## Risks and limits

- **Editing a template changes every queue and auto attendant that references it.** Use separate templates where queues need different visibility.
- **AuthorizedUsersAndAgents shows caller details to the whole queue.** Every representative sees the missed calls (and, for answered and outbound calls, the call log) of callers they never spoke to.
- **History follows the call when queues are nested.** A call that overflows, times out or meets the no-agents treatment in queue A and goes to queue B is recorded against queue B, so B's template, not A's, decides who sees it.
- **One template per shared voicemail destination on an auto attendant.** Business hours, after hours and holiday call flows that use the same shared voicemail destination cannot have different templates.
- **Conference mode is a prerequisite** for call queue shared call history.
- **Not a record.** The Queues app shows only the last 3,000 entries or 6 months per voice application; keep any record you need for compliance somewhere else.
- **The history is read in the Queues app**, which Microsoft says users require and which is not supported on Teams web clients. Users without Teams Premium and Teams Phone do not get the app, whatever the template allows.
- **Two Microsoft pages give different places for assigning the template to a call queue**: the shared call history setup page uses the queue's General info tab, while the call queue setup page says template assignment moved to a new Templates step.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who sees a call queue's missed calls and shared voicemails, and its answered and outbound calls</strong><br><small class="controls__note">Answered and outbound calls permission is set on the same page. Each takes None, AuthorizedUsersOnly or AuthorizedUsersAndAgents. Applies to every queue that uses the template.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Templates and resources › Templates › Shared call history › Add › Incoming missed calls permission <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsSharedCallHistoryTemplate -Name &lt;String&gt; -Description &lt;String&gt; -IncomingMissedCalls AuthorizedUsersOnly -AnsweredAndOutboundCalls AuthorizedUsersOnly</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who sees an auto attendant's shared voicemail history</strong><br><small class="controls__note">Values: None, AuthorizedUsersOnly or AuthorizedUsersAndGroupMembers. Left undefined, it is none.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Templates and resources › Templates › Shared Call History › Add › Auto attendant and shared voicemails permissions <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsSharedCallHistoryTemplate -Name &lt;String&gt; -Description &lt;String&gt; -IncomingRedirectedCalls AuthorizedUsersAndGroupMembers</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/new-cssharedcallhistorytemplate?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which call queues use a Shared Call History template</strong><br><small class="controls__note">The call queue setup page says template assignment has moved to a Templates step in the queue wizard. Conference mode must be on.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Call queues › call queue › General info › Shared call history template <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsCallQueue -Identity &lt;Guid&gt; -SharedCallQueueHistoryTemplateId &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which auto attendant shared voicemail destinations use a Shared Call History template</strong><br><small class="controls__note">Shown wherever a call flow redirects calls to Voicemail. One template per shared voicemail destination across business hours, after hours and holiday flows.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Auto attendants › auto attendant › Shared Call History template <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsAutoAttendantCallableEntity -Identity &lt;String&gt; -SharedVoicemailHistoryTemplateId &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/new-csautoattendantcallableentity?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who the authorised users of a call queue are, the audience for AuthorizedUsersOnly</strong><br><small class="controls__note">Step 8 of the call queue wizard. A maximum of 15 authorised users per call queue.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Call queues › Add › Authorized users › Add <a href="https://learn.microsoft.com/microsoftteams/aa-cq-setup-call-queue" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsCallQueue -Identity &lt;Guid&gt; -AuthorizedUsers &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cscallqueue?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Authorised users are assigned per call queue or auto attendant (at most 15 each), so that list is the audience for any AuthorizedUsersOnly permission. What an authorised user may change is set separately, by the Teams voice applications policy assigned to them. Authorised users must be Enterprise Voice enabled.

The auto attendant's template is chosen wherever a call flow sends calls to voicemail; in PowerShell it is set on the callable entity used for the transfer.

The Queues app itself can be switched off (Teams apps > Manage apps > Actions > Org-wide app settings > Microsoft apps > Off), but Microsoft notes that this also turns off other Microsoft apps such as Insights and Tasks, so it is a blunt substitute for a template set to None.

## What to check

- List your Shared Call History templates (Voice > Templates and resources > Templates) and note which use AuthorizedUsersAndAgents or AuthorizedUsersAndGroupMembers.
- Check which call queues and auto attendants reference each template before you edit it.
- Review the authorised users on each queue that uses an AuthorizedUsersOnly template; they are the whole audience.
- Confirm conference mode is on for queues that should have shared call history.
- Check that the representatives and supervisors who should see the history hold Teams Premium and Teams Phone.
- Trace nested queues and confirm the receiving queue's template suits the callers it inherits.

## Open questions

- Which Teams admin roles can create, edit and assign Shared Call History templates?
- Are template changes and template assignments recorded in the Microsoft Purview audit log, and under which activity names?
- What happens to existing history when a queue's template is changed to None or removed: is it hidden or deleted?
- Which of the two documented places (General info tab or Templates step) does the Teams admin center now use for existing call queues?

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].ui / admin-path: Voice > Auto attendants > auto attendant > Shared Call History template is a complete route to the assignment control. | Found: #### Step 3: Business-hours call flow Select what happens to the call after the greeting is played. - **Disconnect** - the call is disconnected. - **Redirect call**- the call is redirected to one of the call routing destinations. | Fix: Replace the path in front matter and the rendered table with 'Voice > Auto attendants > auto attendant > Business-hours call flow > Redirect call > Voicemail > Shared Call History template'. Keep the note that the control also appears in other voicemail call flows. The routing choices are documented at https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant and the final control at the existing docs URL. | Source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant
- [contradicted, blocker] controls[3].api / command: New-CsAutoAttendantCallableEntity -Identity <String> -SharedVoicemailHistoryTemplateId <String> assigns the template to an auto attendant's shared voicemail destination. | Found: The New-CsAutoAttendantCallableEntity cmdlet lets you create a callable entity for use with call transfers from the Auto Attendant service. | Fix: Replace the assignment row's call with 'Set-CsAutoAttendant -Instance <Object>' and its docs URL with https://learn.microsoft.com/powershell/module/microsoftteams/set-csautoattendant?view=teams-ps. Add to its note: 'The updated auto attendant instance must contain the shared-voicemail callable entity with SharedVoicemailHistoryTemplateId set; New-CsAutoAttendantCallableEntity creates that entity but does not itself save the auto attendant.' Retain the callable-entity reference in sources. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/new-csautoattendantcallableentity?view=teams-ps
- [unsupported, major] What it is / behaviour: The template decides which parts of the log exist. | Found: Searched: '"Shared Call History" "None" "collected"' and '"Shared Call History" "only" "template" access'; read planning, both setup pages and New-CsSharedCallHistoryTemplate. These describe visibility, not whether each part exists. | Fix: Replace 'decides which parts of that log exist for a queue or auto attendant and who can see each part' with 'defines which parts of that log are visible for a queue or auto attendant and who can see each part'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].api / availability: The PowerShell reference documents auto attendant history template configuration through SharedVoicemailHistoryTemplateId. | Found: The following configuration parameters will only work for customers that are participating in the Voice Applications private preview for these features. General Availability for this functionality has not been determined at this time. | Fix: Add: 'The New-CsAutoAttendantCallableEntity reference still marks SharedVoicemailHistoryTemplateId as Voice Applications private preview only, with general availability undetermined; the auto attendant setup page documents the UI without that qualification.' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/new-csautoattendantcallableentity?view=teams-ps
- [contradicted, minor] What to check: conference mode / consistency: Every control that the checklist tells administrators to check is represented by its own controls-table row. | Found: Checklist: 'Confirm conference mode is on for queues that should have shared call history.' The table mentions conference mode only as a prerequisite in the template-assignment note, not as a control with a row. | Fix: Remove the standalone conference-mode checklist bullet; retain the verified prerequisite in Risks and limits and the template-assignment note.
-->
