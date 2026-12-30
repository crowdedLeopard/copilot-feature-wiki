---
title: "Microsoft Teams Rooms on Android: show HDMI content on both room displays outside meetings"
slug: "microsoft-teams-show-your-shared-content-on-both-room-displays"
roadmapId: 582052
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Android with two displays will be able to show HDMI-shared content on both screens, even outside a Teams meeting. The roadmap targets February CY2027; no setting for this feature is documented yet, but check your dual display profiles."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's licence page lists Dual screen support under Teams Rooms Pro, not Teams Rooms Basic, and says a feature not available for a licence can't be used on devices assigned that licence. A licence statement specific to this feature is not yet published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","teams-rooms","dual-display"]
sources:
  - title: "Microsoft 365 Roadmap 582052"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582052"
    kind: "roadmap"
  - title: "Teams Rooms (Windows and Android) home screen and admin controls"
    url: "https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Meeting room guidance for Teams"
    url: "https://learn.microsoft.com/microsoftteams/rooms/room-planning-guidance"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Settings available for remote management in Teams Rooms Pro management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "Manage Microsoft Teams Room Systems"
    url: "https://learn.microsoft.com/training/modules/configure-deploy-manage-teams-devices/3-manage-microsoft-teams-room-systems"
    kind: "learn"
  - title: "teamworkDeviceConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkdeviceconfiguration?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-teams-digital-signage-in-teams-rooms-on-android","microsoft-teams-front-of-room-view-control-for-town-hall-in-teams-rooms-on-android-500378","microsoft-teams-coordinated-meetings-support-on-teams-rooms-on-android","microsoft-teams-multiple-screen-shares-in-teams-rooms-on-windows"]
controls:
  - governs: "Whether a Teams Rooms on Android device runs in dual display mode"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Devices > Teams Rooms on Android > Configuration profiles > General > Dual display mode"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/room-planning-guidance"
    api: null
    note: "Prerequisite for any dual display behaviour; release notes say it is disabled by default and set per configuration profile. It is not documented as the setting for showing HDMI content on both displays."
  - governs: "Whether HDMI content is automatically shared onto the front-of-room display on a Teams Rooms on Android device"
    scope: "other"
    ui:
      surface: "Teams Rooms on Android device"
      path: "Teams Admin Settings > Meeting > Automatically share to the room display"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh"
    api: null
    note: "Existing on-device setting; turning it off also disables automatic sharing into a Teams meeting. Not documented as governing two-screen display."
  - governs: "Whether HDMI content is shown on both displays in Teams Rooms on Android"
    scope: "other"
    ui: null
    api: null
    note: "The roadmap says admins will have settings; Learn documents none for Android at the time of writing (December 2026)."
confidence: "medium"
created: "2026-11-25"
updated: "2026-12-12"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-11-25"
    note: "First briefing for roadmap item 582052: HDMI content on both displays in Teams Rooms on Android; no Android setting is documented yet."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected after verification: full Teams admin center path to Dual display mode, HDMI wording, touch-console prerequisite, and the role and control-scope statements."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Corrected after verification: reworded the Dual display mode note, narrowed the impact rationale to the roadmap's description, and removed the licence-check step that had no matching control row."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-09"
    note: "Target moved from January to February CY2027; added today's Android HDMI behaviour (extended display only), the on-device automatic sharing setting, and dual screen support as a Teams Rooms Pro feature."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected after verification: the summary now says no setting for this feature is documented yet, rather than that no setting exists."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 53 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected after verification: the after-rollout step and first open question now say, per the Android release notes, that new Teams Rooms on Android settings are managed only in the Teams Rooms Pro management portal."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
version: 6
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 55
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "b381aedb6575601bf12276cd60884549"
---

## What's changing

Microsoft plans to let Teams Rooms on Android rooms with two front-of-room displays show content shared through an HDMI connection on both screens at once, even when the room is not in a Teams meeting. The roadmap item says people can start or stop showing the content on both screens from the room controls, and that admins can use settings to manage how this works in their rooms.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Learn does describe today's behaviour. Its Teams Rooms home screen page says that by default a connected HDMI device is shared automatically, and that on Teams Rooms on Android devices with a dual screen deployment, HDMI content is only shared onto the extended front-of-room display. The same page says Teams Rooms on Windows devices with dual screens share HDMI content onto both front-of-room displays by default.

The roadmap record gives the status as In development, with a target date of February CY2027, for Worldwide (Standard Multi-Tenant), the Android platform and the General Availability release phase. The roadmap lists no preview date, and Microsoft has not stated whether the feature is on or off when it arrives.

## Why it matters

This is a presentation change for rooms, so the effect falls on presenters and on whoever supports the rooms. It closes a gap between the two Teams Rooms platforms: Android dual display rooms show HDMI content on one screen today, where Windows rooms already use both. Microsoft has not stated what happens on arrival, so plan to test one room rather than assume the feature is on or off.

The practical exposure is configuration drift. Microsoft's release notes say dual display mode must be enabled in the configuration profile, is disabled by default, and can be switched off in existing dual display rooms by a profile designed for single-display devices. A room that falls back to single display mode is a room where a two-screen feature has nothing to work with.

## Risk assessment

**Data exposure**
- The roadmap describes shared content appearing on both of the room's own displays. It does not mention content leaving the room or being shared into a meeting, so treat anything beyond the two displays as something to confirm.
- Content on two screens is visible to more of the room. Presenters showing sensitive material should expect a wider in-room audience than one screen gives.

**Security & identity**
- No change is described: the roadmap item mentions no sign-in, permission or identity change for the room account.

**Autonomy & actions**
- No autonomous behaviour is described. The roadmap says people start and stop the two-screen display from the room controls.

**Change & support**
- Dual display mode is off unless the configuration profile enables it, so a rooms profile built for single displays can switch it off in dual display rooms. Keep a separate profile for dual display rooms.
- Learn says a touch console is required for dual display configurations and that dual display mode without one is not supported nor certified.
- Microsoft Learn documents no Teams Rooms on Android setting for this feature at the time of writing (December 2026), so the settings the roadmap mentions cannot yet be planned against.

## Cost and licensing

Each room needs a Teams Rooms licence. Microsoft's [Microsoft Teams Rooms licenses](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) page names Teams Rooms Basic and Teams Rooms Pro, and says a Teams Rooms system can be a Teams Rooms on Android device and touch console. Its feature comparison lists Dual screen support under Teams Rooms Pro and not under Teams Rooms Basic, and it says that if a feature isn't available for a licence, that feature can't be used on devices assigned that licence. This feature is described for rooms with dual displays, so those rooms need Teams Rooms Pro for dual screen support. Teams Rooms Basic includes content sharing.

A licence statement, price or meter specific to showing HDMI content on both displays is not yet published, and the roadmap item names no licence. The indirect cost is admin time to review dual display configuration profiles, test a room and brief presenters.

## Scope

- **Devices:** Microsoft Teams Rooms on Android with dual displays, per the roadmap. Learn says a touch console is required for dual display configurations.
- **Licences:** dual screen support is listed under Teams Rooms Pro on Microsoft's licence page.
- **Content:** content shared through an HDMI connection, including outside a Teams meeting, per the roadmap description.
- **Roles:** managing Teams Rooms devices in the Teams admin center needs Global Administrator, Teams Administrator or Teams Device Administrator.
- **Clouds and platform:** the roadmap lists Worldwide (Standard Multi-Tenant) and Android. No other cloud is listed on the roadmap item.
- **Rollout:** In development, targeted for February CY2027. Rollout mechanics, app version and the name of the admin setting are not yet published.

## Governance guidance

### Before rollout
- Identify Teams Rooms on Android rooms with two front-of-room displays, and confirm each room's configuration profile has Dual display mode on in the Teams admin center.
- Keep a separate configuration profile for dual display rooms, as the release notes advise, so a single-display profile cannot switch dual display mode off.
- Record which dual display rooms have Automatically share to the room display turned off in the device's Teams Admin Settings, so testers know how HDMI content behaves in each room today.

### At rollout
- Watch Message center and the roadmap item for the February CY2027 target and for the names of the admin settings the roadmap mentions.
- Test one dual display room by connecting a laptop over HDMI outside a meeting, then starting and stopping the two-screen display from the room controls.
- Tell presenters in dual display rooms that HDMI content may appear on both screens.

### After rollout
- Re-check that Dual display mode is still on after any configuration profile change.
- Check the Teams Android Devices tab of the Pro Management portal settings page and the Teams Rooms release notes for the new setting, and configure it in the Teams Rooms Pro management portal once it is documented.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Teams Rooms on Android device runs in dual display mode</strong><br><small class="controls__note">Prerequisite for any dual display behaviour; release notes say it is disabled by default and set per configuration profile. It is not documented as the setting for showing HDMI content on both displays.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Devices › Teams Rooms on Android › Configuration profiles › General › Dual display mode <a href="https://learn.microsoft.com/microsoftteams/rooms/room-planning-guidance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether HDMI content is automatically shared onto the front-of-room display on a Teams Rooms on Android device</strong><br><small class="controls__note">Existing on-device setting; turning it off also disables automatic sharing into a Teams meeting. Not documented as governing two-screen display.</small></td><td data-label="Admin UI"><strong>Teams Rooms on Android device</strong><br>Teams Admin Settings › Meeting › Automatically share to the room display <a href="https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether HDMI content is shown on both displays in Teams Rooms on Android</strong><br><small class="controls__note">The roadmap says admins will have settings; Learn documents none for Android at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Dual display mode is a prerequisite rather than a control over this feature: it decides whether a Teams Rooms on Android device runs in dual display mode at all. The release notes say it is disabled by default and must be enabled in the configuration profile. The room guidance also gives an on-device route: Home screen > Settings > Teams admin settings > General > Turn on dual display mode. Managing devices in the Teams admin center needs the Global Administrator, Teams Administrator or Teams Device Administrator role.

Automatically share to the room display is an on-device setting that governs automatic HDMI sharing onto the front-of-room display today; Learn says the Teams Rooms Pro Management portal can also adjust it but does not give the path. It is not documented as a control over showing content on both displays.

The settings the roadmap says admins will get are not yet documented. The Teams Android Devices tab of the Pro Management portal settings page says the full settings list documentation is coming soon. An Allow content duplication setting, which shows content on both screens in dual screen mode when out of meeting, appears on the Teams Rooms on Windows tab of that page, so do not treat it as a control for Android rooms.

## Open questions

- What is the name of the Teams Rooms on Android setting for showing HDMI content on both displays? Watch the Teams Rooms release notes and the Pro Management portal settings page. The Android June 2026 release notes say management of settings for that release and future releases is available only in the Teams Rooms Pro management portal.
- Is two-screen display on or off when the feature arrives, and is it the room's default for every HDMI share or a choice each presenter makes? The roadmap item does not say.
- Does turning off Automatically share to the room display on the device also stop content appearing on both screens? Watch the Teams Rooms home screen and admin controls page.
- Will Microsoft publish a licence statement for this feature beyond dual screen support being a Teams Rooms Pro feature? Watch the Microsoft Teams Rooms licenses page.

<!-- rationale
risk: Low. The roadmap describes content appearing on the room's own two displays, started and stopped from the room controls; it names no new data access, identity change or default that alters existing rooms.
cost: Low. Microsoft lists dual screen support as a Teams Rooms Pro feature, so the rooms in scope already need that licence; no feature-specific charge is published, and the known cost is admin time to check profiles and brief presenters.
impact: Low. The change concerns HDMI presentations in Teams Rooms on Android rooms with two displays; the roadmap describes making presentations easier to see from anywhere in the room.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters / behaviour: The home screen page says Windows dual-screen rooms share HDMI content onto both front-of-room displays by default. | Found: If dual screens are connected to your **Teams Rooms on Windows** device, by default, HDMI content is shared onto both front-of-room displays. | Fix: After the Windows-default sentence add: 'However, the Windows tab of https://learn.microsoft.com/microsoftteams/rooms/device-settings-available lists Allow content duplication as disabled by default for showing content on both screens outside a meeting; Microsoft's pages therefore differ on that default.' | Source: https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh
-->
