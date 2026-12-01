---
title: "Microsoft Teams Rooms on Android: Cloud IntelliFrame recognises enrolled people by face and names them in the roster"
slug: "microsoft-teams-make-hybrid-meetings-feel-like-everyone-s-in-the-room"
roadmapId: 581892
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans face recognition for Teams Rooms on Android with Cloud IntelliFrame, naming enrolled in-room people in the roster. It needs Teams Rooms Pro and an admin to turn on recognition; review biometric, notice and consent obligations first."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Comes with Teams Rooms Pro: the People Recognition page says the feature is exclusive to Teams Rooms devices with a Teams Rooms Pro license, and the roadmap item says it requires Teams Rooms Pro. No separate meter or add-on is named."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["teams-rooms","voice-and-face-recognition","privacy","pro-management-portal","meeting-policy","powershell","teams"]
sources:
  - title: "Microsoft 365 Roadmap 581892"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581892"
    kind: "roadmap"
  - title: "Enable People Recognition on Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    kind: "learn"
  - title: "Overview and configuration of voice and face enrollment"
    url: "https://learn.microsoft.com/microsoftteams/rooms/voice-and-face-recognition"
    kind: "learn"
  - title: "Cloud IntelliFrame"
    url: "https://learn.microsoft.com/microsoftteams/devices/cloud-intelliframe"
    kind: "learn"
  - title: "Set-CsTeamsAIPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "What is Microsoft Multi-Stream IntelliFrame and Intelligent Camera?"
    url: "https://learn.microsoft.com/microsoftteams/devices/multistream-intelliframe"
    kind: "learn"
  - title: "Manage a Microsoft Teams Rooms console settings remotely with an XML configuration file"
    url: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    kind: "learn"
videos: []
related: ["voice-and-face-recognition","microsoft-teams-intelliframe-people-labels-in-teams-rooms-on-windows","meeting-policy","microsoft-teams-live-transcription-in-teams-rooms-on-android"]
controls:
  - governs: "Whether a Teams Room uses enrolled face profiles to identify people on camera"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > Settings > Recognition > Configure with device settings > Face Recognition"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -roomPeopleNameUserOverride Off"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    note: "Device setting is per room and Off by default; the meeting-policy method will be retired. The page lists face recognition on Android as not supported at the time of writing (December 2026)."
  - governs: "Whether users may create a face profile for recognition"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity <policy name> -EnrollFace Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy"
    note: "EnrollFace is enabled by default for all users. Assign a custom policy to users with Grant-CsTeamsAIPolicy."
  - governs: "Whether Cloud IntelliFrame runs in a room"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > Settings > Peripherals > Enable Cloud IntelliFrame"
      docs: "https://learn.microsoft.com/microsoftteams/devices/cloud-intelliframe"
    api: null
    note: "Learn does not say this portal path applies to Android; Android release notes say console settings. The EnableCloudIntelliFrame XML element is documented for a file on a Windows path."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-12-01"
    note: "New briefing: planned face recognition for Teams Rooms on Android with Cloud IntelliFrame, with the room and enrolment controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 58 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 53
  unconfirmed: 5
  contradicted: 0
  attempts: 1
  hash: "ed63dcc4bceffcd1deaf061987d3b45a"
---

## What's changing

Microsoft plans to bring face recognition to Teams Rooms on Android rooms that use Cloud IntelliFrame (the service that crops the room camera feed into individual video tiles for remote attendees). The roadmap item states that Teams will recognise enrolled people in the room, add them to the meeting roster and adjust camera views to frame them. Users enrol a face profile in Teams Settings, the organisation must turn on facial recognition in its policies, and the room needs Teams Rooms Pro.

Microsoft Learn does not describe the Android version yet, so its behaviour here is the roadmap's description. Learn documents recognition by Cloud IntelliFrame on Teams Rooms on Windows: Cloud IntelliFrame matches in-room participants by facial recognition against invited attendees who have enrolled, and only in meetings scheduled in Teams where the participant is listed in the invite. Whether the Android version keeps those conditions is not yet documented.

The sources disagree on the platform today. The People Recognition page lists face recognition for Teams Rooms on Android as "Not supported", while the Teams Rooms release notes say Cloud IntelliFrame itself is now available on Teams Rooms for Android with a Teams Rooms Pro license. The roadmap item is **In development**, targeted for **February CY2027** (General Availability), on Android, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This puts biometric identification into Android meeting rooms. Once recognition is on for a room, the names of enrolled, invited people appear in the roster for everyone in the meeting, including remote and external attendees. Microsoft's Cloud IntelliFrame page makes the organisation responsible for local law on notice, consent and data retention, suggests signage outside rooms where it is enabled, and says Cloud IntelliFrame isn't intended for use in Illinois. Legal and works-council review is the real lead time here, not configuration.

If nobody acts, rooms do not start recognising faces: the roadmap says the organisation must turn facial recognition on, and the room's Face Recognition device setting is documented as Off by default. Face enrolment is a different matter. The Teams AI policy that allows users to create face profiles is enabled for all users by default, so staff may already hold face profiles and the roadmap invites them to enrol. Decide whether that default is acceptable before this feature gives profiles a new use.

## Risk assessment

**Data exposure**
- Recognised people's names appear in the meeting roster for all participants. Restrict this with the room's Face Recognition setting (controls row 1).
- Active face enrolment keeps the submitted images for one year, and a profile unused for a year is removed automatically. Microsoft says it does not use profiles to train models.

**Security & identity**
- Face profiles are personal biometric data tied to each user's Teams account. Admins can delete profiles from the Teams admin center, but cannot export them; only the user can.
- Enrolment of face profiles is on by default for all users through the Teams AI policy (`EnrollFace`); set it per user or group with `Set-CsTeamsAIPolicy` and `Grant-CsTeamsAIPolicy` (row 2).

**Autonomy & actions**
- No change: the feature identifies and frames people, and takes no action on content or data beyond the roster and video view.

**Change & support**
- Microsoft states legal obligations on notice and consent, and says Cloud IntelliFrame isn't intended for use in Illinois. Rooms in affected jurisdictions need signage or a decision to leave recognition off.
- The Windows documentation limits recognition to scheduled meetings with the person in the invite; expect help-desk questions when ad-hoc meetings or uninvited attendees are not named.

## Cost and licensing

**Licence.** The roadmap item says the feature requires Teams Rooms Pro. The People Recognition page says the feature is exclusive to Teams Rooms devices with a Teams Rooms Pro license, and the Teams Rooms licences page says to assign the licence in which a feature is available to the device. The Teams Rooms release notes say Cloud IntelliFrame on Android is available with a Teams Rooms Pro license.

**Meter.** No meter or per-use charge is named on these pages or in the roadmap item.

**Indirect costs.** Upgrading rooms from Teams Rooms Basic to Pro, legal review of biometric processing, signage outside enabled rooms, and communication asking users to enrol.

## Scope

- **Devices:** Teams Rooms on Android with Cloud IntelliFrame and a Teams Rooms Pro licence (roadmap). Learn documents face recognition only for Teams Rooms on Windows at the time of writing (December 2026).
- **People:** users who have enrolled a face profile in Teams Settings > Recognition. Enrolment is a user opt-in even where policy allows it.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The enrolment page says voice and face enrolments are available only up to GCC, not in GCC High or DoD.
- **Configuration:** Teams Rooms Pro Management portal or the room console for device settings; Teams PowerShell for the Teams AI policy.
- **Rollout:** In development, General Availability targeted for February CY2027.

## Governance guidance

### Before rollout
- Ask legal and privacy teams to review face recognition for each country and state with Android rooms, using Microsoft's notice, consent and Illinois statements on the Cloud IntelliFrame page.
- Decide who may enrol a face profile, and set `EnrollFace` with `Set-CsTeamsAIPolicy` and `Grant-CsTeamsAIPolicy` for those who may not.
- Budget a Teams Rooms Pro licence for each Android room on Teams Rooms Basic where recognition is wanted.
- Check that Cloud IntelliFrame is enabled only in rooms where recognition is wanted, in the Pro Management portal Peripherals settings.

### At rollout
- Turn on Face Recognition with Configure with device settings only for approved rooms in the Teams Rooms Pro Management portal.
- Put up signage outside each room where recognition is enabled.
- Tell users how to enrol and unenrol in Teams Settings > Recognition, and that recognition depends on being in the meeting invite.

### After rollout
- Confirm that rooms ruled out by the legal review still show Face Recognition off in the Teams Rooms Pro Management portal.
- Recheck the People Recognition page for the Android entry and the room-level settings, and update this configuration when Microsoft documents them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Teams Room uses enrolled face profiles to identify people on camera</strong><br><small class="controls__note">Device setting is per room and Off by default; the meeting-policy method will be retired. The page lists face recognition on Android as not supported at the time of writing (December 2026).</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › Settings › Recognition › Configure with device settings › Face Recognition <a href="https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -roomPeopleNameUserOverride Off</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users may create a face profile for recognition</strong><br><small>User</small><br><small class="controls__note">EnrollFace is enabled by default for all users. Assign a custom policy to users with Grant-CsTeamsAIPolicy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity &lt;policy name&gt; -EnrollFace Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Cloud IntelliFrame runs in a room</strong><br><small class="controls__note">Learn does not say this portal path applies to Android; Android release notes say console settings. The EnableCloudIntelliFrame XML element is documented for a file on a Windows path.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › Settings › Peripherals › Enable Cloud IntelliFrame <a href="https://learn.microsoft.com/microsoftteams/devices/cloud-intelliframe" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The room-level setting and the user enrolment policy are separate gates, and both are needed: a room with Face Recognition on identifies only users whose Teams AI policy allowed face enrolment and who chose to enrol. The People Recognition page recommends device settings over the meeting policy, because meeting policy-based configuration will be retired. Enterprise administrators can also view enrolment status and delete users' voice and face profiles in the Teams admin center; the enrolment page does not give the navigation path. In the room, people can turn Cloud IntelliFrame off from the in-meeting console settings, and Teams desktop users can turn it off for their own view.

## Open questions

- Will the People Recognition page change its "Not supported" entry for face recognition on Teams Rooms on Android, and which settings will Android rooms use? Watch the page and Message center.
- Does the Android version keep the Windows conditions (scheduled meetings only, participant listed in the invite)?
- Will the Pro Management portal Recognition and Peripherals settings apply to Android rooms, and will there be a scripted way to set them?
- Will Microsoft send a Message center post before February CY2027 asking users to enrol face profiles?

<!-- rationale
risk: Low. Recognition processes face profiles, but the roadmap says the organisation must turn facial recognition on, and Learn documents the room's Face Recognition setting as Off by default.
cost: Medium. The roadmap and Learn tie recognition to a Teams Rooms Pro licence on each room device, so rooms on Teams Rooms Basic would need Pro first.
impact: Low. Only meetings in Android rooms where an admin turns recognition on are affected, and only people who have enrolled a face profile are named.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure / behaviour: In the Android feature, names of enrolled, invited people will be visible to everyone in the meeting, including external attendees. | Found: Searched: 'Teams Rooms Android Cloud IntelliFrame face recognition invited scheduled meeting Pro management Recognition settings'; read Cloud IntelliFrame and release notes. All-participants visibility is scoped to Windows; the Android roadmap only says people are added to the roster. | Fix: Qualify both roster-visibility statements as Windows documentation: 'For the documented Windows experience, recognized individuals appear by name in the roster for all meeting participants.' Keep the Android description limited to the roadmap's statement that recognized people are added to the roster.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The Android feature takes no action on content or data beyond changing the roster and video view. | Found: Searched: 'Cloud IntelliFrame Android face recognition data actions roster video only transcription recap'; read People Recognition, Cloud IntelliFrame and release-note excerpts. No source confines the planned Android feature's data effects to roster and video changes. | Fix: Replace the bullet with 'The roadmap describes identifying in-room people, adding them to the roster and adjusting camera views.' Remove the assertion that these are its only effects on content or data.
- [unsupported, blocker] Scope: Configuration; Governance guidance: At rollout and After rollout / applicability: Administrators can enable and verify the planned Android Face Recognition setting through Configure with device settings in the Pro Management portal. | Found: Searched: 'Teams Rooms Android Cloud IntelliFrame face recognition invited scheduled meeting Pro management Recognition settings'; read People Recognition, Cloud IntelliFrame and release notes. They do not establish this portal procedure for the planned Android face-recognition release. | Fix: Replace the At rollout instruction to turn on Face Recognition and the After rollout instruction to verify it in the portal with 'Recheck the People Recognition documentation for Android support and its documented configuration before enabling recognition in approved rooms.' In Scope, qualify the portal recognition route as existing documentation whose applicability to Android is not yet documented.
- [unsupported, blocker] Governance guidance: Before rollout, Cloud IntelliFrame check; Scope: Configuration / applicability: Administrators should use the Pro Management portal Peripherals settings to check Cloud IntelliFrame on the Android rooms covered by this briefing. | Found: Searched: 'Teams Rooms Android Cloud IntelliFrame enable disable PowerShell Graph XML configuration'; read Cloud IntelliFrame and Android release notes. The latter documents console management, not applicability of the Pro Management portal path to Android. | Fix: Replace that Before rollout bullet with 'Check that Cloud IntelliFrame is enabled only in approved Android rooms, using the console settings described in the Android release notes.' In Scope, say 'Android release notes document console management for Cloud IntelliFrame; applicability of the Pro Management portal path to Android is not yet documented.'
- [unsupported, blocker] Governance guidance: At rollout, user communication / applicability: Recognition in the planned Android release depends on the person being in the meeting invitation. | Found: Searched: 'Teams Rooms Android Cloud IntelliFrame face recognition invited scheduled meeting Pro management Recognition settings'; read Cloud IntelliFrame and Windows/Android release notes. The invitation prerequisite is stated only for Windows recognition. | Fix: Remove 'and that recognition depends on being in the meeting invite' from the At rollout instruction. Keep the existing Open question about whether Android inherits the Windows invitation requirement.
-->
