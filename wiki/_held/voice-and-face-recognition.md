---
kind: "concept"
title: "Voice and face recognition: who can enrol a biometric profile, and which rooms use it?"
slug: "voice-and-face-recognition"
summary: "Teams users can enrol a voice or face profile so that Teams Rooms and BYOD rooms name them in transcripts and on video. Administrators decide who may enrol, by which route, and which rooms may recognise people."
created: "2026-11-30"
updated: "2026-11-30"
version: 1
tags: ["voice-and-face-recognition","teams","teams-rooms","byod-rooms","speaker-attribution","privacy","powershell","pro-management-portal","meeting-policy"]
covers: []
sources:
  - title: "Overview and configuration of voice and face enrollment"
    url: "https://learn.microsoft.com/microsoftteams/rooms/voice-and-face-recognition"
    kind: "learn"
  - title: "Enable People Recognition on Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    kind: "learn"
  - title: "Manage voice recognition for Intelligent Speaker"
    url: "https://learn.microsoft.com/microsoftteams/rooms/voice-recognition"
    kind: "learn"
  - title: "Set-CsTeamsAIPolicy"
    url: "https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy"
    kind: "learn"
  - title: "Grant-CsTeamsAIPolicy"
    url: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsaipolicy"
    kind: "learn"
  - title: "Managing settings for Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    kind: "learn"
related: ["microsoft-teams-express-voice-enrollment-in-microsoft-teams","microsoft-teams-express-face-enrollment","microsoft-teams-speaker-attribution-now-on-by-default-in-byod-rooms-with-enhanced-admin-co","microsoft-teams-simplified-device-settings-for-voice-and-face-recognition-on-teams-rooms-o","microsoft-teams-intelliframe-people-labels-in-teams-rooms-on-windows","meeting-policy","teams-premium","intelligent-recap"]
controls:
  - governs: "Whether users can actively enrol a voice profile in Recognition settings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity <policy name> -EnrollVoice Disabled"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy"
    note: "Default Enabled. Microsoft says the Teams AI policy is accessible only through PowerShell."
  - governs: "Whether users can enrol their voice from meeting audio (express voice enrolment)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity <policy name> -PassiveVoiceEnrollment Disabled"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy"
    note: "Default Enabled. Independent of EnrollVoice; set both to Disabled to turn voice enrolment off completely."
  - governs: "Whether users can enrol a face profile in the Teams app settings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity <policy name> -EnrollFace Disabled"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy"
    note: "Default Enabled."
  - governs: "Which users or groups get a custom Teams AI policy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsAIPolicy -PolicyName <policy name> -Identity <user>"
      docs: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsaipolicy"
    note: "Use -Group with -Rank for a group, or -Global for the tenant."
  - governs: "Whether speakers are attributed in BYOD rooms"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsAIPolicy -Identity <policy name> -SpeakerAttributionBYOD Disabled"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy"
    note: "Default Enabled. Room host needs Teams Premium or a Copilot licence."
  - governs: "Whether a Teams Rooms device identifies enrolled people by voice or face"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > Settings > Recognition > Configure with device settings > Voice Recognition / Face Recognition"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    api: null
    note: "Per device; both off by default. Needs Teams Rooms Pro. Face recognition is not supported on Teams Rooms on Android."
  - governs: "Voice and face recognition set locally on a Teams Rooms device"
    scope: "other"
    ui:
      surface: "Teams Rooms console"
      path: "Settings > Recognition > Configure with device settings (Recommended) > Voice recognition / Face recognition"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    api: null
    note: "Same device settings as the portal row, changed on the room itself."
  - governs: "Voice-based identification in rooms through the meeting policy (to be retired)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -roomAttributeUserOverride Attribute"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    note: "Values Off, Attribute or Distinguish. Microsoft recommends device settings instead."
  - governs: "Video-based identification in rooms through the meeting policy (to be retired)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -roomPeopleNameUserOverride On"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    note: "Values Off or On. Microsoft recommends device settings instead."
  - governs: "A separate switch for express face enrolment from meeting video"
    scope: "user"
    ui: null
    api: null
    note: "The Teams AI policy reference lists no such setting at the time of writing (November 2026)."
confidence: "high"
dependents: 7
changes:
  - date: "2026-11-30"
    note: "New concept page explaining voice and face enrolment, room recognition, their defaults, licensing and controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 87 statements contradicted, 2 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 87
  confirmed: 85
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "ec594c6d1b6e4914cdb5b54550e53917"
---

## What it is

Voice and face recognition lets Microsoft Teams identify a person from a voice or face profile they have enrolled, so that a meeting room can name who is speaking or who is on camera instead of showing "Speaker 1" or "Participant 1". It has two halves, set in different places: **enrolment**, where a user creates the profile, and **recognition**, where a room uses those profiles.

### Enrolment: the user's profile

Users opt in under **Settings > Recognition** in the Teams app. Microsoft documents two routes, each governed by a setting in the Teams AI policy (`CsTeamsAIPolicy`):

| Route | What builds the profile | Setting |
|---|---|---|
| Active enrolment | Voice, images and video the user submits in Recognition settings | `EnrollVoice`, `EnrollFace` |
| Express voice enrolment | The user's speech in Teams meetings | `PassiveVoiceEnrollment` |

Microsoft says the Teams AI policy is reachable only through PowerShell and replaces the older `EnrollUserOverride` meeting policy setting. A voice profile serves speaker identification, transcription and voice isolation. Allowing enrolment creates no profiles: each user still has to opt in.

### Recognition: the room

A separate configuration decides whether Teams Rooms use the profiles. Teams Rooms on Windows support voice and face recognition; Teams Rooms on Android support voice only. Each device has **Voice Recognition** and **Face Recognition** settings, set in the Teams Rooms Pro Management portal or on the room console. The older route through the Teams meeting policy (`roomAttributeUserOverride` for voice, `roomPeopleNameUserOverride` for video) still works, but Microsoft says it will be retired. In BYOD (bring your own device) rooms, where a user's laptop drives the room speaker, the Teams AI policy setting `SpeakerAttributionBYOD` turns speaker attribution on or off. People who have not enrolled appear as Speaker X in the transcript and Participant X on video.

## Why it matters

The mechanism collects biometric data, and its two halves start from opposite defaults. Microsoft documents `EnrollVoice`, `EnrollFace` and `PassiveVoiceEnrollment` as enabled by default, so every user may build a profile unless the Teams AI policy says otherwise; `SpeakerAttributionBYOD` is also enabled by default. On Teams Rooms devices, **Voice Recognition** and **Face Recognition** are off by default. An organisation that has made no decision has therefore already allowed collection, and room recognition follows once a device setting is turned on. Where a privacy notice, works council or biometric-data rule needs a decision before collection, the Teams AI policy is where it is enforced.

The benefit is attribution. Without speaker recognition, Microsoft notes that audio and video from people in the room are attributed to the room itself, which weakens transcripts, [intelligent recap](/concepts/intelligent-recap/) and Copilot answers about who said what. Turning enrolment off is a trade between that attribution and biometric collection.

## Cost and licensing

- **Enrolment**: Microsoft describes voice and face recognition as a feature in Microsoft Teams Enterprise. The enrolment page publishes no separate licence or charge for creating a profile.
- **Teams Rooms**: People Recognition is exclusive to Teams Rooms devices with a Teams Rooms Pro licence, assigned to the room's resource account. For Intelligent Speaker, select devices under legacy Teams Rooms Premium licences continue to be supported.
- **BYOD rooms**: the room host, the person who connects their laptop to the speaker, needs a Microsoft Teams Premium or Copilot licence. See [Teams Premium](/concepts/teams-premium/).

## Risks and limits

- **Turning off half of voice enrolment.** `EnrollVoice` covers active enrolment only. The cmdlet reference says to set both `EnrollVoice` and `PassiveVoiceEnrollment` to Disabled to turn voice enrolment off completely; setting one leaves the other route open.
- **Express face enrolment has no setting of its own.** The enrolment overview describes express enrolment from images and video of the user's face in meetings, but the Teams AI policy reference lists no setting for it, and whether `EnrollFace` governs it is not documented.
- **Disabling enrolment is not deletion.** Microsoft's page says users can still unenrol after enrolment is turned off; it does not say existing profiles are removed. Administrators can delete profiles in the Teams admin center, but cannot export them.
- **Retention.** A profile unused for one year is removed automatically; one belonging to a deleted Teams account is removed within 90 days. Media submitted through active enrolment is kept for one year; meeting audio and video used for express enrolment is not kept after the call.
- **Prerequisites that silently stop recognition.** Voice identification needs transcription enabled in the Teams meeting policy. People must be enrolled and invited to the meeting, with a limit of 50 invitees with a voice profile, and the organiser's mailbox must be in Exchange Online.
- **Hardware.** Teams Rooms on Android do not support face recognition. Face recognition needs a supported camera or Cloud IntelliFrame on Teams Rooms on Windows.
- **Clouds.** Enrolment is available up to GCC, not in GCC High or DoD.
- **Policy delay.** After a policy is assigned, it can take up to 48 hours to take effect.
- **Parameter spelling.** The Intelligent Speaker page prints `SpeakerAttributionForBYOD`; the cmdlet reference names `SpeakerAttributionBYOD`. Script against the reference.
- **Blocked endpoint.** Enrolment can fail with "Couldn't capture your voice" if `*.speech.microsoft.com` is not allow-listed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can actively enrol a voice profile in Recognition settings</strong><br><small>User</small><br><small class="controls__note">Default Enabled. Microsoft says the Teams AI policy is accessible only through PowerShell.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity &lt;policy name&gt; -EnrollVoice Disabled</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can enrol their voice from meeting audio (express voice enrolment)</strong><br><small>User</small><br><small class="controls__note">Default Enabled. Independent of EnrollVoice; set both to Disabled to turn voice enrolment off completely.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity &lt;policy name&gt; -PassiveVoiceEnrollment Disabled</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can enrol a face profile in the Teams app settings</strong><br><small>User</small><br><small class="controls__note">Default Enabled.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity &lt;policy name&gt; -EnrollFace Disabled</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups get a custom Teams AI policy</strong><br><small>User</small><br><small class="controls__note">Use -Group with -Rank for a group, or -Global for the tenant.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsAIPolicy -PolicyName &lt;policy name&gt; -Identity &lt;user&gt;</code> <a href="https://learn.microsoft.com/powershell/module/teams/grant-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether speakers are attributed in BYOD rooms</strong><br><small>User</small><br><small class="controls__note">Default Enabled. Room host needs Teams Premium or a Copilot licence.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAIPolicy -Identity &lt;policy name&gt; -SpeakerAttributionBYOD Disabled</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Teams Rooms device identifies enrolled people by voice or face</strong><br><small class="controls__note">Per device; both off by default. Needs Teams Rooms Pro. Face recognition is not supported on Teams Rooms on Android.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › Settings › Recognition › Configure with device settings › Voice Recognition / Face Recognition <a href="https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Voice and face recognition set locally on a Teams Rooms device</strong><br><small class="controls__note">Same device settings as the portal row, changed on the room itself.</small></td><td data-label="Admin UI"><strong>Teams Rooms console</strong><br>Settings › Recognition › Configure with device settings (Recommended) › Voice recognition / Face recognition <a href="https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Voice-based identification in rooms through the meeting policy (to be retired)</strong><br><small>User</small><br><small class="controls__note">Values Off, Attribute or Distinguish. Microsoft recommends device settings instead.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -roomAttributeUserOverride Attribute</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Video-based identification in rooms through the meeting policy (to be retired)</strong><br><small>User</small><br><small class="controls__note">Values Off or On. Microsoft recommends device settings instead.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -roomPeopleNameUserOverride On</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A separate switch for express face enrolment from meeting video</strong><br><small>User</small><br><small class="controls__note">The Teams AI policy reference lists no such setting at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Enrolment and room recognition are independent. A person is named in a room only if their Teams AI policy allows enrolment, they have opted in, and the room's device setting (or the retiring meeting policy route) allows recognition. Microsoft recommends device settings over the meeting policy route.

Teams AI policies are assigned to a user, a group (with a rank) or the whole tenant with `Grant-CsTeamsAIPolicy`; a custom policy lets you allow enrolment for some people and not others.

Changing device settings in the Teams Rooms Pro Management portal needs the portal's role-based access control permissions for Rooms Management.

The Teams admin center shows each user's voice and face enrolment status and lets administrators delete profiles and enrolment data; Microsoft's enrolment page names this capability without giving a navigation path. None of these controls stops a user from unenrolling, and only the user can export their enrolment data.

## What to check

- Review `EnrollVoice`, `EnrollFace`, `PassiveVoiceEnrollment` and `SpeakerAttributionBYOD` in the Global Teams AI policy and any custom policies.
- Decide whether voice enrolment should be off completely, and if so set both voice settings to Disabled.
- List which rooms have **Voice Recognition** or **Face Recognition** turned on in the Teams Rooms Pro Management portal or on the console.
- Find meeting policies assigned to room resource accounts that set `roomAttributeUserOverride` or `roomPeopleNameUserOverride`, and plan the move to device settings.
- Confirm `*.speech.microsoft.com` is reachable if enrolment is allowed.

## Open questions

- Does `EnrollFace` govern express face enrolment from meeting video, or will a separate setting follow?
- When enrolment is disabled, are people who already hold a profile still recognised in rooms?
- What is the Teams admin center path for enrolment status and profile deletion, and is there a PowerShell or Graph equivalent?
- Which audit events, if any, record enrolment, unenrolment or an administrator deleting a profile?
- When will meeting policy-based room recognition be retired?

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] summary / behaviour: BYOD rooms can name enrolled people on video using face recognition. | Found: Searched: BYOD rooms face recognition video participant names face profiles. Opened voice-recognition and teams-rooms-people-recognition; read returned Cloud IntelliFrame and Multi-Stream IntelliFrame passages. Video identification is documented for Teams Rooms, not BYOD rooms. | Fix: Replace the summary with: 'Teams users can enrol voice and face profiles for identification in Teams Rooms, and voice profiles for speaker attribution in BYOD rooms. Administrators control enrolment routes and room recognition.'
- [unsupported, blocker] Governance controls, first paragraph; Open questions / applicability: A person with an existing profile is named in a room only if their current Teams AI policy allows enrolment. | Found: Searched: "enrollment" "disabled" "recognition" "existing" Teams profile. Read voice-and-face-recognition, teams-rooms-people-recognition and voice-recognition; they require completed enrolment but do not establish this condition for existing profiles after enrolment is disabled. | Fix: Replace the first two sentences below the table with: 'Enrolment and room recognition are configured separately. Recognition requires a completed voice or face profile and recognition enabled through the room's device settings or meeting policy.' Retain the existing question about recognition after enrolment is disabled; do not assert its answer in the prose.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Recognition; Governance controls / behaviour: Teams Rooms recognition is configured separately from enrolment, using device settings or the older meeting policy route. | Found: Recognition in Teams Rooms can be configured through either device-level settings or a Teams Meeting policy. | Fix: Add: 'The People Recognition page permits device settings instead of meeting policy configuration, while the Intelligent Speaker page still calls roomAttributeUserOverride required for Rooms and BYOD user accounts.' The latter statement is at https://learn.microsoft.com/microsoftteams/rooms/voice-recognition. | Source: https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition
- [supported, minor] controls[5].ui / admin-path: The Teams Rooms Pro Management portal exposes recognition at Rooms > Settings > Recognition > Configure with device settings > Voice Recognition / Face Recognition. | Found: Select Rooms. Select Settings followed by the Recognition tab Enable Configure with device settings | Fix: Replace the path with 'Rooms > room > Settings > Recognition > Configure with device settings > Voice Recognition / Face Recognition'. The cited People Recognition page gives the recognition steps and https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings gives the intervening device selection. Both are already cited. | Source: https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition
- [supported, minor] controls[1].note; Why it matters / default: PassiveVoiceEnrollment defaults to Enabled. | Found: This setting is typically enabled by default; however any organization that previously had EnrollVoice set to disabled will see a one-time manual state duplication | Fix: Change the note to 'Normally Enabled by default; at launch Microsoft copied a previously Disabled EnrollVoice state to PassiveVoiceEnrollment. Independent of EnrollVoice thereafter; disable both to turn voice enrolment off completely.' Add the same launch qualification to the default-state discussion, as documented at https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy. | Source: https://learn.microsoft.com/powershell/module/teams/set-csteamsaipolicy
-->
