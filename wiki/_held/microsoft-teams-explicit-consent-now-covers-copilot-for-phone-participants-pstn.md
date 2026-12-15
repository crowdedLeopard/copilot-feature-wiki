---
title: "Microsoft Teams: explicit consent for phone (PSTN) participants extends to Copilot"
slug: "microsoft-teams-explicit-consent-now-covers-copilot-for-phone-participants-pstn"
roadmapId: 582700
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans for Teams explicit consent to cover Copilot as well as recording and transcription for people who join meetings and 1:1 calls by phone. It applies where the consent policy is on; the setting is Off by default."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Teams guides list an add-on Microsoft Copilot licence; Microsoft's licensing page says Microsoft Copilot comes with Microsoft 365 E7 or as an add-on. PSTN calls also need Teams Phone and a calling plan. Audio Conferencing is required per organiser or host: included in E5, an add-on for Business Standard, E1 or E3. Dial-in attendees need none."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["teams","recording-consent","pstn","m365-copilot","meeting-policy","calling-policy","privacy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 582700"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582700"
    kind: "roadmap"
  - title: "MC1593027: Microsoft Teams: Explicit consent for Copilot for PSTN participants in meetings and 1:1 calls"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1593027"
    kind: "message-center"
  - title: "Explicit recording and transcription consent for Audio Conferencing"
    url: "https://learn.microsoft.com/microsoftteams/conferencing-recording-consent"
    kind: "learn"
  - title: "Manage participant agreement for recording and transcription"
    url: "https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription"
    kind: "learn"
  - title: "Configure call recording, transcription, and captions in Teams"
    url: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    kind: "learn"
  - title: "Manage Teams meeting transcription"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    kind: "learn"
  - title: "Manage Microsoft Copilot in Teams calls"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    kind: "learn"
  - title: "Plan Audio Conferencing for Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/audio-conferencing-in-office-365"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "docs"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Whether meetings of organisers with this policy require participants, including dial-in callers, to consent (PowerShell)"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
  - title: "Whether 1:1 VoIP and PSTN calls require consent before recording (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-explicit-consent-for-recording-and-transcription-in-one-to-one-pstn-calls","microsoft-teams-explicit-recording-and-transcription-consent-for-pstn-participants-now-ava","microsoft-teams-new-policy-setting-to-require-explicit-consent-for-recording-and-transcrip","meeting-transcripts"]
controls:
  - governs: "Whether meetings of organisers with this policy require participants, including dial-in callers, to consent"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting Policies > policy > Recording & Transcription > Require participant agreement for recording and transcription"
      docs: "https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ExplicitRecordingConsent Enabled"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    note: "Off (Disabled) by default. The parameter also manages consent for Audio Conferencing. The meeting-policy reference also names Copilot; the PSTN extension is described by the roadmap."
  - governs: "Whether 1:1 VoIP and PSTN calls require consent before recording"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Edit > Require participant agreement for recording and transcription"
      docs: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -ExplicitRecordingConsent Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Default Disabled. The cmdlet reference says the feature has not been released yet and the setting has no effect."
  - governs: "Copilot in meetings and events, and whether it can run without a saved transcript"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Recording & transcription > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    note: "Default EnabledWithTranscript. The meeting guide documents Disabled as setting the organiser's default to Off with override allowed; the Set-CsTeamsMeetingPolicy reference lists only Enabled and EnabledWithTranscript as possible values."
  - governs: "Copilot in 1:1 and PSTN calls, and whether it needs transcription"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -Copilot Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    note: "Default On (Enabled): Copilot works with or without transcription in calls. The Teams settings and policies reference instead lists On with saved transcript required as the calling Copilot default; check your tenant."
  - governs: "Separate setting for whether consent covers Copilot"
    scope: "user"
    ui: null
    api: null
    note: "No separate Copilot-specific consent setting is documented; the existing meeting ExplicitRecordingConsent parameter names Copilot."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-15"
roadmapModified: "2026-12-08T00:19:29"
changes:
  - date: "2026-12-05"
    note: "New briefing: roadmap plan for explicit consent to cover Copilot for phone participants, with the meeting and calling policy consent and Copilot controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 65 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the calling-policy path (adds Edit), noted that the meeting-policy reference already names Copilot, fixed Audio Conferencing licensing (E5 included), added the *5 keypad caveat, and narrowed unsupported risk and consent-gap statements."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 60 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Replaced an unsupported statement about Copilot processing phone participants' speech, noted the differing calling Copilot default, added the E7 licensing option (model now mixed) and GCC from the roadmap record."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the cost rationale: Copilot is available with Microsoft 365 E7 or as an add-on for eligible Microsoft 365 plans, matching the licensing notes and body."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Noted that the meeting-policy cmdlet reference lists only Enabled and EnabledWithTranscript for -Copilot, added the requirements page's statement that call content needs transcription or recording, and added MC1593027's rollout window and no-action statement."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-15"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 71
  confirmed: 68
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "37b08cc0041bcbc961a61f9dcaa057b7"
---

## What's changing

Microsoft plans to extend Teams explicit consent so that people who join meetings and one-on-one calls by phone (PSTN, the public telephone network) are asked for consent when Copilot is on, not only when recording or transcription starts. The roadmap item states that when the policy is applied, one decision covers recording, transcription and Copilot, so a phone participant is not asked again if another of the three starts later in the same meeting or call. Phone participants press 1 to consent and speak, or 2 to decline and stay muted.

The keypad controls already exist for recording and transcription. The [Audio Conferencing consent page](https://learn.microsoft.com/microsoftteams/conferencing-recording-consent) says that with the policy enabled all participants are muted once recording or transcription starts, and that 1 gives consent and unmutes while 2 denies and remains muted. The [Set-CsTeamsMeetingPolicy reference](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy) already describes ExplicitRecordingConsent as setting participant agreement and notification for Recording, Transcript and Copilot in Teams meetings; the January CY2027 roadmap plan specifically concerns phone participants.

The consent setting is Off by default: with it off, participants are not asked for consent. So the new behaviour reaches only meetings and calls of users whose policy an administrator has turned on.

The item is **In development**, targeted for **January CY2027**, for General Availability in Worldwide, GCC, GCC High and DoD, with Android and iOS listed as platforms. Learn currently lists PSTN endpoints in 1:1 calls as auto-consented for recording and transcription, while the roadmap describes one-on-one phone callers being prompted; the calling-policy cmdlet reference also marks its consent parameter as not yet released. Microsoft's notice MC1593027 says rollout will begin in mid-January 2027 and is expected to complete by late January 2027 (Worldwide) and by mid-February 2027 (GCC, GCC High, DoD); it sets no act-by date.

## Why it matters

Copilot in Teams can run without a saved transcript: in meetings the **Only during the meeting** option relies on speech-to-text audio processing that is not saved afterwards, and in calls the default Copilot setting given in the calling guide works with or without transcription. Microsoft's [general Copilot requirements page](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements#microsoft-365-app-and-service-requirements) instead says that transcription or recording must be enabled for Copilot to use call content; validate your calling scenario. The roadmap plans one consent decision covering Copilot, recording and transcription for phone participants; validate that experience against your consent requirements.

If nobody acts, tenants with the consent setting at its default Off see no change. Tenants that already require consent should expect phone participants to be prompted more often, and muted until they press 1, in meetings where Copilot is used. Microsoft's notice MC1593027 says no action is required and that the consent experience applies automatically when the relevant Explicit Consent policy is enabled; plan the help-desk and organiser briefing accordingly.

## Risk assessment

**Data exposure**
- The roadmap describes an added consent prompt, not a new data-access capability. Copilot in the Only during the meeting mode relies on speech-to-text audio processing data that is not saved after the meeting ends.
- Copilot prompts and responses during meetings might be retained under Microsoft Purview retention policies even with recording and transcription off, according to Learn.

**Security & identity**
- No change described: the roadmap item describes a keypad prompt, not a change to sign-in, roles or permissions.

**Autonomy & actions**
- The roadmap describes a consent extension, not a new Copilot action. The prompt mutes a phone participant until they press 1.

**Change & support**
- Phone participants who press 2 stay muted; organisers may report callers who cannot speak. Brief organisers that, under the documented Audio Conferencing recording and transcription consent, a caller who declined can press *6 to unmute and is then prompted again. If a policy mutes all participants on joining, participants must press *5 to raise their hand before providing consent again.
- Sources disagree on 1:1 PSTN calls: Learn lists them as auto-consented and marks the calling-policy consent parameter as not yet released, while the roadmap describes keypad consent for one-on-one calls. Test before telling users what to expect.

## Cost and licensing

The [participant agreement page](https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription) names no licence for the consent setting, and Microsoft publishes no separate licence or charge for this change.

The prompt only matters where Copilot runs. [Copilot in Teams meetings](https://learn.microsoft.com/microsoftteams/copilot-teams-transcription) needs an add-on Microsoft Copilot licence for intended users. The Teams guides list an add-on Microsoft Copilot licence, while Microsoft's [general licensing page](https://learn.microsoft.com/copilot/plan/copilot-license-options) says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education Microsoft 365 subscription plans. [Copilot in Teams calls](https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription) needs the Copilot add-on for 1:1 Teams calls and, for PSTN calls, a Teams Phone licence and a calling plan. For dial-in meetings, [Audio Conferencing](https://learn.microsoft.com/microsoftteams/audio-conferencing-in-office-365) licensing is required for each organiser or host; it is included in Microsoft 365 or Office 365 E5 and is available as an add-on for Microsoft 365 Business Standard, E1 or E3. Attendees who dial in need no extra licence.

Indirect costs are admin time to review policy assignments and support time for muted callers.

## Scope

- **Who is affected:** phone participants in Teams meetings (Audio Conferencing dial-in) and, per the roadmap, one-on-one PSTN calls, where the organiser's or user's policy requires consent.
- **Policies:** the Teams meeting policy covers meetings and Audio Conferencing; the Teams calling policy covers 1:1 VoIP and PSTN calls.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Android and iOS, as the record lists them.
- **Release:** General Availability, In development, target January CY2027.
- **Not covered:** Learn states explicit consent is not supported for call queue calls.

## Governance guidance

### Before rollout
- List which meeting policies have **Require participant agreement for recording and transcription** on and which users and groups they are assigned to.
- Check each calling policy's consent setting and record that the cmdlet reference marks its parameter as not yet released.
- Check the **Copilot** setting in meeting and calling policies, so you know where Copilot runs without a saved transcript for users whose policy requires consent.
- Confirm with legal or privacy owners whether consent to Copilot is required for phone participants in your jurisdictions.

### At rollout
- Test a dial-in meeting organised by a user with consent on: start Copilot only, and confirm the phone participant is muted and prompted, and that pressing 1 also covers a later recording.
- Test a one-on-one PSTN call with Copilot under a calling policy with consent on, given the conflicting Learn statement on 1:1 auto-consent.
- Brief organisers and the service desk on the keypad documented for Audio Conferencing recording and transcription consent: 1 consent, 2 decline and stay muted, *6 to unmute again. If a policy mutes all participants on joining, participants must press *5 to raise their hand before providing consent again.

### After rollout
- Watch Message center and the participant agreement page for the documented Copilot behaviour, and revise user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether meetings of organisers with this policy require participants, including dial-in callers, to consent</strong><br><small>User</small><br><small class="controls__note">Off (Disabled) by default. The parameter also manages consent for Audio Conferencing. The meeting-policy reference also names Copilot; the PSTN extension is described by the roadmap.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting Policies › policy › Recording &amp; Transcription › Require participant agreement for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ExplicitRecordingConsent Enabled</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether 1:1 VoIP and PSTN calls require consent before recording</strong><br><small>User</small><br><small class="controls__note">Default Disabled. The cmdlet reference says the feature has not been released yet and the setting has no effect.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Edit › Require participant agreement for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/teams-calling-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -ExplicitRecordingConsent Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot in meetings and events, and whether it can run without a saved transcript</strong><br><small>User</small><br><small class="controls__note">Default EnabledWithTranscript. The meeting guide documents Disabled as setting the organiser's default to Off with override allowed; the Set-CsTeamsMeetingPolicy reference lists only Enabled and EnabledWithTranscript as possible values.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -Copilot Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot in 1:1 and PSTN calls, and whether it needs transcription</strong><br><small>User</small><br><small class="controls__note">Default On (Enabled): Copilot works with or without transcription in calls. The Teams settings and policies reference instead lists On with saved transcript required as the calling Copilot default; check your tenant.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -Copilot Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate setting for whether consent covers Copilot</strong><br><small>User</small><br><small class="controls__note">No separate Copilot-specific consent setting is documented; the existing meeting ExplicitRecordingConsent parameter names Copilot.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Consent in meetings is set on the organiser's meeting policy; the participant agreement page says the same `-ExplicitRecordingConsent` parameter also manages consent for Audio Conferencing. The Audio Conferencing page says PowerShell must be used for dial-in consent, while the participant agreement page describes the Teams admin center toggle: the two pages differ, so check the result with a test dial-in.

Consent in 1:1 calls is set on the calling policy. The Set-CsTeamsCallingPolicy reference marks `-ExplicitRecordingConsent` as not yet released at the time of writing (December 2026).

The Copilot settings decide whether Copilot can run without a transcript. When organisers turn Copilot off for a meeting, recording and transcription are also turned off. Microsoft Learn documents no setting that applies consent to Copilot separately from recording and transcription.

## Open questions

- Does Copilot coverage apply to Copilot running **Only during the meeting** (no saved transcript) as well as with a transcript?
- Will PSTN endpoints in 1:1 calls stop being auto-consented, and when will the calling-policy consent parameter be released? Watch the participant agreement page.
- How is a consent decision triggered by Copilot recorded in the Purview audit log and the attendance report?
- Why does the roadmap record list only Android and iOS for a phone-keypad feature?

<!-- rationale
risk: Low. This extends a privacy control. At the default (Require participant agreement Off) phone participants are not asked for consent, so today's behaviour continues until an admin turns the policy on.
cost: Low. Microsoft publishes no separate licence or charge for the consent prompt. Copilot is available with Microsoft 365 E7 or as an add-on for eligible Microsoft 365 plans, and Audio Conferencing licensing is required for each organiser or host (included in Microsoft 365 or Office 365 E5, an add-on for Business Standard, E1 or E3); the new cost is admin and communication time.
impact: Low. Only phone participants in meetings and calls of users whose meeting or calling policy requires consent notice the prompt; in a tenant that has not turned consent on, nobody does.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState / default: The Copilot consent extension arrives as admin-opt-in. | Found: No action is required. The consent experience applies automatically when the relevant Explicit Consent policy is enabled. | Fix: Set defaultState to "on" for the extension, and distinguish it from the existing policy default: "The extension applies automatically wherever the relevant Explicit Consent policy is already enabled. The existing consent setting remains Off by default; disabled policies produce no prompt." This is an automatic extension of an existing control, not a new opt-in.
- [contradicted, blocker] Open questions: first bullet / absence: Whether consent covers Copilot without a saved transcript remains an open question. | Found: With this update, consent will also cover Copilot, including scenarios where Copilot is used without recording or transcription. | Fix: Remove the first Open questions bullet. Add to What's changing: "Microsoft's notice MC1593027 explicitly includes Copilot-only scenarios, where recording and transcription are not used."
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: action / consistency: Review is the appropriate action classification for this change. | Found: action: "review" The consent experience applies automatically when the relevant Explicit Consent policy is enabled. | Fix: Set action to "prepare": the extension arrives automatically for organisations already requiring consent, and the briefing recommends communication and support preparation. The standard reserves review for changes that do nothing until someone chooses them.
-->
