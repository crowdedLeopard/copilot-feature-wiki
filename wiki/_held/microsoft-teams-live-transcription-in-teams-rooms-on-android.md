---
title: "Microsoft Teams Rooms on Android: view and control live transcription from the room"
slug: "microsoft-teams-live-transcription-in-teams-rooms-on-android"
roadmapId: 555234
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms Pro devices on Android can show and control a meeting's live transcript, with translation. Check the Transcription meeting policy assigned to room accounts and tell room users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC High"]
platforms: ["Android"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Teams Rooms release notes mark live transcription on Android as a Teams Rooms Pro feature. Separately, the transcription admin page says the organiser needs Teams Premium for attendees to use live translated transcription."
audiences: ["m365-admin","service-owner","compliance","end-user"]
tags: ["teams-rooms","teams","meeting-transcripts","meeting-policy","teams-premium","speaker-attribution","voice-and-face-recognition","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 555234"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555234"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Microsoft Teams Premium - Overview for admins"
    url: "https://learn.microsoft.com/microsoftteams/enhanced-teams-experience"
    kind: "learn"
  - title: "Settings available for remote management in Teams Rooms Pro management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "Enable People Recognition on Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/teams-rooms-people-recognition"
    kind: "learn"
  - title: "Manage voice recognition for Intelligent Speaker"
    url: "https://learn.microsoft.com/microsoftteams/rooms/voice-recognition"
    kind: "learn"
  - title: "Teams Rooms and Copilot overview"
    url: "https://learn.microsoft.com/microsoftteams/rooms/copilot-admin-mtr"
    kind: "learn"
  - title: "Which room resource accounts hold a Teams Rooms Pro licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which room resource accounts hold a Teams Rooms Pro licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["meeting-transcripts","meeting-policy","microsoft-teams-interpreter-agent-support-in-teams-rooms-on-android","teams-premium","microsoft-teams-simplified-device-settings-for-voice-and-face-recognition-on-teams-rooms-o"]
controls:
  - governs: "Whether users and room accounts can transcribe meetings (Transcription meeting policy)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Per-organiser and per-user. On by default for new policies. Turning it off also turns off live translated transcription."
  - governs: "Which meeting policy a room's resource account receives"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Manage users > Assign users"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Grant-CsTeamsMeetingPolicy -Identity <user> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Accounts with no assignment get the Global policy."
  - governs: "Which room resource accounts hold a Teams Rooms Pro licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Requires at least License Administrator or User Administrator. Live transcription on Android is a Teams Rooms Pro feature."
  - governs: "Device-level switch for live transcription on Teams Rooms on Android"
    scope: "other"
    ui: null
    api: null
    note: "The Pro Management portal's list of Android settings is marked as coming soon at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-06-29T23:02:39"
changes:
  - date: "2026-11-29"
    note: "New briefing: live transcription on Teams Rooms on Android, with its Pro licensing, the Transcription meeting policy and the open Teams Premium question for translation."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 53 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 49
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "044b87a8ba02e462bc49249d0d1a986d"
---

## What's changing

Teams Rooms on Android devices can now show and control live transcription during a Teams meeting. According to the roadmap item and the Teams Rooms release notes, the real-time transcript includes speaker names and timestamps, and people in the room can change the spoken language, the translated language, and whether the original and translated transcripts are shown side by side on the front-of-room display.

Microsoft's only description of the feature is a short entry in the Teams Rooms on Android release notes, under app version 1449/1.0.96.2026087210 (April 2026). That entry carries the Teams Rooms Pro icon, and the release notes say features with that icon are only available with a Teams Rooms Pro license. Microsoft has not stated whether the transcript panel appears on arrival or what an administrator must do first.

The roadmap item is **Launched**, with a target of April CY2026, for Worldwide (Standard Multi-Tenant) and GCC High, on Android, in General Availability. The release notes add that features can reach a given device make and model later than Microsoft releases them, so availability depends on the manufacturer's update.

## Why it matters

A meeting room is a shared device signed in with a resource account, so this puts a meeting's transcript on a wall screen that anyone in the room can read, and lets anyone at the console change its language. Transcripts are stored with meeting recordings in OneDrive and SharePoint, so a transcript started or kept running from a room becomes a stored record like any other. Which room accounts can do this follows the Transcription setting in the Teams meeting policy assigned to them.

Microsoft has not stated whether the feature is visible on arrival. Expect rooms already on Teams Rooms Pro, with a meeting policy that allows transcription, to be where it shows up first, and check those rooms rather than assuming nothing changed.

## Risk assessment

**Data exposure**
- The transcript, with speaker names, is shown on the front-of-room display, so anyone in the room or looking through a glass wall can read what remote participants said. No room-level setting to hide it is documented; the Transcription meeting policy decides whether it is available at all.
- Transcripts are stored with the recording in OneDrive and SharePoint. Microsoft advises against giving IT-managed room resource accounts a OneDrive for Business licence, so the room does not end up holding recordings or transcripts.

**Security & identity**
- The room acts under its resource account. Transcription is a per-organiser and per-user policy setting, so the room account's own meeting policy matters when someone starts transcription from the console.
- Speaker names in the room depend on voice recognition: enrolled users are named, others appear as Speaker. Voice profiles are biometric data, governed by the voice recognition settings rather than by this feature.

**Autonomy & actions**
- No change: the feature acts only when someone in the room uses the console. Translation is a display option and is not described as starting anything on its own.

**Change & support**
- Room users will ask why the panel or the translation option is missing. The usual causes are a Basic licence on the room, a meeting policy with Transcription off, or a device whose maker has not shipped the April 2026 build.
- Microsoft fixed an Android issue in September 2026 where the transcription panel was shown even though the transcription policy was set to disabled. Rooms on older builds may not honour the policy.

## Cost and licensing

**Licence.** The Teams Rooms release notes mark live transcription on Teams Rooms on Android as a Teams Rooms Pro feature ("only available with Teams Rooms Pro license"). The Teams Rooms licences page says a feature missing from a room's licence can't be used on that device. Rooms on Teams Rooms Basic would need Teams Rooms Pro.

**Translated transcripts.** The transcription admin page says the meeting or event organiser must have a Teams Premium license for attendees to use live translated transcription. The Teams Premium admin overview's platform-support table lists live translated transcripts as N/A for Microsoft Teams Rooms - Android, and the release note mentions no Teams Premium requirement. Microsoft's pages therefore disagree on whether translation from the room depends on the organiser's Teams Premium licence.

**Meter and indirect costs.** The release notes and the Teams Rooms licences page publish no separate charge or meter for this feature. Indirect costs are admin time to check room policies and licences, and storage for transcripts in OneDrive and SharePoint.

## Scope

- **Devices:** Teams Rooms on Android with a Teams Rooms Pro licence, running app version 1449/1.0.96.2026087210 (April 2026) or later, subject to the device maker's update timing.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC High, as the roadmap item lists them.
- **Policy:** the Transcription setting in the Teams meeting policy applies to both the organiser and whoever starts transcription. It is On by default for new policies.
- **Roles:** at least a License Administrator or User Administrator to assign the Pro licence in the Microsoft 365 admin center.
- **Not covered:** Teams Rooms on Windows, which has its own live transcription entry in the release notes.

## Governance guidance

### Before rollout
- Check which meeting policy each Teams Rooms on Android resource account receives in the Teams admin center, and whether its **Transcription** setting is on.
- Decide whether rooms that host sensitive meetings should be able to start and show transcripts, and assign those room accounts a meeting policy with **Transcription** off.
- Confirm which room accounts hold Teams Rooms Pro and which hold Basic, so you know where the feature can appear.
- Check that IT-managed room resource accounts hold no OneDrive for Business licence, as Microsoft advises.

### At rollout
- Update Android room devices to app version 1449/1.0.96.2026087210 or later, and to the September 2026 build or later so the transcription policy is honoured on the panel.
- Tell room users that the transcript appears on the front-of-room display and that anyone at the console can change its languages.
- Test translation in a meeting organised by a user without Teams Premium, since Microsoft's pages disagree on whether it is needed.

### After rollout
- Review meetings started from rooms where transcripts were expected but missing, and check the room account's meeting policy first.
- Recheck the Teams Rooms release notes and the Teams Premium platform-support table for a clarified licensing statement on translated transcripts.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users and room accounts can transcribe meetings (Transcription meeting policy)</strong><br><small>User</small><br><small class="controls__note">Per-organiser and per-user. On by default for new policies. Turning it off also turns off live translated transcription.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which meeting policy a room's resource account receives</strong><br><small>User</small><br><small class="controls__note">Accounts with no assignment get the Global policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Manage users › Assign users <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsMeetingPolicy -Identity &lt;user&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which room resource accounts hold a Teams Rooms Pro licence</strong><br><small>User</small><br><small class="controls__note">Requires at least License Administrator or User Administrator. Live transcription on Android is a Teams Rooms Pro feature.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Device-level switch for live transcription on Teams Rooms on Android</strong><br><small class="controls__note">The Pro Management portal's list of Android settings is marked as coming soon at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting specific to the transcript panel on Teams Rooms on Android is documented; the controls are the general Teams meeting policy and the room's licence. Transcription is both a per-organiser and per-user setting: the organiser must allow it for the meeting to be transcribed, and the account that starts it, here the room's resource account, must allow it too. Live translated transcription follows the same **Transcription** setting: turning it off turns translation off.

Speaker names for people in the room come from voice recognition. Microsoft's People Recognition page lists voice recognition as supported on Teams Rooms on Android, configured through device settings or meeting policy, and the meeting policy parameter is `Set-CsTeamsMeetingPolicy -Identity <PolicyName> -RoomAttributeUserOverride Attribute` (see [Teams Rooms and Copilot overview](https://learn.microsoft.com/microsoftteams/rooms/copilot-admin-mtr)). Related: [/concepts/meeting-policy/](/concepts/meeting-policy/), [/concepts/meeting-transcripts/](/concepts/meeting-transcripts/).

## Open questions

- Does live translated transcription from a Teams Rooms on Android device need the organiser to hold Teams Premium, given that the transcription admin page says so and the Teams Premium platform table lists Teams Rooms - Android as N/A? Watch the Teams Premium admin overview.
- Does the transcript panel appear automatically on Pro rooms whose meeting policy allows transcription, or does it need a device setting? Watch the Teams Rooms release notes.
- Will the Pro Management portal's Android settings list, marked as coming soon, include a setting to hide or disable the transcript on the front-of-room display?
- Who owns a transcript started from a room in a scheduled meeting, as opposed to a Meet now session started from the room? Watch the Teams meeting recording storage page.

<!-- rationale
risk: Medium. A shared room device can now drive and display a meeting transcript, which is stored with the recording in OneDrive and SharePoint; the existing Transcription meeting policy governs it, but room accounts need the right policy.
cost: Low. Microsoft marks this as a Teams Rooms Pro feature, so rooms already on Pro get it with that licence; translated transcripts may depend on the organiser holding Teams Premium, which Microsoft's pages describe inconsistently for rooms.
impact: Medium. People meeting in Teams Rooms on Android with a Pro licence see a new transcript panel and language options; other users and rooms on Basic are not affected.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Security & identity / behaviour: Enrolled in-room users are named in transcripts, while others appear as Speaker. | Found: People to be identified in the room, need to be enrolled with their voice profile and be invited to the scheduled meeting. Identification features are supported only when the meeting organizer's mailbox is in Exchange Online. | Fix: Remove the clause ': enrolled users are named, others appear as Speaker', leaving 'Speaker names in the room depend on voice recognition.' Enrollment alone does not satisfy the identification prerequisites documented at https://learn.microsoft.com/microsoftteams/rooms/voice-recognition. | Source: https://learn.microsoft.com/microsoftteams/rooms/voice-recognition
- [unsupported, blocker] Risk assessment: Autonomy & actions / default: The feature acts only when someone in the room uses the console. | Found: Searched: Teams Rooms Android live transcription panel console show automatically view start transcript. Read release notes and Rooms Copilot overview; neither establishes local console action as the exclusive trigger. | Fix: Remove 'No change: the feature acts only when someone in the room uses the console.' Replace it with 'Microsoft has not stated whether the transcript panel appears automatically.' Keep defaultState as unknown; the release entry documents user controls, not a guarantee that nothing happens without local console action.
- [unsupported, major] Risk assessment: Change & support / behaviour: Basic licensing, Transcription off and a delayed device update are the usual causes of a missing panel or translation option. | Found: Searched: Teams Rooms Android live transcription panel console show automatically view start transcript. Read release notes, Rooms licensing and transcription admin page; no source establishes usual incident causes. | Fix: Replace 'The usual causes are a Basic licence on the room, a meeting policy with Transcription off, or a device whose maker has not shipped the April 2026 build' with 'Check the room's Pro licence, Transcription meeting policy and installed app version when troubleshooting a missing panel or translation option.' This makes the checklist advice rather than a claim about incident frequency.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Translated transcripts; Governance guidance: At rollout; Open questions; rationale: cost / licensing: Microsoft's differing descriptions leave room translation licensing uncertain. | Found: | Live translated transcripts | Yes | Yes | Yes | Yes | N/A | N/A | N/A | N/A | N/A | N/A | Yes | N/A | Yes | Yes | N/A | | Fix: Replace 'Microsoft's pages therefore disagree on whether translation from the room depends on the organiser's Teams Premium licence' with 'The release notes describe room translation, while the Teams Premium table lists it as N/A for Android Rooms; that is a platform-support discrepancy, not an explicit exemption from the organiser's Teams Premium requirement.' In the rationale say 'The transcription admin page requires Teams Premium for the organiser; the platform table and Rooms release notes differ on Android room support.' Change the test bullet to 'Test Android room translation and confirm its licensing with Microsoft before relying on it.' Change the first open question to 'How should the Android Rooms translation entry be reconciled with the Teams Premium platform table's N/A entry? Watch the Teams Premium admin overview.' | Source: https://learn.microsoft.com/microsoftteams/enhanced-teams-experience
- [contradicted, minor] Governance guidance: Before rollout; controls / consistency: Every checklist control to review is represented in the controls table. | Found: Check that IT-managed room resource accounts hold no OneDrive for Business licence, as Microsoft advises. The licence row governs: Which room resource accounts hold a Teams Rooms Pro licence. | Fix: The Before rollout step checking OneDrive for Business licence assignments has no matching control row: the existing licence row is specifically for Teams Rooms Pro. Remove that checklist step; retain the documented OneDrive advice in Risk assessment. Do not add a control row as part of this correction.
-->
