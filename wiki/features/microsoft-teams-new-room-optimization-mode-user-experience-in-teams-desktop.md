---
title: "Microsoft Teams: room optimisation mode replaces shared display mode in Teams desktop"
slug: "microsoft-teams-new-room-optimization-mode-user-experience-in-teams-desktop"
roadmapId: 564912
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop replaces shared display mode with a room mode that picks room audio and video, shows the meeting on the room screen and turns on speaker attribution. Admins should set peripheral data and speaker attribution policies."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Teams and Surface Devices"]
targetDate: "August CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "add-on"
  notes: "Speaker recognition in BYOD rooms needs the room host to hold a Microsoft Teams Premium or Copilot licence. Microsoft's support article names no licence for the rest of meeting room mode. Associating peripherals to rooms in the Pro Management portal needs at least one Pro, Premium or Teams Shared Space (formerly Teams Shared Device) licence."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["teams","byod-rooms","pro-management-portal","speaker-attribution","voice-and-face-recognition","teams-premium","telemetry","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 564912"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=564912"
    kind: "roadmap"
  - title: "Use meeting room mode in Microsoft Teams"
    url: "https://support.microsoft.com/office/use-shared-display-mode-in-meeting-rooms-a59c6886-9028-44da-a3cc-5563be40a214"
    kind: "docs"
  - title: "Bring Your Own Device Rooms in Teams Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    kind: "learn"
  - title: "Setting up Bookable Desks in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    kind: "learn"
  - title: "Manage voice recognition for Intelligent Speaker"
    url: "https://learn.microsoft.com/microsoftteams/rooms/voice-recognition"
    kind: "learn"
  - title: "Set-CsTeamsAIPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy?view=teams-ps"
    kind: "learn"
  - title: "Grant-CsTeamsAIPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsaipolicy?view=teams-ps"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Microsoft Teams add-on licenses"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing"
    kind: "learn"
  - title: "Microsoft Teams Premium - Overview for admins"
    url: "https://learn.microsoft.com/microsoftteams/enhanced-teams-experience"
    kind: "learn"
videos: []
related: ["microsoft-teams-teams-shared-display-mode-and-peripheral-detection-available-for-dod-envir","microsoft-teams-teams-shared-display-mode-and-peripheral-detection-available-for-gcc-h-and","voice-and-face-recognition","teams-premium"]
controls:
  - governs: "Whether the Teams client sends peripheral data that automatically activates BYOD room experiences"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsBYODAndDesksPolicy -Identity <policy name> -DeviceDataCollection Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    note: "Disabling also stops BYOD and desk reports for those users."
  - governs: "Which users, groups or the whole tenant a BYOD and desks policy applies to"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CSTeamsBYODAndDesksPolicy -PolicyName <policy name> -Identity <user>"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    note: "The page also shows -Group and -Global forms. It says the policy is off by default in government clouds."
  - governs: "Whether speaker attribution runs in BYOD rooms"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity <policy name> -SpeakerAttributionForBYOD Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy?view=teams-ps"
    note: "Values Enabled or Disabled; default Enabled."
  - governs: "Which users or groups get a custom Teams AI policy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsAIPolicy -PolicyName <policy name> -Identity <user>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsaipolicy?view=teams-ps"
    note: "The reference also gives -Group with -Rank, and -Global for the tenant."
  - governs: "Whether users can transcribe meetings, which speaker identification requires"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "On by default for new policies. Governs all meeting transcription, not only BYOD rooms."
  - governs: "Admin switch for meeting room mode itself"
    scope: "tenant"
    ui: null
    api: null
    note: "The BYOD rooms page ties automatic activation to DeviceDataCollection; the support article lets users turn the mode on from More > Settings > Optimize for room."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-12-08"
    note: "New briefing: room optimisation mode in Teams desktop, with the peripheral data, speaker attribution and transcription policies that govern it."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 62 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the default state to on (the mode activates automatically for recognised or admin-associated room peripherals), raised cost to medium for the add-on licence BYOD speaker recognition needs, set action to act-now, and gave the Teams Shared Space licence its current name."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 70 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 78
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4808e69bee19ce4de82e90f901d50dca"
---

## What's changing

Teams desktop gets a new room optimisation mode for meetings taken on a laptop in spaces such as focus or huddle rooms that have no Teams Rooms system. The roadmap item states that it replaces shared display mode, has a new location, and enables or disables room-specific features. Microsoft's support article calls it **meeting room mode**, and the in-meeting switch is **More > Settings > Optimize for room**.

The support article says that turning the mode on:

- makes the room's audio and video peripherals the active speaker, microphone and camera;
- opens a separate window for the external display, so only the meeting window goes to the room screen and controls and notes stay on the laptop;
- enables speaker attribution and identification "if the appropriate policies are enabled";
- disables voice isolation so people in the room other than the host can be heard;
- shows the room in the participants list, with in-room users listed under it.

The mode can start without the user choosing it. When a laptop is connected to a room's audio peripheral by USB, Teams suggests **Room Audio** on the pre-join screen if the peripheral is known to be in a shared space. It moves the user to Room Audio automatically if the peripheral is a device Microsoft knows is common in meeting rooms, or if an admin has associated it with a BYOD (bring your own device) room in the Teams Rooms Pro Management portal. Disconnecting the laptop ends the mode.

The roadmap item lists the change as Launched, General Availability, with a target of August CY2026, for the Worldwide cloud on Desktop and Teams and Surface Devices. Meeting room mode can activate automatically when a connected audio peripheral is recognised by Microsoft as common in meeting rooms, or has been associated with a BYOD room by an administrator; users can also activate it manually.

## Why it matters

The roadmap item presents this as the replacement for shared display mode, in a new place and covering more room features. The change to watch is attribution: once the mode is on, Teams can name the people speaking in the room in transcripts, using voice profiles stored in your tenant, and the Teams AI policy setting that governs this in BYOD rooms defaults to Enabled. Tenants that never decided on speaker attribution in BYOD rooms should decide now.

Automatic activation also depends on peripheral data the Teams client sends to Microsoft's cloud. Turning that data off for a group stops admin-associated rooms from activating the experience for those users. Meeting room mode can activate automatically when a connected audio peripheral is recognised by Microsoft as common in meeting rooms, or has been associated with a BYOD room by an administrator; users can also activate it manually. No source says the existing policies stop applying, so the policies you set for shared display mode and speaker attribution remain the levers.

## Risk assessment

**Data exposure**
- At the meeting pre-join screen the Teams client scans connected displays and USB audio and video peripherals and sends them to the cloud; Microsoft states no personally identifiable data is collected. Control: `DeviceDataCollection` in the Teams BYOD and desks policy.
- Only the meeting window is sent to the room screen; anything shown in it is visible to everyone in the room.

**Security & identity**
- Speaker recognition matches in-room voices against voice profiles stored in the organisation's tenant and puts names in the transcript. Control: `SpeakerAttributionForBYOD` in the Teams AI policy, Enabled by default, and the meeting policy's **Transcription** setting, which identification requires.

**Autonomy & actions**
- Teams switches the user to the room's audio peripheral without asking when the device is one Microsoft knows is common in meeting rooms, or one an admin associated with a room. Microsoft Learn documents no admin setting for the mode itself at the time of writing (December 2026).

**Change & support**
- The switch moves to **More > Settings > Optimize for room**, and the support article lists known issues: breakout rooms aren't supported in meeting room mode, and Together mode shows a blank room host view.
- Voice isolation is turned off in the mode, so expect questions about background noise from rooms.

## Cost and licensing

**Licence.** Microsoft's support article for meeting room mode names no licence for the mode. For speaker recognition in BYOD rooms, the [voice recognition page](https://learn.microsoft.com/microsoftteams/rooms/voice-recognition) says the room host, the person who connects their laptop to the speaker, should have a Teams Premium or Copilot licence.

**Portal.** Associating peripherals with rooms, which makes Teams switch users to Room Audio automatically, is done in the Pro Management portal; the [BYOD rooms page](https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device) says portal access needs at least one Pro, Premium or Teams Shared Space (formerly Teams Shared Device) licence.

**Meter.** No meter is documented for this feature.

**Indirect costs.** Admin time to set two PowerShell policies, and communication to people who use BYOD rooms.

## Scope

- **Users:** people using Teams desktop in rooms without a Teams Rooms system; speaker recognition needs the room host to hold Teams Premium or Copilot, and runs on the Teams desktop client on Windows or macOS.
- **Roles:** the policies are set with the MicrosoftTeams PowerShell module; peripheral association is done in the Pro Management portal.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists.
- **Platforms:** Desktop and Teams and Surface Devices, as the roadmap item lists.
- **Prerequisites for automatic activation by association:** the peripheral associated with a BYOD room, and peripheral data collection left on for the user.
- **Policy timing:** the voice recognition page says an assigned policy can take up to 48 hours to take effect.

## Governance guidance

### Before rollout
- Decide which users may send peripheral data, and assign a TeamsBYODAndDesks policy with `DeviceDataCollection` set to Disabled to any group that should not; this also stops automatic activation for those users.
- Decide whether speaker attribution should run in BYOD rooms, and set `SpeakerAttributionForBYOD` in the Teams AI policy for each group accordingly.
- Check the **Transcription** setting in the meeting policies room hosts use, since identification requires transcription.
- Tell BYOD room users that the switch is now **More > Settings > Optimize for room**, and that only the meeting window goes to the room screen.

### At rollout
- Test in one focus room with an associated peripheral: confirm Teams moves to **Room Audio**, the room screen shows the meeting window, and the room appears in the participants list.
- Brief organisers that breakout rooms aren't supported in meeting room mode.

### After rollout
- Allow up to 48 hours after assigning Teams AI policies before checking transcripts for attribution.
- Review help-desk reports about wrong audio devices or room noise, and adjust the BYOD and desks policy for affected groups.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Teams client sends peripheral data that automatically activates BYOD room experiences</strong><br><small>User</small><br><small class="controls__note">Disabling also stops BYOD and desk reports for those users.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsBYODAndDesksPolicy -Identity &lt;policy name&gt; -DeviceDataCollection Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users, groups or the whole tenant a BYOD and desks policy applies to</strong><br><small>User</small><br><small class="controls__note">The page also shows -Group and -Global forms. It says the policy is off by default in government clouds.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CSTeamsBYODAndDesksPolicy -PolicyName &lt;policy name&gt; -Identity &lt;user&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bookable-desks" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether speaker attribution runs in BYOD rooms</strong><br><small>User</small><br><small class="controls__note">Values Enabled or Disabled; default Enabled.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity &lt;policy name&gt; -SpeakerAttributionForBYOD Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups get a custom Teams AI policy</strong><br><small>User</small><br><small class="controls__note">The reference also gives -Group with -Rank, and -Global for the tenant.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsAIPolicy -PolicyName &lt;policy name&gt; -Identity &lt;user&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsaipolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which speaker identification requires</strong><br><small>User</small><br><small class="controls__note">On by default for new policies. Governs all meeting transcription, not only BYOD rooms.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for meeting room mode itself</strong><br><small>Tenant</small><br><small class="controls__note">The BYOD rooms page ties automatic activation to DeviceDataCollection; the support article lets users turn the mode on from More &gt; Settings &gt; Optimize for room.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both Teams policies are per-user and set in PowerShell; Microsoft Learn gives no Teams admin center path for `DeviceDataCollection` or `SpeakerAttributionForBYOD` at the time of writing (December 2026). The BYOD rooms page warns that disabling `DeviceDataCollection` stops BYOD and desk information flowing to the service and stops BYOD end-user experiences activating automatically, so it is a blunt control: it also ends room reports. Speaker identification needs `SpeakerAttributionForBYOD` Enabled, transcription allowed, and people enrolled with a voice profile; see /concepts/voice-and-face-recognition/.

## Open questions

- Will Microsoft add an admin setting that turns meeting room mode, or only its automatic activation, off without stopping peripheral data collection? Watch Message center and the BYOD rooms page.
- Does the automatic switch for devices Microsoft knows are common in meeting rooms still happen for users whose `DeviceDataCollection` is Disabled? The support article does not tie that case to the policy.
- The voice recognition page lists BYOD room requirements for speaker recognition, but also says "BYOD scenarios aren't supported for identification features" under hybrid deployments. Which applies to tenants with hybrid Exchange?
- Does the replacement change how existing shared display mode settings or user preferences carry over? The roadmap item does not say.

<!-- rationale
risk: Medium. The mode can turn on speaker attribution in BYOD rooms, where the Teams AI policy setting is Enabled by default, and relies on peripheral data the Teams client sends; both have PowerShell policy controls.
cost: Medium. BYOD speaker recognition requires the room host to hold Teams Premium or Copilot; hosts without either entitlement need an add-on licence. Policy configuration and user communication also take admin time.
impact: Medium. People who take meetings from their laptop in focus or huddle rooms without a Teams Rooms system notice it: their audio device, room screen output and attribution change.
-->
