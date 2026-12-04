---
title: "Microsoft Teams: video recap of recorded meetings in intelligent meeting recap"
slug: "microsoft-teams-video-recap-in-teams"
roadmapId: 558540
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Intelligent meeting recap in Teams adds video recap: AI-narrated highlights with short clips from recorded, transcribed meetings, for users with a Microsoft Copilot licence. Launched; check the meeting policies and licences that gate it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Meeting Recaps app page states that AI-generated recap experiences, including video recap, require a Microsoft Copilot license. Microsoft publishes no separate price or meter for video recap at the time of writing (December 2026)."
audiences: ["m365-admin","service-owner","compliance","end-user"]
tags: ["teams","intelligent-recap","m365-copilot","meeting-policy","meeting-transcripts","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 558540"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558540"
    kind: "roadmap"
  - title: "Intelligent recap for Teams calls, meetings, and events"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings"
    kind: "learn"
  - title: "Manage the Meeting Recaps app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app"
    kind: "learn"
  - title: "Manage intelligent recap for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    kind: "learn"
  - title: "Manage Teams recording policies for meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Teams Rooms and Copilot overview"
    url: "https://learn.microsoft.com/microsoftteams/rooms/copilot-admin-mtr"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that video recap requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that video recap requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["intelligent-recap","m365-copilot-video-recap-in-copilot-chat","meeting-policy","meeting-transcripts","microsoft-teams-copilot-in-teams-can-generate-an-audio-overview-of-your-meetings"]
controls:
  - governs: "Whether intelligent recap, which includes video recap, is available for an organiser's new meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    note: "Applies to newly created meetings. The admin center options are meeting type controls that are still rolling out. Learn does not say this setting removes video recap specifically."
  - governs: "Whether users can record meetings, without which no video recap is made"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting recording"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity \"Your Policy Name\" -AllowCloudRecording $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    note: "Learn: video recap isn't available for meetings that are transcribed but not recorded. Turning recording off stops all meeting recording for the policy's users."
  - governs: "Whether users can transcribe meetings, which video recap depends on"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "On by default for new policies. Video recap is made from recorded and transcribed meetings."
  - governs: "Which users hold the Microsoft Copilot licence that video recap requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The Meeting Recaps app page states video recap requires a Microsoft Copilot license."
  - governs: "Setting that turns off video recap alone, leaving the rest of intelligent recap on"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-04"
    note: "New briefing: video recap in Teams intelligent meeting recap, its Microsoft Copilot licence requirement and the meeting policies that gate it."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "e1ed486bf114cddce4c9e00b5fc1a750"
---

## What's changing

Intelligent meeting recap in Teams now includes video recap: a narrated summary with short video clips that highlight important moments of a recorded meeting. Microsoft Learn describes it as combining AI-generated summaries with short clips from the recording, so that users can catch up on key takeaways, decisions and discussion points with visual context. It sits alongside the other intelligent recap features (AI meeting notes, recommended tasks, speaker and chapter markers, audio recap) that users reach through the **Recap** tab in the Teams calendar and chat.

Video recap works only on meetings that were both recorded and transcribed. Learn lists two limits: the meeting must be at least 10 minutes long, and meetings that are transcribed but not recorded get recap insights but no video highlights. Video recap data is stored as part of the original meeting recording file in OneDrive or SharePoint; each highlight adds a short clip and its transcript, with up to 100 highlights per recording. Microsoft has not stated whether video recaps are produced automatically for every eligible meeting or only when a user asks for one.

The roadmap item is **Launched**, with a target of April CY2026, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud on Desktop, Mac and Web. Learn's intelligent recap page says users can view video recaps on Teams desktop and mobile clients, while the Meeting Recaps app page lists the app on Teams desktop for Windows and Mac and on the web, with mobile support coming soon.

## Why it matters

Video recap creates a new view of a recording: AI-chosen clips joined by AI-written narration. That changes what a meeting record looks like to people who were not there, and an AI-chosen clip can carry a moment out of its context. Because the data lives inside the recording file, the recording's storage location in OneDrive or SharePoint, and the policies applied to that file, are where governance starts.

Microsoft has not stated what happens on arrival for users who already have intelligent recap. The policies that gate it are documented with permissive defaults: intelligent recap is enabled by default in Teams meeting policies, and **Meeting recording** and **Transcription** are on by default. Plan on the basis that Copilot-licensed users in recorded, transcribed meetings can reach video recap unless one of those policies or their licence rules it out.

## Risk assessment

**Data exposure**
- Video recap is built from the recording and transcript and stored inside the recording file in OneDrive or SharePoint. Microsoft does not say who can open a video recap in Teams; confirm whether it follows the recording's permissions before relying on recording access settings to contain it.
- Recording and transcription are the gate: Learn says video recap isn't available for meetings that are transcribed but not recorded. The **Meeting recording** and **Transcription** meeting policies decide which organisers' meetings can produce it.

**Security & identity**
- No change to report: video recap is made from the meeting's own recording and transcript.

**Autonomy & actions**
- The narration and the choice of clips are AI-generated. A summary or clip that misstates a decision can be passed on as a record of the meeting, so users should check it against the recording before quoting it.

**Change & support**
- Intelligent recap policy changes apply to newly created meetings, and existing recaps from meetings with saved transcripts aren't affected by policy changes, so turning the policy off leaves those recaps in place.
- Expect questions about why some meetings have no video recap: meetings under 10 minutes, meetings without a recording and users without a Microsoft Copilot licence all go without one.

## Cost and licensing

**Licence.** The Meeting Recaps app page ([Manage the Meeting Recaps app](https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app)) states that AI-generated recap experiences, including audio recap and video recap, require a Microsoft Copilot license, and that intelligent text recap requires a Teams Premium or Microsoft Copilot license. The intelligent recap prerequisites page ([Intelligent recap for Teams calls, meetings, and events](https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings)) asks for a Microsoft 365 subscription that includes Teams (or one without Teams plus a separate Teams licence) and a Teams Premium or Microsoft Copilot license, and names Microsoft Copilot as required for audio recap; its licensing list does not mention video recap. Licences are assigned per user (controls table, licence row).

**Meter.** Microsoft publishes no separate price or meter for video recap at the time of writing (December 2026).

**Indirect costs.** Each highlight adds a small amount of data to the recording file in OneDrive or SharePoint, up to 100 highlights per recording. Learn notes that `-AllowCloudRecording` doesn't configure or validate recording storage, so storage headroom is the administrator's to check. Add support time for users asking why a meeting has no video recap.

## Scope

- **Users:** people with a Microsoft Copilot license, per the Meeting Recaps app page, in meetings that were recorded and transcribed and lasted at least 10 minutes.
- **Meetings:** recorded and transcribed meetings; video recap isn't available for meetings that are transcribed but not recorded.
- **Policies:** governed through Teams meeting policies assigned to organisers (intelligent recap, **Meeting recording**, **Transcription**).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** the roadmap lists Desktop, Mac and Web; Learn says users can view video recaps on Teams desktop and mobile clients.
- **Release:** General Availability and Targeted Release; status Launched, target April CY2026.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft Copilot license in the Microsoft 365 admin center, since Microsoft states video recap requires one.
- Check the **Intelligent recap** option under **Copilot and other AI** in each Teams meeting policy, and decide whether any group of organisers should have it set to **Off**.
- Review which meeting policies allow **Meeting recording** and **Transcription**; together they decide which meetings can produce a video recap.
- Brief compliance and records owners that video recap data is stored inside the meeting recording file in OneDrive or SharePoint.

### At rollout
- Tell Copilot-licensed users that video recaps are AI-narrated, need a recorded and transcribed meeting of at least 10 minutes, and should be checked against the recording before being quoted.
- Apply any intelligent recap policy change before the meetings it should cover are created, because changes apply to newly created meetings only.

### After rollout
- Revisit the **Intelligent recap** meeting policy option once the meeting type controls reach your tenant; Learn says they are still rolling out.
- Watch the intelligent recap Learn page for a setting that governs video recap on its own, which Microsoft does not document today.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether intelligent recap, which includes video recap, is available for an organiser's new meetings</strong><br><small>User</small><br><small class="controls__note">Applies to newly created meetings. The admin center options are meeting type controls that are still rolling out. Learn does not say this setting removes video recap specifically.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can record meetings, without which no video recap is made</strong><br><small>User</small><br><small class="controls__note">Learn: video recap isn't available for meetings that are transcribed but not recorded. Turning recording off stops all meeting recording for the policy's users.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting recording <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &quot;Your Policy Name&quot; -AllowCloudRecording $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which video recap depends on</strong><br><small>User</small><br><small class="controls__note">On by default for new policies. Video recap is made from recorded and transcribed meetings.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that video recap requires</strong><br><small>User</small><br><small class="controls__note">The Meeting Recaps app page states video recap requires a Microsoft Copilot license.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting that turns off video recap alone, leaving the rest of intelligent recap on</strong><br><small>User</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No documented setting turns video recap off on its own. The intelligent recap policy is the closest control, and Learn lists video recap among intelligent meeting recap features without saying in the policy documentation that the setting removes video recap specifically. Recording and transcription policies are broader: they decide whether meetings can be recorded or transcribed at all, which video recap needs, so turning either off also removes that capability for every other use. Both the organiser and the person who starts the recording need recording permission. Intelligent recap policy changes apply to newly created meetings, and `-AllowIntelligentRecap $false` takes precedence over the meeting type controls. Teams meeting policies are managed in the Teams admin center or with the MicrosoftTeams PowerShell module.

## Open questions

- Are video recaps generated automatically for every eligible meeting, or only when a user opens or requests one? Watch the intelligent recap Learn page.
- Can users with Teams Premium but no Microsoft Copilot license see video recaps? The Meeting Recaps app page says a Copilot licence is required; the intelligent recap prerequisites list does not mention video recap.
- Who can open a meeting's video recap, and does it follow the recording's sharing permissions, including for guests and external attendees?
- When a recording expires or is deleted, is its video recap removed with it, given that the data is stored in the recording file?
- Will Microsoft add a meeting policy setting that controls video recap separately from the rest of intelligent recap?

<!-- rationale
risk: Medium. Video recap turns meeting recordings into AI-narrated clips stored inside the recording file; existing recording, transcription and intelligent recap policies govern it, but Microsoft documents no switch for video recap alone.
cost: Low. Microsoft states video recap requires a Microsoft Copilot license and publishes no separate charge for it; the known extra costs are admin time and a small amount of added data in recording files in OneDrive or SharePoint.
impact: Medium. Copilot-licensed users who record and transcribe meetings of at least 10 minutes notice a new kind of recap; other users see no change.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].note; Governance controls / applicability: Turning Meeting recording off stops all meeting recording for the policy's users. | Found: If an external Teams user who's enabled for compliance recording joins a meeting or call hosted by your organization, the other organization records that meeting or call for compliance purposes, regardless of the Meeting recording setting in your organization. | Fix: Replace 'Turning recording off stops all meeting recording for the policy's users' with 'Turning Meeting recording off restricts convenience recording; it does not prevent an external participant's organisation from recording for compliance.' Narrow the matching Governance controls assurance by replacing 'whether meetings can be recorded or transcribed at all' with 'whether users can start convenience recording or transcription'. Source: https://learn.microsoft.com/microsoftteams/meeting-recording. | Source: https://learn.microsoft.com/microsoftteams/meeting-recording
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowIntelligentRecap $false disables intelligent recap. | Found: To turn off intelligent recap for both meeting types, use the Set-CsTeamsMeetingPolicy cmdlet and set -AllowIntelligentRecap to $false. | Fix: Add to controls[0].note: 'The management guide documents this command as disabling recap, but the cmdlet reference still warns that AllowIntelligentRecap has not been fully released and the setting will have no effect.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-allowintelligentrecap. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings
- [supported, minor] controls[0].note; Governance controls / applicability: The intelligent recap management guide does not explicitly name video recap as a feature removed by the policy. | Found: As an admin, you use Teams meeting policies to control intelligent recap for meetings created by organizers who are assigned the policy. | Fix: Replace 'Learn does not say this setting removes video recap specifically' and the matching prose caveat with: 'Controls intelligent recap for meetings created by organisers assigned the policy.' The feature overview lists video recap within intelligent meeting recap: https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings
-->
