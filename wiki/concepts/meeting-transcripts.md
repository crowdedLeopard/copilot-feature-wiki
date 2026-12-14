---
kind: "concept"
title: "Meeting transcripts: who can create them, where they live and who can read them"
slug: "meeting-transcripts"
summary: "A Teams meeting transcript is the saved written record of a meeting. Administrators decide who can create one, how long it is kept, and whether Copilot, apps and agents can read it."
created: "2026-11-19"
updated: "2026-11-20"
version: 2
tags: ["meeting-transcripts","teams","meeting-policy","intelligent-recap","work-iq","microsoft-graph","ediscovery","privacy","retention"]
covers: []
sources:
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Manage transcript API access for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    kind: "learn"
  - title: "Teams meeting recording and transcript storage and permissions in OneDrive and SharePoint"
    url: "https://learn.microsoft.com/microsoftteams/tmr-meeting-recording-change"
    kind: "learn"
  - title: "Manage Teams recording expiration policy"
    url: "https://learn.microsoft.com/microsoftteams/manage-teams-recording-expiration-policy"
    kind: "learn"
  - title: "Manage Teams meeting transcription"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    kind: "learn"
  - title: "Manage Microsoft Teams meeting recording and transcription options for sensitive meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-recording-options"
    kind: "learn"
  - title: "Manage Teams recording policies for meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
  - title: "Overview- Recording and transcription for Teams meetings, events, and calls"
    url: "https://learn.microsoft.com/microsoftteams/recording-transcription-overview"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy?view=teams-ps"
    kind: "learn"
  - title: "Understand costs for Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/understand-costs"
    kind: "learn"
  - title: "Work IQ overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/"
    kind: "learn"
related: ["meeting-policy","work-iq","retention","sensitivity-labels","work-iq-real-time-transcripts","microsoft-teams-admins-can-control-profanity-filtering-in-meeting-transcripts","microsoft-teams-audio-announcement-for-recording-and-transcription","microsoft-teams-enhanced-copilot-and-ai-controls-for-meetings"]
controls:
  - governs: "Whether users with a meeting policy can transcribe meetings and group calls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "On by default for new policies. The organizer and the user who starts the transcript both need it on."
  - governs: "Whether transcription is allowed in events up to 1,000 attendees"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Transcription for events up to 1k attendees"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -TranscriptionForWebinar $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Large-audience events use -TranscriptionForTownhall; both on by default. The reference marks events policies preview and types the parameter String (default Enabled); the guide shows $true."
  - governs: "Whether organizers' meetings default to Copilot with a saved transcript"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Recording & transcription > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot EnabledWithTranscriptDefaultOn"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    note: "The default value, EnabledWithTranscript, is enforced and organizers cannot change it. Needs an add-on Microsoft Copilot licence."
  - governs: "Whether recordings and transcripts automatically expire, and after how many days"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Recording & transcription > Recordings and transcriptions automatically expire"
      docs: "https://learn.microsoft.com/microsoftteams/manage-teams-recording-expiration-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -NewMeetingRecordingExpirationDays <days>"
      docs: "https://learn.microsoft.com/microsoftteams/manage-teams-recording-expiration-policy"
    note: "General default is 120 days; maximum default for A1 users is 30 days; published Teams event recordings expire after 30 days, extendable to 90. Only new files are affected. -1 (PowerShell only) never expires."
  - governs: "Whether apps and agents can read meeting transcripts through Microsoft Graph"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting settings > Transcript API access > Microsoft Graph access"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingConfiguration -Identity Global -EnableGraphTranscriptAccess $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    note: "Off by default. Individual apps are then allowed or blocked through API permissions in the Microsoft Entra admin center."
  - governs: "Whether transcripts read through Microsoft Graph include speaker attribution"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting settings > Transcript API access > Microsoft Graph access > Configure > Include speaker attribution"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingConfiguration -Identity Global -EnableAttributedTranscripts $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    note: "Off by default. Applies only to Microsoft Graph; Work IQ transcripts include speaker names."
  - governs: "Whether apps and agents can receive real-time transcripts through Work IQ"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting settings > Transcript API access > WorkIQ access"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingConfiguration -Identity Global -EnableWorkIQTranscriptAccess $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    note: "Off by default and independent of Graph access. The organizer's organisation setting applies. Needs the latest Teams PowerShell module."
confidence: "medium"
dependents: 12
changes:
  - date: "2026-11-19"
    note: "New concept page: how Teams meeting transcripts are created, stored, expired and exposed to Copilot, Graph and Work IQ."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 92 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected expiry defaults (A1 users and published event recordings), removed the transcript-size open question, noted events-policy preview status, and aligned the checklist with the controls table."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 103 statements not yet confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 114 statements not yet confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 108 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-14"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 108
  confirmed: 107
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "bd3a5b07fa7da125ffacea878c0bfa3a"
---

## What it is

A **meeting transcript** is the written record Teams makes of what was said in a meeting or event, with timestamps and speaker attribution. It is a file stored alongside the recording in OneDrive and SharePoint, so it is both a Teams feature and stored content that other tools can read.

### How it is made and stored

- **Two settings must agree.** Transcription is both a per-organizer and per-user policy setting: the organizer must have it on, and so must the user who starts the transcript. The Transcription setting in a meeting policy is on by default for new policies.
- **Storage follows the recording.** For meetings and events, the recording normally saves to the organizer's OneDrive, even if the organizer did not attend. Channel meetings save to a Recordings folder in the channel's SharePoint site.
- **Live captions are not transcripts.** Live captions give real-time subtitles, and Teams does not save them.
- **Meetings, events and calls have separate policies.** Events have their own transcription settings in events policies, and voice calling policies control 1:1 calls.

### Who else reads a transcript

Other features take the transcript as input. The Copilot meeting policy changes how Copilot works, and intelligent recap depends on transcript availability. Apps and agents can read transcripts through Microsoft Graph or, while the meeting runs, through Work IQ (see [Work IQ](/concepts/work-iq/)). Both routes are separate settings from transcription itself, and both are off by default.

## Why it matters

A transcript turns a conversation into searchable text. That makes it useful to Copilot and agents, and sensitive for the same reason: whatever was said aloud can end up in a file that others can open, search and feed to AI. The settings decide who may create one, how long it is kept and which apps may read it.

Left at defaults, creation is wide open. Microsoft states that in the global policy for both meetings and events, recording and transcription are on by default. Reading by apps and agents is the opposite: Graph access and Work IQ access are both off until an administrator turns them on, so enabling them is a deliberate decision. Because meetings, events and 1:1 calls each have their own policy, a restriction set in one place does not carry to the others.

## Cost and licensing

The transcription admin page marks Teams Premium only against specific features and states no licence for the Transcription policy setting itself. The licences it and related pages do state:

- **Live translated transcription:** the organizer must have a Teams Premium licence for attendees to use it.
- **Copilot in Teams meetings:** an add-on Microsoft Copilot licence for the intended users.
- **Intelligent recap:** users with a Teams Premium or Microsoft Copilot licence get it automatically; the transcription policy also controls it.
- **Enforcing who can record and transcribe by sensitivity label or template:** listed against a Teams Premium or Copilot licence. Microsoft's recording and transcription overview describes this label and template control for organizers with Teams Premium, while the sensitive-meetings table says Teams Premium/Copilot.
- **Storage:** recording files count toward your OneDrive and SharePoint quota, and Microsoft gives 400 MB as the size of a one-hour recording.

Charges for apps and agents that read transcripts belong to those products; see [Work IQ](/concepts/work-iq/).

## Risks and limits

- **Policies do not line up across meetings and calls.** Turning transcription off in a calling policy leaves meetings and events to their own policies, and users without a custom assignment keep the global policy, where transcription is on by default.
- **Expiry is not retention.** Recordings and transcripts expire after 120 days by default and move to the recycle bin; the maximum default expiration time for A1 users is 30 days, and published Teams event recordings expire after 30 days, extendable to 90 days. Changes affect only newly created files, and a recording moved from its original location is no longer affected. Microsoft says expiry does not enforce compliance requirements; use [Purview retention](/concepts/retention/) for that.
- **Turning Copilot off turns transcription off.** When an organizer turns Copilot off for a meeting, recording and transcription are also turned off for it.
- **The Copilot default forces saved transcripts.** The default Copilot policy value, On with saved transcript required, is enforced: organizers cannot change it per meeting.
- **Graph access is all-or-nothing at tenant level.** While the Microsoft Graph access toggle is off, apps and agents cannot read transcripts whatever permissions they hold. Once it is on, individual apps are allowed or blocked through Microsoft Entra API permissions.
- **Work IQ changes are not immediate and do not cut live transcripts.** The organizer's organisation decides, a change can take time to apply, and turning access off does not stop transcripts apps are already receiving.
- **Work IQ access is not a transcription switch.** Turning it off does not turn off transcription, and Copilot, Facilitator and intelligent recap keep working as configured.
- **Participants may not know.** The audio announcement for recording and transcription is Disabled by default, and does not cover PSTN users.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users with a meeting policy can transcribe meetings and group calls</strong><br><small>User</small><br><small class="controls__note">On by default for new policies. The organizer and the user who starts the transcript both need it on.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether transcription is allowed in events up to 1,000 attendees</strong><br><small>User</small><br><small class="controls__note">Large-audience events use -TranscriptionForTownhall; both on by default. The reference marks events policies preview and types the parameter String (default Enabled); the guide shows $true.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Transcription for events up to 1k attendees <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -TranscriptionForWebinar $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organizers' meetings default to Copilot with a saved transcript</strong><br><small>User</small><br><small class="controls__note">The default value, EnabledWithTranscript, is enforced and organizers cannot change it. Needs an add-on Microsoft Copilot licence.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -Copilot EnabledWithTranscriptDefaultOn</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether recordings and transcripts automatically expire, and after how many days</strong><br><small>User</small><br><small class="controls__note">General default is 120 days; maximum default for A1 users is 30 days; published Teams event recordings expire after 30 days, extendable to 90. Only new files are affected. -1 (PowerShell only) never expires.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Recordings and transcriptions automatically expire <a href="https://learn.microsoft.com/microsoftteams/manage-teams-recording-expiration-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -NewMeetingRecordingExpirationDays &lt;days&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/manage-teams-recording-expiration-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether apps and agents can read meeting transcripts through Microsoft Graph</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. Individual apps are then allowed or blocked through API permissions in the Microsoft Entra admin center.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting settings › Transcript API access › Microsoft Graph access <a href="https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingConfiguration -Identity Global -EnableGraphTranscriptAccess $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether transcripts read through Microsoft Graph include speaker attribution</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. Applies only to Microsoft Graph; Work IQ transcripts include speaker names.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting settings › Transcript API access › Microsoft Graph access › Configure › Include speaker attribution <a href="https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingConfiguration -Identity Global -EnableAttributedTranscripts $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether apps and agents can receive real-time transcripts through Work IQ</strong><br><small>Tenant</small><br><small class="controls__note">Off by default and independent of Graph access. The organizer's organisation setting applies. Needs the latest Teams PowerShell module.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting settings › Transcript API access › WorkIQ access <a href="https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingConfiguration -Identity Global -EnableWorkIQTranscriptAccess $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Policies take effect for users through assignment: the global policy covers everyone without a custom assignment, and custom policies are assigned to users or groups.

These controls sit on the same Microsoft pages but are not in the table: `-ExplicitRecordingConsent Enabled` in the meeting policy requires participants to consent to being recorded or transcribed; `-RecordingAndTranscriptionAudioNotification Enabled` in the meeting and calling policies turns on audio announcements; `-ChannelRecordingDownload Block` saves channel recordings and transcripts to a view-only folder; and a per-organizer setting, on by default, lets organizers stop participants copying or forwarding transcripts.

For Work IQ, turning the setting on is not enough: AI must be allowed in the meeting, transcription must be running (Work IQ does not start it), and the app must act for a signed-in user with the permissions it needs in Microsoft Entra ID.

To find transcripts, use eDiscovery in the Microsoft Purview portal. To delete them, an auto-apply retention label policy can target recordings and their transcripts; the minimum retention period is one day. To check why a user cannot transcribe, run the Teams transcripts diagnostic in the Microsoft 365 admin centre, which is not available for Microsoft 365 Government, 21Vianet or Germany. Link: [Teams meeting policy](/concepts/meeting-policy/).

## What to check

- Review the Transcription setting in the global meeting policy and in each custom policy, and note who is assigned each.
- Compare the events policy transcription toggles with the meeting policy, so one scenario does not stay open when you close another.
- Check the Copilot value in each meeting policy, and whether a saved transcript is required.
- Confirm whether Microsoft Graph access, speaker attribution and Work IQ access are on or off in Meeting settings.
- Review the expiry setting and the default expiration time.
- Check organizers' OneDrive quota before encouraging transcription at scale.

## Open questions

- Does Microsoft state a licence requirement for the base Transcription policy setting? The transcription admin page does not.
- How does an auto-apply retention label policy interact with the expiry setting when both apply to the same transcript? Not yet documented on the pages read.
- Which Microsoft Entra permission names allow an app to read Graph transcripts? The transcript API page points to the Entra admin centre without listing them.

<!-- verifier-findings (2026-12-14, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: Participants may not know / applicability: The recording and transcription audio announcement policy does not cover PSTN users. | Found: This policy doesn't control audio announcements for PSTN users or for Teams users in 1:1 calls between Teams and PSTN. Audio announcements for these scenarios are enabled by default. | Fix: Replace the bullet's sentence with: 'The audio announcement policy for recording and transcription is Disabled by default; it does not control PSTN users or Teams users in 1:1 Teams-to-PSTN calls, where announcements are enabled by default.' | Source: https://learn.microsoft.com/microsoftteams/manage-meeting-recording-options
- [supported, minor] controls[2].api / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot EnabledWithTranscriptDefaultOn defaults meetings to Copilot with a saved transcript. | Found: To set the organizer's default Copilot option to During and after the meeting and allow them to change it, use the following script: ... Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot EnabledWithTranscriptDefaultOn | Fix: Keep the guide-backed call. Append to controls[2].note: 'As of December 2026, the guide documents EnabledWithTranscriptDefaultOn, but the cmdlet reference lists only Enabled and EnabledWithTranscript: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps.' | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-transcription
- [supported, minor] Governance controls: controls outside the table / command: RecordingAndTranscriptionAudioNotification Enabled in a meeting policy turns on audio announcements. | Found: For example, to enable announcements in the global meeting and calling policies, run: ... Set-CsTeamsMeetingPolicy -Identity Global -RecordingAndTranscriptionAudioNotification Enabled | Fix: Append: 'As of December 2026, the sensitive-meetings guide documents the meeting-policy command as operational, but its reference says the feature is not fully released and the setting has no effect: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps#-recordingandtranscriptionaudionotification.' | Source: https://learn.microsoft.com/microsoftteams/manage-meeting-recording-options
- [supported, minor] Governance controls: controls outside the table / command: RecordingAndTranscriptionAudioNotification Enabled in a calling policy turns on audio announcements. | Found: For example, to enable announcements in the global meeting and calling policies, run: ... Set-CsTeamsCallingPolicy -Identity Global -RecordingAndTranscriptionAudioNotification Enabled | Fix: Append: 'As of December 2026, the sensitive-meetings guide documents the calling-policy command as operational, but its reference says the feature is not fully released and the setting has no effect: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy?view=teams-ps#-recordingandtranscriptionaudionotification.' | Source: https://learn.microsoft.com/microsoftteams/manage-meeting-recording-options
- [supported, minor] Open questions: retention labels and expiration / absence: The cited pages do not explain how auto-apply retention labels interact with transcript expiration. | Found: Searched: Teams transcript auto apply retention label expiration retention precedence. Read cited storage, expiration and sensitive-meetings pages; also manage-teams-recording-compliance and retention-policies-sharepoint, which document retention taking precedence. | Fix: Remove the open question beginning 'How does an auto-apply retention label policy interact'. The answer is documented at https://learn.microsoft.com/microsoftteams/manage-teams-recording-compliance and https://learn.microsoft.com/purview/retention-policies-sharepoint: retention takes precedence over permanent deletion. No replacement paragraph is needed.
- [supported, minor] Open questions: Microsoft Entra permission names / absence: The transcript API admin page points to Microsoft Entra without listing the Graph permission names. | Found: Searched: Microsoft Graph calltranscript get permissions OnlineMeetingTranscript.Read.All. Read meeting-transcript-api-access and graph/api/calltranscript-get: the admin page omits permission names; the Graph reference supplies them. | Fix: Remove the open question beginning 'Which Microsoft Entra permission names'. The permissions are documented at https://learn.microsoft.com/graph/api/calltranscript-get?view=graph-rest-1.0, including OnlineMeetingTranscript.Read.All and OnlineMeetingTranscript.Read.Chat. No replacement paragraph is needed.
- [contradicted, minor] What to check: OneDrive quota / consistency: Every control the checklist asks administrators to review has a corresponding controls-table row. | Found: Check organizers' OneDrive quota before encouraging transcription at scale. | The table lists transcription, event transcription, Copilot, expiration, Graph access, speaker attribution and Work IQ access, but no OneDrive quota control. | Fix: Remove the checklist bullet 'Check organizers' OneDrive quota before encouraging transcription at scale.' Keep the storage quota information in Cost and licensing; do not add a control row.
- [supported, minor] Sources / behaviour: Additional Microsoft references substantiate command checks and answer the retention and Graph-permission questions. | Found: Delegated (work or school account) | OnlineMeetingTranscript.Read.All (for online meetings) ... Application | OnlineMeetingTranscript.Read.All, OnlineMeetingTranscript.Read.Chat (for online meetings) | Fix: Add these Microsoft pages together to sources: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps; https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration?view=teams-ps; https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy?view=teams-ps; https://learn.microsoft.com/microsoftteams/manage-teams-recording-compliance; https://learn.microsoft.com/purview/retention-policies-sharepoint; https://learn.microsoft.com/graph/api/calltranscript-get?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/calltranscript-get?view=graph-rest-1.0
-->
