---
title: "Microsoft Teams: events registration capacity rises to 20,000"
slug: "microsoft-teams-events-now-support-up-to-20-000-registrations-making-it-easier-to-reach-an"
roadmapId: 574110
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams town halls and webinars are planned to accept up to 20,000 registrations per event, with Public Preview from early January 2027. Above 3,000 needs an Attendee Capacity Pack assigned to the organiser. No admin action is required."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Teams Enterprise organisers can allow up to 3,000 registrations; up to 20,000 needs an Attendee Capacity Pack, an add-on for Teams Enterprise (MC1557760; Learn pack page). A price for packs is not yet published on those pages."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["teams","teams-events","attendee-capacity-pack","events-policy","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 574110"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=574110"
    kind: "roadmap"
  - title: "MC1557760: (Updated) Microsoft Teams: Registration capacity for town halls and webinars increases to 20,000"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1557760"
    kind: "message-center"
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
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "user: assignLicense"
    url: "https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["attendee-capacity-pack","microsoft-teams-invite-attendees-to-register","microsoft-teams-raise-your-hand-to-speak-up-at-large-events-with-up-to-100-000-attendees","licensing"]
controls:
  - governs: "Attendee Capacity Pack assignment to organisers"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Add-on Licenses > Teams Events > Licenses > Assign to new users > Assign Add-on licenses > Attendee pack"
      docs: "https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{id}/assignLicense"
      docs: "https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0"
    note: "Global Administrator role to manage in the Teams admin center; Teams Administrator is read-only. One pack per organiser at a time. The request body sets addLicenses and removeLicenses."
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
    note: "Existing control; on (Enabled) by default. Microsoft's notice says events policies don't change."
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
    note: "Existing control; on (Enabled) by default."
  - governs: "Who can attend webinars created under a policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events up to 1k attendees"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -EventAccessType EveryoneInCompanyExcludingGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Existing control; defaults to Everyone."
  - governs: "Who can attend town halls created under a policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Who can attend events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Existing control; defaults to Everyone."
confidence: "medium"
created: "2026-11-22"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:05:59"
changes:
  - date: "2026-11-22"
    note: "First briefing: registration capacity for Teams webinars and town halls rises to 20,000 from December 2026, with the Attendee Capacity Pack needed above 3,000."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Corrected after verification: pack assignment now lists the Microsoft Graph assignLicense call, and the summary and opening prose describe December 2026 as the planned rollout."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-11-23"
    note: "Corrected after verification (organiser scheduling flow cited, events-policy note and preview label added) and rollout dates updated to MC1557760's 2026-11-23 timeline: Public Preview from mid-December 2026, General Availability from early January 2027."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Action rating changed to act-now; dates and release phases in the text now match the roadmap record (target January CY2027, preview December CY2026, General Availability and Preview)."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Corrected the After rollout step on changing packs; Public Preview dates updated to MC1557760's 2026-11-30 timeline (early January 2027, previously mid-December 2026), now later than the roadmap's December CY2026 preview date."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-01"
    note: "Roadmap preview date now January CY2027, matching MC1557760; added the Learn licensing overview's registration limits by licence, the webinar attendee-access control, and the rule that a larger pack doesn't update scheduled events."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-10"
    note: "MC1557760's 10 December update moved General Availability to early to mid-February 2027 (previously January); the roadmap's January CY2027 target is now earlier than the notice. Policy-settings note now cites Plan for Teams events."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 84 statements confirmed"
  - date: "2026-12-11"
    note: "Roadmap target date moved to February CY2027 and now agrees with MC1557760's early to mid-February 2027 General Availability window; Learn pages behind the controls and licensing re-checked."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 88 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 90 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 89 statements confirmed"
version: 8
verification:
  status: "verified"
  date: "2026-12-26"
  version: 8
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 89
  confirmed: 89
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f8dccdb4348baaa25bfb2e674b0b4943"
---

## What's changing

Registration capacity for Microsoft Teams town halls and webinars is planned to scale with the event's attendee capacity, up to 20,000 registrations per event. Microsoft's notice MC1557760 (published 2026-11-17, last updated 2026-12-10) says organisers with Teams Enterprise can allow up to 3,000 registrations and organisers with Attendee Capacity Packs can allow up to 20,000. It states that no action is required, that existing Teams events policies and admin controls don't change, and that Microsoft plans to support more registrations per event in future releases.

The notice's 10 December update moved both rollout windows later. Public Preview is to begin rolling out in early January 2027 (previously mid-December 2026) and complete by early January 2027 (previously late December 2026). Worldwide General Availability is to begin in early February 2027 (previously early January) and complete by mid-February 2027 (previously late January). The notice adds that large webinars with registration don't support broadcast-style streaming, which is available with town halls.

The roadmap record (item 574110) lists the item as In development, with a target date of February CY2027 and a preview date of January CY2027, release phases General Availability and Preview, the Worldwide (Standard Multi-Tenant) cloud and the Web platform. Both dates now agree with the notice's windows. They are Microsoft's targets, not commitments.

Microsoft Learn has not caught up at the time of writing (December 2026). The "Event features at scale" table in [Meetings and events feature and capacity comparison](https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison) lists registration as up to 1,000 attendees, while [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) gives 1,000 attendees for events with registration and engagement capabilities under Foundational event features licences and 3,000 under Advanced event features licences. The notice and the roadmap are the later statements of the 20,000 limit.

## Why it matters

Registration limits decide which events an organiser can plan with sign-up. The notice describes the higher limit arriving without an admin step, so the practical decision is licensing: organisers who need more than 3,000 registrations need an Attendee Capacity Pack of the right size, and Microsoft Learn says each organiser can be assigned only one pack at a time. Decide which organisers need which size before the Public Preview in early January 2027, so that large registration events are not planned beyond what the licence allows.

Expect the 20,000 figure to travel faster than the conditions attached to it. Internal training that quotes a 1,000-registration limit goes out of date as the rollout reaches the tenant (the notice suggests updating it), and organisers on licences outside Teams Enterprise may read the headline and assume it applies to them.

## Risk assessment

**Data exposure**
- No change is described to what data events read or where it goes: MC1557760 lists no compliance considerations. The registration form and attendee lists simply hold more people per event.

**Security & identity**
- Events policies still decide who can attend. Per [Manage who can schedule and attend events](https://learn.microsoft.com/microsoftteams/set-up-events), both attendee-access settings default to **Everyone**, so any user can attend events created under that policy; a 20,000-registration public event is the same setting at a larger scale. Check the attendee-access rows in the controls table before organisers open registration to large external audiences.

**Autonomy & actions**
- No change: per [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events), organisers configure settings such as registration in a unified creation flow based on event capacity and scenario.

**Change & support**
- Organisers without a pack are limited to 3,000 registrations under Teams Enterprise, so expect support questions from people who read 20,000 and assume it applies to them.
- Large webinars with registration don't support broadcast-style streaming, which town halls do (MC1557760); organisers choosing between the two formats may need guidance.
- Learn says event capacity isn't automatically updated when a larger pack is assigned; the organiser must update it in the event scheduling form.
- If an assigned pack is removed, Learn says upcoming events might no longer be eligible to run at the originally scheduled capacity; Teams notifies both the admin and the organiser.

## Cost and licensing

**Licence.** Per MC1557760, organisers with Teams Enterprise can allow up to 3,000 registrations and organisers with Attendee Capacity Packs can allow up to 20,000. [Attendee Capacity Pack for Teams events](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/attendee-capacity-pack) describes packs as add-on licences for Teams Enterprise that let organisers host events beyond the 3,000-attendee limit, purchasable for 5,000, 10,000, 20,000, 35,000, 50,000, 75,000 and 100,000 attendees.

**Other licences.** [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) places Microsoft 365 Business Basic, Business Standard and Business Premium in the Foundational event features category, with 1,000 as the maximum attendees for events with registration and engagement capabilities. The notice does not say whether registration for those organisers changes. The same Learn pages say organisers with an active Teams Premium licence purchased before April 1, 2026 can continue to host events for up to 100,000 attendees until their current term ends.

**How packs combine.** Learn states that the capacity included with Teams Enterprise and a pack aren't combined (a 20,000 pack gives 20,000, not 23,000), that each organiser can be assigned one pack at a time, and that packs don't unlock any other feature capabilities.

**Price.** A price for Attendee Capacity Packs is not yet published on the Learn pack pages, and no registration-specific charge is published either. Assigning packs is the first row of the controls table.

## Scope

**Who is affected.** Organisers of Teams town halls and webinars that use registration, and admins who manage Teams events policies and Attendee Capacity Pack licences (MC1557760).

**Clouds and platforms.** The roadmap record lists Worldwide (Standard Multi-Tenant) and the Web platform, with General Availability and Preview phases. The notice gives Public Preview from early January 2027 and a Worldwide General Availability rollout from early February 2027 to mid-February 2027.

**Prerequisites.** Organisers still need the right events policy; the notice says no new policy access is needed, only the right Attendee Capacity Pack where applicable. Learn says the Global Administrator role is needed to manage pack assignments in the Teams admin center, and Teams Administrators have read-only access.

## Governance guidance

### Before rollout
- Identify organisers who plan events needing more than 3,000 registrations and decide which pack size each needs, remembering that one pack is assigned per organiser (first row of the controls table; see /concepts/attendee-capacity-pack/).
- Check the current stock of packs and who holds them on the Teams Events page of the Teams admin center (Add-on Licenses > Teams Events).
- Review the Events policies rows in the controls table to confirm who can schedule webinars and town halls and who can attend them.
- Update internal training and documentation that quote a 1,000-registration limit, as the notice recommends.

### At rollout
- Tell organisers the new limits: up to 3,000 registrations with Teams Enterprise and up to 20,000 with a pack, with Public Preview from early January 2027 and General Availability from early February 2027 per MC1557760.
- Assign packs on the Licenses tab of the Teams Events page to organisers who need them; a Global Administrator does this.
- Explain to organisers that large webinars with registration don't support broadcast-style streaming, which town halls do.

### After rollout
- Remind organisers who receive a larger pack to update the capacity of events they had already scheduled, because Learn says it isn't updated automatically.
- Check the affected events in the Teams admin center before removing or changing a pack, because Learn warns upcoming events may no longer run at the scheduled capacity.
- Confirm with a pilot organiser that registration above 3,000 works with their assigned pack, and raise any gap with Microsoft.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Attendee Capacity Pack assignment to organisers</strong><br><small>User</small><br><small class="controls__note">Global Administrator role to manage in the Teams admin center; Teams Administrator is read-only. One pack per organiser at a time. The request body sets addLicenses and removeLicenses.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Add-on Licenses › Teams Events › Licenses › Assign to new users › Assign Add-on licenses › Attendee pack <a href="https://learn.microsoft.com/microsoftteams/attendee-capacity-pack-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{id}/assignLicense</code> <a href="https://learn.microsoft.com/graph/api/user-assignlicense?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">Existing control; on (Enabled) by default. Microsoft's notice says events policies don't change.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Existing control; on (Enabled) by default.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend webinars created under a policy</strong><br><small>User</small><br><small class="controls__note">Existing control; defaults to Everyone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -EventAccessType EveryoneInCompanyExcludingGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend town halls created under a policy</strong><br><small>User</small><br><small class="controls__note">Existing control; defaults to Everyone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TownhallEventAttendeeAccess EveryoneInOrganizationAndGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Pack assignment in the Teams admin center needs the Global Administrator role; Teams Administrators have read-only access to the License Management section. The Microsoft Graph call is the general licence-assignment operation, which adds or removes licences the organisation holds; it is not specific to packs.

Learn says that if a scheduling toggle is changed to Off after a user schedules an event, they can't run or start the event.

The events policy settings are labelled by attendee count. Per [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events), an event uses town hall policy settings when **Optimize for large audience** is on and webinar policy settings when it is off, and the set-up page says **Optimize for large audience** is on and can't be turned off for events with more than 1,000 attendees when both scheduling toggles are on. The notice speaks of large webinars with registration without saying which of these settings governs them, so confirm the behaviour in a pilot.

The Usage reports tab of the Teams Events page shows how packs are used across the organisation.

## Open questions

- Which events policy settings govern a webinar with more than 1,000 registrations, given that the toggles are labelled by attendee count? Watch the Learn page on managing who can schedule and attend events, and Message center.
- Does registration capacity for each pack size below 20K follow the pack's attendee capacity exactly? Watch the Learn feature comparison page, which still lists registration at 1,000 attendees.
- Does the higher limit apply to organisers with Foundational event features licences, such as Microsoft 365 Business Premium, or with a Teams Premium licence bought before April 1, 2026? Watch the Teams events licensing overview.
- What do Attendee Capacity Packs cost, and is there any charge specific to registration above 3,000? Not yet published on the Learn pack pages.

<!-- rationale
risk: Low. Microsoft's notice MC1557760 says existing Teams events policies and admin controls don't change and lists no compliance considerations; the exposure is organisers planning events their licence cannot cover.
cost: Medium. Registration above 3,000 per event needs an Attendee Capacity Pack, an add-on licence assigned per organiser; Microsoft Learn's pack pages state no price at the time of writing.
impact: Medium. Organisers of webinars and town halls with registration see the higher limit; other users and admins notice only if they manage events policies or pack licences.
-->
