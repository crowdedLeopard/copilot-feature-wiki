---
kind: "concept"
title: "Teams Attendee Capacity Pack: how many people can an organiser's event hold?"
slug: "attendee-capacity-pack"
summary: "An add-on licence assigned to one Teams event organiser that raises the maximum capacity of their interactive events above 3,000 attendees, in fixed sizes up to 100,000. Administrators use it to decide who can run large events and at what size."
created: "2026-12-06"
updated: "2026-12-06"
version: 1
tags: ["attendee-capacity-pack","teams","teams-events","licensing","cost-management","admin-controls","teams-premium"]
covers: []
sources:
  - title: "Attendee Capacity Pack for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack"
    kind: "learn"
  - title: "Manage Attendee Capacity Pack add-on licenses for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Meetings and events feature and capacity comparison"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
related: ["teams-premium","licensing","microsoft-teams-events-now-support-up-to-20-000-registrations-making-it-easier-to-reach-an","microsoft-teams-share-reactions-at-events-with-up-to-100-000-attendees"]
controls:
  - governs: "Which organisers hold an attendee pack, and of what size"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Add-on Licenses > Teams Events > Licenses > Assign to new users > Assign Add-on licenses > Attendee pack"
      docs: "https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage"
    api: null
    note: "Global Administrator required; Teams Administrator is read-only. Assigning a different pack replaces the existing one."
  - governs: "Removal of an attendee pack from an organiser"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Add-on Licenses > Teams Events > Licenses > select the organiser > Remove"
      docs: "https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage"
    api: null
    note: "The pack returns to inventory. Upcoming events may no longer run at their scheduled capacity."
  - governs: "Whether organisers can create events optimised for a large audience (town halls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > select a policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Off limits organisers to events of up to 1,000 attendees, so a pack cannot be used."
  - governs: "Who can attend events optimised for a large audience"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > select a policy > Who can attend events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Default is Everyone."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-06"
    note: "New page explaining Teams Attendee Capacity Packs: sizes, assignment rules, limits, and the events policy settings that decide whether a pack can be used."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 78 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 73
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "5b8797fc98dfa8fb9241e27411b1b149"
---

## What it is

A Teams Attendee Capacity Pack is an add-on licence for Teams Enterprise that lets the event organiser it is assigned to host events for more attendees than their base licence allows, up to 100,000. The pack belongs to a person, not to an event or to the tenant: it sets the maximum capacity that organiser can choose when scheduling.

### How it works

Without a pack, an organiser with Teams Enterprise can host events with engagement capabilities (reactions, raise hand, polls and Q&A) for up to 3,000 attendees, or view-only events with Q&A for up to 10,000. A pack lifts the interactive ceiling to its own size.

| Pack | Maximum attendees per event |
| --- | --- |
| 5K, 10K, 20K | 5,000, 10,000, 20,000 |
| 35K, 50K | 35,000, 50,000 |
| 75K, 100K | 75,000, 100,000 |

The rules that decide what a pack buys:

- **One pack per organiser.** An organisation can buy several packs of different sizes, but each organiser holds one at a time. Assigning a different pack replaces the existing one.
- **Capacities do not add up.** A 20,000 pack gives 20,000, not 23,000.
- **Concurrent attendees count.** The limit is the number of attendees in the event at the same time; organisers, co-organisers and presenters do not count.
- **Unlimited events.** The organiser can schedule any number of events while the licence is assigned and active.
- **Checked at event time.** Join enforcement uses the pack assigned to the organiser when the event runs.

The pack raises capacity only; it unlocks no other feature.

## Why it matters

The pack is the switch between an ordinary Teams event and a very large one, and it is held by named people. Who holds which size decides who in the organisation can run an all-company town hall, and an assignment change made for licence housekeeping can quietly shrink an event already on the calendar. Since the April 2026 licensing change, organisers whose Teams Premium term has ended need a pack for interactive events above 3,000 attendees, so large-event owners who relied on Teams Premium are the people to check first.

Capacity is not the same as features. Some event features stop well below the pack's size, so a 100,000 pack does not give 100,000 attendees the experience a 3,000-person event has.

## Cost and licensing

- The pack is an add-on licence for Teams Enterprise, bought per pack size; the inventory in the Teams admin center counts licences purchased for each size.
- Where a tenant has no active packs, the Teams Events page redirects to purchase in the Microsoft 365 admin center.
- Packs are available in commercial, worldwide public sector, EDU, GCC, GCC High, DoD and nonprofit environments.
- Organisers with an active Teams Premium licence bought before 1 April 2026 can host events for up to 100,000 attendees until that Teams Premium term ends. See [Teams Premium](/concepts/teams-premium/).
- Price: Not yet published on Microsoft Learn.

## Risks and limits

- **Removing a pack can break scheduled events.** An upcoming event might no longer be eligible to run at its scheduled capacity. The admin center shows a warning and the organiser is emailed, but the event is still enforced against the pack held at event time.
- **Upgrading does not resize events.** Capacity is not updated automatically when a larger pack is assigned; the organiser must edit each event.
- **Reassignment is remove-then-assign.** Taking a pack from one organiser to give to another leaves the first organiser's large events exposed.
- **Features stop before capacity.** Chat, reactions, raise hand, polls, Ultra-Low Latency and 1080p are documented up to 20,000 attendees and are turned off in the scheduling form above that; attendee mic and camera stop at 1,000. Registration is documented up to 1,000 attendees.
- **Tenant ceiling.** An organisation can host up to 50 concurrent events across all organisers, whatever packs it holds.
- **Event type is fixed.** Organisers choose interactive or view-only when scheduling and cannot switch; they must create a new event.
- **Events policy can block the pack.** Events with more than 1,000 attendees are always optimised for a large audience. Where an organiser's events policy has Events optimized for a large audience off, they can create events only up to 1,000 attendees, so a pack assigned to them cannot be used.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which organisers hold an attendee pack, and of what size</strong><br><small>User</small><br><small class="controls__note">Global Administrator required; Teams Administrator is read-only. Assigning a different pack replaces the existing one.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Add-on Licenses › Teams Events › Licenses › Assign to new users › Assign Add-on licenses › Attendee pack <a href="https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Removal of an attendee pack from an organiser</strong><br><small>User</small><br><small class="controls__note">The pack returns to inventory. Upcoming events may no longer run at their scheduled capacity.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Add-on Licenses › Teams Events › Licenses › select the organiser › Remove <a href="https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Off limits organisers to events of up to 1,000 attendees, so a pack cannot be used.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › select a policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events optimised for a large audience</strong><br><small>User</small><br><small class="controls__note">Default is Everyone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › select a policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Assigning, changing and removing packs in the Teams admin center needs the Global Administrator role. A Teams Administrator can open License Management read-only and cannot create, modify or remove assignments. No PowerShell or Microsoft Graph method for assigning attendee packs is documented, so the API side of those rows is empty.

The pack and the events policy work together: the pack sets how big an organiser's events can be, and the events policy decides whether that organiser may create large-audience events at all and who may attend them. Turning Events optimized for a large audience off after an event is scheduled stops the organiser from running or starting it. Both attendance settings default to Everyone.

Usage is watched on the Usage reports tab of the Teams Events page (Add-on Licenses > Teams Events), which holds the Teams events reports and the Teams live events report.

## What to check

- Open Add-on Licenses > Teams Events and compare total, assigned and available licences for each pack size.
- List organisers whose Teams Premium licence was bought before 1 April 2026 and note when each term ends.
- Confirm that each pack holder's events policy has Events optimized for a large audience on.
- Review who can attend events optimised for a large audience in the policies that pack holders use.
- Check the upcoming events of any organiser before removing or reducing their pack.
- Ask organisers who received a larger pack to update the capacity of events already scheduled.

## Open questions

- What does each pack size cost, and can packs be bought for a term shorter than the base subscription?
- Can a pack be assigned with PowerShell or Microsoft Graph, and what is its SKU name?
- Does a pack raise view-only events above 10,000 attendees? The licensing overview says such events need a pack, while the capacity comparison lists 10,000 view-only participants for events.
- Can an organiser with a foundational events licence, such as Microsoft 365 Business, use a pack?

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risks and limits: Features stop before capacity / behaviour: Ultra-Low Latency is turned off in the scheduling form above 20,000 attendees. | Found: Ultra-Low Latency usage is decided at runtime rather than during the scheduling process. | Fix: Remove Ultra-Low Latency from the list described as turned off in the scheduling form. Retain the separately verified 20,000-attendee limit; the scheduling-form footnote in the comparison applies to chat, reactions, raise hand and polls, not Ultra-Low Latency. | Source: https://learn.microsoft.com/microsoftteams/ultra-low-latency-streaming-events
- [unsupported, major] Risks and limits: Features stop before capacity / behaviour: 1080p video resolution is turned off in the scheduling form above 20,000 attendees. | Found: Searched: Teams 1080p events more than 20000 scheduling form turned off. Read https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison and https://learn.microsoft.com/microsoftteams/enable-1080p-video-resolution; neither states scheduling-form disablement for 1080p. | Fix: Remove 1080p from the list described as turned off in the scheduling form. Keep only 'Ultra-Low Latency and 1080p are documented up to 20,000 attendees' for these two features; retain scheduling-form disablement only for chat, reactions, raise hand and polls.
- [contradicted, blocker] controls[0].api; Governance controls; Open questions / absence: No PowerShell or Microsoft Graph method for assigning attendee pack licences is documented. | Found: Add or remove licenses for the user to enable or disable their use of Microsoft cloud offerings that the company has licenses to. | Fix: Replace controls[0].api with kind 'graph', call 'POST /v1.0/users/{id | userPrincipalName}/assignLicense', and docs 'https://learn.microsoft.com/en-us/graph/api/user-assignlicense?view=graph-rest-1.0'. Add to its note: 'General user-licence assignment uses addLicenses with skuId; identify the purchased SKU through subscribedSkus. A pack-specific automation walkthrough is not documented as of December 2026.' Replace the prose's blanket absence with 'Microsoft Graph documents general user-licence assignment and removal; an attendee-pack-specific walkthrough is not documented as of December 2026.' Narrow the Open questions automation question to the pack-specific SKU identifier. The Teams add-on assignment guide at https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/assign-teams-add-on-licenses also documents PowerShell for the add-on licence class that includes these packs. | Source: https://learn.microsoft.com/en-us/graph/api/user-assignlicense?view=graph-rest-1.0
- [contradicted, blocker] controls[1].api / absence: No API or automation is documented to remove an organiser's attendee pack licence. | Found: | removeLicenses | Guid collection | A collection of skuIds that identify the licenses to remove. Required. Can be an empty collection. | | Fix: Replace controls[1].api with kind 'graph', call 'POST /v1.0/users/{id | userPrincipalName}/assignLicense', and docs 'https://learn.microsoft.com/en-us/graph/api/user-assignlicense?view=graph-rest-1.0'. Add to its note: 'General user-licence removal uses removeLicenses with the licence skuId; identify the purchased SKU through subscribedSkus. A pack-specific automation walkthrough is not documented as of December 2026.' Preserve the existing warning about upcoming events. | Source: https://learn.microsoft.com/en-us/graph/api/user-assignlicense?view=graph-rest-1.0
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].api / command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled prevents organisers with the policy from creating large-audience events. | Found: To prevent organizers with this policy from creating events optimized for large audiences, run the following command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled | Fix: Add one governance note: 'The Set-CsTeamsEventsPolicy reference describes the policy as still in preview, although the event-management guide does not mark these controls as preview.' Cite https://learn.microsoft.com/en-us/powershell/module/teams/set-csteamseventspolicy, whose introduction says 'Note that this policy is currently still in preview.' This caveat covers both scripted events-policy rows. | Source: https://learn.microsoft.com/microsoftteams/set-up-events
- [contradicted, minor] What to check: scheduled event capacity / consistency: The checklist asks organisers to update scheduled event capacity, but no controls row covers that event-level control. | Found: Ask organisers who received a larger pack to update the capacity of events already scheduled. The table covers pack assignment, pack removal, large-audience creation permission and attendance permission, not scheduled event capacity. | Fix: Remove the final What to check bullet, 'Ask organisers who received a larger pack to update the capacity of events already scheduled.' Keep the verified manual-update explanation in Risks and limits; do not add a control row as part of this correction.
-->
