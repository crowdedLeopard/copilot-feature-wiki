---
title: "Microsoft Teams: Meet app becomes the Events app for discovering and creating events in GCC High and DoD"
slug: "microsoft-teams-events-in-meet-app-in-teams-in-gcc-high-and-dod"
roadmapId: 571390
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams Meet app is renamed Events and lets users discover, track and organise events. It is preinstalled for all Teams users; existing events policies decide who can create events and who can attend them."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "November CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Teams events licensing overview says all eligible Teams licences include the foundational event features; capacity depends on the organiser's licence. Its licence table names commercial plans only, so which GCC High and DoD plans count as eligible is not yet published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","teams-events","guest-access","attendee-capacity-pack","admin-controls","policy","gcc-high","dod"]
sources:
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Attendee Capacity Pack for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "docs"
  - title: "Manage apps in the Microsoft Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Discover events in the Microsoft Teams Events app"
    url: "https://support.microsoft.com/teams/meetings-events/events-app-discover-events"
    kind: "docs"
  - title: "Publicize an event in the Microsoft Team Events app"
    url: "https://support.microsoft.com/teams/meetings-events/publicize-events-teams-app"
    kind: "docs"
  - title: "Microsoft 365 Roadmap item 571390"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571390"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-event-chat-now-available-for-events-optimized-for-a-large-audience-in-gcc","guest-access","microsoft-teams-invite-attendees-to-register","teams-premium"]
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
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Default On (Enabled). Applies to events created from the Events app with Optimize for large audience off."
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
    note: "Default On (Enabled). Decides whether the Optimize for large audience option is available to organisers."
  - governs: "Who can attend events with up to 1,000 attendees created under a policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events up to 1k attendees"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -EventAccessType EveryoneInCompanyExcludingGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Default Everyone, which allows in-tenant, guest, federated and anonymous users to register and join."
  - governs: "Who can attend events optimised for a large audience created under a policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Default Everyone."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-26"
roadmapModified: "2026-11-12T01:50:56"
changes:
  - date: "2026-12-04"
    note: "New briefing: the Meet app becomes the Events app in GCC High and DoD, with the events policy settings that govern it."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the cost rationale: an Attendee Capacity Pack can raise event capacity to 100,000 attendees, rather than being required; removed an unsupported claim that the app does nothing on its own; added the Manage apps page as a source."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected the licensing paragraph: advanced licences allow 3,000 attendees with chat, reactions, raise hand, polls and Q&A only when the Microsoft Teams Events service plan is enabled."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-18"
    note: "Corrected the Attendee Capacity Pack statement in Cost and licensing and the cost rationale: the organisation must have a base licence from the advanced event features category to purchase attendee packs."
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-26"
    note: "Corrected event discovery: Microsoft documents what Discover shows, who sees restricted events, and the organiser's Allow attendees to discover the event toggle; removed the answered open question."
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 67
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7b87c1e601be7110a42c81cfd6df3a26"
---

## What's changing

Microsoft is renaming the Teams Meet app to the Events app in GCC High and DoD. The roadmap item states that users can use it to discover events across their organisation, track which important events are coming up, and plan and organise their own professional events.

Microsoft Learn describes the Events app (formerly the Meet app) as a central place for users to create, discover and manage digital and hybrid events, and says the app is preinstalled for all Teams users. Organisers use one creation flow and choose settings such as registration and attendee interaction according to the event's size and scenario, instead of picking a fixed event type. Learn's events pages do not separate the clouds, so treat this as the design Microsoft documents, and confirm it in your own tenant.

No new policy arrives with the app. Learn states that the existing webinar and town hall policies continue to apply: events for up to 1,000 attendees use the webinar settings, and events optimised for large audiences use the town hall settings.

The roadmap record lists the item as Rolling out, General Availability, with a target of November CY2026, on Desktop, Mac and Web.

## Why it matters

Every Teams user gets the renamed app, so the first effect is on support: users looking for Meet will find Events, and organisers will find one creation flow in place of separate webinar and town hall choices. The second effect is on exposure. A view that lists events from across the organisation makes events more visible to colleagues. Microsoft [documents](https://support.microsoft.com/teams/meetings-events/events-app-discover-events) that Discover shows invited events and new events open for registration; for events restricted to specific people or groups, only invited people see the event in Discover.

If nobody acts, the app arrives for all users, and whatever the events policies already allow carries on. On a policy left at its defaults, both event types can be created and both attendance settings are Everyone, which lets anonymous and external users register and join. Check those settings before users start creating events from the new app.

## Risk assessment

**Data exposure**
- The Events app adds a place to discover events across the organisation. Microsoft [documents](https://support.microsoft.com/teams/meetings-events/events-app-discover-events) that Discover shows invited events and new events open for registration, and that the app lets users track registered or invited events and view available past recordings.
- Organisers control whether an event is surfaced in Discover using Events > Manage > Published > event > Share > **Allow attendees to discover the event**. Microsoft [documents](https://support.microsoft.com/teams/meetings-events/publicize-events-teams-app) discovery for public and in-org events; for events restricted to specific people or groups, only invited people see the event in Discover. Organisers, co-organisers, presenters and invited attendees always see event details regardless of the discovery toggle.
- With **Who can attend events up to 1k attendees** set to **Everyone** (the default), the cmdlet reference says in-tenant, guest, federated and anonymous users can register and join. Set it to an in-organisation value where public events are not wanted.

**Security & identity**
- Attendance for events optimised for large audiences is a separate setting (**Who can attend events optimized for a large audience**), also **Everyone** by default. Both need setting; changing one leaves the other open.

**Autonomy & actions**
- Organisers create events, and Learn says organiser settings work within the boundaries set by admin policies.

**Change & support**
- The rename and the single creation flow, which Learn says replaces preset configurations tied to specific event types, will generate questions from organisers used to choosing webinar or town hall. Brief the helpdesk before users see it.

## Cost and licensing

**Licence.** The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) says all eligible Teams licences include the foundational capabilities needed to create and run events, and that capability and attendee capacity vary with the organiser's licence. Foundational licences allow up to 1,000 attendees with engagement features; advanced licences allow up to 3,000 with chat, reactions, raise hand, polls and Q&A, provided the Microsoft Teams Events service plan is enabled; both allow 10,000 in a view-only experience with Q&A.

**Add-on.** The [Attendee Capacity Pack](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack) add-on lets organisers scale events up to 100,000 attendees, and Microsoft lists it as available in GCC High and DoD. The organisation must have a base licence from the advanced event features category to purchase attendee packs.

**Indirect costs.** Admin time to review events policies, and communication about the rename.

**Not yet published.** The licensing overview's licence table names commercial plans only, so which GCC High and DoD plans fall into the foundational or advanced category is not yet published.

## Scope

- **Clouds:** GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Desktop, Mac and Web.
- **Users:** Learn says the Events app is preinstalled for all Teams users. Who can create events, and what kind, is decided by the Teams events policy assigned to each organiser.
- **Release:** General Availability, status Rolling out, target November CY2026.
- **Capacity:** the number of attendees an organiser can host depends on the organiser's licence (see Cost and licensing).

## Governance guidance

### Before rollout
- Open the Global events policy and each custom policy (Teams admin center > Meetings > Events policies) and decide for each group of users whether **Events up to 1k attendees** and **Events optimized for a large audience** should be On.
- Set **Who can attend events up to 1k attendees** and **Who can attend events optimized for a large audience** to an in-organisation value in any policy whose organisers should not run public events.
- Tell users that the Meet app is being renamed Events and that organisers will pick settings in one creation flow rather than choosing a webinar or town hall.

### At rollout
- Confirm on a desktop, Mac and web client that the app shows as Events, and that a test user whose events policy has both event toggles Off cannot create an event.
- Brief the helpdesk that turning an events toggle Off after an event is scheduled stops the organiser running or starting that event.

### After rollout
- Review what appears in the Events app's discovery view for an ordinary user, and raise with event owners any event that should not be surfaced in Discover.
- Watch Message center and the Plan for Teams events page for GCC High and DoD details on event discovery.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">Default On (Enabled). Applies to events created from the Events app with Optimize for large audience off.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Default On (Enabled). Decides whether the Optimize for large audience option is available to organisers.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events with up to 1,000 attendees created under a policy</strong><br><small>User</small><br><small class="controls__note">Default Everyone, which allows in-tenant, guest, federated and anonymous users to register and join.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -EventAccessType EveryoneInCompanyExcludingGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events optimised for a large audience created under a policy</strong><br><small>User</small><br><small class="controls__note">Default Everyone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These are the existing Teams events policy settings. Learn states that the existing webinar and town hall policies continue to apply to the Events app, with no new policy model. Changing an event-creation toggle to Off after a user has scheduled an event means they can't run or start it. The Set-CsTeamsEventsPolicy reference describes the policy as still in preview. Microsoft Learn's events pages describe the Events app as preinstalled for all Teams users and do not describe hiding or blocking the app itself at the time of writing (December 2026); the policies above control what users can do in it.

## Open questions

- Can administrators hide or block the Events app for some users, as they can for other Teams apps under Manage apps?
- Which GCC High and DoD licences count as foundational or advanced for Teams events, and so set organisers' attendee limits? Watch the Teams events licensing overview.
- Does the single creation flow described on Learn ship in GCC High and DoD in the same form as in commercial tenants? Watch Message center.

<!-- rationale
risk: Medium. Users can discover events across the organisation, and the events policy's attendance settings default to Everyone, so events can be opened to people outside the tenant unless the policy is changed.
cost: Low. Microsoft's events licensing overview says eligible Teams licences include the foundational event features; the known cost is admin time and user communication. An Attendee Capacity Pack add-on can increase event capacity to 100,000 attendees; the organisation must have a base licence from the advanced event features category to purchase attendee packs.
impact: High. The Events app is preinstalled for all Teams users, so everyone sees the Meet app renamed and the new discovery view.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing: Not yet published / licensing: The licensing table names commercial plans only, meaning it does not identify GCC High and DoD plans. | Found: Enterprise | Not applicable | Office 365 E1, E3, E5Microsoft 365 E3, E5, E7; EDU | Office 365 A1, A3 for Students, A5 for StudentsMicrosoft 365 A1, A3 for Students, A5 for Students | Fix: Replace 'Its licence table names commercial plans only' and 'The licensing overview's licence table names commercial plans only' with 'The licensing overview's licence table does not identify GCC High or DoD plans'. The table also includes education plans; retain the existing narrow uncertainty about government-plan categories. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
- [supported, minor] What's changing; Open questions / absence: Learn's events pages do not separately describe the Events app design in GCC High and DoD. | Found: Searched: Teams Events app hide block Manage apps GCC High DoD foundational advanced licenses. Read plan-events and set-up-events; neither separately describes GCC High or DoD app design. Plan-events does include a China-specific large-audience restriction. | Fix: Replace 'Learn's events pages do not separate the clouds' with 'Learn's events pages do not separately describe GCC High and DoD'. Keep the recommendation to confirm the documented design in the tenant.
-->
