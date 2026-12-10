---
title: "Microsoft Teams: Meet app becomes the Events app for discovering and creating events"
slug: "microsoft-teams-events-in-meet-app-in-teams"
roadmapId: 547834
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams Meet app is now the Events app, where users discover, track and organise events. Learn says it is preinstalled for all Teams users; existing events policies decide who can create events and who can attend them."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Teams events licensing overview says all eligible Teams licences include the foundational capabilities to create and run events; capabilities and capacity vary with the organiser's licence. Attendee Capacity Packs are an add-on for events beyond that capacity."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","teams-events","guest-access","attendee-capacity-pack","admin-controls","policy"]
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
  - title: "Overview of meetings and events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/overview-meetings-events"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 547834"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=547834"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-events-in-meet-app-in-teams-in-gcc","microsoft-teams-events-in-meet-app-in-teams-in-gcc-high-and-dod","attendee-capacity-pack","guest-access","meeting-policy"]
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
    note: "Default On (Enabled). Interactive events up to 1,000 attendees created in the Events app use webinar policy settings."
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
    note: "Default On (Enabled). Events optimised for large audiences created in the Events app use town hall policy settings."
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
    note: "Default Everyone, under which any user can attend."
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
    note: "Default Everyone, under which any user can attend."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-08-04T22:45:42"
changes:
  - date: "2026-12-10"
    note: "New briefing: the Meet app becomes the Events app, with the events policy settings that decide who can create and attend events."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 57 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 53
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "6651a008466fa2e90bf586af01b1aa1d"
---

## What's changing

The Teams Meet app has become the Events app. The roadmap item states that users can use it to discover events across their organisation, track which important events are coming up, and plan and organise their own professional events.

The [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events) page describes the Events app (formerly the Meet app) as a centralised way for users to create, discover and manage digital and hybrid events, and says the app is preinstalled for all Teams users. Organisers use a unified creation flow and choose settings such as registration and attendee interaction according to the event's capacity and scenario, rather than selecting a fixed event type.

No new policy model comes with the app. Learn states that existing Teams webinar and town hall policies continue to apply: interactive events up to 1,000 attendees use webinar policy settings, and events optimised for large audiences use town hall policy settings.

The roadmap record lists the item as Launched, in General Availability and Targeted Release, with a target of February CY2026, on Desktop, Mac and Web in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Every Teams user gets the renamed app, so the first effect is on support: users looking for Meet will find Events, and organisers will find one creation flow in place of choosing a webinar or a town hall. The second effect is on exposure. A view for discovering events across the organisation makes events more visible to colleagues, and Microsoft Learn does not describe which events appear there or to whom.

Because the app is preinstalled, whatever the events policies already allow carries on into it. On a policy left at its defaults, organisers can create both kinds of event, and both attendance settings are **Everyone**, under which any user can attend. Check those settings now that organisers can create events from the app.

## Risk assessment

**Data exposure**
- The Events app adds a place to discover events across the organisation. Microsoft Learn does not describe which events are listed there or whether an organiser can keep an event out of it, so agree with event owners what may go in event titles and descriptions.
- With **Who can attend events up to 1k attendees** and **Who can attend events optimized for a large audience** at **Everyone** (the default), Learn says any user can attend events created under the policy. Choose an in-organisation value where public events are not wanted.

**Security & identity**
- The two attendance settings are separate, one per kind of event, so changing one leaves the other as it was.

**Autonomy & actions**
- Organisers create events themselves; Learn says organiser settings define the experience within the boundaries set by admin policies.

**Change & support**
- Learn says the unified creation flow replaces preset configurations tied to specific event types. Organisers used to picking a webinar or a town hall will ask where those went; brief the helpdesk.
- If an event-creation toggle is turned Off after a user schedules an event, Learn says they can't run or start that event.

## Cost and licensing

**Licence.** The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) says all eligible Teams licences include the foundational capabilities needed to create and run events, and that event capabilities and attendee capacity vary with the organiser's licence. Foundational licences (for example Microsoft 365 Business Basic, Business Standard, Business Premium, and Microsoft 365 F1 and F3) allow events with up to 1,000 attendees and view-only events for up to 10,000 attendees with Q&A. Advanced licences (for example Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7) raise events with engagement capabilities to 3,000 attendees.

**Add-on.** To host events with more than 3,000 attendees with engagement capabilities, the same page says organisations must buy [Attendee Capacity Pack](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack) add-on licences and assign them to organisers; the packs enable events with up to 100,000 attendees.

**Indirect costs.** Admin time to review events policies, and communication about the new name and creation flow.

The licensing overview publishes no separate charge for the Events app itself.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it. Separate roadmap items cover [GCC](/features/microsoft-teams-events-in-meet-app-in-teams-in-gcc/) and [GCC High and DoD](/features/microsoft-teams-events-in-meet-app-in-teams-in-gcc-high-and-dod/).
- **Platforms:** Desktop, Mac and Web.
- **Users:** Learn says the Events app is preinstalled for all Teams users. Who can create events, and of which kind, is decided by the Teams events policy assigned to each organiser.
- **Release:** General Availability and Targeted Release, status Launched, target February CY2026.
- **Capacity:** depends on the organiser's licence and any Attendee Capacity Pack (see Cost and licensing).

## Governance guidance

### Before rollout
- Open the Global events policy and each custom policy (Teams admin center > Meetings > Events policies) and decide for each group of organisers whether **Events up to 1k attendees** and **Events optimized for a large audience** should be On.
- Set **Who can attend events up to 1k attendees** and **Who can attend events optimized for a large audience** to an in-organisation value in any policy whose organisers should not run public events.
- Tell users that the Meet app is now called Events and that organisers choose settings in one creation flow rather than picking a webinar or town hall.

### At rollout
- Confirm with a test user whose events policy has both creation toggles Off that they cannot create an event from the Events app.
- Brief the helpdesk that turning a creation toggle Off after an event is scheduled means the organiser can't run or start that event.

### After rollout
- Check what an ordinary user sees in the Events app's discovery view, and raise with event owners any event whose title or description should not be visible across the organisation.
- Watch Message center and the Plan for Teams events page for details of event discovery.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">Default On (Enabled). Interactive events up to 1,000 attendees created in the Events app use webinar policy settings.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Default On (Enabled). Events optimised for large audiences created in the Events app use town hall policy settings.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events with up to 1,000 attendees created under a policy</strong><br><small>User</small><br><small class="controls__note">Default Everyone, under which any user can attend.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -EventAccessType EveryoneInCompanyExcludingGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events optimised for a large audience created under a policy</strong><br><small>User</small><br><small class="controls__note">Default Everyone, under which any user can attend.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These are the existing Teams events policy settings, which Learn says continue to apply to the Events app without a new policy model. Teams meeting policies still control core capabilities that apply across meetings and events, while events policies control event-specific capabilities. The two creation toggles together decide how the **Optimize for large audience** option behaves in the scheduling form. The two attendance settings are independent: each covers one kind of event, so both need setting.

## Open questions

- Which events appear in the Events app's discovery view, to whom, and can an organiser keep an event out of it? Watch the Plan for Teams events page.
- Can the Events app be hidden or blocked in Manage apps for users who should neither create nor discover events? Watch Message center.
- Do guest users in the tenant see events in the discovery view, and does an event's attendance setting decide whether it is listed? Watch the Plan for Teams events page.

<!-- rationale
risk: Medium. The app reaches every Teams user, and on an events policy left at its defaults any user can attend the events organisers create from it; the events policies cover this but need checking.
cost: Low. Microsoft's events licensing overview says all eligible Teams licences include the foundational event capabilities; the cost shown is admin time and communication. Attendee Capacity Packs are an add-on only for larger events.
impact: High. Learn says the Events app is preinstalled for all Teams users, so every user meets the new name and organisers meet a new creation flow.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Add-on; front matter: licensing.notes / licensing: Hosting events with more than 3,000 attendees with engagement capabilities always requires buying Attendee Capacity Pack add-on licences. | Found: Organizers with an active Teams Premium license purchased before April 1, 2026, can continue to host events for up to 100,000 attendees until their current Teams Premium term ends. | Fix: Qualify the pack requirement in Cost and licensing and the licensing notes: 'Organisers with an active Teams Premium licence purchased before April 1, 2026 can continue hosting events for up to 100,000 attendees until their current term ends. Otherwise, events with more than 3,000 attendees with engagement capabilities require an Attendee Capacity Pack assigned to the organiser.' Cite https://learn.microsoft.com/microsoftteams/events-licensing. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
- [contradicted, blocker] Why it matters; Risk assessment: Data exposure; Open questions / absence: Which events appear in the discovery view is undocumented. | Found: Using the **Discover** tab, browse events you’re invited to, find new ones that are open for registration, and stay connected to events you care about, all from within Teams. | Fix: Replace the claim that event listings are undocumented with: 'Microsoft Support says Discover includes events users are invited to, events open for registration, and events they have registered for.' Cite https://support.microsoft.com/teams/meetings-events/events-app-discover-events. Remove the answered 'Which events appear' question and the advice to wait for documentation of that basic listing behaviour. | Source: https://support.microsoft.com/teams/meetings-events/events-app-discover-events
- [contradicted, blocker] Why it matters; Risk assessment: Data exposure; Open questions / absence: Who can see events in the discovery view is undocumented. | Found: For events accessible to specific people or groups only, only invited people will see the event in their Discover feeds, regardless of whether the **Allow attendees to discover the event** toggle is turned on. | Fix: Replace the claim that discovery audiences are undocumented with: 'Public and in-org events can be made discoverable. For events restricted to specific people or groups, only invited people see them in Discover, regardless of the discoverability toggle.' Cite https://support.microsoft.com/teams/meetings-events/publicize-events-teams-app and remove the answered general audience question; the narrower question about guest users can remain. | Source: https://support.microsoft.com/teams/meetings-events/publicize-events-teams-app
- [contradicted, blocker] Risk assessment: Data exposure; Open questions / absence: Whether an organiser can keep an event out of discovery is undocumented. | Found: Organizers, co-organizers, presenters, and invited attendees will always see the event details in their Discover feeds, regardless of whether the **Allow attendees to discover the event** toggle is turned on. | Fix: Replace this absence and its open question with: 'Organisers can control promotion into Discover using Allow attendees to discover the event, available when publishing or under Events > Manage > Published > event > Share. Organisers, co-organisers, presenters and invited attendees always see the event details regardless of that toggle.' Cite https://support.microsoft.com/teams/meetings-events/publicize-events-teams-app. Do not describe the toggle as hiding an event from its invited audience. | Source: https://support.microsoft.com/teams/meetings-events/publicize-events-teams-app
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout / behaviour: Administrators can review and edit the Global events policy and custom events policies. | Found: You can edit the global policy and any custom policies that you create. | Fix: Add https://learn.microsoft.com/microsoftteams/meeting-policies-overview to sources for the statement about the global and custom events policies. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-overview
-->
