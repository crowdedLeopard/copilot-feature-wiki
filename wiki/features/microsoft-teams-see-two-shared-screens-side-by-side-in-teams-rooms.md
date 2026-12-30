---
title: "Microsoft Teams Rooms on Android: view two shared screens side by side in meetings"
slug: "microsoft-teams-see-two-shared-screens-side-by-side-in-teams-rooms"
roadmapId: 582103
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans to let Teams Rooms on Android show up to two shared screens side by side, targeted for February CY2027 and available with Teams Rooms Pro. No admin setting is documented yet; brief room users and the service desk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The roadmap item states the feature is available with Teams Rooms Pro. Microsoft's Teams Rooms licences page says a feature not available for a licence can't be used on devices assigned that licence. No separate price for this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-rooms","teams","screen-sharing","dual-display","meeting-policy","pro-management-portal"]
sources:
  - title: "Microsoft 365 Roadmap 582103"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582103"
    kind: "roadmap"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Settings available for remote management in Teams Rooms Pro management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "teamworkDisplayConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkdisplayconfiguration?view=graph-rest-beta"
    kind: "learn"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 579184: Microsoft Teams: Multiple screen shares in Teams Rooms on Windows"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579184"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap 80239"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=80239"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-multiple-screen-shares-in-teams-rooms-on-windows","microsoft-teams-two-presenters-can-share-their-screens-or-windows-simultaneously-in-meetin","microsoft-teams-show-your-shared-content-on-both-room-displays","meeting-policy"]
controls:
  - governs: "Room or tenant switch for showing two screen shares side by side on Teams Rooms on Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026); the Pro Management portal's Android settings list is marked as coming soon."
  - governs: "Whether Multiple Screenshare meeting options are available to organisers"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMultipleScreenshare $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Default True. The reference says the feature has not been fully released, so the setting has no effect, and does not mention Teams Rooms."
  - governs: "Whether a user can share a desktop or window in meetings (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy for presenters; it decides whether they can share at all, not how a room lays out two shares."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-12-02"
    note: "New briefing: planned side-by-side view of two shared screens on Teams Rooms on Android with a Pro licence, with the related meeting policy settings."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the Change & support risk: removed the unsupported claim that a phased rollout by room cannot be planned; it now says only that no feature-specific room or tenant setting is documented."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Target moved from January to February CY2027 in line with the roadmap record; added the roadmap items for the Windows version (579184) and for two presenters sharing at once (80239) as sources."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "ad65a4860d0e7f6c40ba5fc50d9c7695"
---

## What's changing

Microsoft plans to let Teams Rooms on Android show up to two shared screens side by side in a meeting, so a second presenter does not have to take over the first presenter's share. The roadmap item states that people in the room can switch to an expanded view to focus on one screen, see who is presenting each screen, and get layouts optimised for rooms with one or two displays. It states the feature is available with Teams Rooms Pro.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The [Teams Rooms release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note) list no such entry for Teams Rooms on Android at the time of writing (December 2026), and Microsoft has not stated whether the layouts appear automatically on Pro-licensed rooms or need a setting.

The roadmap item is **In development**, with a General Availability target of **February CY2027**, for the Worldwide (Standard Multi-Tenant) cloud and the Android platform. The same capability for Teams Rooms on Windows has its own briefing at [/features/microsoft-teams-multiple-screen-shares-in-teams-rooms-on-windows/](/features/microsoft-teams-multiple-screen-shares-in-teams-rooms-on-windows/), and the meeting-side change that lets two presenters share at once is at [/features/microsoft-teams-two-presenters-can-share-their-screens-or-windows-simultaneously-in-meetin/](/features/microsoft-teams-two-presenters-can-share-their-screens-or-windows-simultaneously-in-meetin/).

## Why it matters

For room service owners, this changes what people see on front-of-room displays when two people share. Because the roadmap ties it to Teams Rooms Pro, an Android estate that mixes Pro and Basic rooms should expect different behaviour from room to room. The roadmap also says layouts differ for one and two displays, and on Teams Rooms on Android dual display mode is off by default and has to be enabled in the device's configuration, so a two-screen room set up as single-display may not show the two-display layout.

Microsoft has not stated what happens on arrival. With a target about two months away, plan as though Pro rooms may start showing two shares once the Teams Rooms on Android app update lands, and have a short note for room users and the service desk ready before February CY2027.

## Risk assessment

**Data exposure**
- Two shares can be on the room displays at once, so more meeting content is visible to people in the room at the same time. The content is what presenters chose to share; whether a user can share a screen at all is set by the meeting policy's **Screen sharing mode** (row 3).

**Security & identity**
- No change described: the roadmap names no new sign-in, permission or account for the room.

**Autonomy & actions**
- The roadmap describes displaying shared screens and switching views; it names no autonomous actions.

**Change & support**
- Room users meet new layouts and a view switch, and Pro and Basic rooms may behave differently when two people share. Expect service desk questions about why one room shows both shares and another does not.
- Microsoft Learn documents no room-level or tenant-level setting for this feature at the time of writing (row 1).

## Cost and licensing

- **Licence.** The roadmap item states the feature is available with Teams Rooms Pro. The [Microsoft Teams Rooms licenses](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) page counts a Teams Rooms on Android device and touch console as a Teams Rooms system, and says that if a feature isn't available for a licence, it can't be used on Teams Rooms devices assigned that licence; to use a feature, assign the licence in which it is available to that device.
- **Basic rooms.** The same page says up to 25 Teams Rooms Basic licences can be assigned, and rooms beyond that need Teams Rooms Pro. Rooms on Basic would need a Pro licence to get this feature, going by the roadmap.
- **Meter.** Microsoft documents no meter for this feature at the time of writing (December 2026).
- **Indirect costs.** Admin time to test layouts in single- and dual-display rooms, and to brief room users and the service desk.
- **Not yet published.** A price specific to this feature.

## Scope

- **Devices:** Teams Rooms on Android (the record lists the Android platform). The Windows version is a separate roadmap item.
- **Licence:** Teams Rooms Pro, per the roadmap item.
- **Displays:** the roadmap says layouts are optimised for rooms with one or two displays.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability, target February CY2027.
- **Rollout mechanics:** Not yet published, including the Teams Rooms on Android app version that will carry it.

## Governance guidance

### Before rollout
- List which Teams Rooms on Android devices are licensed Pro and which Basic, using the **License Type** column in the Rooms view of the Teams Rooms Pro Management portal.
- Decide whether any Basic rooms that often host meetings with two presenters justify a Pro licence, bearing in mind the 25-licence Basic limit.
- Prepare a short room-user note on the side-by-side and expanded views and how to tell who is presenting each screen.
- Brief the service desk that Pro and Basic rooms may show two shares differently.

### At rollout
- Check the Teams Rooms release notes for the Android app version that introduces the feature and any setting it adds.
- Test the side-by-side and expanded views in one single-display and one dual-display Pro room after the update arrives.

### After rollout
- Watch Message center for a notice on this item stating the default and any admin setting.
- Collect service desk tickets about room layouts and adjust the room-user note.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Room or tenant switch for showing two screen shares side by side on Teams Rooms on Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026); the Pro Management portal's Android settings list is marked as coming soon.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Multiple Screenshare meeting options are available to organisers</strong><br><small>User</small><br><small class="controls__note">Default True. The reference says the feature has not been fully released, so the setting has no effect, and does not mention Teams Rooms.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowMultipleScreenshare $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user can share a desktop or window in meetings (existing control)</strong><br><small>User</small><br><small class="controls__note">Per-user policy for presenters; it decides whether they can share at all, not how a room lays out two shares.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ScreenSharingMode Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no room or tenant switch for side-by-side screen shares on Teams Rooms on Android at the time of writing (December 2026). The Pro Management portal's settings page says the full settings list for Teams Android devices is coming soon, so recheck [Settings available for remote management](https://learn.microsoft.com/microsoftteams/rooms/device-settings-available) after release.
- The **AllowMultipleScreenshare** meeting policy parameter (row 2) controls Multiple Screenshare meeting options for organisers; its reference says the feature has not been fully released, so the setting has no effect, and it does not mention Teams Rooms.
- **Screen sharing mode** (row 3) is a per-user policy for presenters. It decides whether they can share at all, not how a room lays out two shares.
- On Teams Rooms on Android, **Dual display mode** must be explicitly enabled in the configuration profile and is disabled by default (see the [Teams Rooms release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note)). Whether a two-screen room gets the two-display layout for this feature is not yet documented.

## Open questions

- Will side-by-side shares appear automatically on Pro-licensed Teams Rooms on Android, or will a device setting or configuration profile option turn them on? Watch Message center and the Teams Rooms release notes.
- What does a Basic-licensed Android room show when two people share at once?
- Which Teams Rooms on Android app version will carry the feature, and do certified devices need a firmware update first?
- Will **AllowMultipleScreenshare** in the meeting policy decide whether rooms see two shares, once Multiple Screenshare is released? Watch the Set-CsTeamsMeetingPolicy reference.

<!-- rationale
risk: Low. The roadmap describes a new way for the room to display content that presenters already chose to share; it names no new data access, account or permission.
cost: Low. The roadmap says the feature is available with Teams Rooms Pro, so rooms already on Pro need nothing new; the known cost is admin and communication time, plus Pro licences for any Basic rooms you want to include.
impact: Medium. People meeting in Pro-licensed Teams Rooms on Android see new layouts and a view switch when two people share, and the service desk fields their questions.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout, first bullet; Governance controls / consistency: The licensing-inventory check in the governance checklist is represented in the controls table. | Found: Checklist: List which Teams Rooms on Android devices are licensed Pro and which Basic, using the License Type column. Table: room or tenant switch; Multiple Screenshare options; desktop/window sharing. There is no licensing-inventory row. | Fix: Replace the first Before rollout bullet with 'List the Teams Rooms on Android rooms to include in layout testing.' This removes the unmatched licensing-inventory instruction without adding a control row.
-->
