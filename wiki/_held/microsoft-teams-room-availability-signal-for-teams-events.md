---
title: "Microsoft Teams: room availability signal when organisers pick a room for an event"
slug: "microsoft-teams-room-availability-signal-for-teams-events"
roadmapId: 561647
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Organisers creating events in the Teams Events app see whether the room or space they chose is free at the event's time. Launched; no admin action is needed beyond telling event organisers."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The roadmap item states the feature is available to any Teams event organiser with a Teams Enterprise licence. The Teams events licensing overview does not list room availability among its features."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 561647"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561647"
    kind: "roadmap"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-events-in-meet-app-in-teams-in-gcc-high-and-dod","microsoft-teams-invite-attendees-to-register","microsoft-teams-events-now-support-up-to-20-000-registrations-making-it-easier-to-reach-an"]
controls:
  - governs: "Whether organisers see the room availability signal in the Events app"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch for this signal at the time of writing (December 2026)."
  - governs: "Whether organisers can create events with up to 1,000 attendees (webinars)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events up to 1k attendees"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowWebinars Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Decides whether the user can create this kind of event at all; it is not a setting for the room signal."
  - governs: "Whether organisers can create events optimised for a large audience (town halls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Decides whether the user can create this kind of event at all; it is not a setting for the room signal."
confidence: "low"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-20T22:37:15"
changes:
  - date: "2026-12-06"
    note: "New briefing on the room availability signal in the Teams Events app, launched with a June CY2026 target."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 37
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "c9e20aeb33298b7bbc03a534311acd39"
---

## What's changing

When an organiser creates an event in the Events app in Teams and selects a room or space for it, Teams now shows whether that room is available at the event's scheduled time. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that the feature is available for any Teams event organiser with a Teams Enterprise licence. It does not say that an administrator has to enable it, so on this wording it reaches organisers without admin action. Microsoft has not described how the signal is worked out, what it shows when a room is busy, or whether it also books the room.

The Events app (formerly the Meet app) is where users create, discover and manage digital and hybrid events, and Microsoft says it is preinstalled for all Teams users. The roadmap item lists the change as **Launched**, with a target of June CY2026, for Teams desktop in the Worldwide (Standard Multi-Tenant) cloud, in General Availability and Targeted Release.

## Why it matters

For hybrid and in-person events, a room chosen without checking its calendar is a common cause of double bookings and last-minute moves. This signal puts that check inside the event form, so expect fewer room clashes reported by organisers and facilities teams.

If nobody acts, organisers with a Teams Enterprise licence get the signal as part of event creation. The value of the signal depends on room data the organisation already maintains; where room resources are missing or out of date, organisers may still pick the wrong space. Nothing here changes who can create events, which existing events policies continue to decide.

## Risk assessment

**Data exposure**
- The roadmap item describes a signal on whether the selected room is available at the chosen time. Microsoft has not described any further room or calendar detail being shown.

**Security & identity**
- No change described: the feature sits inside event creation, which events policies already govern per user.

**Autonomy & actions**
- No change described: the roadmap item describes a signal for the organiser, not an automatic booking or change to the room.

**Change & support**
- Organisers may assume the signal means the room is reserved. Microsoft has not said whether selecting a room also books it, so expect questions to the help desk or facilities team until that is clear.

## Cost and licensing

The roadmap item states that the feature is available for any Teams event organiser with a Teams Enterprise licence. Microsoft's [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) says event capabilities vary with the organiser's licence, and lists Office 365 E1, E3 and E5 and Microsoft 365 E3, E5 and E7 in its Enterprise row, under Advanced event features. That page does not list room availability among the event features, so whether organisers on Business, Frontline or Education licences also get the signal is not yet published.

No meter or add-on is described for this feature. The only indirect cost is the time to tell event organisers what the signal means.

## Scope

- **Users:** Teams event organisers with a Teams Enterprise licence, per the roadmap item.
- **Where:** the Events app in Teams; the roadmap item lists Desktop as the platform.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap item; no US Government cloud is listed.
- **Rollout:** Launched, targeted June CY2026, General Availability and Targeted Release.
- **Prerequisite:** the organiser must be allowed to create events by their Teams events policy.

## Governance guidance

### Before rollout
- Confirm which users hold an events policy with **Events up to 1k attendees** or **Events optimized for a large audience** turned on, since those settings decide who can create events.
- Tell event organisers and the facilities team that the Events app now shows whether a chosen room is free, and that it is not confirmed as a booking.

### At rollout
- Ask a pilot organiser on Teams desktop to create a test event with a room and record what the signal shows when the room is free and when it is busy.
- Check with the facilities or Exchange team that rooms organisers pick for events are set up as bookable resources with current calendars.

### After rollout
- Track help-desk tickets about event room clashes and compare them with the period before June 2026.
- Watch Message center and the Plan for Teams events page for documentation of the signal and any admin setting for it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers see the room availability signal in the Events app</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch for this signal at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">Decides whether the user can create this kind of event at all; it is not a setting for the room signal.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Decides whether the user can create this kind of event at all; it is not a setting for the room signal.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or PowerShell parameter for the room availability signal itself at the time of writing (December 2026): the events policy settings decide who can create events, not what the event form shows. Turning an events policy toggle off stops the user creating that kind of event; Microsoft notes that if the value is changed to Off after a user schedules an event, they can't run or start the event. The Set-CsTeamsEventsPolicy reference describes the policy as still in preview.

## Open questions

- Does the availability signal read the room's Exchange resource calendar, and does selecting the room in the Events app book it? Watch the Plan for Teams events page.
- Do organisers with foundational event licences (Business, Frontline, Education student plans) see the signal, or only those with Teams Enterprise? Watch the Teams events licensing overview.
- Will the signal reach Teams on the web, Mac or mobile, which the roadmap item does not list? Watch the roadmap and Message center.
- Will Microsoft add an events policy setting to turn the signal off? Watch the Set-CsTeamsEventsPolicy reference.

<!-- rationale
risk: Low. The roadmap item describes a yes-or-no availability signal for the room the organiser has already chosen, inside an app organisers already use; it adds no new sharing or action.
cost: None. The roadmap item states the feature is available to any Teams event organiser with a Teams Enterprise licence; no separate charge or meter is described.
impact: Medium. Event organisers notice it; the roadmap item describes no change for attendees or other users.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Change & support; Governance guidance; Open questions / absence: Microsoft has not said whether selecting a room in the Events app also books it. | Found: Enter a Location if you'd like to schedule a shared room. Start typing the name of the room you'd like to add. Suggested room names will appear, along with their availability. Select the name of an available room. | Fix: Replace the assertions that room booking is undocumented, including the booking caveat in Governance guidance, with: 'Microsoft Support documents entering a Location to schedule a shared room and selecting an available room.' Cite https://support.microsoft.com/teams/meetings-events/create-event-teams-events-app. Replace the booking part of the first Open questions bullet with 'How can organisers confirm that the room reservation succeeded?' Do not claim that clicking a suggestion alone completes or guarantees a reservation. | Source: https://support.microsoft.com/teams/meetings-events/create-event-teams-events-app
- [unsupported, major] Why it matters / behaviour: The signal depends on room data the organisation already maintains. | Found: Searched: 'Teams Events app availability data room calendar sharing'; 'Events app room availability location calendar bookings'. Opened plan-events and Support create-event-teams-events-app. Places search results describe other room-booking experiences, not this signal's dependency. | Fix: Replace 'The value of the signal depends on room data the organisation already maintains; where room resources are missing or out of date, organisers may still pick the wrong space.' with 'Confirm which room data the signal uses and how it behaves when room information is missing or out of date.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Risk assessment; rationale: risk / record: Teams event organisers see availability for their selected room or space at the event's scheduled time in the Events app. | Found: In the Events app in Teams, Teams events organizers will now be able to see if the chosen room or space they have selected for their event is available at the designated time or not. | Fix: Add https://support.microsoft.com/teams/meetings-events/create-event-teams-events-app to sources. After the roadmap description, add: 'Microsoft Support also documents entering a Location, viewing suggested room names with their availability, and selecting an available room.'
- [unsupported, minor] rationale: risk / behaviour: The room availability feature adds no new sharing. | Found: Searched: 'Teams Events app availability data room calendar sharing'. Opened plan-events and Support create-event-teams-events-app. Neither establishes that the new availability display introduces no sharing or changes to information access. | Fix: Remove the entire clause '; it adds no new sharing or action' from the risk rationale. The roadmap and Support document an availability display, not unchanged sharing boundaries.
- [unsupported, minor] rationale: risk / behaviour: The room availability feature adds no new action. | Found: Searched: 'Teams Events app room availability signal selected room space booking calendar'; 'Teams Events app room book calendar availability'. Opened plan-events and Support create-event-teams-events-app; neither explicitly rules out additional actions associated with the feature. | Fix: Remove the entire clause '; it adds no new sharing or action' from the risk rationale. Retain the description of the availability signal without asserting what it cannot do.
-->
