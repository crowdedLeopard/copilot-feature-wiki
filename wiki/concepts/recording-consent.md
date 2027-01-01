---
kind: "concept"
title: "Explicit recording and transcription consent in Teams: who must agree before they are recorded?"
slug: "recording-consent"
summary: "A Teams meeting and calling policy setting that mutes participants until they agree to be recorded and transcribed. Administrators use it to decide whose meetings and 1:1 calls require consent, and see each choice in the Purview audit log."
created: "2026-12-05"
updated: "2026-12-06"
version: 2
tags: ["recording-consent","teams","meeting-policy","calling-policy","pstn","meeting-transcripts","privacy","powershell"]
covers: []
sources:
  - title: "Manage participant agreement for recording and transcription"
    url: "https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription"
    kind: "learn"
  - title: "Configure call recording, transcription, and captions in Teams"
    url: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Explicit recording and transcription consent for Audio Conferencing"
    url: "https://learn.microsoft.com/microsoftteams/conferencing-recording-consent"
    kind: "learn"
  - title: "Overview- Recording and transcription for Teams meetings, events, and calls"
    url: "https://learn.microsoft.com/microsoftteams/recording-transcription-overview"
    kind: "learn"
  - title: "Custom in-meeting notification for recording and transcription"
    url: "https://learn.microsoft.com/microsoftteams/recording-transcription-custom-message"
    kind: "learn"
  - title: "Manage Teams recording policies for meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
  - title: "Introduction to Teams recording"
    url: "https://learn.microsoft.com/microsoftteams/teams-recording-policy"
    kind: "learn"
  - title: "Customize meeting invitations (IT admins)"
    url: "https://learn.microsoft.com/microsoftteams/customize-meeting-invitations"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Manage Microsoft Teams meeting recording and transcription options for sensitive meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-recording-options"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "docs"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "docs"
  - title: "Set-CsTeamsMeetingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration"
    kind: "docs"
  - title: "New-CsTeamsRecordingAndTranscriptionCustomMessage"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamsrecordingandtranscriptioncustommessage"
    kind: "docs"
related: ["meeting-policy","meeting-transcripts","auditing","teams-premium","microsoft-teams-new-policy-setting-to-require-explicit-consent-for-recording-and-transcrip","microsoft-teams-explicit-consent-now-covers-copilot-for-phone-participants-pstn","microsoft-teams-ability-for-it-admins-to-customize-the-user-notification-strings-for-recor"]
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
    note: "Default Off (Disabled). Also covers channel meetings and Audio Conferencing; group calls follow the meeting policy."
  - governs: "Whether 1:1 VoIP and PSTN calls require the other participant's consent"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Edit > Require participant agreement for recording and transcription"
      docs: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -ExplicitRecordingConsent <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "The reference gives the default value as Disabled. Not supported for call queue calls."
  - governs: "Whether users can record 1:1 and PSTN calls at all"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Cloud recording for calling"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowCloudRecordingForCalls $false"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "Existing control; does not ask for consent."
  - governs: "Whether users can transcribe 1:1 and PSTN calls at all"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowTranscriptionForCalling $false"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "Existing control; off by default."
  - governs: "Whether a meeting policy shows custom recording and consent notifications"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Recording & transcription > Show customized in-meeting notification for recording and transcription"
      docs: "https://learn.microsoft.com/microsoftteams/recording-transcription-custom-message"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -EnableRecordingAndTranscriptionCustomMessage $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Applies to meetings organised by users with the policy; not supported in 1:1 calls."
  - governs: "Which custom notification and consent text a meeting policy displays"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Recording & transcription > Customize notification"
      docs: "https://learn.microsoft.com/microsoftteams/recording-transcription-custom-message"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -RecordingAndTranscriptionCustomMessageIdentifier <Guid>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "The message set cmdlet's reference states the feature is not fully released and the setting has no effect. Messages are limited to 200 characters."
  - governs: "Which privacy policy URL the recording and transcription notice links to"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting settings > Email invitation > Privacy and security URL"
      docs: "https://learn.microsoft.com/microsoftteams/customize-meeting-invitations"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingConfiguration -LegalURL <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration"
    note: "If unset, Teams shows the Microsoft Entra ID privacy policy where available, otherwise Microsoft's privacy policy. External tenant users and anonymous users see Microsoft's privacy policy instead of the Entra ID policy."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-05"
    note: "New concept page: how explicit recording and transcription consent works in Teams meeting and calling policies, its limits and where to set it."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 76 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: removed the claim that a room device consents for everyone in the room; fixed the privacy URL fallback for external and anonymous users; added that administrators managing calling policies need a valid Teams licence."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 99 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 94
  confirmed: 93
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "419ad0197c649b9a73a2482f6b330179"
---

## What it is

Explicit recording consent is a Teams policy setting that requires participants to agree before they are included in a recording or transcript. Microsoft calls it **Require participant agreement for recording and transcription**, and it exists in two places: the Teams meeting policy (meetings, channel meetings, group calls and Audio Conferencing dial-in) and the Teams calling policy (1:1 VoIP and PSTN calls).

### How it works

When it is on and someone starts recording or transcription, the other participants are muted with camera and content sharing off. The person who started it is treated as having consented. In auto-recorded meetings, everyone who joins is muted. When a participant tries to unmute, turn on their camera or share, Teams asks them **Yes** or **No**. Anyone who answers No gets a view-only experience and cannot start recording or transcription in meetings that require consent.

People who dial in through Audio Conferencing answer on the keypad: **1** consents and unmutes, **2** declines and stays muted.

| Where | Policy | Covers |
|---|---|---|
| Meetings | Teams meeting policy | Meetings created by organisers with the policy, channel meetings, group calls, Audio Conferencing |
| Calls | Teams calling policy | 1:1 VoIP and PSTN calls |

The meeting setting is described per organiser: for organisers with the policy, all their meetings require consent. Two neighbouring settings shape what participants are told: a custom in-meeting notification per meeting policy, and a tenant-wide privacy and security URL that replaces the default privacy statement.

## Why it matters

This is the setting that turns recording from notice into agreement. Microsoft documents it as **Off** (`Disabled`) by default in both policies; with it off, participants are not asked and all participants are included in recordings and transcripts from those organisers' meetings. Where a works council, regulator or customer contract requires recorded consent, the setting and its audit trail are the evidence.

Because meeting and calling policies are separate, a user can be covered in one and not the other. Microsoft's own example shows a team whose calling policy blocks recording still recording meetings and group calls through the global meeting policy. Consent has the same split: turning it on in meeting policies does nothing for 1:1 calls. For how meeting policies are assigned, see [/concepts/meeting-policy/](/concepts/meeting-policy/); for where transcripts live, see [/concepts/meeting-transcripts/](/concepts/meeting-transcripts/).

## Cost and licensing

Microsoft documents explicit consent as a setting inside Teams meeting and calling policies. The Learn pages for the setting publish no separate licence or charge for it at the time of writing (December 2026).

The recording it governs has its own conditions. For 1:1 calls, Microsoft states that convenience recording policy scope includes Teams PSTN calls if the user has Microsoft 365 E5, Office 365 E5, or Microsoft/Office 365 E3 with the Teams Phone add-on. Teams Premium adds sensitivity labels and templates that control who can record; see [/concepts/teams-premium/](/concepts/teams-premium/).

## Risks and limits

- **Off by default.** Until a policy sets it, nobody is asked; everyone in the organiser's meeting is included in the recording and transcript.
- **Auto-consented endpoints.** Teams Rooms on Android and Windows, Cloud Video Interop and Direct Guest Join devices, and PSTN endpoints in 1:1 calls are consented automatically and logged as 'not applicable' or 'auto consent'.
- **Unsupported endpoints are view-only.** CarPlay, old native clients and Teams Displays cannot give consent, so those users cannot speak once recording starts.
- **Call queue calls are not covered.** Microsoft states explicit consent is not supported for call queue calls.
- **Compliance recording.** Microsoft's recording overview marks participant consent as not supported for third-party compliance recording, while the Audio Conferencing consent page lists compliance recording among the recording types explicit consent includes. Confirm with your recording provider before relying on either.
- **Consent data can be hidden from organisers.** When the attendance report is disabled or a participant is not in it, organisers and co-organisers don't see consent data; administrators still see it in the audit log.
- **Custom messages have limits.** They cannot exceed 200 characters and are not supported in 1:1 calls. The PowerShell reference for creating custom message sets states the feature has not been fully released and the setting will have no effect.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether meetings of organisers with this policy require participants, including dial-in callers, to consent</strong><br><small>User</small><br><small class="controls__note">Default Off (Disabled). Also covers channel meetings and Audio Conferencing; group calls follow the meeting policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting Policies › policy › Recording &amp; Transcription › Require participant agreement for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ExplicitRecordingConsent Enabled</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether 1:1 VoIP and PSTN calls require the other participant's consent</strong><br><small>User</small><br><small class="controls__note">The reference gives the default value as Disabled. Not supported for call queue calls.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Edit › Require participant agreement for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/teams-calling-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -ExplicitRecordingConsent &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can record 1:1 and PSTN calls at all</strong><br><small>User</small><br><small class="controls__note">Existing control; does not ask for consent.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Cloud recording for calling <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowCloudRecordingForCalls $false</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe 1:1 and PSTN calls at all</strong><br><small>User</small><br><small class="controls__note">Existing control; off by default.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowTranscriptionForCalling $false</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a meeting policy shows custom recording and consent notifications</strong><br><small>User</small><br><small class="controls__note">Applies to meetings organised by users with the policy; not supported in 1:1 calls.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Show customized in-meeting notification for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/recording-transcription-custom-message" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -EnableRecordingAndTranscriptionCustomMessage $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which custom notification and consent text a meeting policy displays</strong><br><small>User</small><br><small class="controls__note">The message set cmdlet's reference states the feature is not fully released and the setting has no effect. Messages are limited to 200 characters.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Customize notification <a href="https://learn.microsoft.com/microsoftteams/recording-transcription-custom-message" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -RecordingAndTranscriptionCustomMessageIdentifier &lt;Guid&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which privacy policy URL the recording and transcription notice links to</strong><br><small>Tenant</small><br><small class="controls__note">If unset, Teams shows the Microsoft Entra ID privacy policy where available, otherwise Microsoft's privacy policy. External tenant users and anonymous users see Microsoft's privacy policy instead of the Entra ID policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting settings › Email invitation › Privacy and security URL <a href="https://learn.microsoft.com/microsoftteams/customize-meeting-invitations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingConfiguration -LegalURL &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Teams Administrator and Teams Communications Administrator can manage both meeting and calling policies; Teams Telephony Administrator can manage calling policies. For calling-policy management, the administrator account must have a valid Teams license. A policy reaches users only once assigned, directly or through a group; users without a custom policy get the Global policy.

The meeting and calling consent settings are independent and should be set together. Consent applies only where recording or transcription is allowed in the first place, which is why the calling recording and transcription rows are here.

**Watching it.** Each participant's choice appears in the meeting attendance and engagement report and in Microsoft Purview Audit, using the **Added information about meeting participants** filter for meetings and **Added information about call participants** for calls. See [/concepts/auditing/](/concepts/auditing/).

## What to check

- Check the Global meeting policy and each custom meeting policy for **Require participant agreement for recording and transcription**, and note which organisers hold a policy with it on.
- Check calling policies for the same setting, so 1:1 and PSTN calls match meetings.
- List Teams Rooms and Cloud Video Interop devices used for recorded meetings, since they consent automatically.
- Confirm whether your call queues or third-party compliance recording carry calls that need consent.
- Set the privacy and security URL so the consent notice links to your own privacy statement.
- Search Purview Audit for consent records from a test meeting before relying on them as evidence.

## Open questions

- Does explicit consent apply to Copilot in meetings that run without a saved transcript? Microsoft's plan is described in [/features/microsoft-teams-explicit-consent-now-covers-copilot-for-phone-participants-pstn/](/features/microsoft-teams-explicit-consent-now-covers-copilot-for-phone-participants-pstn/); watch the participant agreement page on Learn.
- Does the setting apply to Teams events, which have their own recording policies?
- Which documentation is correct about compliance recording and consent?
- When will custom message sets created in PowerShell take effect?

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: Meeting consent is configured in Teams admin center at Meetings > Meeting Policies > policy > Recording & Transcription > Require participant agreement for recording and transcription. | Found: Under Meetings, select Meeting Policies. Within your chosen policy, navigate to the Recording & Transcription section. Toggle the Require participant agreement for recording and transcription setting On or Off. | Fix: Keep the path. Add to controls[0].note and its rendered note: 'The participant agreement guide permits admin center configuration, but the Audio Conferencing guide says PowerShell must be used to configure explicit consent (https://learn.microsoft.com/microsoftteams/conferencing-recording-consent).' | Source: https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription
- [supported, minor] controls[1].api / command: Set-CsTeamsCallingPolicy -Identity <policy name> -ExplicitRecordingConsent <String> configures explicit consent for 1:1 Teams and PSTN calls. | Found: This feature has not been released yet and will have no changes if it is enabled or disabled. This setting controls whether users must provide or obtain explicit consent before recording a 1:1 PSTN or Teams call. | Fix: Keep the call. Add to controls[1].note and its rendered note: 'The call configuration guide describes consent as available, but the Set-CsTeamsCallingPolicy reference says ExplicitRecordingConsent has not been released and enabling or disabling it has no effect (https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy).' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy
- [supported, minor] controls[4].api / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -EnableRecordingAndTranscriptionCustomMessage $true enables custom recording and transcription notifications. | Found: This feature has not been fully released yet, so the setting will have no effect. This policy controls whether custom strings can be shown for recording and transcription in user's Teams meetings. | Fix: Keep the call. Add to controls[4].note and its rendered note: 'The UI guide describes custom messages as available, but the Set-CsTeamsMeetingPolicy reference says EnableRecordingAndTranscriptionCustomMessage has not been fully released and has no effect (https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy).' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
- [supported, minor] controls[5].api / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -RecordingAndTranscriptionCustomMessageIdentifier <Guid> selects the custom meeting notification message set. | Found: This feature has not been fully released yet, so the setting will have no effect. This attribute holds the unique identifier for the custom recording and transcription meeting message. It stores a GUID that points to the CustomMessage in TeamsCustomMessageConfiguration. | Fix: Keep the call and the existing message-set warning. Add to controls[5].note and its rendered note: 'The Set-CsTeamsMeetingPolicy reference also says RecordingAndTranscriptionCustomMessageIdentifier has not been fully released and has no effect (https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy).' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
- [supported, minor] Risks and limits / Compliance recording / applicability: Microsoft's recording overview marks participant consent as unsupported for third-party compliance recording. | Found: Property | Native convenience recording | Third-party compliance recording ... Participant consent supported | Yes | No | Fix: Replace 'Microsoft's recording overview marks participant consent as not supported for third-party compliance recording' with 'Microsoft's Introduction to Teams recording marks participant consent as not supported for third-party compliance recording (https://learn.microsoft.com/microsoftteams/teams-recording-policy)'. The separate recording-transcription-overview page does not contain that comparison. | Source: https://learn.microsoft.com/microsoftteams/teams-recording-policy
- [contradicted, minor] What to check / Search Purview Audit / consistency: The audit-search control requested by What to check is represented in the controls table. | Found: Search Purview Audit for consent records from a test meeting before relying on them as evidence. The controls table contains consent, call recording, transcription, custom notification and privacy URL rows, but no audit-search row. | Fix: Remove the What to check bullet 'Search Purview Audit for consent records from a test meeting before relying on them as evidence.' Keep the audit filters in Watching it; do not add a controls-table row.
-->
