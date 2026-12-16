---
title: "Microsoft Teams: attendees raise their hand in town halls and are brought on screen with mic and camera"
slug: "microsoft-teams-raise-hands-in-town-hall"
roadmapId: 499889
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Town hall attendees can raise a hand, and organisers or presenters can bring them on screen to use their camera and microphone. Rolling out; no admin switch is documented, so brief town hall producers."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Desktop","Mac"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "mixed"
  notes: "The roadmap ties the feature to organisers with Teams Premium. Since 1 April 2026 Learn lists raise hand among event features of the organiser's licence category; advanced event features need the Microsoft Teams Events service plan enabled. Engagement above 3,000 attendees needs an Attendee Capacity Pack unless an organiser's pre-April 2026 Teams Premium term is active."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","events-policy","teams-premium","attendee-capacity-pack","meeting-controls","licensing","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 499889"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499889"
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
  - title: "Meetings and events feature and capacity comparison"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison"
    kind: "learn"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "docs"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "docs"
  - title: "Manage Q&A in Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/manage-qna-for-teams"
    kind: "learn"
videos: []
related: ["microsoft-teams-raise-your-hand-to-speak-up-at-large-events-with-up-to-100-000-attendees","events-policy","attendee-capacity-pack","teams-premium","microsoft-teams-customize-the-screen-in-teams-town-halls-through-manage-what-attendees-see"]
controls:
  - governs: "Admin setting for attendee raise hand and bringing attendees on screen in town halls"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin control at the time of writing (December 2026); the organiser decides per event."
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
    note: "Blunt fallback: removes town halls for organisers with the policy, not raise hand alone."
  - governs: "Who can attend events optimised for a large audience"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Default is Everyone. Applies to town halls created by organisers with this policy."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-16"
roadmapModified: "2025-10-21T23:15:01"
changes:
  - date: "2026-12-12"
    note: "New briefing: raise hand and bring attendees on screen in town halls, with the April 2026 events licensing change and the events policy controls."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected: the Attendee Capacity Pack requirement now carries the exception for active Teams Premium terms bought before 1 April 2026, and cost is rated medium for the add-on licences."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected: the licensing notes, the Licence paragraph and the licence-category checklist step now state that the Microsoft Teams Events service plan must be enabled for advanced event features."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-16"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 66
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "11fbda51d41c837e08e8b422f2c49f9a"
---

## What's changing

Attendees in a Microsoft Teams town hall can raise their hand, and organisers and presenters can then bring them on screen so they can share their camera and microphone. The roadmap item states that this was not possible before: town hall attendees could not raise their hands or share their microphone and camera as they can in a meeting.

Microsoft's [release notes for Teams admin features](https://learn.microsoft.com/officeupdates/teams-admin) list the change on 13 November 2025 as **Raise hands in town halls (Premium)**: town halls organised by users with Teams Premium "can allow attendees to raise their hand", and organisers and presenters "can then bring attendees on screen". The release note describes raising a hand as something the organiser allows and appearing on screen as an organiser's or presenter's action. Microsoft has not stated whether the raise hand option is on or off by default when a town hall is scheduled.

Other Learn pages have not caught up, and they disagree with the release note. The [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events) admin table for events optimised for large audiences still says attendees "can't share their audio or video, but interact through Q&A", and the [audio and video meeting policy page](https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video) says only presenters, organisers and co-organisers can use their cameras and microphones in those events. The [feature comparison](https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison) lists raise hand for events optimised for large audiences with up to 20,000 attendees; above that it is turned off in the scheduling form and organisers can't turn it on.

The roadmap item is **Rolling out**, with a target of October CY2025, for General Availability and Targeted Release, on Desktop and Mac, in Worldwide, GCC and GCC High.

## Why it matters

A town hall has been a broadcast: attendees watched and took part through Q&A, which [organisers can moderate](https://learn.microsoft.com/microsoftteams/manage-qna-for-teams). This change lets an organiser put a member of the audience live, in voice and video, in front of everyone watching. The safeguard is the producer's decision in the moment, not a tenant setting: Microsoft Learn documents no admin setting for raise hand or for bringing attendees on screen in town halls at the time of writing (December 2026).

If nobody acts, organisers whose town halls are covered by the feature get the option; whether attendees can raise a hand in a given town hall is described as the organiser's choice, and Microsoft has not stated the default in the scheduling form. Service owners who run executive or all-company town halls should decide how producers vet an attendee before bringing them on screen, and should look at who their events policy lets attend, because the default is anyone with the link.

## Risk assessment

**Data exposure**
- An attendee brought on screen shares camera and microphone with the whole audience. Learn notes that recordings start automatically for events optimised for large audiences, though organisers can turn this off; confirm whether attendees brought on screen appear in the recording before telling attendees otherwise.

**Security & identity**
- **Who can attend events optimized for a large audience** defaults to **Everyone**, so anyone with the join link can attend town halls created by organisers with that policy. Microsoft has not said whether anonymous or external attendees can be brought on screen. Setting the policy to **Everyone in my organization including guests** narrows who is in the audience to begin with.

**Autonomy & actions**
- No change: nothing happens automatically. An attendee only raises a hand; an organiser or presenter decides whether to bring them on screen.

**Change & support**
- Learn's town hall admin pages still say attendees can't use audio or video, so support staff and producers reading them will get conflicting answers. Expect questions from attendees who cannot raise a hand in events above 20,000 attendees, where the feature comparison says raise hand is turned off.

## Cost and licensing

**Licence.** The roadmap item and the November 2025 release note tie the feature to town halls organised by users with Teams Premium. Microsoft has since changed events licensing: the [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) says that as of 1 April 2026 event features previously part of Teams Premium moved to Teams Enterprise, and that Teams Premium licences purchased after April 2026 don't directly provide access to them. The same page lists raise hand among the event features of both licence categories. The Advanced event features category includes Office 365 E1, E3, E5, Microsoft 365 E3, E5, E7, the faculty A3 and A5 plans and Teams Premium Legacy. The Microsoft Teams Events service plan must be enabled to use advanced event features. Teams Premium licences bought before 1 April 2026 keep the previously included features until they expire. The page does not name the licence needed to bring an attendee on screen in a town hall.

**Add-on.** To host events with more than 3,000 attendees with engagement capabilities, including raise hand, "organizations must purchase Attendee Capacity Pack add-on licenses and assign them to organizers" (same page). The exception is organisers with an active Teams Premium licence purchased before 1 April 2026, who "can continue to host events for up to 100,000 attendees until their current Teams Premium term ends". See [Teams Attendee Capacity Pack](/concepts/attendee-capacity-pack/).

**Meter.** No meter is documented for this feature.

**Indirect cost.** Producer time: briefing organisers and presenters on how to vet and bring attendees on screen.

## Scope

- **Who:** town hall organisers and presenters bring attendees on screen; attendees raise their hand. The roadmap names organisers with Teams Premium; see Cost and licensing for the April 2026 licensing change.
- **Event size:** the feature comparison lists raise hand for events with up to 20,000 attendees; for 20,001 to 100,000 attendees it is turned off in the scheduling form.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap lists them.
- **Platforms:** Desktop and Mac.
- **Release phase:** General Availability and Targeted Release.
- **Prerequisite:** the organiser's events policy must allow **Events optimized for a large audience**.

## Governance guidance

### Before rollout
- Check **Who can attend events optimized for a large audience** in each Teams events policy, and set it to **Everyone in my organization including guests** for organisers whose town halls should not be open to anyone with the link.
- Identify the organisers who run all-company or executive town halls and confirm which events licence category their licences fall in, and that the Microsoft Teams Events service plan is enabled for advanced event features.
- Brief those organisers and presenters that attendees can now raise a hand and be brought on screen with camera and microphone.

### At rollout
- Agree with producers how an attendee is vetted before being brought on screen, and who in the production team does it.
- Run a test town hall to see whether the raise hand option is on by default in your scheduling form and whether an attendee brought on screen appears in the recording.

### After rollout
- Tell the service desk that Learn's town hall pages still say attendees can't use audio or video, so they answer from the release note.
- Restrict **Events optimized for a large audience** for organisers who should not run town halls at all, since no separate switch for raise hand is documented.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting for attendee raise hand and bringing attendees on screen in town halls</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin control at the time of writing (December 2026); the organiser decides per event.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Blunt fallback: removes town halls for organisers with the policy, not raise hand alone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events optimised for a large audience</strong><br><small>User</small><br><small class="controls__note">Default is Everyone. Applies to town halls created by organisers with this policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting that turns raise hand or bringing attendees on screen off for town halls at the time of writing (December 2026). The admin table in Plan for Teams events lists **No control** for attendee reactions in events optimised for large audiences, and neither the Set-CsTeamsEventsPolicy nor the Set-CsTeamsMeetingPolicy reference has a raise hand parameter. The events policy rows are today's levers: they decide who can run town halls and who can attend them, not whether attendees can speak.

If **Events optimized for a large audience** is turned off after a user schedules an event, that user can't run or start the event. The Set-CsTeamsEventsPolicy reference describes the events policy as still in preview.

## Open questions

- Is raise hand on or off by default in the town hall scheduling form, and can an admin set that default? Watch the Plan for Teams events page.
- Which licence does an organiser need to bring attendees on screen after the April 2026 licensing change: Teams Premium, or a licence in the Advanced event features category? Watch the Teams events licensing overview.
- Can anonymous or external attendees be brought on screen, or only signed-in users and guests?
- Do the **Mode for IP audio** and **Mode for IP video** meeting policies apply to an attendee brought on screen in a town hall?
- Will Microsoft add an events policy setting for attendee raise hand or audio and video in town halls? Watch Message center.

<!-- rationale
risk: Low. An attendee is heard and seen only after an organiser or presenter brings them on screen, so exposure stays inside events the organiser already runs; the risk is a producer's judgement during a live broadcast.
cost: Medium. Costs include producer briefing time and Attendee Capacity Pack add-on licences for organisers needing engagement above 3,000 attendees, unless an active qualifying legacy Teams Premium term still covers that capacity.
impact: Medium. Town hall organisers, presenters and producers get a new way to run audience participation, and attendees of their town halls see the raise hand option.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Licence, last sentence; Open questions: licensing / absence: The current licensing overview does not identify a licence covering bringing an attendee on screen in a town hall. | Found: These licenses provide the full Teams events feature set. | Manage what attendees see | Organizers can decide who to spotlight during an event while others are hidden from view. | Fix: Replace the final Licence sentence with: 'The Advanced event features category includes Manage what attendees see, which Microsoft documents as allowing organisers to bring attendees on screen in meetings and events.' Cite https://learn.microsoft.com/microsoftteams/events-licensing and https://support.microsoft.com/office/manage-what-attendees-see-in-teams-meetings-19bfd690-8122-49f4-bc04-c2c5f69b4e16, whose All meetings and events section includes Bring attendees on or off screen and says organisers can bring an attendee on-screen manually. Remove the Open questions bullet asking whether Teams Premium or an Advanced event features licence covers this. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout, second bullet / consistency: The checklist asks readers to check licences and an enabled service plan without corresponding control rows. | Found: confirm which events licence category their licences fall in, and that the Microsoft Teams Events service plan is enabled for advanced event features. Whether organisers can create events optimised for a large audience (town halls) Who can attend events optimised for a large audience | Fix: Remove the second Before rollout bullet, which asks for licence and service-plan checks that have no controls-table row. Keep the verified licence and service-plan requirements in Cost and licensing.
-->
