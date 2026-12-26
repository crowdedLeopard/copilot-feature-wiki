---
title: "Microsoft Teams: reactions in events with up to 100,000 attendees"
slug: "microsoft-teams-share-reactions-at-events-with-up-to-100-000-attendees"
roadmapId: 581719
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans to let attendees send and see reactions in Teams events of up to 100,000 attendees, up from 20,000 today, rolling out mid to late January 2027. Affects organisers of the largest town halls; review the reactions default."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Events with engagement features above 3,000 attendees need an Attendee Capacity Pack, an add-on for Teams Enterprise, assigned to the organiser; packs go up to 100,000. Legacy Teams Premium licences bought before 1 April 2026 keep 100,000 until their term ends."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","emoji","meeting-policy","events-policy","attendee-capacity-pack","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 581719"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581719"
    kind: "roadmap"
  - title: "MC1574658: (Updated) Reactions support for 100,000 person Events"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1574658"
    kind: "message-center"
  - title: "Meetings and events feature and capacity comparison"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison"
    kind: "learn"
  - title: "Manage reactions in Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/manage-reactions-meetings"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Attendee Capacity Pack for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack"
    kind: "learn"
  - title: "Manage Attendee Capacity Pack add-on licenses for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy?view=teams-ps"
    kind: "learn"
  - title: "Default for reactions in organisers' Meeting options (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Which organisers can host events above 3,000 engaged attendees (Attendee Capacity Pack assignment) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["meeting-policy","events-policy","attendee-capacity-pack","microsoft-teams-raise-your-hand-to-speak-up-at-large-events-with-up-to-100-000-attendees","microsoft-teams-teams-events-attendance-and-engagement-report-policy"]
controls:
  - governs: "Default for reactions in organisers' Meeting options"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting engagement > Reactions"
      docs: "https://learn.microsoft.com/microsoftteams/manage-reactions-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMeetingReactions $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Sets the default only; organisers can change reactions for each meeting and event. Default is On."
  - governs: "Tenant-wide switch for reactions in events above 20,000 attendees"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026); the meeting policy default and the organiser's option are today's controls."
  - governs: "Whether users can create events optimised for a large audience (town halls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Blunt fallback: stops town halls altogether, not reactions alone. The Set-CsTeamsEventsPolicy reference marks the policy as still in preview."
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
    note: "Default is Everyone. Applies to town halls created by organisers with the policy. The Set-CsTeamsEventsPolicy reference marks the policy as still in preview."
  - governs: "Which organisers can host events above 3,000 engaged attendees (Attendee Capacity Pack assignment)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Add-on Licenses > Teams Events > Licenses > Assign to new users > Assign Add-on licenses > Attendee pack"
      docs: "https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{id}/assignLicense"
      docs: "https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0"
    note: "Admin centre: Global Administrator; Teams Administrator is read-only. One pack per organiser. Graph: general licence API; addLicenses takes the pack skuId; removeLicenses is required, can be empty."
confidence: "medium"
created: "2026-11-26"
updated: "2026-12-15"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-11-26"
    note: "New briefing: reactions planned for Teams events up to 100,000 attendees, with today's 20,000 ceiling, attendee pack licensing and the controls."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected: attendee pack assignment now shows the Microsoft Graph assignLicense call instead of 'Not yet documented'; added the pane step to its admin path; removed the per-event option from the At rollout checklist."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Corrected: events policy rows now note the cmdlet reference marks the policy as preview; added the live reactions support page. Target moved to January CY2027; added notice MC1574658 (no action required), so default is now On and action Prepare."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 59 statements confirmed"
  - date: "2026-12-15"
    note: "MC1574658 updated on 15 December 2026: Worldwide rollout now mid-January to late January 2027, matching the roadmap target; re-checked controls and licensing."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 69
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "728be32362bc678354374bef2f8a33c7"
---

## What's changing

Microsoft plans to let attendees send reactions, and see the reactions others send, in Teams events with up to 100,000 attendees. The roadmap item states that "Teams now supports reactions in events at this scale".

Today's documentation sets a lower ceiling. The [Meetings and events feature and capacity comparison](https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison) lists reactions in events as available for up to 20,000 attendees, and says that for events with 20,001 to 100,000 attendees the feature is turned off in the scheduling form and organisers can't turn it on. Microsoft Learn does not yet describe the 100,000-attendee behaviour, so what follows about it is the roadmap's description.

Reactions are already governed in two places. Administrators set the default for reactions in organisers' **Meeting options** through the Teams meeting policy, where the default is **On**, and organisers can change the setting for each meeting and event they create ([Manage reactions in Teams meetings and events](https://learn.microsoft.com/microsoftteams/manage-reactions-meetings)). Microsoft has not stated whether events above 20,000 attendees will pick up that default when the change arrives.

The roadmap item is **In development**, targeted for **January CY2027** for General Availability, on Android, Desktop, iOS, Mac and Web, and lists only the Worldwide (Standard Multi-Tenant) cloud. Microsoft's notice MC1574658, updated on 15 December 2026, gives the Worldwide rollout as beginning mid-January 2027 and completing by late January 2027, in line with the roadmap target. The notice says no action is required to adopt this feature and recommends updating internal documentation; it sets no act-by date.

## Why it matters

Few tenants will meet this change in practice: an event above 20,000 attendees with engagement features needs an organiser who holds an Attendee Capacity Pack of 35,000 or more, or a legacy Teams Premium licence still in term. For the few organisations that run events at that scale, typically all-company town halls, the audience gains a visible feedback channel at a size where producers have not had to manage one.

Microsoft's notice MC1574658 says no action is required to adopt this feature, so expect reactions to become available in these events without an administrator enabling them, from mid-January 2027. Microsoft has not stated whether such events will follow the meeting policy default, so treat this as a decision for event owners: decide whether your largest broadcasts should carry reactions, and check that the meeting policy assigned to those organisers sets the default you want.

## Risk assessment

**Data exposure**
- No new data is described: reactions are emoji shown during the event. Microsoft has not said whether attendees of events this size see who sent each reaction; check before a public event.
- Who can join, and therefore react, is set by **Who can attend events optimized for a large audience** in the Teams events policy, which defaults to **Everyone**.

**Security & identity**
- No change: no new sign-in, permission or app is described for this feature.

**Autonomy & actions**
- No change: reactions are sent by people; nothing acts on its own.

**Change & support**
- Producers of the largest town halls get a reaction stream they did not have at this size, and may get questions about how to turn it off for a sensitive broadcast. The organiser's per-event option and the meeting policy default are the controls documented today.
- Microsoft has not described any effect on stream quality or latency at 100,000 attendees.

## Cost and licensing

**Licence.** No licence specific to reactions at this scale is published. The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) says that to host events with more than 3,000 attendees with engagement capabilities (chat, reactions, raise hand, polls, Q&A), organisations must purchase Attendee Capacity Pack add-on licences and assign them to organisers. The [Attendee Capacity Pack](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack) page describes the packs as add-on licences for Teams Enterprise that let organisers host events for up to 100,000 attendees, sold for 5,000, 10,000, 20,000, 35,000, 50,000, 75,000 and 100,000 attendees, with each organiser assigned one pack.

**Legacy Teams Premium.** Organisers with an active Teams Premium licence purchased before 1 April 2026 can continue to host events for up to 100,000 attendees until their current Teams Premium term ends.

**Meter.** Microsoft Learn documents no meter for this feature.

**Not yet published.** The Attendee Capacity Pack pages on Microsoft Learn give pack sizes but no prices.

## Scope

- **Who gets it:** attendees of Teams events, per the roadmap; in practice events above 20,000 attendees, which need an organiser with an Attendee Capacity Pack of 35,000 or more, or a legacy Teams Premium licence in term.
- **Event type:** the comparison page documents reactions for events up to 20,000 attendees today, and turns the feature off in the scheduling form from 20,001 to 100,000 attendees.
- **Who configures:** assigning attendee packs in the Teams admin center needs the Global Administrator role; the Teams Administrator role has read-only access there.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Platforms:** Android, Desktop, iOS, Mac and Web.
- **Rollout:** targeted for January CY2027; status In development. MC1574658 gives the Worldwide rollout as mid-January 2027 to late January 2027.

## Governance guidance

### Before rollout
- List the organisers who hold an Attendee Capacity Pack of 35,000 or more in Teams admin center > Add-on Licenses > Teams Events; with organisers still on a legacy Teams Premium licence, they are the people whose events can exceed 20,000 attendees.
- Check the **Reactions** setting in the meeting policy assigned to those organisers, and decide whether its default suits all-company broadcasts.
- Confirm **Who can attend events optimized for a large audience** in their events policy, since everyone admitted can react once the feature arrives.
- Update internal event-production guidance before mid-January 2027, as MC1574658 recommends.

### At rollout
- Tell town hall producers that reactions may become available above 20,000 attendees from mid-January 2027.
- Run a test event at scale before the first live all-company broadcast that uses reactions.

### After rollout
- Watch the Microsoft Learn comparison page for the reactions ceiling to change from 20,000, and for any new setting for large events.
- Collect feedback from producers on whether reactions distracted from or helped the broadcast, and adjust the policy default for those organisers.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Default for reactions in organisers' Meeting options</strong><br><small>User</small><br><small class="controls__note">Sets the default only; organisers can change reactions for each meeting and event. Default is On.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting engagement › Reactions <a href="https://learn.microsoft.com/microsoftteams/manage-reactions-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowMeetingReactions $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for reactions in events above 20,000 attendees</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026); the meeting policy default and the organiser's option are today's controls.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Blunt fallback: stops town halls altogether, not reactions alone. The Set-CsTeamsEventsPolicy reference marks the policy as still in preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events optimised for a large audience</strong><br><small>User</small><br><small class="controls__note">Default is Everyone. Applies to town halls created by organisers with the policy. The Set-CsTeamsEventsPolicy reference marks the policy as still in preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which organisers can host events above 3,000 engaged attendees (Attendee Capacity Pack assignment)</strong><br><small>User</small><br><small class="controls__note">Admin centre: Global Administrator; Teams Administrator is read-only. One pack per organiser. Graph: general licence API; addLicenses takes the pack skuId; removeLicenses is required, can be empty.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Add-on Licenses › Teams Events › Licenses › Assign to new users › Assign Add-on licenses › Attendee pack <a href="https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{id}/assignLicense</code> <a href="https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The meeting policy **Reactions** setting sets the default in organisers' **Meeting options**; organisers can change it for each meeting and event, so it is a default rather than an enforced block. The [Manage reactions](https://learn.microsoft.com/microsoftteams/manage-reactions-meetings) page shows `-AllowMeetingReactions Disabled`, while the cmdlet reference lists the parameter as Boolean with a default of True; the table follows the reference.

Microsoft Learn documents no tenant-wide or events-policy setting for reactions in events above 20,000 attendees at the time of writing (December 2026). Turning off **Events optimized for a large audience** stops affected users creating town halls at all, which is a blunt fallback. Attendee pack assignment is documented in the Teams admin center and needs the Global Administrator role.

## Open questions

- Will reactions be on by default in events above 20,000 attendees, following the meeting policy default, or will organisers have to turn them on? Watch the comparison page on Microsoft Learn.
- Will Microsoft add an events policy setting for reactions in large events, separate from the meeting policy default?
- Do attendees of events this size see the names of people who send reactions, or only aggregated reactions?
- Will the change reach GCC, GCC High or DoD, which the roadmap item does not list?
- Will reactions at this scale be counted in the attendance and engagement report for town halls?

<!-- rationale
risk: Low. Reactions are emoji feedback inside events organisers already run, and the existing meeting policy default and each organiser's event option already govern them.
cost: Low. No licence specific to this change is published; events above 3,000 attendees with engagement features already need an Attendee Capacity Pack assigned to the organiser, so the known cost is admin and organiser time.
impact: Medium. Only organisers able to run events above 20,000 attendees are affected, but their audiences, often the whole organisation, will see reactions they did not have before.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Governance guidance: Before rollout / record: Microsoft recommends updating internal documentation, presented in the checklist as before mid-January 2027. | Found: We recommend updating your internal documentation to reflect this new change. | Fix: Replace the checklist bullet with: 'Microsoft recommends updating internal documentation in MC1574658. We recommend doing so before mid-January 2027.' The notice does not attach that deadline to its recommendation.
- [supported, minor] summary; What's changing; Scope; rationale: impact / availability: Today's comparison page limits reactions to events with up to 20,000 attendees. | Found: | [Reactions](manage-reactions-meetings)^2^ | Up to 20,000 attendees | | Fix: After the comparison-page ceiling, add: 'Microsoft's Support scheduling article instead describes live reactions in events up to 100,000 attendees with attendee capacity packs, so the documentation differs on current capacity.' Cite https://support.microsoft.com/office/schedule-a-town-hall-in-microsoft-teams-d493b5cc-9f61-4dac-8027-d837dafb7a4c. Keep the roadmap and Message Center rollout attribution. | Source: https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison
- [supported, minor] What's changing / absence: Microsoft Learn does not yet describe the new 100,000-attendee reactions behaviour beyond the roadmap description. | Found: Searched: Teams events reactions 100000 default automatic; opened Manage reactions, feature comparison, events licensing and Attendee Capacity Pack. Learn gives general engagement licensing but the reactions comparison still stops at 20,000. | Fix: Replace 'Microsoft Learn does not yet describe the 100,000-attendee behaviour, so what follows about it is the roadmap's description' with: 'The Learn comparison page still lists a 20,000-attendee reactions limit; Microsoft's Support scheduling article describes live reactions up to 100,000 with attendee capacity packs.' Cite https://support.microsoft.com/office/schedule-a-town-hall-in-microsoft-teams-d493b5cc-9f61-4dac-8027-d837dafb7a4c.
- [supported, minor] What's changing; controls[0].note; Governance controls; rationale: risk / applicability: The meeting policy controls the reactions default in organisers' Meeting options for meetings and events. | Found: As an admin, you can use the Teams admin center or PowerShell to set the default value for reactions in your organizers' Meeting options. Organizers can change the setting for each meeting and event they create. | Fix: After the meeting-policy explanation, add: 'Microsoft's Manage reactions article covers meetings and events, but the Plan for Teams events table lists no admin control for attendee reactions in events optimized for large audiences; the documentation differs on that scope.' Cite https://learn.microsoft.com/microsoftteams/plan-events#reference. Keep the narrower uncertainty about future meeting-policy inheritance above 20,000. | Source: https://learn.microsoft.com/microsoftteams/manage-reactions-meetings
- [supported, minor] front matter: licensing.notes; Cost and licensing; Why it matters; Scope / licensing: Active Teams Premium licences purchased before 1 April 2026 retain capacity for up to 100,000 attendees. | Found: Organizers with an active Teams Premium license purchased before April 1, 2026, can continue to host events for up to 100,000 attendees until their current Teams Premium term ends. | Fix: After the Legacy Teams Premium paragraph, add: 'The Microsoft Support town-hall overview still describes 100,000-attendee capacity with Teams Premium without the purchase-date and term restrictions; the Learn licensing overview gives those restrictions.' Cite https://support.microsoft.com/office/get-started-with-town-hall-in-microsoft-teams-33baf0c6-0283-4c15-9617-3013e8d4804f. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
- [supported, minor] Risk assessment: Data exposure; rationale: risk / behaviour: Live reactions are emoji feedback displayed during the event. | Found: Choose from a range of live reactions, including: Like Love Applause Laugh Surprise. Your reaction pops up momentarily at the bottom of your meeting and over your profile picture or video feed. | Fix: Cite https://support.microsoft.com/office/express-yourself-in-microsoft-teams-meetings-with-live-reactions-a8323a40-3d07-4129-934b-305370a36e21 beside the emoji description and add it to sources. | Source: https://support.microsoft.com/office/express-yourself-in-microsoft-teams-meetings-with-live-reactions-a8323a40-3d07-4129-934b-305370a36e21
-->
