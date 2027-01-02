---
title: "Microsoft Teams: save an event as a template in the Events app to reuse its configuration"
slug: "microsoft-teams-save-your-event-as-template-to-reuse-event-configurations"
roadmapId: 561915
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Event organisers can save an event's configuration as a template in the Teams Events app and reuse it. Launched; no admin setting for templates is documented, so admins mainly need to know it exists."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Teams events licensing overview says all eligible Teams licences include the foundational capabilities to create and run events. It does not list event templates in either its foundational or advanced feature tables."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","events-policy"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Save your event as template to reuse event configurations"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561915"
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
    kind: "docs"
videos: []
related: ["microsoft-teams-co-organizer-updates-in-webinars"]
controls:
  - governs: "Whether saving event templates is allowed"
    scope: "tenant"
    ui: null
    api: null
    note: "No events policy setting or cmdlet parameter for event templates is documented at the time of writing (December 2026)."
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
    note: "Governs creating the event, not saving or reusing a template."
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
    note: "Governs creating the event, not saving or reusing a template."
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
    note: "Default is Everyone. Town halls have their own setting, Who can attend events optimized for a large audience."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-20T22:37:15"
changes:
  - date: "2026-12-10"
    note: "New briefing: organisers can save Teams events as reusable templates in the Events app; no admin setting for templates is documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: no longer names registration or attendee options as saved template settings; states that events follow town hall or webinar policy settings by the Optimize for large audience option, and drops the open question on that."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 46 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 47
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "dc7f3f935f79e56e33c06304fdd201f5"
---

## What's changing

Organisers of Teams events can save an event's configuration as a template in the Events app and use it again for future events. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that organisers "will now be able to reuse their event configurations in the Events app in Teams" by saving them as a template. It is something an organiser chooses to do; Microsoft Learn documents no admin setting for event templates at the time of writing (December 2026). The Events app (formerly the Meet app) is where organisers create and manage events, and Microsoft's planning page says it is preinstalled for all Teams users. That page already describes prebuilt webinar and town hall templates; this item adds templates that organisers save from their own events.

The roadmap item is marked **Launched**, with a target of June CY2026, for General Availability and Targeted Release, on Desktop, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Teams that run recurring webinars or town halls can reuse event configurations, which could reduce set-up time and inconsistency between events. Because nothing changes until an organiser saves a template, there is no deadline for administrators.

The governance question is what a template carries forward. Microsoft has not documented which settings a saved template stores or who else can see it, so if a template stores a choice such as who can register, that choice could be repeated in later events without anyone revisiting it. The events policies still decide who can create events and who can attend them, so those remain the place to set the organisation's limits.

## Risk assessment

**Data exposure**
- A template reuses an event's configuration. Which settings it stores, and whether other people can see or use a saved template, is not documented. Attendance is still bounded by the events policy: **Who can attend events up to 1k attendees** and its town hall equivalent default to **Everyone**, so public events are possible unless a policy narrows them.

**Security & identity**
- No change described: the roadmap item describes organisers reusing their own configurations and mentions no new sign-in, permission or sharing model.

**Autonomy & actions**
- No change: the roadmap describes an organiser saving a template and choosing to use it again; it describes nothing that acts on its own.

**Change & support**
- Microsoft says that if the policy value that allows an event type is changed to **Off** after a user schedules an event, the user can't run or start it. Expect support questions when an organiser reuses a template for an event type their policy no longer allows.

## Cost and licensing

- **Licence.** The [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) says all eligible Teams licences include the foundational capabilities needed to create and run events. Its feature tables do not list event templates in either the foundational or advanced tier, so which tier covers saving templates is not yet published.
- **Meter.** Microsoft publishes no meter or separate charge for event templates at the time of writing (December 2026).
- **Indirect costs.** Time to test what a template carries across and to brief event teams.

## Scope

- **Who:** organisers of Teams events created in the Events app, which [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events) says is preinstalled for all Teams users. Organisers can only create the event types their events policy allows.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop, as the roadmap record lists.
- **Rollout:** General Availability and Targeted Release; status Launched, target June CY2026.

## Governance guidance

### Before rollout
- Check which events policies turn on **Events up to 1k attendees** and **Events optimized for a large audience** (Teams admin center > Meetings > Events policies), since these decide who can create the events templates are saved from.
- Check **Who can attend events up to 1k attendees** in each events policy, because a reused template does not change that policy and its default is **Everyone**.

### At rollout
- Test in Teams desktop: create an event, save it as a template, and record which settings a new event created from it inherits and who can see the template.
- Tell event and communications teams that saved templates exist, and which settings (registration, attendee access) to re-check each time they reuse one.

### After rollout
- Watch Message center and the [Plan for Teams events](https://learn.microsoft.com/microsoftteams/plan-events) page for an admin setting or documentation of event templates.
- Review events policies before narrowing them, since organisers whose policy is turned Off can't run events they already scheduled.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether saving event templates is allowed</strong><br><small>Tenant</small><br><small class="controls__note">No events policy setting or cmdlet parameter for event templates is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">Governs creating the event, not saving or reusing a template.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Governs creating the event, not saving or reusing a template.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can attend events with up to 1,000 attendees created under a policy</strong><br><small>User</small><br><small class="controls__note">Default is Everyone. Town halls have their own setting, Who can attend events optimized for a large audience.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Who can attend events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -EventAccessType EveryoneInCompanyExcludingGuests</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns saving event templates on or off, at the time of writing (December 2026). The events policy rows govern the events a template is used to create, not the template itself. The Set-CsTeamsEventsPolicy reference states that the policy is still in preview. Plan for Teams events says the prebuilt town hall template uses town hall policy settings unless **Optimize for large audience** is turned off, and the webinar template uses webinar settings unless it is turned on; events use town hall policy settings when Optimize for large audience is on and webinar policy settings when it is off.

## Open questions

- Which settings does a saved event template store: registration form, attendee access, custom emails, presenters, co-organisers? Watch the Plan for Teams events page.
- Who can see and use a saved template: only the organiser who saved it, or co-organisers and others?
- Will Microsoft add an events policy setting or PowerShell parameter for event templates? Watch Message center and the Set-CsTeamsEventsPolicy reference.
- Is saving templates a foundational or an advanced event feature in the Teams events licensing overview?

<!-- rationale
risk: Low. Templates reuse an organiser's own event settings, and Microsoft says existing webinar and town hall policies continue to apply to events created in the Events app.
cost: Low. Creating events comes with eligible Teams licences; Microsoft publishes no separate licence or meter for event templates, so the known cost is communication and testing time.
impact: Low. Only event organisers who choose to save and reuse a template notice the change.
-->

<!-- verifier-findings (2027-01-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment: Data exposure; Open questions: saved settings / absence: Microsoft has not documented which settings a saved event template stores. | Found: Templates carry over all your event settings except for the date and time for you to use again. | Fix: Replace the settings-storage absence in Why it matters and Risk assessment with 'Microsoft states that saved templates carry over all event settings except the date and time.' Cite https://support.microsoft.com/teams/meetings-events/create-event-teams-events-app. Remove the first Open questions bullet asking which settings are stored; retain the separate visibility question. | Source: https://support.microsoft.com/teams/meetings-events/create-event-teams-events-app
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: first paragraph / absence: Microsoft Learn does not yet describe saving event configurations as templates. | Found: Searched: Teams Events app save event configuration template; opened learn.microsoft.com/microsoftteams/plan-events and support.microsoft.com/teams/meetings-events/create-event-teams-events-app. Learn lacks the description, but Microsoft Support documents it. | Fix: Replace the second sentence with 'Microsoft documents saving templates in Create an event in the Microsoft Teams Events app.' Add https://support.microsoft.com/teams/meetings-events/create-event-teams-events-app to sources and link that sentence to its Save as a template section.
-->
