---
title: "Microsoft Teams: Attendee Capacity Packs raise event capacity above 3,000 attendees"
slug: "microsoft-teams-attendee-capacity-packs-for-teams-events"
roadmapId: 558856
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Add-on licences, assigned per organiser in the Teams admin center, let events with engagement features exceed the 3,000-attendee Teams Enterprise limit, up to 100,000. Tenants running large events should buy and assign packs."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "admin-opt-in"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Microsoft Learn describes Attendee Capacity Packs as add-on licences for Teams Enterprise, sold in sizes from 5,000 to 100,000 attendees, one pack per organiser. Prices are not yet published on the Learn pages."
audiences: ["m365-admin","service-owner","finops"]
tags: ["teams","teams-events","attendee-capacity-pack","teams-premium","licensing"]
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
  - title: "Assign Teams add-on licenses to users"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/assign-teams-add-on-licenses"
    kind: "learn"
  - title: "Licensing updates extend access to advanced capabilities in Microsoft Teams and Microsoft Places"
    url: "https://techcommunity.microsoft.com/blog/microsoftteamsblog/licensing-updates-extend-access-to-advanced-capabilities-in-microsoft-teams-and-/4488312"
    kind: "blog"
  - title: "Microsoft Teams: Attendee capacity packs for Teams events"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558856"
    kind: "roadmap"
videos: []
related: ["attendee-capacity-pack","teams-premium","licensing","microsoft-teams-raise-your-hand-to-speak-up-at-large-events-with-up-to-100-000-attendees","microsoft-teams-events-now-support-up-to-20-000-registrations-making-it-easier-to-reach-an"]
controls:
  - governs: "Which organisers hold an attendee pack, and of what size"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Add-on Licenses > Teams Events > Licenses > Assign to new users > Assign Add-on licenses > Attendee pack"
      docs: "https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage"
    api: null
    note: "Global Administrator required; Teams Administrator is read-only. One pack per organiser; assigning another replaces it."
  - governs: "Removal of an attendee pack from an organiser"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Add-on Licenses > Teams Events > Licenses > organizer > Remove"
      docs: "https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage"
    api: null
    note: "The pack returns to inventory. Upcoming events may no longer run at their scheduled capacity; Teams warns the admin and emails the organiser."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-07T23:15:03"
changes:
  - date: "2026-12-11"
    note: "New briefing: Attendee Capacity Pack sizes, the Teams Premium transition, Global Administrator assignment in the Teams admin center, and pricing not yet published."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the Teams Premium expiry statement (packs are needed above 3,000 attendees with engagement features; view-only events up to 10,000 stay included), added the Assign Add-on licenses pane to the assignment path, and removed a checklist step with no matching control."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 54
  unconfirmed: 0
  contradicted: 4
  attempts: 2
  hash: "50ab2daa61dbdb84b714a1963c7c5a0a"
---

## What's changing

Attendee Capacity Packs are add-on licences that raise the maximum number of attendees an organiser can set for a Teams event. Microsoft Learn describes them as "add-on licenses for Teams Enterprise that let event organizers host events for up to 100,000 attendees", sold in sizes of 5,000, 10,000, 20,000, 35,000, 50,000, 75,000 and 100,000 attendees.

Without a pack, Teams Enterprise lets organisers host events with engagement features (reactions, raise hand, polls and Q&A) for up to 3,000 attendees, and view-only events with Q&A for up to 10,000. An administrator assigns a pack to an organiser in the Teams admin center, and that organiser can then schedule any number of events up to the pack's size for the term of the licence. Each organiser can hold one pack at a time, and the pack's capacity replaces the base limit rather than adding to it: a 20,000 pack means 20,000, not 23,000. The limit counts attendees in the event at the same time; organisers, co-organisers and presenters do not count. Microsoft states that packs "don't unlock any other feature capabilities".

The packs arrive with the April 2026 licensing change that moved event features from Teams Premium to Teams Enterprise. Organisers with a Teams Premium licence bought before 1 April 2026 keep 100,000-attendee events until that Premium term ends; after it expires, events with engagement features above 3,000 attendees need a pack.

The roadmap item is Rolling out, for General Availability and Targeted Release on desktop, with a target of April CY2026.

## Why it matters

This is a licensing change dressed as a feature. Organisations running town halls with engagement features above 3,000 attendees need an appropriately sized attendee pack when their pre-April 2026 Teams Premium term expires; Teams Enterprise still includes view-only events with Q&A for up to 10,000 attendees. The pack itself does nothing until an administrator assigns it, so the decision is which organisers run the largest events and what size of pack each needs.

Expect the operational detail to matter: capacity is enforced when attendees join, an existing event does not pick up a larger pack automatically, and removing a pack from an organiser can leave scheduled events unable to run at their planned size. Communications and executive-events teams need to know who holds a pack before they promise an audience size.

## Risk assessment

**Data exposure**
- No change in what Teams events can reach: a pack raises the attendee limit only, and Microsoft states it unlocks no other feature.

**Security & identity**
- Managing packs needs the Global Administrator role; Teams Administrators see the License Management section read-only. Expect this to route every pack change through a small group of highly privileged administrators.

**Autonomy & actions**
- No change: the feature licenses capacity and takes no action on its own.

**Change & support**
- Removing or reassigning a pack can leave an organiser's scheduled events above their new limit. Teams warns the administrator, lists affected events in the event inventory, and emails the organiser, but enforcement happens at join time, so attendees beyond the limit cannot join.
- Assigning a larger pack does not resize events already scheduled; the organiser must change the capacity in the scheduling form, which will generate support requests if not communicated.
- An organisation can run up to 50 concurrent events across all organisers.

## Cost and licensing

**Licence.** Attendee Capacity Packs are add-on licences for Teams Enterprise (Attendee Capacity Pack for Teams events page). The Teams events licensing overview lists the 100,000-attendee capability, via a pack, under the Advanced event features category, which covers Office 365 E1, E3 and E5, Microsoft 365 E3, E5 and E7, Office 365 and Microsoft 365 A3 and A5 for Faculty, and Teams Premium Legacy.

**How it is bought.** Packs are bought by size; an organisation can buy several of different sizes, but each organiser holds one. If no pack is active, the Teams Events page in the Teams admin center redirects to purchase packs in the Microsoft 365 admin center. A pack can be removed from one organiser and reassigned to another.

**Term.** A pack covers an unlimited number of events while it is assigned and active through the contract term.

**Not yet published.** The Learn pages give pack sizes but no prices. Check pricing with your Microsoft account team before budgeting.

**Indirect cost.** Global Administrator time to assign and reassign packs, and coordination with event organisers on capacity.

## Scope

- **Who:** event organisers who need more than 3,000 attendees with engagement features. Organisers, co-organisers and presenters do not count toward the limit.
- **Roles:** Global Administrator to assign, change or remove packs; Teams Administrator has read-only access to License Management.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Learn page says packs are available in commercial, worldwide public sector, EDU, GCC, GCC High, DoD and nonprofit environments.
- **Platforms:** desktop, per the roadmap record.
- **Release:** General Availability and Targeted Release; status Rolling out, target April CY2026.
- **Prerequisite:** the organisation has bought Attendee Capacity Pack add-on licences.
- **Transition:** organisers with Teams Premium bought before 1 April 2026 keep 100,000-attendee events until that term ends.

## Governance guidance

### Before rollout
- List the organisers who ran events above 3,000 attendees in the past year and the peak concurrent attendance of each event.
- Check when each pre-April 2026 Teams Premium term ends, since 100,000-attendee events stop for those organisers at expiry.
- Decide pack sizes per organiser, remembering each organiser holds one pack and the pack replaces the 3,000 base limit.
- Agree which Global Administrators will handle pack requests, as Teams Administrators have read-only access.

### At rollout
- Assign packs in Teams admin center > Add-on Licenses > Teams Events > Licenses > Assign to new users.
- Brief organisers that the attendee limit counts people in the event at the same time.

### After rollout
- Review the event inventory before removing or reassigning a pack, and act on the affected-events warning.
- Check pack use on the Usage reports tab of the Teams Events page and reassign packs that sit idle.
- Watch the number of concurrent events against the 50-event organisation limit around company-wide announcements.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which organisers hold an attendee pack, and of what size</strong><br><small>User</small><br><small class="controls__note">Global Administrator required; Teams Administrator is read-only. One pack per organiser; assigning another replaces it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Add-on Licenses › Teams Events › Licenses › Assign to new users › Assign Add-on licenses › Attendee pack <a href="https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Removal of an attendee pack from an organiser</strong><br><small>User</small><br><small class="controls__note">The pack returns to inventory. Upcoming events may no longer run at their scheduled capacity; Teams warns the admin and emails the organiser.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Add-on Licenses › Teams Events › Licenses › organizer › Remove <a href="https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Packs are managed on the Teams Events page under Add-on Licenses in the Teams admin center; Microsoft Learn documents this page as the place to view inventory, assign, change, remove and monitor packs. The page requires the Global Administrator role; Teams Administrators have read-only access. Microsoft Learn documents no PowerShell or Microsoft Graph method for assigning attendee packs at the time of writing (December 2026), and the Teams add-on SKU list used for licence assignment by PowerShell does not include them.

## Open questions

- What does each pack size cost, and is it sold monthly or annually? Watch the Microsoft 365 admin center purchase page.
- Will Microsoft publish a PowerShell or Microsoft Graph method to assign packs at scale? Watch the Manage Attendee Capacity Pack page.
- Why does the roadmap record list only Worldwide while the Learn page lists GCC, GCC High and DoD? Watch Message center for government cloud notices.
- Can a pack be assigned to a group rather than to individual organisers? Watch the Manage Attendee Capacity Pack page.

<!-- rationale
risk: Low. A pack only raises the attendee limit for organisers a Global Administrator assigns it to, and Microsoft says it unlocks no other feature; the main exposure is large events failing to reach capacity.
cost: Medium. Attendee Capacity Packs are add-on licences bought per pack size and assigned to individual organisers; Microsoft Learn does not publish their price.
impact: Medium. Event organisers who run town halls or webinars above 3,000 attendees, and their audiences, notice; other users do not.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; Governance controls: automation absence; Open questions: automation / absence: Microsoft documents no PowerShell or Microsoft Graph method for assigning attendee packs. | Found: This article describes how to assign add-on licenses to individual users and large sets of users in bulk. ... You can use the Microsoft 365 admin center or PowerShell to assign licenses to users in your organization. | Fix: The Teams add-on catalogue explicitly includes Attendee Capacity Pack and links to this general assignment guidance: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing. Replace controls[0].api with the general Graph call POST /v1.0/users/{id}/assignLicense, docs https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0, and note that addLicenses identifies the purchased licence by skuId. Replace the prose absence with 'Microsoft documents general Teams add-on licence assignment through Microsoft Graph PowerShell; the pack management page documents the Teams admin center workflow.' Remove the open question asking whether any assignment method exists; do not invent a pack SKU identifier. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/assign-teams-add-on-licenses
- [contradicted, blocker] controls[1].api / absence: Microsoft documents no automation method to remove an attendee-pack licence assignment. | Found: Add or remove licenses for the user to enable or disable their use of Microsoft cloud offerings that the company has licenses to. ... removeLicenses ... A collection of skuIds that identify the licenses to remove. | Fix: Replace controls[1].api with the general Graph call POST /v1.0/users/{id}/assignLicense and docs https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0. In the note, name removeLicenses as the request-body collection of licence skuIds to remove. The Teams add-on catalogue places Attendee Capacity Pack in the class covered by general add-on licence management; cite https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing as well. Do not invent a pack SKU identifier. | Source: https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0
- [contradicted, blocker] Governance guidance: Before rollout, Teams Premium expiry bullet / licensing: 100,000-attendee events stop for organisers when their pre-April 2026 Teams Premium term expires. | Found: After April 1, 2026, when your Teams Premium term expires, events with capabilities to engage with audiences that have more than 3,000 attendees require an attendee pack sized to the desired attendee capacity. | Fix: Replace the checklist bullet with 'Check when each pre-April 2026 Teams Premium term ends, since events with engagement features above 3,000 attendees then require an appropriately sized Attendee Capacity Pack.' Expiry changes the entitlement; it does not stop 100,000-attendee events where a suitable pack is assigned. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: At rollout / admin-path: The checklist directs assignment through Teams admin center > Add-on Licenses > Teams Events > Licenses > Assign to new users. | Found: In the Teams admin center, go to Add-on Licenses > Teams Events. ... On the Licenses tab, select Assign to new users to get started. ... In the Assign Add-on licenses pane: | Fix: Complete this shortened checklist path as 'Teams admin center > Add-on Licenses > Teams Events > Licenses > Assign to new users > Assign Add-on licenses > Attendee pack', matching controls[0].ui. | Source: https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage
- [contradicted, minor] Governance guidance: After rollout, Usage reports bullet / consistency: Every control the governance checklist tells readers to check is represented in the controls table. | Found: Check pack use on the Usage reports tab of the Teams Events page and reassign packs that sit idle. ... Controls: Which organisers hold an attendee pack, and of what size; Removal of an attendee pack from an organiser. | Fix: Remove 'Check pack use on the Usage reports tab of the Teams Events page and' from that checklist bullet, leaving 'Reassign packs that sit idle.' The Usage reports monitoring control has no table row; do not add a row as part of this correction.
-->
