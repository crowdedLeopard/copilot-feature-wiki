---
title: "Microsoft Teams: town hall producers can restart a live event"
slug: "microsoft-teams-restart-your-town-hall-event"
roadmapId: 523214
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Town hall producers in Teams on desktop and Mac can restart a live town hall to recover from technical problems instead of scheduling a new event. No admin setting for it is documented; brief producers and the help desk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Restart is not listed in Microsoft's Teams events licensing tables. That page says all eligible Teams licences include the capabilities needed to create and run events, and places production controls in its Advanced event features category."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","resilience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Restart your Town hall event"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523214"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-backup-rtmp-support-for-teams-town-halls","microsoft-teams-spot-network-issues-before-your-teams-event-with-expanded-support-for-1080","microsoft-teams-town-hall-usage-reports-in-tac-will-have-all-the-relevant-usage-data-relat"]
controls:
  - governs: "Whether organisers can create events optimised for a large audience (town halls), and so reach restart"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Governs town halls as a whole, not restart. Turning it off after an event is scheduled means the organiser can't run or start that event."
  - governs: "Whether producers can restart a live town hall"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting for restart is documented in the Teams events policy at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-29T23:02:39"
changes:
  - date: "2026-12-10"
    note: "New briefing: town hall producers can restart a live event; no admin setting for restart is documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 46 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 40
  unconfirmed: 0
  contradicted: 6
  attempts: 1
  hash: "810daedcb849597179a0d2653063038d"
---

## What's changing

Teams town hall producers can restart a town hall while it is live, to deal with a technical, network or other problem during the event, rather than scheduling a new event. The roadmap item describes it as a way for those managing the event to resolve problems for attendees quickly.

Microsoft Learn does not yet describe how a restart behaves, so what follows about the feature is the roadmap's description. Microsoft has not documented what attendees see during and after a restart, whether the join link stays the same, or what happens to the recording, transcript, chat, Q&A and attendance report. The Teams admin release notes list the feature under February 11, 2026, with the same description as the roadmap.

The roadmap item is marked Launched, with a target of January CY2026, for General Availability and Targeted Release, on Teams desktop and Mac, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

For organisations that run large internal broadcasts, a failed town hall can mean scheduling a new event and sending its link to a large audience again. A restart inside the same event gives producers another recovery route, which is useful, but it is also a mid-event action whose effect on attendees, the recording and the reports Microsoft has not described. Producers should not try it for the first time in front of a full audience.

Microsoft documents no admin switch for restart, and the roadmap describes it as available to town hall producers. Nothing happens to an event unless a producer chooses to restart it. The decision for the service owner is how producers should use it, not whether to allow it.

## Risk assessment

**Data exposure**
- No change described: the roadmap item covers restarting an existing event and names no new data the feature reads or shares. Whether a restart splits or replaces the event recording is not yet documented.

**Security & identity**
- No change described: restart is an action for people already managing the town hall. Who counts as a producer for this purpose is not yet documented.

**Autonomy & actions**
- Restart is a manual action a producer takes; the roadmap describes no automatic restart.

**Change & support**
- Microsoft has not documented what attendees see during a restart or whether they must rejoin, so expect help desk questions after the first restarts.
- Producers' event runbooks need a rule for when to restart rather than end the event.

## Cost and licensing

Microsoft's [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) does not list restart among the event capabilities in either of its licence categories. It states that all eligible Teams licences include the foundational capabilities needed to create and run events. It also places production controls in the Advanced event features category, which covers licences such as Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7. Whether restart counts as a production control there is not yet published.

No meter or add-on for restart is documented at the time of writing (December 2026). The indirect cost is producer guidance, a rehearsal and help desk briefing.

## Scope

- **Who uses it:** town hall producers, as the roadmap item puts it. The roles that can restart are not yet documented.
- **Events:** town halls, which Microsoft's events pages call events optimised for a large audience.
- **Platforms:** Desktop and Mac, as the record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.
- **Release phase:** General Availability and Targeted Release; status Launched.
- **Prerequisite:** an organiser whose events policy allows events optimised for a large audience, since restart applies to town halls.

## Governance guidance

### Before rollout
- Tell town hall producers that the Teams desktop and Mac clients can restart a live town hall, and agree when they should restart rather than end the event.
- Check which events policies have **Events optimized for a large audience** turned on in the Teams admin center, to know which organisers can run town halls and so reach the restart option.
- Add the restart step to the runbook your events team uses for large broadcasts, with who decides to use it.

### At rollout
- Rehearse a restart in a test town hall with a few attendees, and record what attendees, the recording, chat and Q&A show afterwards.
- Brief the help desk that a producer may restart a live town hall, so reports of an interrupted event are checked with the producer first.

### After rollout
- Compare the recording and attendance report of any restarted town hall with the event as it ran, and note any gap for future events.
- Watch the Teams admin release notes and Message center for documentation of how restart behaves.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls), and so reach restart</strong><br><small>User</small><br><small class="controls__note">Governs town halls as a whole, not restart. Turning it off after an event is scheduled means the organiser can't run or start that event.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether producers can restart a live town hall</strong><br><small>Tenant</small><br><small class="controls__note">No setting for restart is documented in the Teams events policy at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns restart on or off: the Teams events policy reference has no parameter for it at the time of writing (December 2026). The closest documented lever is the events policy setting that decides who can create town halls at all, which governs every town hall feature, not restart alone. Microsoft's page notes that if that setting is turned off after a user schedules an event, the user can't run or start the event, so change it ahead of scheduled events, not on the day.

## Open questions

- What do attendees see while a producer restarts a town hall, and do they rejoin automatically? Watch the Teams town hall support articles and Message center.
- Does a restart keep one recording, transcript and attendance report for the event, or create one per instance?
- Are chat, Q&A and polls carried across a restart?
- Which roles (organiser, co-organiser, presenter) can restart a town hall?
- Will Microsoft add an events policy setting for restart, and is it treated as a production control for licensing?

<!-- rationale
risk: Low. Restart is a manual action by a town hall producer on an event that is already running; Microsoft describes no new data access or automation.
cost: Low. Microsoft documents no meter or add-on for restart; the known cost is briefing producers and the help desk. A licence specific to restart is not yet published.
impact: Low. Town hall producers notice it, and attendees only when a producer restarts an event they are watching.
-->

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Why it matters; Risk assessment: Change & support; Open questions / absence: Microsoft has not documented restart behaviour or what attendees see during and after a restart, including whether they must rejoin. | Found: After a town hall restarts, attendees will see a message indicating the event is restarting and return to the join screen, where they can rejoin. Presenters and producers will join the green room, where they can start the event again. | Fix: Replace the claims that restart behaviour and attendee experience are undocumented with: 'Microsoft documents that attendees see a restarting message and return to the join screen, where they can rejoin. Presenters and producers return to the green room and can start the event again.' Cite https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams and remove the corresponding attendee-rejoin open question. | Source: https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams
- [contradicted, blocker] What's changing; Why it matters; Risk assessment: Data exposure; Open questions / absence: Microsoft has not documented whether restart splits or replaces the recording. | Found: After a town hall restarts, there will be separate event recordings before and after the restart(s). | Fix: Replace the recording uncertainty throughout the page with: 'Restart creates separate event recordings before and after each restart.' Cite https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams. Remove the recording portion of the corresponding open question. | Source: https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams
- [contradicted, blocker] What's changing; Open questions / absence: Microsoft has not documented whether event chat carries across a restart. | Found: Q&A and event chat will continue seamlessly; all communications will be preserved before and after the restart. | Fix: Replace the event-chat uncertainty with: 'Event chat continues seamlessly, with communications preserved before and after restart.' Cite https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams. Remove chat from the carry-over open question. | Source: https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams
- [contradicted, blocker] What's changing; Open questions / absence: Microsoft has not documented whether Q&A carries across a restart. | Found: Q&A and event chat will continue seamlessly; all communications will be preserved before and after the restart. | Fix: Replace the Q&A uncertainty with: 'Q&A continues seamlessly, with communications preserved before and after restart.' Cite https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams. Remove Q&A from the carry-over open question. | Source: https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams
- [contradicted, blocker] What's changing; Why it matters; Open questions / absence: Microsoft has not documented what happens to attendance reports across a restart. | Found: There will also be separate attendance reports for each event segment. | Fix: Replace the attendance-report uncertainty with: 'There is a separate attendance report for each event segment.' Cite https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams. Remove attendance reports from the corresponding open question. | Source: https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams
- [contradicted, blocker] Risk assessment: Security & identity; Scope; Open questions / absence: Microsoft has not documented which roles can restart a town hall. | Found: Organizers, producers, and presenters who were assigned production capabilities can restart a town hall. | Fix: Replace the role uncertainty with: 'Organizers, producers, and presenters assigned production capabilities can restart a town hall.' Cite https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams. Remove the open question asking which roles can restart. | Source: https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; Why it matters; rationale: impact / default: Restart is user-opt-in: the restart action affects an event when a producer chooses it rather than through an admin enabling restart. | Found: To restart a town hall: 1. Select the dropdown arrow next to Leave in the corner of your Teams window. 2. Select Restart event. | Fix: Add https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams to sources, titled 'Host a town hall in Microsoft Teams'. Keep defaultState user-opt-in; the targeted policy search found no separate admin switch. | Source: https://support.microsoft.com/teams/meetings/host-a-town-hall-in-microsoft-teams
- [supported, minor] controls[0].api; Governance controls table / command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled prevents organisers with the policy creating events optimised for large audiences. | Found: To prevent organizers with this policy from creating events optimized for large audiences, run the following command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled | Fix: Keep the command and its docs link unchanged. Append to controls[0].note and the rendered note: 'The Set-CsTeamsEventsPolicy reference labels this policy as preview.' The cited https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy states: 'Note that this policy is currently still in preview.' | Source: https://learn.microsoft.com/microsoftteams/set-up-events
- [supported, minor] front matter: licensing.notes; Cost and licensing / licensing: Production controls are included in the Advanced event features category. | Found: They include the foundational capabilities plus advanced features such as event workflows, customization, production controls, monitoring, insights, and higher engagement event capacity. To use advanced event features, the Microsoft Teams Events service plan must be enabled. | Fix: After the sentence describing the Advanced event features category in Cost and licensing, add: 'To use advanced event features, the Microsoft Teams Events service plan must be enabled.' Keep the qualification that restart's classification is not yet published. Source: https://learn.microsoft.com/microsoftteams/events-licensing. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
-->
