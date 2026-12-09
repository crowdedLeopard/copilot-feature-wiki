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
    note: "1 to 9999 days, or -1 for no expiry."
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
updated: "2026-12-03"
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
version: 6
verification:
  status: "held"
  date: "2026-12-09"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 78
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "0063cd5c8f1c277fe90e98cd97bdc63e"
---

## What's changing

The full intelligent recap experience includes transcription and recordings. This feature adds an alternative: a meeting organiser with a Microsoft 365 Copilot licence can enable an AI summary for a **scheduled meeting** without saving a transcript or recording, from meeting options before the meeting or by Copilot-licensed organisers, co-organisers and presenters during the meeting. After the meeting the **AI summary** appears on the Recap tab for attendees in the organiser's organisation who hold a Copilot licence. The roadmap item says other recap elements, including chapters, topics, mentions and audio recap, may not be available.

The roadmap item describes the in-meeting option as available to organisers and eligible participants. Microsoft's notice MC1275312 is not consistent on this: its in-meeting controls paragraph says participants cannot change the setting, while its compliance table says organisers or participants with Copilot licences can toggle it during the meeting.

Transcription data is held in a service-managed cache during generation and purged within a day; no transcript or recording is retained. The summary is stored as a **read-only Word document in the Meetings folder of the organiser's OneDrive**. It expires after **120 days** by default; administrators can set 1 to 9999 days or no expiry per meeting policy. The documents are indexed for Purview eDiscovery and support legal hold. Organisers can delete the summary from the Recap tab or OneDrive; deleting in one place deletes both. Guests and external attendees cannot view it.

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
<tr><td data-label="Control"><strong>Expiry of recap documents for non-transcribed meetings</strong><br><small>User</small><br><small class="controls__note">1 to 9999 days, or -1 for no expiry.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Set a default expiration time for Intelligent Recap .docx files for non-transcribed meetings <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy&gt; -IntelligentRecapDocxFileExpirationDays 180</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Intelligent recap on or off</strong><br><small>User</small><br><small class="controls__note">Meeting-type UI controls are rolling out and might not be available in your tenant yet; they apply to newly created meetings when AllowIntelligentRecap is true.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap › Off <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-intelligent-recap-by-meeting-type" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#turn-off-intelligent-recap" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot in meetings and events</strong><br><small>User</small><br><small class="controls__note">Other -Copilot values on the Learn page: EnabledWithTranscript (the default), EnabledWithTranscriptDefaultOn and Disabled. The cmdlet reference lists only Enabled and EnabledWithTranscript.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription#manage-copilot-for-teams-meetings-and-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy&gt; -Copilot Enabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription#manage-copilot-for-teams-meetings-and-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The expiry is the control that matters for data minimisation: it sets how long the summary document stays in the organiser's OneDrive (120 days by default). Both settings are meeting policy settings, and the Copilot meeting policy page says policies can be applied to groups or individual users. The full parameter list is in the [Set-CsTeamsMeetingPolicy reference](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy). The feature article says AI summary documents support Purview eDiscovery and legal hold.

The [recap management article](https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings) documents -IntelligentRecapDocxFileExpirationDays for expiry and -AllowIntelligentRecap $false to disable recap, but the Set-CsTeamsMeetingPolicy reference still says this feature has not been fully released and the setting will have no effect ([-IntelligentRecapDocxFileExpirationDays](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-intelligentrecapdocxfileexpirationdays), [-AllowIntelligentRecap](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-allowintelligentrecap)).

## Open questions

- Behaviour when the organiser's account is deleted before the summary expires, including whether Recap access continues.
- Government cloud availability.

<!-- rationale
risk: Medium. It is automatically available to Copilot-licensed users and creates a new AI-generated record with its own lifecycle, though no transcript or recording is saved.
cost: Medium. Organisers and attendees who view the summary need a Copilot licence, documented as an add-on prerequisite. The feature guidance documents no separate meter at the time of writing (November 2026).
impact: High. Intelligent recap is enabled by default in Teams meeting policies, so Copilot-licensed organisers and attendees can meet it in scheduled meetings that meet the feature prerequisites (Copilot only during the meeting, no recording or transcription started).
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: final paragraph, expiry reference warning / behaviour: The IntelligentRecapDocxFileExpirationDays reference still says the feature has not been fully released and the setting will have no effect. | Found: Controls how many days Intelligent Recap .docx summary files for meetings without a saved transcript are stored in the organizer's OneDrive before they expire. Changes apply to newly generated recaps only and don't apply retroactively to existing files. | Fix: Remove the assertion that the expiry setting has no effect. Replace the final paragraph with: 'The recap management article and Set-CsTeamsMeetingPolicy reference both document the expiry and recap-disable settings. The PowerShell reference says expiry changes apply only to newly generated recaps, not existing files.' Retain the existing links to the management article and both parameter sections; report their expiry-range and -1 rollout differences as specified in the other findings. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-intelligentrecapdocxfileexpirationdays
- [contradicted, blocker] Governance controls: final paragraph, AllowIntelligentRecap reference warning / behaviour: The AllowIntelligentRecap reference still says the feature has not been fully released and the setting will have no effect. | Found: Controls whether Intelligent Recap is allowed for the user's meetings. Set this parameter to $false to turn off Intelligent Recap for meetings with or without a saved transcript. This setting doesn't turn off Copilot. | Fix: Remove the assertion that AllowIntelligentRecap has no effect, using the replacement final paragraph specified for the expiry-reference finding. The current reference documents $false as disabling intelligent recap for meetings with or without a saved transcript without turning off Copilot. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-allowintelligentrecap
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; What's changing; Governance controls / behaviour: Administrators can configure an expiry from 1 to 9999 days. | Found: You can specify a value from 1 to 9999 days, or -1 for no expiration. | Fix: Keep the management article's range, but add: 'The recap management article lists 1 to 9999 days; the PowerShell reference lists 1 to 99999 days.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-intelligentrecapdocxfileexpirationdays for the differing PowerShell range. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents
- [supported, minor] controls[0].note; What's changing; Governance controls / behaviour: Setting -1 provides no expiry. | Found: You can specify a value from 1 to 9999 days, or -1 for no expiration. | Fix: Qualify each no-expiry statement: 'The recap management article documents -1 for no expiry, but the PowerShell reference says support for -1 is rolling out and that setting -1 falls back to 120 days until available in the tenant.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-intelligentrecapdocxfileexpirationdays. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents
-->
