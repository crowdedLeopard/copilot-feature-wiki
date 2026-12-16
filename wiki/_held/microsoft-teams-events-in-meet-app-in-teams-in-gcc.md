---
title: "Microsoft Teams: Meet app becomes the Events app for discovering and creating events in GCC"
slug: "microsoft-teams-events-in-meet-app-in-teams-in-gcc"
roadmapId: 569934
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "In GCC, the Teams Meet app is renamed Events and lets users discover, track and organise events. Learn says it is preinstalled for all Teams users; existing events policies decide who can create events and who can attend."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Desktop","Mac","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Teams events licensing overview says all eligible Teams licences include the foundational event features, with capacity set by the organiser's licence. Its licence table does not list Government plans, so which GCC plans count as foundational or advanced is not yet published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","teams-events","guest-access","attendee-capacity-pack","admin-controls","policy","gcc"]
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
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 569934"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569934"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-events-in-meet-app-in-teams-in-gcc-high-and-dod","microsoft-teams-event-chat-now-available-for-events-optimized-for-a-large-audience-in-gcc","attendee-capacity-pack","guest-access","microsoft-teams-invite-attendees-to-register"]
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
    note: "Default On (Enabled). Interactive events up to 1,000 attendees created in the Events app use these webinar settings."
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
    note: "Default On (Enabled). With the 1k setting, decides how the Optimize for large audience option behaves in the scheduling form."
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
    note: "Default Everyone, which lets in-tenant, guest, federated and anonymous users register and join."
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
    note: "Default Everyone, which lets anyone with the join link enter or register."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-14T23:01:02"
changes:
  - date: "2026-12-07"
    note: "New briefing: the Meet app becomes the Events app in GCC, with the events policy settings that govern who can create and attend events."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "073376c586b537a2fa9f4e4adca12ac5"
---

## What's changing

Microsoft has renamed the Teams Meet app to the Events app in GCC. The roadmap item states that users can use it to discover events across their organisation, track which important events are coming up, and plan and organise their own professional events.

The [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events) page describes the Events app (formerly the Meet app) as a centralised way for users to create, discover and manage digital and hybrid events, and says the app is preinstalled for all Teams users. Organisers use a unified creation flow and choose settings such as registration and attendee interaction according to the event's capacity and scenario, rather than selecting a fixed event type.

No new policy model comes with the app. Learn states that existing Teams webinar and town hall policies continue to apply: interactive events up to 1,000 attendees use webinar policy settings, and events optimised for large audiences use town hall policy settings.

The roadmap record lists the item as Launched, General Availability, with a target of October CY2026, on Desktop, Mac and Web.

## Why it matters

Every Teams user in a GCC tenant gets the renamed app, so the first effect is on support: users looking for Meet will find Events, and organisers will find one creation flow in place of choosing a webinar or a town hall. The second effect is on exposure. A view for discovering events across the organisation makes events more visible to colleagues, and Microsoft Learn does not describe which events appear there or to whom.

Because the app is preinstalled, whatever the events policies already allow carries on into it. On a policy left at its defaults, both event types can be created and both attendance settings are Everyone, which lets anonymous and external users register and join. Check those settings now that users can create events from the new app.

## Risk assessment

**Data exposure**
- The Events app adds a place to discover events across the organisation. Microsoft Learn does not describe which events are listed there or whether an organiser can keep an event out of it, so agree with event owners what may go in event titles and descriptions.
- With **Who can attend events up to 1k attendees** at **Everyone** (the default), the cmdlet reference says in-tenant, guest, federated and anonymous users can register and join. Set it to an in-organisation value where public events are not wanted.

**Security & identity**
- Attendance for events optimised for large audiences is a separate setting, **Who can attend events optimized for a large audience**, also **Everyone** by default. Changing one leaves the other as it was.

**Autonomy & actions**
- Organisers create events themselves; Learn says organiser settings work within the boundaries set by admin policies.

**Change & support**
- Learn says the unified creation flow replaces preset configurations tied to specific event types. Organisers used to picking webinar or town hall will ask where those went; brief the helpdesk.

## Cost and licensing

**Licence.** The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) says all eligible Teams licences include the foundational capabilities needed to create and run events, and that event capabilities and attendee capacity vary with the organiser's licence. Foundational licences allow events with up to 1,000 attendees and view-only events for up to 10,000 attendees with Q&A; advanced licences raise events with engagement capabilities to 3,000 attendees.

**Add-on.** [Attendee Capacity Packs](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack) are add-on licences that let organisers host events for up to 100,000 attendees, and Microsoft lists them as available in GCC. They are optional and only needed for events beyond the licence's capacity.

**Indirect costs.** Admin time to review events policies, and communication about the rename.

**Not yet published.** The licensing overview's licence table names commercial, education and other plans but no Government plans, so which GCC plans give foundational or advanced event features is not yet published.

## Scope

- **Clouds:** GCC, as the roadmap record lists it. The [Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Teams events, town halls and webinars as available in GCC.
- **Platforms:** Desktop, Mac and Web.
- **Users:** Learn says the Events app is preinstalled for all Teams users. Who can create events, and of which kind, is decided by the Teams events policy assigned to each organiser.
- **Release:** General Availability, status Launched, target October CY2026.
- **Capacity:** depends on the organiser's licence and any Attendee Capacity Pack (see Cost and licensing).

## Governance guidance

### Before rollout
- Open the Global events policy and each custom policy (Teams admin center > Meetings > Events policies) and decide for each group of organisers whether **Events up to 1k attendees** and **Events optimized for a large audience** should be On.
- Set **Who can attend events up to 1k attendees** and **Who can attend events optimized for a large audience** to an in-organisation value in any policy whose organisers should not run public events.
- Tell users that the Meet app is now called Events and that organisers choose settings in one creation flow rather than picking a webinar or town hall.

### At rollout
- Confirm on a desktop, Mac and web client that the app shows as Events, and that a test user whose events policy has both event toggles Off cannot create an event.
- Brief the helpdesk that turning an event toggle Off after an event is scheduled means the organiser can't run or start that event.

### After rollout
- Check what an ordinary user sees in the Events app's discovery view, and raise with event owners any event whose title or description should not be visible across the organisation.
- Watch Message center and the Plan for Teams events page for GCC details on event discovery and licensing.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">Default On (Enabled). Interactive events up to 1,000 attendees created in the Events app use these webinar settings.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Default On (Enabled). With the 1k setting, decides how the Optimize for large audience option behaves in the scheduling form.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events with up to 1,000 attendees created under a policy</strong><br><small>User</small><br><small class="controls__note">Default Everyone, which lets in-tenant, guest, federated and anonymous users register and join.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -EventAccessType EveryoneInCompanyExcludingGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events optimised for a large audience created under a policy</strong><br><small>User</small><br><small class="controls__note">Default Everyone, which lets anyone with the join link enter or register.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These are the existing Teams events policy settings, which Learn says continue to apply to the Events app with no new policy model. If an event-creation toggle is changed to Off after a user has scheduled an event, they can't run or start it. The Set-CsTeamsEventsPolicy reference describes the policy as still in preview. The two attendance settings are independent: each covers one kind of event, so both need setting.

## Open questions

- Which events appear in the Events app's discovery view, to whom, and can an organiser keep an event out of it? Watch the Plan for Teams events page.
- Which GCC licences (for example Office 365 G3 or G5) count as foundational or advanced for Teams events? Watch the Teams events licensing overview.
- Can the Events app be hidden or blocked like other apps in Manage apps, for users who should not create or discover events? Watch Message center.
- Do the events policy defaults in a GCC tenant match the commercial defaults described on the Learn page?

<!-- rationale
risk: Medium. The app reaches every Teams user, and an events policy left at its defaults lets anyone, anonymous users included, attend events organisers create from it; the events policies cover this but need checking.
cost: Low. Microsoft's events licensing overview says all eligible Teams licences include the foundational event features; the cost shown is admin time and communication. Attendee Capacity Packs are an optional add-on for larger events.
impact: High. Learn says the Events app is preinstalled for all Teams users, so every user sees the rename and organisers meet a new creation flow.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Licence / licensing: Advanced licences support events with engagement capabilities for up to 3,000 attendees. | Found: To use advanced event features, the Microsoft Teams Events service plan must be enabled. | Fix: Replace 'advanced licences raise events with engagement capabilities to 3,000 attendees' with 'advanced licences support events with engagement capabilities for up to 3,000 attendees when the Microsoft Teams Events service plan is enabled'. Keep the existing citation to https://learn.microsoft.com/microsoftteams/events-licensing. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure; Open questions / absence: Microsoft Learn does not describe which events appear in discovery or to whom. | Found: Searched: site:learn.microsoft.com/microsoftteams "Events app" "discovery"; opened plan-events. Learn gives no detailed discovery rules, but Microsoft's linked Support articles events-app-discover-events and publicize-events-teams-app do. | Fix: Replace the discovery-documentation gap in Why it matters and Data exposure with: 'Microsoft documents Discover as showing events users are invited to or registered for, and new or promoted events they are eligible to attend.' Cite https://support.microsoft.com/teams/meetings-events/events-app-discover-events. Remove the corresponding claim of missing documentation from Open questions; GCC-specific differences can remain an open question.
- [supported, minor] Risk assessment: Data exposure; Open questions / absence: Microsoft Learn does not describe whether an organiser can keep an event out of discovery. | Found: Searched: "Events app" "discover" visibility hide; site:learn.microsoft.com/microsoftteams "Events app" "discovery". Opened plan-events and Support's publicize-events-teams-app; the latter documents Allow attendees to discover the event and its exceptions. | Fix: Replace the organiser-control gap with: 'The Events app provides an Allow attendees to discover the event toggle. Organizers, co-organizers, presenters and invited attendees always see event details in Discover regardless of that toggle; events restricted to specific people or groups are visible only to invitees.' Cite https://support.microsoft.com/teams/meetings-events/publicize-events-teams-app. Remove the corresponding unanswered question. Do not add a control row.
-->
