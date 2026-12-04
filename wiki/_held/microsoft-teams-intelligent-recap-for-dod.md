---
title: "Microsoft Teams: intelligent meeting recap for the DoD cloud"
slug: "microsoft-teams-intelligent-recap-for-dod"
roadmapId: 500242
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Intelligent recap, AI notes, tasks and timeline markers after Teams meetings, has launched for DoD tenants. Users with Teams Premium or Microsoft Copilot get it under meeting policies that allow it by default; review those policies now."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["DoD"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "November CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "add-on"
  notes: "Users need a Microsoft 365 subscription that includes Teams (or one with a separate Teams licence) plus a Teams Premium or Microsoft Copilot licence. Teams Premium can be bought by DoD tenants, and Microsoft Copilot is offered as an add-on in DoD."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["teams","intelligent-recap","meeting-policy","teams-premium","m365-copilot","meeting-transcripts","ai","dod"]
sources:
  - title: "Microsoft 365 Roadmap 500242"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500242"
    kind: "roadmap"
  - title: "Manage intelligent recap for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    kind: "learn"
  - title: "Intelligent recap for Teams calls, meetings, and events"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings"
    kind: "learn"
  - title: "Data, privacy, and security for intelligent recap in Teams Premium"
    url: "https://learn.microsoft.com/microsoftteams/privacy/intelligent-recap"
    kind: "learn"
  - title: "Microsoft Teams Premium - Overview for admins"
    url: "https://learn.microsoft.com/microsoftteams/enhanced-teams-experience"
    kind: "learn"
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Whether users can transcribe meetings, which full recap depends on (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Whether users can record meetings, which recap needs for speakers, topics and chapters (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
  - title: "Which users hold the Teams Premium or Microsoft Copilot licence that recap requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Teams Premium or Microsoft Copilot licence that recap requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["intelligent-recap","meeting-policy","teams-premium","meeting-transcripts","teams-intelligent-recap-without-saving-transcript"]
controls:
  - governs: "Whether intelligent recap is available in meetings created by organisers under a policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    note: "Admin centre options: For all meetings, Only for transcribed meetings, Off; rolling out and might not be in every tenant yet. Applies to newly created meetings."
  - governs: "Whether users can transcribe meetings, which full recap depends on"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "With Transcription off, intelligent meeting recap isn't available for users with the policy."
  - governs: "Whether users can record meetings, which recap needs for speakers, topics and chapters"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting recording"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowCloudRecording $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    note: "Both the organiser and the user who starts recording need recording permission."
  - governs: "How long AI summary documents from meetings without a saved transcript are kept"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Set a default expiration time for Intelligent Recap .docx files for non-transcribed meetings"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -IntelligentRecapDocxFileExpirationDays 180"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    note: "Default 120 days; 1 to 9999, or -1 for no expiration. Documents sit in the organiser's OneDrive Meetings folder."
  - governs: "Which users hold the Teams Premium or Microsoft Copilot licence that recap requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Direct assignment; the licence decides which users get recap at all."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-17T18:36:41"
changes:
  - date: "2026-12-04"
    note: "New briefing: intelligent meeting recap launched for DoD, with licensing, data storage and the meeting policy controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 71
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "c74429ec79af86b2de86b07a5cc10930"
---

## What's changing

Intelligent meeting recap is now available to Microsoft Teams tenants in the DoD cloud. After a meeting, users get AI-generated notes, suggested follow-up tasks, and markers on the recording timeline for when their name was mentioned, when a screen was shared, who spoke, and the meeting's topics and chapters, on the **Recap** tab in the Teams calendar and meeting chat.

Microsoft Learn states that intelligent recap is enabled by default in Teams meeting policies, and that the policy controls recap for meetings created by organisers who are assigned it. A user also needs a Teams Premium or Microsoft Copilot licence. A saved transcript is needed for the full recap in meetings; if recording is off, users get the recap without the recording, speakers, topics and chapters. For scheduled meetings, organisers with a Microsoft Copilot licence can also get a recap without saving a transcript. In Teams events, only organisers, co-organisers and presenters get the recap.

The roadmap item lists the feature as **Launched**, General Availability, with a target of November CY2026, for the DoD cloud on Android, Desktop, iOS and Mac. Microsoft Learn also describes audio recap, video recap and multilingual recap; Learn does not say which of these, or which of the newer admin options, have reached DoD tenants.

## Why it matters

For a DoD tenant, this puts AI summaries of transcribed discussions into every participant's mailbox, not only into the organiser's recording. Because the policy is on by default, any organiser who holds Teams Premium or Microsoft Copilot gets recap in meetings they create, with no admin action. If nobody acts, expect recaps to appear in licensed users' meetings now that the item is Launched.

The decision is therefore about meeting policy and licence assignment, not about a new switch. Decide which organisers should produce recaps, whether recap should follow transcription only, and how long Copilot-generated summary documents should stay in OneDrive, before licences are widely assigned.

## Risk assessment

**Data exposure**
- AI-generated notes, tasks and most timeline markers are stored in an Exchange folder in the mailboxes of the meeting participants; chapters, topics and screen-share markers sit with the recording in OneDrive or SharePoint. Microsoft states these follow the meeting recording retention policy.
- Users can send a recap to named external attendees through **Share > Share via Outlook** on the Recap tab. The per-organiser setting that lets organisers stop participants copying or forwarding AI-generated insights in recaps is on by default ([Manage transcription and captions](https://learn.microsoft.com/microsoftteams/meeting-transcription-captions)).

**Security & identity**
- Microsoft states that only AI-generated notes and tasks use a GPT model through Azure OpenAI Service, run inside the Microsoft 365 compliance boundary, and that customer data isn't shared with non-Microsoft parties. Recap inherits the organisation's Teams security, compliance and privacy policies.

**Autonomy & actions**
- Recap suggests tasks and who they are assigned to, as text in the recap; treat them as suggestions for people to follow up.

**Change & support**
- Policy changes apply only to newly created meetings, and existing recaps from transcribed meetings are not affected, so turning recap off does not remove recaps already produced.
- Expect questions from participants who disagree with what an AI-generated summary says was decided.

## Cost and licensing

**Licence.** The intelligent recap prerequisites page requires a Microsoft 365 subscription that includes Teams, or one without Teams plus a separate Teams licence, and a **Teams Premium or Microsoft Copilot** licence for each user. Audio recap, and recap without a saved transcript, require a Microsoft Copilot licence.

**Availability in DoD.** The Teams Premium licensing page lists DoD among the tenant types that can buy Teams Premium, and the Microsoft Copilot licensing page states Copilot is available as an add-on in DoD environments. Both are add-ons, so cost falls on the users you license; assign them through the licence row in the controls table.

**Indirect costs.** Recordings and Copilot summary documents use the organiser's OneDrive storage, and notes sit in participants' mailboxes. Plan admin time for policy review and user communication.

## Scope

- **Users:** organisers and participants in meetings created by users with a Teams Premium or Microsoft Copilot licence whose meeting policy allows recap. In Teams events, organisers, co-organisers and presenters only.
- **Meetings:** meetings scheduled in Teams or Outlook, meet now, and events. Calls are covered by a separate intelligent call recap.
- **Cloud:** DoD, as the roadmap item lists it.
- **Platforms:** Android, Desktop, iOS and Mac, as the roadmap item lists them.
- **Prerequisites:** transcription allowed in the meeting policy for the full recap; recording allowed for speakers, topics and chapters.
- **Roles:** changes are made in the Teams admin center meeting policies or with `Set-CsTeamsMeetingPolicy`.

## Governance guidance

### Before rollout
- List which users hold Teams Premium or Microsoft Copilot licences in the Microsoft 365 admin center, since only they produce recaps.
- Check the Intelligent recap setting in each meeting policy, and set `-AllowIntelligentRecap $false` on policies for organisers whose meetings must not be summarised.
- Confirm that Transcription and Meeting recording in each meeting policy match the recap experience you intend.
- Confirm with records managers that the meeting recording retention policy suits AI-generated notes held in participants' mailboxes.

### At rollout
- Tell licensed organisers where the Recap tab is, that participants receive the notes, and how to turn recap off in a meeting.
- Set the expiry for Intelligent Recap .docx files for non-transcribed meetings if Copilot users will create recaps without saving transcripts.
- Brief organisers of sensitive meetings on the setting that stops participants copying or forwarding recap insights.

### After rollout
- Re-check meeting policies after each Teams admin center change, as the meeting type options are still rolling out.
- Review licence assignment when users change roles, since the licence decides who gets recap.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether intelligent recap is available in meetings created by organisers under a policy</strong><br><small>User</small><br><small class="controls__note">Admin centre options: For all meetings, Only for transcribed meetings, Off; rolling out and might not be in every tenant yet. Applies to newly created meetings.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which full recap depends on</strong><br><small>User</small><br><small class="controls__note">With Transcription off, intelligent meeting recap isn't available for users with the policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can record meetings, which recap needs for speakers, topics and chapters</strong><br><small>User</small><br><small class="controls__note">Both the organiser and the user who starts recording need recording permission.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting recording <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowCloudRecording $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How long AI summary documents from meetings without a saved transcript are kept</strong><br><small>User</small><br><small class="controls__note">Default 120 days; 1 to 9999, or -1 for no expiration. Documents sit in the organiser's OneDrive Meetings folder.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Set a default expiration time for Intelligent Recap .docx files for non-transcribed meetings <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -IntelligentRecapDocxFileExpirationDays 180</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Teams Premium or Microsoft Copilot licence that recap requires</strong><br><small>User</small><br><small class="controls__note">Direct assignment; the licence decides which users get recap at all.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

`-AllowIntelligentRecap $false` turns recap off for both meeting types, takes precedence over the meeting type options and does not turn off Copilot. The meeting type options can also be set separately with `-IntelligentRecapForTranscribedMeetings` and `-IntelligentRecapForEphemeralMeetings`; Microsoft notes these controls are rolling out and might not be in every tenant yet. All meeting policy settings apply to the organiser's policy and to newly created meetings.

Microsoft sources differ on the switch: the Teams Premium overview says admins cannot turn intelligent meeting recap on or off and should contact support, while the Manage intelligent recap page documents the policy setting above. Both pages say turning off transcription removes recap for users with that policy. The expiry setting covers only documents from meetings without a saved transcript; expiry for transcribed meetings is in development.

## Open questions

- Which intelligent recap components (audio recap, video recap, multilingual recap, recap without a saved transcript) are available in DoD tenants now? Watch Message center and the Intelligent recap Learn page.
- Are the Intelligent recap meeting type options in the Teams admin center live in DoD tenants yet, or only the PowerShell switch?
- When will expiry for AI summary documents from transcribed meetings be configurable? Watch the Manage intelligent recap page.
- Will Microsoft reconcile the Teams Premium overview's statement that admins cannot turn recap off with the documented policy setting?

<!-- rationale
risk: Medium. AI-generated notes and tasks drawn from meeting transcripts land in participants' mailboxes and can be shared by email, but the Teams meeting policy can switch recap off per organiser.
cost: Medium. Each user needs a Teams Premium or Microsoft Copilot licence, both add-ons, on top of a Teams licence.
impact: Medium. Licensed organisers and the people in their meetings see the Recap tab; unlicensed users and admins see nothing new.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Scope: Users; Governance guidance: Before rollout; rationale: impact / licensing: Ordinary intelligent recap is produced only by licensed organisers, and is for the people in meetings those organisers create. | Found: Attendee-based features: Some Teams Premium features are applied at the attendee/user level. These Teams Premium features aren't shared or made accessible to other attendees during the meeting and only benefit the Teams Premium licensed users. | Fix: Replace the organiser-licensing gate in Why it matters and Scope with: 'Intelligent recap access requires each user to hold Teams Premium or Microsoft Copilot; the organiser's assigned meeting policy controls recap availability.' In Before rollout, replace 'since only they produce recaps' with 'since these licences determine user access to recap'. In the impact rationale, replace 'Licensed organisers and the people in their meetings' with 'Users licensed for intelligent recap'. Keep the separate Copilot-licensed-organiser requirement specifically for recap without saved transcripts. The cited licensing table places AI-generated notes and tasks and recap timeline features in its attendee/user column. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams
- [contradicted, blocker] Cost and licensing: Indirect costs / behaviour: Meeting recordings use the organiser's OneDrive storage without a meeting-type qualification. | Found: It gets uploaded to the meeting organizer's OneDrive (private meetings) or SharePoint (channel meetings). | Fix: Replace the first Indirect costs sentence with: 'Private-meeting recordings use the organiser's OneDrive storage; channel-meeting recordings use SharePoint. Copilot summary documents use the organiser's OneDrive storage, and notes sit in participants' mailboxes.' | Source: https://learn.microsoft.com/microsoftteams/meeting-recording
- [contradicted, blocker] Governance controls: paragraph after table / applicability: All meeting policy settings apply to the organiser's policy. | Found: Transcription is both a per-organizer and per-user policy setting. For meetings and events to include transcripts, the organizer must have this setting turned on. The user who starts the recording or transcript must also have this setting turned on. | Fix: Replace 'All meeting policy settings apply to the organiser's policy and to newly created meetings' with 'Intelligent recap policy settings govern meetings created by organisers assigned that policy, and changes apply to newly created meetings.' This narrows the statement to the setting actually documented that way at https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings. | Source: https://learn.microsoft.com/microsoftteams/meeting-transcription-captions
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Governance controls: final paragraph / applicability: Turning off Transcription removes intelligent meeting recap for users with the policy. | Found: If you toggle the Transcription setting to Off in your Meeting policies, intelligent meeting recap isn't available for users with this policy. | Fix: Qualify the row note and the final paragraph: 'The Teams Premium overview says Transcription off removes recap, but the newer no-saved-transcript documentation explicitly allows recap with Transcription off when its Copilot prerequisites are met.' Cite https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts#faq alongside the overview. | Source: https://learn.microsoft.com/microsoftteams/enhanced-teams-experience
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The governance checklist's copying and forwarding restriction has a corresponding controls-table row. | Found: Checklist: 'Brief organisers of sensitive meetings on the setting that stops participants copying or forwarding recap insights.' Table: recap availability, transcription, recording, summary expiry and licence assignment only. | Fix: Remove the At rollout bullet about the copying and forwarding setting, which has no corresponding row. Leave the sourced risk discussion in place.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The governance checklist's meeting recording retention policy review has a corresponding controls-table row. | Found: Checklist: 'Confirm with records managers that the meeting recording retention policy suits AI-generated notes held in participants' mailboxes.' Table: no meeting recording retention policy row. | Fix: Remove the Before rollout bullet requiring review of the meeting recording retention policy, which has no corresponding row. Leave the sourced retention statement in Risk assessment.
-->
