---
title: "Microsoft Teams: noise suppression for dial-in (PSTN) meeting participants"
slug: "microsoft-teams-noise-suppression-for-dial-in-participants-in-teams-audio-conferences"
roadmapId: 496150
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams filters background noise from people who join meetings by phone. Microsoft is rolling it out gradually; a meeting policy setting lets admins enable or disable it. Check fit and tell meeting organisers."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","Developer","iOS","Mac","Teams and Surface Devices","Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Dial-in to Teams meetings needs an Audio Conferencing add-on licence for each organiser, included in E5 subscriptions; attendees who dial in need no extra licence. Nothing licence-specific to noise suppression is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","meeting-policy","audio-conferencing","pstn","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Noise Suppression for Dial-In Participants in Teams Audio Conferences"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496150"
    kind: "roadmap"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Meeting policy settings for audio & video"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    kind: "learn"
  - title: "Plan Audio Conferencing for Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/audio-conferencing-in-office-365"
    kind: "learn"
  - title: "Microsoft Teams add-on licenses"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing"
    kind: "learn"
  - title: "IT Admins - Manage lobby options in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/who-can-bypass-meeting-lobby"
    kind: "learn"
  - title: "Get-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamsmeetingpolicy"
    kind: "learn"
  - title: "New-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Manage meeting and events policies in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-overview"
    kind: "learn"
videos: []
related: ["meeting-policy"]
controls:
  - governs: "Whether noise suppression applies to dial-in (PSTN) participants"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Audio & video"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -NoiseSuppressionForDialInParticipants Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Values: MicrosoftDefault, Enabled, Disabled. The Learn page documents the route to Audio & video only; the roadmap names Noise suppression for dial-in participants as the setting there."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-07"
roadmapModified: "2026-05-04T23:00:45"
changes:
  - date: "2026-12-06"
    note: "New briefing: noise suppression for dial-in participants, with the meeting policy parameter and Audio Conferencing licensing."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 41 statements contradicted, 6 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected after the independent check: default state is now Not stated, the admin path ends at Audio & video, and unsupported data and identity statements were removed; added lobby and meeting policy cmdlet references."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 41 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected after the independent check: the After rollout step no longer assumes the organiser's policy decides suppression, and the admin path now ends at the roadmap's setting label."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 36 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected after the independent check: the admin path in the controls table now ends at Audio & video, the last step the Learn page documents; the setting's name there comes from the roadmap item."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 35 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 34 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 33 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 30 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 30
  confirmed: 30
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e3218fe94f418353c26b03af5ee5da44"
---

## What's changing

Microsoft Teams filters background noise, such as traffic or typing, from the audio of participants who join a meeting by phone over the public switched telephone network (PSTN). Microsoft Learn does not describe the feature's behaviour beyond a cmdlet parameter, so what follows about how it works is the roadmap's description.

The roadmap item states that the feature "will be rolled out gradually" and that administrators who want to enable it themselves can do so in a Teams meeting policy, under **Audio & video**, with the setting **Noise suppression for dial-in participants**, or in PowerShell through the `NoiseSuppressionForDialInParticipants` setting of `CsTeamsMeetingPolicy`. The Set-CsTeamsMeetingPolicy reference documents that parameter as controlling the noise suppression feature "for PSTN legs joining a meeting", with the values `MicrosoftDefault`, `Enabled` and `Disabled`. Microsoft has not stated what happens on arrival if an administrator leaves the policy unchanged.

The roadmap status is **Launched**, with a target of October CY2025, in General Availability and Targeted Release, for Worldwide, GCC, GCC High and DoD.

## Why it matters

Phone participants are often the hardest to hear in a Teams meeting, and this change filters their audio when enabled. For most organisations that is an improvement. The cases worth checking are meetings where the phone line carries sound that is not speech and must be heard, such as music, an audio feed or sounds an interpreter or support line relies on; suppression may remove it, and the roadmap describes no way for the person on the phone to switch it off.

Microsoft has not stated what happens on arrival if an administrator leaves the policy unchanged.

## Risk assessment

**Data exposure**
- The roadmap describes filtering the audio of dial-in participants already in the meeting.

**Security & identity**
- Who can dial in is still decided by Audio Conferencing and lobby settings.

**Autonomy & actions**
- When enabled, the filtering is automatic. The roadmap describes no control for the person on the phone; the documented way to turn it off is the meeting policy setting.

**Change & support**
- Where suppression is enabled, dial-in audio will sound different, and wanted non-speech sound on a phone line may be suppressed. Expect support questions from organisers who run audio-sensitive meetings; a meeting policy with `NoiseSuppressionForDialInParticipants` set to `Disabled` is the documented way to turn it off for their users.

## Cost and licensing

Joining a Teams meeting by phone needs Audio Conferencing. The Plan Audio Conferencing page states that it "requires an extra Teams add-on license for each person in your organization who is going to schedule/host an Audio Conferencing meeting" and that "meeting attendees who dial in don't need any extra licenses". The Microsoft Teams add-on licenses page says an Audio Conferencing licence is already included in the E5 subscription.

A licence or charge specific to noise suppression for dial-in participants is not yet published; neither the roadmap item nor the Audio Conferencing licensing pages mention it. Microsoft documents no meter for this feature at the time of writing (December 2026). Indirect cost is admin time to decide on and assign a policy, and communication to organisers.

## Scope

- **Who is affected:** participants who join Teams meetings by phone (PSTN), and everyone who listens to them.
- **Prerequisite:** the meeting must have dial-in, which needs an Audio Conferencing licence for the organiser.
- **Control:** Teams meeting policies, which are assigned to users. Microsoft has not said whether the organiser's policy or another policy decides suppression for a given meeting.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Android, Desktop, Developer, iOS, Mac, Teams and Surface Devices, and Web, as the roadmap record lists them.
- **Rollout:** gradual, according to the roadmap item; release phases General Availability and Targeted Release.

## Governance guidance

### Before rollout
- Identify organisers whose meetings depend on non-speech sound from phone participants, such as music, audio feeds or interpreter lines.
- Check the current value of `NoiseSuppressionForDialInParticipants` in your meeting policies with the MicrosoftTeams PowerShell module.
- Create or edit a meeting policy with `NoiseSuppressionForDialInParticipants` set to `Disabled` for any group that needs unfiltered dial-in audio.

### At rollout
- Tell meeting organisers and helpdesk staff that dial-in audio is filtered for background noise where the setting is enabled, and that the roadmap describes no way for phone participants to turn it off themselves.
- Set the policy to `Enabled` if you want the feature before Microsoft's gradual rollout reaches your tenant.

### After rollout
- Test a meeting with a phone participant under each policy you set, to confirm the setting behaves as expected.
- Route complaints about missing or clipped dial-in audio to the Teams service owner; confirm through a test meeting which user's policy controls suppression before changing policy assignments.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether noise suppression applies to dial-in (PSTN) participants</strong><br><small>User</small><br><small class="controls__note">Values: MicrosoftDefault, Enabled, Disabled. The Learn page documents the route to Audio &amp; video only; the roadmap names Noise suppression for dial-in participants as the setting there.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Audio &amp; video <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -NoiseSuppressionForDialInParticipants Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The setting lives in Teams meeting policies, which the Set-CsTeamsMeetingPolicy reference describes as policies "that can be assigned to particular users". Changing it needs an admin who can edit meeting policies in the Teams admin center or the MicrosoftTeams PowerShell module.

The Learn page for Audio & video meeting policy settings does not list **Noise suppression for dial-in participants** at the time of writing (December 2026); the roadmap item names it as the setting in the **Audio & video** section. The reference also lists a `MicrosoftDefault` value without describing what it does.

## Open questions

- What does the `MicrosoftDefault` value do, and does it follow Microsoft's gradual rollout? Watch the Set-CsTeamsMeetingPolicy reference.
- Whose meeting policy decides suppression in a given meeting: the organiser's, or another? Watch the Audio & video meeting policy settings page.
- Can an organiser or the phone participant turn suppression off during a meeting? Watch Microsoft Learn and the Message center.
- Does suppression apply to dial-out calls from a meeting and to Operator Connect Conferencing numbers, as well as to callers who dial in?

<!-- rationale
risk: Low. The change processes the audio of phone participants already in a meeting; the meeting policy parameter NoiseSuppressionForDialInParticipants can turn it off per policy.
cost: Low. Microsoft publishes no separate licence or charge for this feature; dial-in itself needs an Audio Conferencing licence for organisers, so the known cost is admin time and communication.
impact: Medium. Everyone in meetings with phone participants hears the change, but users who join through the Teams app are not the ones whose audio is filtered.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table; What's changing / admin-path: The Teams admin center route is Meetings > Meeting policies > policy > Audio & video. | Found: In the left navigation of the Teams admin center, go to **Meetings** > **Meeting policies**. ... Select an existing policy or create a new one. ... Go to the **Audio & video** section | Fix: Extend the front matter and rendered table path to 'Meetings > Meeting policies > policy > Audio & video > Noise suppression for dial-in participants'. Retain the note that Learn documents the section and https://www.microsoft.com/microsoft-365/roadmap?id=496150 supplies the setting name. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video
-->
