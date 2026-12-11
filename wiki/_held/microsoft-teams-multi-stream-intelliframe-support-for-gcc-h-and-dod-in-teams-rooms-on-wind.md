---
title: "Microsoft Teams Rooms on Windows: multi-stream IntelliFrame for GCC High and DoD"
slug: "microsoft-teams-multi-stream-intelliframe-support-for-gcc-h-and-dod-in-teams-rooms-on-wind"
roadmapId: 560052
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "GCC High and DoD Teams Rooms on Windows with a Pro licence and a supported intelligent camera can send a separate video feed of each person in the room. Admins choose cameras and decide on face recognition and signage."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High","DoD"]
platforms: ["Teams and Surface Devices"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included with Microsoft Teams Rooms Pro, which the feature page lists as a prerequisite; Teams Rooms Basic doesn't support IntelliFrame. The Teams Rooms licences page lists GCC-High and DoD in Teams Rooms Pro's segment availability."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["teams-rooms","intelliframe","voice-and-face-recognition","pro-management-portal","privacy","licensing","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 560052"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560052"
    kind: "roadmap"
  - title: "What is Microsoft Multi-Stream IntelliFrame and Intelligent Camera?"
    url: "https://learn.microsoft.com/microsoftteams/devices/multistream-intelliframe"
    kind: "learn"
  - title: "Enable People Recognition on Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Managing settings for Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    kind: "learn"
  - title: "Device settings available for remote management"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "Teams Rooms and Copilot overview"
    url: "https://learn.microsoft.com/microsoftteams/rooms/copilot-admin-mtr"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Configuring multiple camera view in Microsoft Teams Rooms on Windows"
    url: "https://learn.microsoft.com/microsoftteams/rooms/multicamera-view"
    kind: "learn"
videos: []
related: ["microsoft-teams-intelliframe-people-labels-in-teams-rooms-on-windows","voice-and-face-recognition","microsoft-teams-enhanced-intelliframe-with-ai-data-channel-for-intelligent-cameras","microsoft-teams-camera-view-switching-in-multi-camera-teams-rooms-on-windows","meeting-policy"]
controls:
  - governs: "Which camera a room uses, which must be a supported intelligent camera for multi-stream IntelliFrame"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > device > Settings > Peripherals > Default Camera"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    api: null
    note: "Per room only; the reference says Default Camera is not available for bulk setting changes. Needs Rooms Management permissions in the portal."
  - governs: "Whether a room identifies enrolled people by face and names them on video"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > Settings > Recognition > Configure with device settings > Face Recognition"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    api: null
    note: "Learn lists Face Recognition as Off by default and recommends device settings over the meeting policy. Can also be set on the room console."
  - governs: "Whether rooms identify people on video, set through the Teams meeting policy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <PolicyName> -roomPeopleNameUserOverride Off"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    note: "Values Off or On. Learn says meeting policy-based configuration will be retired in the future."
  - governs: "Whether users may enrol voice and face profiles used for name labels"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity Global -EnrollVoice Disabled -EnrollFace Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/copilot-admin-mtr"
    note: "Learn says enrolment is enabled for all users by default and there isn't a way to set it in Teams admin center. Grant-CsTeamsAIPolicy assigns a custom policy."
  - governs: "Remote switch for multi-stream IntelliFrame in a room"
    scope: "other"
    ui: null
    api: null
    note: "The portal's Peripherals settings list Enable Cloud intelliframe, which is for Cloud IntelliFrame. An on-device IntelliFrame toggle is mentioned on the multiple camera view page."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-06-01T23:15:29"
changes:
  - date: "2026-12-11"
    note: "New briefing: multi-stream IntelliFrame for GCC High and DoD Teams Rooms on Windows, with Pro licensing, supported cameras and the recognition and enrolment controls."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 62
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "4bf16bc751691b6580f14f7e254cddcc"
---

## What's changing

Microsoft Teams Rooms on Windows in the GCC High and DoD clouds can now use multi-stream IntelliFrame, which, in the roadmap item's words, sends separate video feeds of each in-room participant to improve hybrid meeting visibility and inclusivity. The roadmap item says it requires a compatible intelligent camera and is available with Teams Rooms Pro.

Microsoft Learn describes multi-stream IntelliFrame certified devices as including an AI camera that can produce multiple video streams and track the active speaker. The multiple streams also let the Teams service match a person on video to their enrolled face profile and show a name label below their video, once people recognition is enabled. The [feature page](https://learn.microsoft.com/microsoftteams/devices/multistream-intelliframe) lists the supported devices as Jabra Panacast 50, Lenovo ThnkSmart Bar 180 (as the page spells it), Yealink SmartVision 40, Yealink SmartVision 60 and Yealink MVC S90 Bundle, and says more cameras may be certified over time. The Teams Rooms release notes say end users can switch IntelliFrame on or off using the Stage roster.

Microsoft has not stated whether the IntelliFrame view starts automatically in a room once a supported camera is connected and selected. Multi-stream IntelliFrame is not the same as Cloud IntelliFrame, which the release notes describe as making non-AI cameras smarter and which has its own settings.

The roadmap item lists the feature as Launched, in General Availability, with a target of May CY2026, for GCC High and DoD on Teams and Surface Devices.

## Why it matters

In rooms that have a supported camera and a Pro licence, this changes how in-room people appear to remote attendees: each person in a frame of their own instead of one room view and, where face recognition is turned on, with their name under their video. In a GCC High or DoD tenant that brings a biometric feature into meeting rooms, so it is a privacy and communications decision as much as a room-technology one. Learn makes the organisation responsible for complying with local laws on notice, consent and data retention when it installs an AI intelligent camera and uses face enrolment and people recognition, and asks for signage outside each such room.

Microsoft has not stated what happens on arrival in a room that already has a supported camera, and no source says existing room behaviour changes. Name labels need more than the camera: the feature page says people recognition must be configured in the Teams Rooms device settings or through the meeting policy, and Learn lists Face Recognition as Off by default in the device settings. Expect the real decisions to fall at camera purchase and room set-up.

## Risk assessment

**Data exposure**
- The roadmap item says each in-room participant is sent as a separate video feed, so remote attendees see individuals close up instead of a wide room view.
- The feature page advises adjusting the camera's own (OEM) settings to ignore displays or set tracking zones in rooms with glass walls. Check this before a glass-walled room goes live.

**Security & identity**
- Name labels come from enrolled face profiles. Learn's Teams Rooms and Copilot overview says voice and face enrolment is enabled for all users by default and is turned off with `Set-CsTeamsAIPolicy`; that page says there isn't a way to set it in Teams admin center.
- Recognising people in the room is a separate switch: Face Recognition in the room's device settings (Off by default) or `roomPeopleNameUserOverride` in the meeting policy, which Learn says will be retired.
- The feature page says identification only works for face-enrolled users who are on the meeting invite, and that ad hoc or 1:1 meetings without an Outlook appointment won't have face identifications.

**Autonomy & actions**
- No new actions: the roadmap item and the feature page describe video framing and name labels only.

**Change & support**
- The feature page lists known issues: the name label is missing when the room is in active speaker view, room participants intermittently fail to be added to the roster (stop and start the camera, or restart the device), and switching views or labels takes five to seven seconds.
- For people identification, the Outlook invite supports a total of 64 users, including up to 12 concurrent users in the room for name labels.

## Cost and licensing

**Licence.** The [feature page](https://learn.microsoft.com/microsoftteams/devices/multistream-intelliframe) lists a Microsoft Teams Rooms Pro licence as a prerequisite and says a Pro licence is required to enable IntelliFrame and people recognition on Teams Rooms. It says Teams Rooms Basic doesn't support IntelliFrame or people recognition, and that a room on Basic shows only active speaker and panoramic views. The roadmap item says the feature is available with Teams Rooms Pro. The [Microsoft Teams Rooms licenses](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) page lists GCC, GCC-High and DoD in Teams Rooms Pro's segment availability.

**Hardware.** Each room needs one of the supported intelligent cameras on the feature page, which tells administrators to check with the camera manufacturer for details.

**Meter.** The feature page lists the Pro licence and a supported device as prerequisites and names no meter or other charge for the feature.

**Indirect costs.** Time to fit and set up cameras room by room, signage outside each room with an intelligent camera (which the feature page asks for), and communication to staff about face enrolment.

## Scope

- **Clouds:** GCC High and DoD, as the roadmap item lists them.
- **Devices:** Microsoft Teams Rooms on Windows with a Teams Rooms Pro licence and a supported intelligent camera. Learn's people recognition page lists face recognition as not supported on Teams Rooms on Android.
- **People:** everyone in an equipped room appears in their own frame; only face-enrolled users on the meeting invite are named.
- **Roles:** changing device settings in the Teams Rooms Pro Management portal needs the portal's role-based access control permissions for Rooms Management. Enrolment policy is set with Teams PowerShell.
- **Prerequisites:** the feature page lists the device, the Pro licence and an end-user policy that allows voice and face enrolment. It says users must enrol their voice before they can enrol their face.
- **Status:** Launched, General Availability, target May CY2026 (roadmap).

## Governance guidance

### Before rollout
- List the GCC High and DoD rooms that have one of the supported cameras, and check each room's License Type in the Teams Rooms Pro Management portal's Rooms view.
- Decide with privacy and legal colleagues whether rooms will identify people by face, since Learn puts local notice, consent and retention obligations on the organisation.
- Decide whether users may enrol face profiles and, if not, set `Set-CsTeamsAIPolicy` before cameras go in; Learn says enrolment is enabled for all users by default.
- Prepare signage for every room that will have an intelligent camera, as the feature page asks.

### At rollout
- Select the supported camera as Default Camera for each room in the Pro Management portal.
- Set Face Recognition per room on the portal's Recognition tab, which Learn recommends over the meeting policy.
- Adjust the camera's OEM settings to ignore displays or set tracking zones in rooms with glass walls.

### After rollout
- Tell room users they can switch IntelliFrame off from the Stage roster, and that they are named only in scheduled meetings they are invited to.
- Check the Settings Job History under each room's Activity tab to confirm camera and recognition changes were applied.
- Watch for rooms where participants fail to appear in the roster, and stop and start the camera or restart the device as the feature page advises.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which camera a room uses, which must be a supported intelligent camera for multi-stream IntelliFrame</strong><br><small class="controls__note">Per room only; the reference says Default Camera is not available for bulk setting changes. Needs Rooms Management permissions in the portal.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › device › Settings › Peripherals › Default Camera <a href="https://learn.microsoft.com/microsoftteams/rooms/device-settings-available" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a room identifies enrolled people by face and names them on video</strong><br><small class="controls__note">Learn lists Face Recognition as Off by default and recommends device settings over the meeting policy. Can also be set on the room console.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › Settings › Recognition › Configure with device settings › Face Recognition <a href="https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether rooms identify people on video, set through the Teams meeting policy</strong><br><small>User</small><br><small class="controls__note">Values Off or On. Learn says meeting policy-based configuration will be retired in the future.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;PolicyName&gt; -roomPeopleNameUserOverride Off</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users may enrol voice and face profiles used for name labels</strong><br><small>User</small><br><small class="controls__note">Learn says enrolment is enabled for all users by default and there isn't a way to set it in Teams admin center. Grant-CsTeamsAIPolicy assigns a custom policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity Global -EnrollVoice Disabled -EnrollFace Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/copilot-admin-mtr" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Remote switch for multi-stream IntelliFrame in a room</strong><br><small class="controls__note">The portal's Peripherals settings list Enable Cloud intelliframe, which is for Cloud IntelliFrame. An on-device IntelliFrame toggle is mentioned on the multiple camera view page.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Changing settings in the Teams Rooms Pro Management portal needs the portal's role-based access control permissions for Rooms Management. Changes run as jobs: **Apply Now** restarts the device as soon as possible, and **Schedule Later** waits for the nightly maintenance window. Settings management is available only for signed-in devices.

Face recognition in a room has two routes: the device settings, which Learn recommends, and the meeting policy's `roomPeopleNameUserOverride`, which Learn says will be retired. Enrolment is a third, separate control (`CsTeamsAIPolicy`) that applies to users, not rooms.

Microsoft Learn documents no Pro Management portal setting or API that switches multi-stream IntelliFrame on or off for a room at the time of writing (December 2026). The portal's list of remotely managed Peripherals settings includes **Enable Cloud intelliframe**, which governs Cloud IntelliFrame. The multiple camera view page mentions an **IntelliFrame** toggle in the on-device admin settings that is disabled when **Multiple camera view** is enabled, without describing it further. In the room, users can switch IntelliFrame on or off from the Stage roster.

## Open questions

- Does the IntelliFrame view start automatically once a supported camera is selected in a GCC High or DoD room, and will the Pro Management portal get a setting to switch it per room? Watch the [feature page](https://learn.microsoft.com/microsoftteams/devices/multistream-intelliframe).
- Are all five cameras on the supported list available for GCC High and DoD rooms? Check with the manufacturer and watch the feature page.
- Do face-recognition name labels work in GCC High and DoD with this release, or only the separate video feeds the roadmap item describes? Watch Message center and the Teams Rooms release notes.
- When will meeting-policy configuration of room recognition (`roomPeopleNameUserOverride`) be retired? Watch the people recognition page.

<!-- rationale
risk: Medium. Each person in the room is framed separately, and with face recognition switched on they are named from biometric profiles; Learn makes the organisation responsible for notice, consent and signage, and the recognition settings cover it.
cost: Medium. Each room needs a Teams Rooms Pro licence and one of the supported intelligent cameras; Learn says a room on Teams Rooms Basic shows only active speaker and panoramic views.
impact: Medium. Noticed by people meeting in rooms fitted with a supported camera and by remote attendees who see them, not by the whole organisation.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary; Why it matters; Scope; controls[1..3]; Governance guidance; Open questions; rationale: risk / applicability: GCC High and DoD administrators can enable biometric name labels for this release by allowing enrollment and configuring recognition. | Found: Are voice and face enrollments available in GCCH and DOD? No, voice and face enrollments are currently available only up to GCC and aren't available in GCCH or DOD environments. | Fix: State: 'The roadmap confirms separate video feeds in GCC High and DoD. Microsoft's voice and face enrollment documentation says enrollment is unavailable in GCCH and DoD, so this release must not be presented as enabling biometric name labels there.' Cite https://learn.microsoft.com/microsoftteams/rooms/voice-and-face-recognition. Remove the summary's face-recognition choice and the GCC High/DoD instructions to configure enrollment or Face Recognition. Label controls[1], controls[2] and controls[3] as general Teams Rooms recognition controls, not confirmed controls for biometric recognition in this release. Qualify the general name-label descriptions and risk rationale with the documented cloud restriction. Replace the open question about whether name labels work with that restriction. | Source: https://learn.microsoft.com/microsoftteams/rooms/voice-and-face-recognition
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing; rationale: cost / licensing: The feature page says a Basic-licensed camera shows only active speaker and panoramic views. | Found: If you have Teams Rooms Basic license, the camera shows only active speaker and panoramic views. | Fix: Keep this attributed to the feature page, but append: 'The Teams Rooms licence comparison table, however, lists Panoramic room view only under Pro.' That conflicting table is at https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing. | Source: https://learn.microsoft.com/microsoftteams/devices/multistream-intelliframe
- [supported, minor] controls[3].api and governs; Risk assessment; Governance controls table / command: The cited overview gives Set-CsTeamsAIPolicy -Identity Global -EnrollVoice Disabled -EnrollFace Disabled to turn off voice and face enrollment. | Found: To use PowerShell to turn this off: Set-CsTeamsAIPolicy -Identity Global -EnrollVoice Disabled -EnrollFace Disabled | Fix: Narrow controls[3].governs to 'Whether users may actively enrol voice and face profiles used for name labels' and describe this call as disabling active enrollment, not all voice enrollment. The cited overview gives this call, but https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy says express voice enrollment is controlled independently by PassiveVoiceEnrollment. Cite that reference. This does not resolve the separate GCCH/DoD applicability finding. | Source: https://learn.microsoft.com/microsoftteams/rooms/copilot-admin-mtr
- [contradicted, minor] Governance guidance; Governance controls table / consistency: All controls the governance checklist tells administrators to check or configure are represented in the controls table. | Found: check each room's License Type; Adjust the camera's OEM settings to ignore displays or set tracking zones; Check the Settings Job History | Fix: The checklist's License Type check, OEM tracking/display settings and Settings Job History check have no corresponding controls-table rows. Remove those three bullets from the governance checklist; their documented facts can remain in the existing explanatory sections. Do not add control rows as part of this correction.
-->
