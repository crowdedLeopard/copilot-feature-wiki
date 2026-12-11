---
kind: "concept"
title: "Teams events policy: who can create webinars and town halls, and who can attend them?"
slug: "events-policy"
summary: "The Teams events policy is a per-user Teams policy that decides whether organisers can create webinars, town halls and immersive events, who can attend them, and whether those events can be recorded and transcribed."
created: "2026-12-11"
updated: "2026-12-11"
version: 1
tags: ["events-policy","teams","teams-events","immersive-events","admin-controls","powershell","policy"]
covers: []
sources:
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Grant-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamseventspolicy"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Plan for immersive events in Teams"
    url: "https://learn.microsoft.com/microsoftteams/immersive-events"
    kind: "learn"
  - title: "Manage Teams recording policies for meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Assign policies in Teams – getting started"
    url: "https://learn.microsoft.com/microsoftteams/policy-assignment-overview"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Manage the attendance and engagement report for meetings and events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/meeting-attendance-report"
    kind: "learn"
related: ["meeting-policy","attendee-capacity-pack","teams-premium","meeting-transcripts","microsoft-teams-events-now-support-up-to-20-000-registrations-making-it-easier-to-reach-an","microsoft-teams-create-custom-templates-for-immersive-events-in-microsoft-teams"]
controls:
  - governs: "Whether organisers can create events with up to 1,000 attendees (webinars)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events up to 1k attendees"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowWebinars Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    note: "On by default. Turning it off stops the organiser running events they already scheduled."
  - governs: "Whether organisers can create events optimised for a large audience (town halls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    note: "On by default."
  - governs: "Who can attend events with up to 1,000 attendees"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events up to 1k attendees"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -EventAccessType EveryoneInCompanyExcludingGuests"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    note: "Default is Everyone. Applies to events created by organisers with this policy."
  - governs: "Who can attend events optimised for a large audience"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    note: "Default is Everyone."
  - governs: "Which events policy applies to which users and groups"
    scope: "group"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Manage users > Assign users"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    api:
      kind: "powershell"
      call: "Grant-CsTeamsEventsPolicy -Group <group> -Rank <rank> -Policy <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamseventspolicy"
    note: "Groups are assigned on the Group policy assignment tab. Direct assignment beats group; users with neither get the global policy."
  - governs: "Whether events optimised for a large audience can be recorded"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Recording & transcription > Record events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -RecordingForTownhall Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    note: "For events up to 1,000 attendees use Record events up to 1k attendees or -RecordingForWebinar."
  - governs: "Whether transcription is allowed in events optimised for a large audience"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Transcription for events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TranscriptionForTownhall Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    note: "On by default. For events up to 1,000 attendees use -TranscriptionForWebinar."
  - governs: "Whether organisers can schedule immersive events"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Immersive events"
      docs: "https://learn.microsoft.com/microsoftteams/immersive-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -ImmersiveEvents Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/immersive-events"
    note: "Immersive events retire on April 2, 2027."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-11"
    note: "New page: what the Teams events policy controls, its defaults, how it is assigned and where each setting lives."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 57 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 55
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "ca2a08926f621b1b063586972d499b8f"
---

## What it is

A Teams events policy is a set of switches that an administrator assigns to users to decide which kinds of Teams events they can organise and who may come. Microsoft's cmdlet reference describes it as a "User-level policy for tenant admin to configure options for customizing Teams events experiences", so it follows the organiser: the settings in force are those of the policy assigned to the person who schedules the event.

### The two event types it separates

| Event type | Teams admin center setting | PowerShell parameter |
|---|---|---|
| Events with up to 1,000 attendees, such as webinars | **Events up to 1k attendees** | `-AllowWebinars` |
| Events optimised for a large audience, such as town halls | **Events optimized for a large audience** | `-AllowTownhalls` |

Each type has its own attendance setting (**Who can attend events up to 1k attendees**, **Who can attend events optimized for a large audience**) and its own recording and transcription switches. The policy also carries an **Immersive events** switch for 3D immersive events, and the `Set-CsTeamsEventsPolicy` reference lists further parameters, among them which registration form questions organisers can add, whether they can edit event emails and which event types can publish their recordings.

### How a user gets one

Policies live in the Teams admin center under **Meetings > Events policies**. A user has one effective policy of each type: a policy assigned directly wins, then the policy of the highest-ranked group the user belongs to, then the global (Org-wide default) policy. The events policy is separate from the [Teams meeting policy](/concepts/meeting-policy/), which governs ordinary meetings.

## Why it matters

The events policy is where an organisation decides whether staff can run public events at all. Microsoft documents both creation settings as on by default and both attendance settings as **Everyone** by default, so users on an untouched global policy can schedule a webinar or a town hall that anyone can attend. Organisations that want public broadcasting limited to a communications team need a restrictive global policy and a permissive custom policy assigned to that team.

Because the policy follows the organiser, a change applies to every event that person schedules, including events already on the calendar: Microsoft states that if a creation setting is turned **Off** after a user schedules an event, they can't run or start it. Check upcoming events before tightening a policy for an active organiser.

## Cost and licensing

The events policy pages publish no separate licence or charge for the policy itself. What an organiser can do inside an event depends on their licence, not on the policy: Microsoft's events licensing page says all eligible Teams licences include the foundational capabilities to create and run events, and groups licences into foundational and advanced event features, with different attendee limits. Events above those limits need the [Attendee Capacity Pack](/concepts/attendee-capacity-pack/) assigned to the organiser. The `-UseMicrosoftECDN` setting applies to organisers who have been assigned a Teams Premium licence; see [Teams Premium](/concepts/teams-premium/) for that add-on.

## Risks and limits

- **Turning off webinars does not stop large events.** With **Events up to 1k attendees** off and **Events optimized for a large audience** on, organisers can still create town halls and view-only events with up to 10,000 attendees (with Q&A). Turn both off to stop a user creating either.
- **Tightening a policy breaks scheduled events.** An organiser whose creation setting is switched off cannot run or start events they already scheduled.
- **Attendance defaults are public.** Both attendance settings default to **Everyone**, which for webinars admits guests, federated and anonymous users to register and join.
- **The cmdlet references still call the policy preview.** Both `Set-CsTeamsEventsPolicy` and `Grant-CsTeamsEventsPolicy` state that "this policy is currently still in preview", while the admin guidance documents it without that label. Test scripted changes before relying on them.
- **Some parameters do nothing yet.** The reference says the `-Registration` setting will have no effect because the feature has not been fully released.
- **Recording needs two permissions.** Both the organiser and the person starting the recording need recording permission, so allowing recording in the organiser's events policy is not enough on its own.
- **Immersive events are retiring.** Microsoft states that immersive events will retire on April 2, 2027, so the **Immersive events** switch has a limited life.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">On by default. Turning it off stops the organiser running events they already scheduled.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">On by default.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events with up to 1,000 attendees</strong><br><small>User</small><br><small class="controls__note">Default is Everyone. Applies to events created by organisers with this policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -EventAccessType EveryoneInCompanyExcludingGuests</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events optimised for a large audience</strong><br><small>User</small><br><small class="controls__note">Default is Everyone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which events policy applies to which users and groups</strong><br><small>Group</small><br><small class="controls__note">Groups are assigned on the Group policy assignment tab. Direct assignment beats group; users with neither get the global policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Manage users › Assign users <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsEventsPolicy -Group &lt;group&gt; -Rank &lt;rank&gt; -Policy &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamseventspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether events optimised for a large audience can be recorded</strong><br><small>User</small><br><small class="controls__note">For events up to 1,000 attendees use Record events up to 1k attendees or -RecordingForWebinar.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Recording &amp; transcription › Record events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -RecordingForTownhall Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether transcription is allowed in events optimised for a large audience</strong><br><small>User</small><br><small class="controls__note">On by default. For events up to 1,000 attendees use -TranscriptionForWebinar.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Transcription for events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TranscriptionForTownhall Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can schedule immersive events</strong><br><small>User</small><br><small class="controls__note">Immersive events retire on April 2, 2027.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Immersive events <a href="https://learn.microsoft.com/microsoftteams/immersive-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -ImmersiveEvents Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/immersive-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Teams Administrator can manage everything in the Teams admin center and its associated PowerShell controls, which includes events policies. Settings take effect through assignment: edit the global (Org-wide default) policy for everyone without another assignment, and assign custom policies to users or groups for exceptions; a direct assignment beats a group assignment, and among groups the highest rank wins. Microsoft documents town hall recording and transcription paths in the admin centre; for webinars the equivalent parameters are `-RecordingForWebinar` and `-TranscriptionForWebinar`, the latter enabled by default. Attendance and engagement reports for meetings and events are documented under the meeting policy, although the events policy cmdlet also has an `-AllowEngagementReport` parameter.

## What to check

- Open **Meetings > Events policies** and read the global policy's **Events up to 1k attendees** and **Events optimized for a large audience** settings.
- Check both **Who can attend** settings in the global policy; decide whether **Everyone** should remain the default.
- List which users and groups hold custom events policies, and the rank of each group assignment.
- Confirm the recording and transcription settings for town halls match your records policy.
- Review who uses **Immersive events** and plan for its retirement on April 2, 2027.
- Before switching off a creation setting for a user, check their scheduled events.

## Open questions

- When will Microsoft drop the preview note from the `Set-CsTeamsEventsPolicy` and `Grant-CsTeamsEventsPolicy` references, and does it mean any behaviour may still change?
- How does the events policy's `-AllowEngagementReport` interact with the meeting policy's **Attendance and engagement report** setting for events?
- When will the `-Registration` setting take effect, and what will turning it off do to existing registrations?

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: 'not on the policy' / applicability: What an organiser can do inside an event does not depend on the policy. | Found: -AllowEmailEditing This setting governs if a user is allowed to edit the communication emails in their events. ... -RecordingForTownhall Determines whether recording is allowed in an event optimized for a large audience. | Fix: Replace 'What an organiser can do inside an event depends on their licence, not on the policy' with 'Event capabilities depend on the organiser's licence and applicable policy settings'. The licence dependency is documented at https://learn.microsoft.com/microsoftteams/events-licensing and policy restrictions at https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy
- [contradicted, blocker] Cost and licensing: Attendee Capacity Pack / licensing: Events above the included attendee limits need an Attendee Capacity Pack assigned to the organiser, without exception. | Found: Organizers with an active Teams Premium license purchased before April 1, 2026, can continue to host events for up to 100,000 attendees until their current Teams Premium term ends. | Fix: Replace the capacity-pack sentence with: 'Events with engagement capabilities above 3,000 attendees or view-only audiences above 10,000 require an Attendee Capacity Pack assigned to the organiser, except that organisers with an active Teams Premium licence purchased before April 1, 2026 can host up to 100,000 attendees until their current term ends.' Source: https://learn.microsoft.com/microsoftteams/events-licensing. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[6].api / command: Set-CsTeamsEventsPolicy -Identity <policy name> -TranscriptionForTownhall Disabled prohibits town hall transcription. | Found: -TranscriptionForTownhall ... Disabled: Prohibit transcriptions in events optimized for a large audience. ... Type: String | Fix: Keep the command as printed. Add to the row note: 'The cmdlet reference documents Enabled/Disabled; the transcription admin guidance instead shows $true/$false in its PowerShell examples.' The differing guidance is https://learn.microsoft.com/microsoftteams/meeting-transcription-captions. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy
- [supported, minor] Cost and licensing: UseMicrosoftECDN / licensing: The UseMicrosoftECDN setting applies to organisers assigned Teams Premium. | Found: This setting governs whether the admin disables this property and prevents the organizers from creating events optimized for a large audience that use Microsoft eCDN even though they have been assigned a Teams Premium license. | Fix: Replace the sentence with: 'The cmdlet reference describes -UseMicrosoftECDN in terms of Teams Premium organisers; Microsoft's eCDN guidance says Microsoft eCDN is included with Teams Enterprise and the setting selects Microsoft or a partner eCDN.' Add https://learn.microsoft.com/microsoftteams/streaming-ecdn-enterprise-content-delivery-network to sources; that page states 'Microsoft eCDN is included with Teams Enterprise' and documents the same parameter without the Premium restriction. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy
-->
