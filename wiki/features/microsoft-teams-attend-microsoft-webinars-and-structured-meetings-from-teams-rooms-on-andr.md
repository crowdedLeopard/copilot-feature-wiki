---
title: "Microsoft Teams Rooms on Android: attend webinars and structured meetings from the room"
slug: "microsoft-teams-attend-microsoft-webinars-and-structured-meetings-from-teams-rooms-on-andr"
roadmapId: 547824
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Android devices with a Teams Rooms Pro licence can join and take part in Microsoft webinars and structured meetings. Check which rooms hold Pro; no new admin setting is documented."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included with Microsoft Teams Rooms Pro, according to the roadmap item. The Teams Rooms licensing page says a feature not available for a licence can't be used on devices assigned that licence; its feature tables have no row for webinars."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-rooms","teams-events","android","events-policy","licensing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 547824"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=547824"
    kind: "roadmap"
  - title: "Teams Device feature comparison (Windows, Android, & Panels)"
    url: "https://learn.microsoft.com/microsoftteams/rooms/teams-devices-feature-comparison"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Settings available for remote management in Teams Rooms Pro management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Plan for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/plan-meetings"
    kind: "learn"
  - title: "Which Android rooms hold the Teams Rooms Pro licence the feature needs (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which Android rooms hold the Teams Rooms Pro licence the feature needs (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-front-of-room-view-control-for-webinars-and-structured-meetings-in-teams-r","microsoft-teams-powerpoint-live-support-for-webinars-and-structured-meetings-on-teams-room","microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webinars-on"]
controls:
  - governs: "Which Android rooms hold the Teams Rooms Pro licence the feature needs"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Assign Microsoft Teams Rooms Pro to the room's resource account. Needs at least License Administrator or User Administrator."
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
    note: "On by default. Applies to organisers with the policy, not to rooms."
  - governs: "Per-room or tenant switch for joining webinars and structured meetings from Teams Rooms on Android"
    scope: "other"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-23T23:15:39"
changes:
  - date: "2026-12-10"
    note: "New briefing: Teams Rooms Pro licensing, the events policy that governs webinars, and the GCC High discrepancy between the roadmap and the Learn feature comparison."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 51 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 54 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 55 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 53
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "4c6445f08edc97524f5bd4d79cc95977"
---

## What's changing

Microsoft Teams Rooms on Android devices can join a Microsoft webinar or structured meeting and take part during the event. The roadmap item states that this is "Available for Teams Rooms Pro". Microsoft Learn has no page for this item, so what follows about its behaviour is the roadmap's description, set beside what the Teams Rooms pages already say about events.

The Teams Rooms feature comparison already lists "Teams event up to 1,000 attendees (webinar) (Presenter & Attendee)" as Available on Android in its Commercial and GCC tabs. The Teams Rooms release notes for Android record related changes: a May 2026 fix that restored webinar join, a June 2026 update in which the front-of-room display defaults to the attendee view when the room is a presenter in a webinar or structured meeting, and a November 2026 update adding PowerPoint Live and a private Event Group chat in webinars and structured meetings. The release notes mark those two November features as Teams Rooms Pro only. Microsoft has not stated whether joining as an attendee is on for every Pro room on arrival or depends on an app version.

The roadmap item's status is Rolling out, with a target of June CY2026, for General Availability on Android. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The GCC-High tab of the feature comparison lists the webinar attendee role as Not available on Android (the presenter role is Available), so the two sources disagree for GCC High at the time of writing (December 2026).

## Why it matters

For a service owner this is mainly a licensing and support question. A room on Teams Rooms Basic does not get the capability, so a room booked for a webinar may behave differently from the room next door. Expect support calls where rooms are mixed, and check licence assignment before telling users that rooms can attend webinars.

Microsoft has not stated what happens on arrival. No source says existing meetings change, and who can create and attend webinars is still decided by the events policy.

## Risk assessment

**Data exposure**
- The room shows the event on its front-of-room displays to whoever is in the room. That is the same exposure as any meeting the room joins; a webinar or structured meeting seen in a shared room is visible to everyone present, so organisers should invite rooms only to events suitable for that audience.

**Security & identity**
- Who may attend webinars created by an organiser is set by the events policy's **Who can attend events up to 1k attendees** setting.

**Autonomy & actions**
- No change: the feature acts only when someone in the room joins an event.

**Change & support**
- Rooms licensed with Teams Rooms Basic do not get the feature, according to the roadmap item. Mixed estates will see rooms that can and cannot take part in the same webinar.
- The GCC-High feature comparison lists the webinar attendee role as Not available on Android while the roadmap item lists GCC High and DoD; GCC High and DoD tenants should test before promising the capability.

## Cost and licensing

**Licence.** The roadmap item states the feature is "Available for Teams Rooms Pro". The [Microsoft Teams Rooms licenses](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) page says that if a feature isn't available for a license, it can't be used on Teams Rooms devices assigned that license, and that up to 25 Teams Rooms Basic licences can be assigned in an organisation, with further rooms needing Teams Rooms Pro. That page's feature tables have no row for webinars or structured meetings at the time of writing (December 2026).

**Meter.** None is documented for this feature at the time of writing.

**Indirect costs.** Admin time to check which Android rooms hold Pro (controls table, first row) and to brief users. A price for Teams Rooms Pro is not given on the licensing page.

## Scope

- **Devices:** Teams Rooms on Android, per the roadmap item.
- **Licence:** Teams Rooms Pro, per the roadmap item.
- **Events:** webinars and structured meetings, per the roadmap item. The roadmap does not define structured meetings.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD on the roadmap item; the Learn feature comparison lists the Android webinar attendee role as Not available in its GCC-High tab and has no DoD tab.
- **Configuration:** Microsoft Learn documents no setting specific to this feature at the time of writing (December 2026).
- **Release phase:** General Availability, status Rolling out, target June CY2026.

## Governance guidance

### Before rollout
- List the Android rooms that hold Microsoft Teams Rooms Pro and those on Teams Rooms Basic in the Microsoft 365 admin center under Billing > Licenses.
- Check the events policy assigned to webinar organisers (Teams admin center > Meetings > Events policies) to confirm who can create webinars.
- Confirm with a test webinar on an updated Android room, especially in GCC High or DoD, where the Learn feature comparison and the roadmap disagree.

### At rollout
- Tell webinar organisers and room users which rooms can attend webinars and structured meetings, and that Basic rooms are not included.
- Assign Teams Rooms Pro to resource accounts of rooms that need the capability, if budget allows.

### After rollout
- Track support calls from rooms that fail to join events and compare them with the room's licence.
- Watch the Teams Rooms release notes for Android for further webinar and structured meeting changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which Android rooms hold the Teams Rooms Pro licence the feature needs</strong><br><small>User</small><br><small class="controls__note">Assign Microsoft Teams Rooms Pro to the room's resource account. Needs at least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events with up to 1,000 attendees (webinars)</strong><br><small>User</small><br><small class="controls__note">On by default. Applies to organisers with the policy, not to rooms.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowWebinars Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Per-room or tenant switch for joining webinars and structured meetings from Teams Rooms on Android</strong><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no per-room or tenant switch for joining webinars and structured meetings from Teams Rooms on Android at the time of writing (December 2026); the Pro Management portal settings page says its full list of Android settings is "coming soon". The licence on the room's resource account is the deciding control. Assigning licences needs at least the License Administrator or User Administrator role. The events policy governs organisers, not rooms: turning **Events up to 1k attendees** off stops those organisers creating webinars, and stops any already scheduled from running. **Manage what attendees see** is an organiser option with no admin control, according to Plan for Teams meetings.

## Open questions

- Is attending webinars and structured meetings available on every Pro-licensed Android room once updated, or does it need a minimum Teams Rooms on Android app version? Watch the Teams Rooms release notes.
- Will the feature reach GCC High and DoD, given that the Learn feature comparison lists the Android webinar attendee role as Not available in GCC High? Watch the feature comparison page.
- What counts as a structured meeting for this feature? Watch the Teams Rooms documentation.
- Will a device setting to turn event join off for a room appear in the Pro Management portal or Teams admin center? Watch the Pro Management portal settings page.

<!-- rationale
risk: Low. Rooms already in use gain a way into events, and who can create and attend webinars stays under the Teams events policy organisers already have.
cost: Low. The roadmap item makes it available for Teams Rooms Pro; rooms already on Pro need nothing more, and rooms on Teams Rooms Basic would need a Pro licence to use it.
impact: Low. Noticed only by people who attend webinars or structured meetings from an Android meeting room; other meetings are not affected.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature acts only when someone in the room joins an event. | Found: Searched: "Teams Rooms" "Android" "webinars" "automatically". Read Android release notes, device comparison and portal settings; none states that event join must exclusively be initiated by someone physically in the room. | Fix: Remove 'No change: the feature acts only when someone in the room joins an event.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: feature comparison / availability: The Commercial device comparison lists webinar presenter and attendee roles as Available on Android. | Found: |  | Teams event up to 1,000 attendees (webinar) (Presenter & Attendee) | Available | Available | | Fix: Append: 'The Meetings and events feature and capacity comparison also lists Android support, but its footnote 3 still says only Teams Rooms on Windows with Pro are officially supported as presenters or attendees.' Cite https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison. | Source: https://learn.microsoft.com/microsoftteams/rooms/teams-devices-feature-comparison
- [supported, minor] controls[0].note; Governance controls; Governance guidance: At rollout / licensing: Assign the Teams Rooms licence to the room's resource account. | Found: Follow these steps to purchase a Teams Rooms Basic or Teams Rooms Pro license that you can assign to a resource account in a later step. | Fix: Add https://learn.microsoft.com/microsoftteams/rooms/create-resource-account to sources for assigning a Teams Rooms licence to the room resource account. | Source: https://learn.microsoft.com/microsoftteams/rooms/create-resource-account
- [supported, minor] controls[1].api; Governance controls table and prose / command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowWebinars Disabled prevents assigned organisers creating events with up to 1,000 attendees. | Found: To prevent organizers with this policy from creating events with up to 1,000 attendees, run the following command: Set-CsTeamsEventsPolicy -Identity <policy name> -AllowWebinars Disabled | Fix: Append to controls[1].note: 'The Set-CsTeamsEventsPolicy reference still labels this policy preview, although the events administration article documents its use without that qualification.' The reference is https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy. | Source: https://learn.microsoft.com/microsoftteams/set-up-events
- [supported, minor] Governance controls: prose after table / absence: Plan for Teams meetings lists no administrator control for Manage what attendees see. | Found: | [Manage what attendees see](https://support.microsoft.com/office/manage-what-attendees-see-in-teams-meetings-19bfd690-8122-49f4-bc04-c2c5f69b4e16) | No control | Can decide who to spotlight during a meeting. | | Fix: Replace the final sentence with 'Plan for Teams meetings lists no admin control for Manage what attendees see; Microsoft's meeting presentation guidance also documents enabling or enforcing it through a custom meeting template, which requires Teams Premium.' Cite https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience. | Source: https://learn.microsoft.com/microsoftteams/plan-meetings
- [unsupported, minor] rationale: impact / behaviour: Other meetings are not affected. | Found: Searched: "Teams Rooms" "Android" "webinars" "existing meetings". Read roadmap, Android release notes and device comparison; none states that this capability leaves all other meetings unaffected. | Fix: Remove '; other meetings are not affected' from the impact rationale.
-->
