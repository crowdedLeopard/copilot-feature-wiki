---
title: "Microsoft Teams: resizable presenter panel in Manage what attendees see for events"
slug: "microsoft-teams-expand-presenter-visibility-in-manage-what-attendees-see-for-teams-events"
roadmapId: 567467
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Event organisers and producers can drag and resize the presenter panel in Manage what attendees see to view more presenters at once. It is on automatically; Microsoft says no admin action is required."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Teams events licensing overview lists Manage what attendees see as an Advanced event feature, available to organisers with licences such as Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7. Nothing specific to the resizable panel is published."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["teams","teams-events","user-experience","adoption","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 567467"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567467"
    kind: "roadmap"
  - title: "MC1443518: (Updated) Microsoft Teams: Expanded presenter visibility in Manage what attendees see"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1443518"
    kind: "message-center"
  - title: "Plan for Teams events"
    url: "https://learn.microsoft.com/microsoftteams/plan-events"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Manage what attendees see in Microsoft Teams"
    url: "https://support.microsoft.com/teams/meetings/manage-what-attendees-see-in-microsoft-teams"
    kind: "docs"
videos: []
related: ["microsoft-teams-specify-who-has-control-of-production-tools-in-teams-meetings-and-events","microsoft-teams-preloaded-video-for-teams-events-and-meetings","microsoft-teams-upload-custom-backgrounds-for-teams-events","microsoft-teams-new-layout-when-sharing-content-for-teams-events"]
controls:
  - governs: "Admin setting for Manage what attendees see, including the presenter panel, in events"
    scope: "tenant"
    ui: null
    api: null
    note: "Plan for Teams events lists admins as having \"No control\" over Manage what attendees see; organisers decide who can use production tools per event."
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
    note: "Existing control. Decides who can create town halls at all; it does not govern the presenter panel. The Set-CsTeamsEventsPolicy reference marks this policy as preview."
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
    note: "Existing control. Decides who can create webinars at all; it does not govern the presenter panel. The Set-CsTeamsEventsPolicy reference marks this policy as preview."
confidence: "medium"
created: "2026-11-29"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-11-29"
    note: "New briefing: resizable presenter panel in Manage what attendees see, rolling out with General Availability expected to complete by end of November 2026."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 59 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: Why it matters now says only that the notice names no change to attendee capabilities; events policies are described as governing event creation only; the events policy rows note that the cmdlet reference marks the policy as preview."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Status updated to Launched to match the roadmap record; added Microsoft's Manage what attendees see support article as the source for producers choosing by hand who appears on screen."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-16"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 57
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "ac25b98da6c52a53e52330be3fb1b1de"
---

## What's changing

Event organisers and producers can now drag and resize the presenter panel in **Manage what attendees see** (the Teams view in which the person producing an event chooses who attendees see on screen), so more presenters are visible at once. Microsoft's notice MC1443518 says the larger panel can display more presenters at one time, which reduces switching between pages when managing large events with many presenters.

Microsoft states that the change is enabled automatically and does not require configuration. Microsoft Learn does not describe the resizable panel itself yet, so what follows about its behaviour is the roadmap item's and the notice's description; Learn covers the Manage what attendees see feature it extends.

The roadmap item is **Launched**, with a target of August CY2026, for General Availability and Targeted Release. MC1443518 (updated 3 November 2026) gives the rollout as: Targeted Release beginning mid-August 2026 and expected to complete by late August 2026; General Availability (Worldwide, GCC, GCC High, DoD) beginning late August 2026 and expected to complete by end of November 2026 (previously end of October). The notice sets no act-by date.

## Why it matters

Microsoft's notice describes a usability change for the people who produce Teams events and names no change to attendee capabilities. If nobody acts, the panel becomes resizable for those users automatically, as Microsoft's notice states. The practical effect for a service owner is on support and guidance: producers who run large town halls or webinars with many presenters will find the production view looks different, and any internal run-books or screenshots for event production may go out of date.

There is nothing to switch on or off. Microsoft's Plan for Teams events page lists admin control over Manage what attendees see as "No control", so the only levers are the existing events policies that decide who can create events at all.

## Risk assessment

**Data exposure**
- No change described: the notice presents this as a larger view of the presenters already in the event, for the people who manage what attendees see. It names no new data source.

**Security & identity**
- No change described: the notice names no new role or permission. Who can use production tools remains the organiser's choice per event (organisers, co-organisers or presenters they pick), as the Plan for Teams events page describes.

**Autonomy & actions**
- No change: producers still choose who to spotlight by hand; the notice describes no automated presenter switching.

**Change & support**
- The production view changes on arrival with no admin switch to delay it (Plan for Teams events lists "No control" for admins over Manage what attendees see). Expect questions from regular event producers, and refresh any event production guidance that shows the old panel, as Microsoft's notice suggests.

## Cost and licensing

**Licence.** Microsoft's [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) lists **Manage what attendees see** among the Advanced event features. It says event capabilities vary based on the organiser's licence, and lists the Advanced event features category as including Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7 (plus Office 365 and Microsoft 365 A3 and A5 for Faculty, and Teams Premium Legacy). Microsoft 365 Business Basic, Business Standard and Business Premium are listed under Foundational event features only.

**Meter.** No meter or separate price for the resizable panel is published.

**Indirect costs.** Time to update event production guidance and tell regular producers about the new panel, which Microsoft's notice suggests but does not require.

## Scope

- **Who is affected:** Teams event organisers, event producers and users who manage live event production, as MC1443518 lists them.
- **Licences:** organisers whose licence includes the Advanced event features listed on the Teams events licensing overview, which is where Manage what attendees see sits.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Android, Desktop, iOS and Mac, as the roadmap record lists them.
- **Rollout:** Targeted Release first, then General Availability, expected to complete by end of November 2026 according to MC1443518.
- **Prerequisites:** none stated; Microsoft says the change does not require configuration.

## Governance guidance

### Before rollout
- Identify the people who regularly produce town halls and webinars, using the Teams events policies (Teams admin center > Meetings > Events policies) to see which policies allow event creation.
- Update internal event production guides and screenshots that show the presenter panel in Manage what attendees see.

### At rollout
- Tell regular event organisers and producers that the presenter panel can now be dragged and resized to show more presenters, as Microsoft's notice suggests.
- Ask producers of large events to try the larger panel in a rehearsal or green room session before a live event.

### After rollout
- Route producer questions about the new panel to the event support team rather than treating them as faults.
- Watch Message center for further updates to MC1443518.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting for Manage what attendees see, including the presenter panel, in events</strong><br><small>Tenant</small><br><small class="controls__note">Plan for Teams events lists admins as having &quot;No control&quot; over Manage what attendees see; organisers decide who can use production tools per event.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Existing control. Decides who can create town halls at all; it does not govern the presenter panel. The Set-CsTeamsEventsPolicy reference marks this policy as preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">Existing control. Decides who can create webinars at all; it does not govern the presenter panel. The Set-CsTeamsEventsPolicy reference marks this policy as preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's Plan for Teams events page lists admin control over **Manage what attendees see** as "No control" for both events up to 1,000 attendees and events optimised for large audiences, and the Set-CsTeamsEventsPolicy reference lists no parameter for it at the time of writing (November 2026). Organisers decide per event who controls production tools. The two events policy settings below do not govern the panel; they decide which users can create webinars and town halls at all. Turning either off after a user has scheduled an event stops that event from being run or started.

## Open questions

- Does the resizable presenter panel behave the same on Android and iOS as on desktop and Mac, given the roadmap lists all four platforms? Watch the Manage what attendees see support article.
- Does the panel size persist between events for a producer, or reset each time? Not stated in MC1443518.
- Has General Availability completed in your tenant's cloud, given MC1443518 moved the expected completion to end of November 2026? Watch Message center for updates to MC1443518.

<!-- rationale
risk: Low. Microsoft's notice describes a layout change to an existing production view for organisers and producers; it names no new data, permission or setting.
cost: None. Manage what attendees see is listed among the Advanced event features that come with licences such as Office 365 E1, E3, E5 and Microsoft 365 E3, E5, E7; no separate charge for the larger panel is published.
impact: Low. Only the people who run event production (organisers and producers using Manage what attendees see) notice; attendees are not named as affected.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Scope: Prerequisites; front matter: licensing.notes; Cost and licensing / licensing: No prerequisites are stated for use of the feature beyond the licences described in the briefing. | Found: To use advanced event features, the Microsoft Teams Events service plan must be enabled. | Fix: Replace the Scope prerequisites bullet with 'Prerequisites: the Microsoft Teams Events service plan must be enabled to use advanced event features, including Manage what attendees see. Microsoft says the presenter-panel change itself does not require configuration.' Append 'The Microsoft Teams Events service plan must be enabled to use these advanced event features.' to licensing.notes and the Licence paragraph. Cite https://learn.microsoft.com/microsoftteams/events-licensing. Keep defaultState on and the notice's no-configuration statement: those concern the panel update, not entitlement to the underlying feature. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: platforms; Scope; Open questions / record: The roadmap lists Android, Desktop, iOS and Mac. | Found: "platforms": ["Android", "Desktop", "iOS", "Mac"] | Fix: Keep the roadmap platform list. Add to Scope: 'The roadmap lists Android, Desktop, iOS and Mac; Microsoft's Manage what attendees see support article currently states that presenter view is supported only in Teams for desktop and web.' Cite https://support.microsoft.com/teams/meetings/manage-what-attendees-see-in-microsoft-teams, which says 'Presenter view is currently only supported in Teams for desktop and web.' Replace the first Open questions bullet with 'How does the roadmap mobile platform listing relate to the support article's desktop-and-web-only presenter view restriction?'
-->
