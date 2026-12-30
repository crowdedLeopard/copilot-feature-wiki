---
title: "Microsoft Teams: intelligent recap without saving a transcript"
slug: "teams-intelligent-recap-without-saving-transcript"
roadmapId: 558286
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot-licensed organisers can get an AI summary of a scheduled meeting without retaining a transcript or recording. The summary is a read-only Word file in the organiser's OneDrive that expires after 120 days by default."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "per-user"
  notes: "Requires a Microsoft 365 Copilot licence for the organiser and for attendees who view the summary. Availability requires the organiser's policy to allow Copilot and intelligent recap without a saved transcript, Allow Copilot to be set to Only during the meeting, intelligent recap to be on for the meeting, and no recording or transcription to be started automatically or manually."
audiences: ["m365-admin","compliance","service-owner","end-user"]
tags: ["teams","intelligent-recap","copilot","transcripts","meeting-policy","retention","ediscovery","onedrive"]
sources:
  - title: "Microsoft 365 Roadmap 558286"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558286"
    kind: "roadmap"
  - title: "MC1275312: (Updated) Microsoft Teams: AI meeting recap without transcript to meet compliance policies"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1275312"
    kind: "message-center"
  - title: "Intelligent recap in Teams meetings without saving transcripts"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts"
    kind: "learn"
  - title: "Manage intelligent recap for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    kind: "learn"
  - title: "Manage Teams meeting transcription"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    kind: "learn"
  - title: "Memory for Microsoft Teams Meetings"
    url: "https://learn.microsoft.com/microsoftteams/ai-archive-teams-meetings"
    kind: "learn"
  - title: "Enable sensitivity labels for files in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Expiry of recap documents for non-transcribed meetings (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents"
    kind: "learn"
  - title: "Intelligent recap on or off (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-intelligent-recap-by-meeting-type"
    kind: "learn"
  - title: "Intelligent recap on or off (PowerShell)"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#turn-off-intelligent-recap"
    kind: "learn"
  - title: "Copilot in meetings and events (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription#manage-copilot-for-teams-meetings-and-events"
    kind: "learn"
videos: []
related: ["microsoft-teams-automatic-recording-and-transcription-choices-align-with-admin-policies","microsoft-teams-tenant-policy-controls-who-can-record-and-transcribe"]
controls:
  - governs: "Expiry of recap documents for non-transcribed meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Set a default expiration time for Intelligent Recap .docx files for non-transcribed meetings"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy> -IntelligentRecapDocxFileExpirationDays 180"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents"
    note: "Recap article: 1 to 9999 days, or -1 for no expiry. PowerShell reference: 1 to 99999 days; -1 support is rolling out and falls back to 120 days until available in the tenant."
  - governs: "Intelligent recap on or off"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap > Off"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-intelligent-recap-by-meeting-type"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#turn-off-intelligent-recap"
    note: "Meeting-type UI controls are rolling out and might not be available in your tenant yet; they apply to newly created meetings when AllowIntelligentRecap is true."
  - governs: "Copilot in meetings and events"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Recording & transcription > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription#manage-copilot-for-teams-meetings-and-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy> -Copilot Enabled"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription#manage-copilot-for-teams-meetings-and-events"
    note: "Other -Copilot values on the Learn page: EnabledWithTranscript (the default), EnabledWithTranscriptDefaultOn and Disabled. The cmdlet reference lists only Enabled and EnabledWithTranscript."
confidence: "high"
created: "2026-11-13"
updated: "2026-12-10"
roadmapModified: "2026-11-04T00:02:09"
changes:
  - date: "2026-11-13"
    note: "Initial briefing"
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected after verification: softened unsupported claims on prior use, recap elements, identities and permissions, and cost; added the MC1275312 rollout window, in-meeting roles and meeting memory preview status."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-16"
    note: "Corrected after verification: cost rating raised from low to medium because the Copilot licence is documented as an add-on prerequisite; added the sensitivity labels source."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 70 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Removed the open question on auto-applying sensitivity labels, which Microsoft documents for Word files in OneDrive; noted that the PowerShell reference says the recap settings have no effect yet."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected availability to the documented prerequisites, re-cited the expiry and recap-off controls to the recap management article, added the Teams admin center Off option for intelligent recap, and removed the eDiscovery sampling step."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 80 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the PowerShell reference note: it now documents the expiry and recap-off settings; added its 1 to 99999 day range, new-recaps-only scope and the rolling-out -1 (no expiry) value."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 82 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 83 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 86 statements confirmed"
version: 7
verification:
  status: "verified"
  date: "2026-12-30"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 86
  confirmed: 86
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "b1c4d1adc097bd5db7c5e53760d7c1ee"
---

## What's changing

The full intelligent recap experience includes transcription and recordings. This feature adds an alternative: a meeting organiser with a Microsoft 365 Copilot licence can enable an AI summary for a **scheduled meeting** without saving a transcript or recording, from meeting options before the meeting or by Copilot-licensed organisers, co-organisers and presenters during the meeting. After the meeting the **AI summary** appears on the Recap tab for attendees in the organiser's organisation who hold a Copilot licence. The roadmap item says other recap elements, including chapters, topics, mentions and audio recap, may not be available.

The roadmap item describes the in-meeting option as available to organisers and eligible participants. Microsoft's notice MC1275312 is not consistent on this: its in-meeting controls paragraph says participants cannot change the setting, while its compliance table says organisers or participants with Copilot licences can toggle it during the meeting.

Transcription data is held in a service-managed cache during generation and purged within a day; no transcript or recording is retained. The summary is stored as a **read-only Word document in the Meetings folder of the organiser's OneDrive**. It expires after **120 days** by default; administrators can change the expiry period per meeting policy (the documented range and the no-expiry value are under Governance controls). The documents are indexed for Purview eDiscovery and support legal hold. Organisers can delete the summary from the Recap tab or OneDrive; deleting in one place deletes both. Guests and external attendees cannot view it.

Intelligent recap is enabled by default in Teams meeting policies. Availability requires the organiser's policy to allow Copilot and intelligent recap without a saved transcript, Allow Copilot to be set to Only during the meeting, intelligent recap to be on for the meeting, and no recording or transcription to be started automatically or manually. The roadmap item lists it as Launched with a target of October CY2026. MC1275312 (updated 27 July 2026) gives Microsoft's expected rollout: Targeted Release from early October to mid-October 2026, and General Availability (Worldwide) from mid-October to late October 2026. The roadmap item lists desktop, Mac, web, iOS and Android.

## Why it matters

Microsoft positions this experience for organisations that restrict transcript or recording retention for compliance reasons. It gives those organisations AI meeting notes without a saved transcript or recording. Legal and employee-representative stakeholders may find that relevant, but that is this wiki's analysis, not a request Microsoft reports.

Eligible users can use it without a separate administrator rollout; organisers then choose, in meeting options or during the meeting, whether a given meeting gets a summary. The compliance question shifts from "do we allow transcripts" to "how long do AI summaries live and where". The summary is stored in the organiser's OneDrive and expires after 120 days by default. The feature article does not say what happens to a summary if the organiser's account is deleted before it expires, so that is a decision to confirm.

## Risk assessment

**Data exposure**
- The summary can contain decisions, names and sensitive topics; Microsoft documents it as viewable by Copilot-licensed attendees in the organiser's organisation. Unlicensed attendees and externals cannot view it, which may surprise participants.
- Stored as a Word file in the organiser's OneDrive, so check whether your OneDrive sharing restrictions, sensitivity labels and DLP policies cover it; the feature article does not say how these apply to summaries, and sensitivity labels need to be enabled and configured for OneDrive files.

**Security & identity**
- Access is documented as attendees in the organiser's organisation who hold a Copilot licence; guests and external attendees cannot access the summary.

**Autonomy & actions**
- Not applicable.

**Change & support**
- Availability requires the organiser's policy to allow Copilot and intelligent recap without a saved transcript, Allow Copilot to be set to Only during the meeting, intelligent recap to be on for the meeting, and no recording or transcription to be started automatically or manually. Organisations that promised staff "no AI notes without consent" need to review meeting policies now.
- Confusion about why some attendees cannot see the summary (licence) and why some recap elements, such as chapters, may be missing (no transcript).

## Cost and licensing

- The feature article says organisers with a Microsoft Copilot licence can generate the summary and attendees with a Copilot licence can view it. MC1275312 names the M365 Copilot (Premium) licence.
- Microsoft documents no separate meter for this experience in the feature guidance at the time of writing (November 2026).
- Indirect: policy review, communications, and OneDrive storage for summaries (small).

## Scope

- Scheduled meetings only; not ad hoc meetings or calls.
- The organiser and viewers need Copilot licences; viewers must be attendees in the organiser's organisation. The organiser's policy and meeting settings must meet the feature prerequisites.
- Worldwide (standard multi-tenant). Government cloud dates not published for this item.
- All platforms: desktop, Mac, web, iOS, Android.

## Governance guidance

### Before rollout
- Decide the expiry period for AI summaries per meeting policy (default 120 days) in line with your records policy.
- Decide whether any user groups should have intelligent recap disabled entirely (`-AllowIntelligentRecap $false` turns off recap in all modes while keeping Copilot).
- Update meeting etiquette and privacy notices to cover AI summaries without transcripts.

### At rollout
- Set `-IntelligentRecapDocxFileExpirationDays` on the relevant meeting policies.
- Tell organisers where the summary lives, who can see it and how to delete it.

### After rollout
- Review the expiry setting after six months against actual use.
- Watch the companion meeting memory feature: Learn documents it as in preview and available only to organisations in the Teams TAP programme, with a default expiration of five years (1,825 days) that administrators can change and that Purview retention policies take precedence over.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Expiry of recap documents for non-transcribed meetings</strong><br><small>User</small><br><small class="controls__note">Recap article: 1 to 9999 days, or -1 for no expiry. PowerShell reference: 1 to 99999 days; -1 support is rolling out and falls back to 120 days until available in the tenant.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Set a default expiration time for Intelligent Recap .docx files for non-transcribed meetings <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy&gt; -IntelligentRecapDocxFileExpirationDays 180</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Intelligent recap on or off</strong><br><small>User</small><br><small class="controls__note">Meeting-type UI controls are rolling out and might not be available in your tenant yet; they apply to newly created meetings when AllowIntelligentRecap is true.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap › Off <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-intelligent-recap-by-meeting-type" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#turn-off-intelligent-recap" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot in meetings and events</strong><br><small>User</small><br><small class="controls__note">Other -Copilot values on the Learn page: EnabledWithTranscript (the default), EnabledWithTranscriptDefaultOn and Disabled. The cmdlet reference lists only Enabled and EnabledWithTranscript.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription#manage-copilot-for-teams-meetings-and-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy&gt; -Copilot Enabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription#manage-copilot-for-teams-meetings-and-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The expiry is the control that matters for data minimisation: it sets how long the summary document stays in the organiser's OneDrive (120 days by default). Both settings are meeting policy settings, and the Copilot meeting policy page says policies can be applied to groups or individual users. The full parameter list is in the [Set-CsTeamsMeetingPolicy reference](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy). The feature article says AI summary documents support Purview eDiscovery and legal hold.

The [recap management article](https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings) and Set-CsTeamsMeetingPolicy reference both document the expiry and recap-disable settings ([-IntelligentRecapDocxFileExpirationDays](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-intelligentrecapdocxfileexpirationdays), [-AllowIntelligentRecap](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-allowintelligentrecap)). The PowerShell reference says expiry changes apply only to newly generated recaps, not existing files. The recap management article lists 1 to 9999 days; the PowerShell reference lists 1 to 99999 days. The recap management article documents -1 for no expiry, but the PowerShell reference says support for -1 is rolling out and that setting -1 falls back to 120 days until available in the tenant.

## Open questions

- Behaviour when the organiser's account is deleted before the summary expires, including whether Recap access continues.
- Government cloud availability.

<!-- rationale
risk: Medium. It is automatically available to Copilot-licensed users and creates a new AI-generated record with its own lifecycle, though no transcript or recording is saved.
cost: Medium. Organisers and attendees who view the summary need a Copilot licence, documented as an add-on prerequisite. The feature guidance documents no separate meter at the time of writing (November 2026).
impact: High. Intelligent recap is enabled by default in Teams meeting policies, so Copilot-licensed organisers and attendees can meet it in scheduled meetings that meet the feature prerequisites (Copilot only during the meeting, no recording or transcription started).
-->
