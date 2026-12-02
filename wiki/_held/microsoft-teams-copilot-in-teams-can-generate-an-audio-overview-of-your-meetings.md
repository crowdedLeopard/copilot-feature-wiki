---
title: "Microsoft Teams: Copilot audio overviews (audio recaps) of transcribed meetings"
slug: "microsoft-teams-copilot-in-teams-can-generate-an-audio-overview-of-your-meetings"
roadmapId: 490051
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Teams"]
summary: "Users with a Microsoft Copilot licence can turn up to eight transcribed scheduled meetings into one podcast-style audio recap saved in their OneDrive for 60 days. It is on for licensed users; decide whether to keep it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "September CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft Learn states that audio recap requires a Microsoft Copilot licence, on top of a Microsoft 365 subscription that includes Teams. No separate price or meter for audio recap is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["teams","m365-copilot","intelligent-recap","meeting-transcripts","meeting-policy","onedrive","licensing","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 490051"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=490051"
    kind: "roadmap"
  - title: "Intelligent recap for Teams calls, meetings, and events"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings"
    kind: "learn"
  - title: "Manage the Meeting Recaps app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app"
    kind: "learn"
  - title: "Intelligent recap in Teams meetings without saving transcripts"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Listen to audio recaps of your meetings"
    url: "https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984"
    kind: "docs"
  - title: "Learn about retention for SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/retention-policies-sharepoint"
    kind: "learn"
  - title: "Create holds in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-hold-create"
    kind: "learn"
  - title: "Overview of AI in Microsoft Teams for IT admins"
    url: "https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that audio recap requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that audio recap requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["intelligent-recap","meeting-transcripts","meeting-policy","m365-copilot-video-recap-in-copilot-chat","m365-copilot-audio-overview-updates-in-copilot-notebooks"]
controls:
  - governs: "Whether users with the policy get intelligent recap, which includes audio recap"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policyname> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts"
    note: "Default True. Turns off intelligent recap for all meetings, not audio recap alone; Learn lists audio recap as an intelligent recap feature. The cmdlet reference says the setting has no effect yet; confirm enforcement."
  - governs: "Whether users can transcribe meetings, which audio recap draws on"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "On by default for new policies. Microsoft Support says only meetings that have transcripts can be used to generate audio recaps."
  - governs: "Which users hold the Microsoft Copilot licence that audio recap requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
  - governs: "Switch for audio recap separate from other intelligent recap features"
    scope: "user"
    ui: null
    api: null
    note: "Not documented at the time of writing (November 2026)."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-03T00:00:03"
changes:
  - date: "2026-11-29"
    note: "New briefing: audio recap licensing, OneDrive storage, preview status on Learn and the meeting-policy controls that govern it."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: OneDrive retention and eDiscovery holds cover audio recap files; Microsoft Support limits recaps to transcribed meetings under 120 days, keeps them private to the user and lists more languages; noted the cmdlet reference caveat and the Teams Premium listing conflict."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 50
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "cff3281a8ed835f4bc986188792e8912"
---

## What's changing

Copilot in Teams can turn one or more transcribed meetings into an audio overview that users listen to like a podcast. Microsoft Learn calls the feature **audio recap** and lists it among the intelligent meeting recap features on the **Recap** tab: it "provides a podcast-like summary of the selected meeting's content" and can combine up to eight meetings into a single summary.

Users generate and listen to audio recaps for transcribed (or recorded) scheduled meetings on Teams desktop and mobile clients. [Microsoft Support](https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984) qualifies this: only meetings that have transcripts can be used to generate audio recaps. Learn says audio recap is only available for scheduled meetings. The finished audio is stored for 60 days in the user's OneDrive under **Documents** (or **My files** online) > **Recordings** > **AudioRecaps**. The Meeting Recaps app also offers audio recap alongside text and video recap. The roadmap item adds that users can choose one or two speakers, a tone from concise to playful, and the length, and that the capability is only available in English. Microsoft Support now lists Chinese, variations across English, French, German, Italian, Japanese, Portuguese and Spanish.

The roadmap record lists the item as **Launched**, targeted for September CY2025, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud, on Android, Desktop, iOS and Mac. Microsoft Learn's admin page still marks audio recap as "currently in Public preview" at the time of writing (November 2026). Learn lists known limitations: meetings with transcripts too short to generate insight are left out, some chapters can fail and be skipped, and the AI-generated audio and voices "might contain inaccuracies or audio glitches".

## Why it matters

Intelligent recap is automatically available to users who hold the required licences and policies, so every Copilot-licensed user whose meetings are transcribed can already create audio recaps without an administrator doing anything. Each one is a new file: an AI-generated, synthetic-voice retelling of up to eight meetings, sitting in the requester's OneDrive. That is a derivative copy of meeting content that records, legal and privacy teams may not expect, and its stated 60-day storage period may not match the retention rules the organisation applies to transcripts and recordings.

The controls an administrator has are the broad ones: the intelligent recap switch in the Teams meeting policy, the transcription policy, and who holds a Copilot licence. Microsoft Learn documents no setting that turns off audio recap on its own, so a tenant that wants text recap but not audio recap has no documented way to separate them. Users also need to know the audio is AI-generated and can be wrong before they rely on it in place of the meeting or its transcript.

## Risk assessment

**Data exposure**
- An audio recap condenses up to eight meetings into one file in the requester's OneDrive. Learn says these files are stored for 60 days. Audio recap files are stored in OneDrive, where all files can be retained by a retention policy or retention label ([Learn about retention for SharePoint and OneDrive](https://learn.microsoft.com/purview/retention-policies-sharepoint)). An eDiscovery hold can preserve all content in a user's OneDrive account; an eligible licence is required for each user whose content is preserved ([Create holds in eDiscovery](https://learn.microsoft.com/purview/edisc-hold-create)).
- Microsoft Support says only meetings with transcripts can be used, and meetings older than 120 days cannot be included. Microsoft Support says the generated audio recap is exclusively accessible to the user who generated it ([Listen to audio recaps of your meetings](https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984)).

**Security & identity**
- Access is gated by the Microsoft Copilot licence and the user's meeting policy (controls table).

**Autonomy & actions**
- Learn describes audio recaps as something users generate and listen to: a user selects the meetings, and the recap is produced for that user.

**Change & support**
- The voices and content are AI-generated and Learn warns of inaccuracies and audio glitches. Expect questions when a recap misstates a decision or skips a chapter.
- Learn marks audio recap as public preview while the roadmap lists it as launched, so behaviour and limits may still change.
- The roadmap states the capability is English-only; Microsoft Support now lists Chinese, variations across English, French, German, Italian, Japanese, Portuguese and Spanish.

## Cost and licensing

- **Licence.** The Teams intelligent recap admin page says users need a Microsoft 365 subscription that includes Teams (or Microsoft 365 without Teams plus a separate Teams licence), and "For audio recap, you must assign a Microsoft Copilot license." The Meeting Recaps app page repeats that audio and video recap require a Microsoft Copilot licence. A Teams Premium licence alone covers intelligent text recap, not audio recap. The [AI overview page](https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview#ai-features-included-with-teams-premium) inconsistently lists audio recap under features included with Teams Premium; the feature-specific licensing pages require Microsoft Copilot.
- **Meter.** No price or meter specific to audio recap is published on these pages.
- **Caps.** With no meter published, availability is governed through licences and the meeting policy (controls table).
- **Indirect costs.** Audio files sit in users' OneDrive for the 60 days they are kept, so allow for the storage they take, plus time for user communication and for compliance teams to decide how these files are treated.

## Scope

- **Users:** those assigned a Microsoft Copilot licence and a Microsoft 365 subscription that includes Teams.
- **Meetings:** transcribed (or recorded) scheduled meetings only, per Learn; up to eight per recap. Microsoft Support says only meetings with transcripts can be used, and meetings older than 120 days cannot be included.
- **Policies:** transcription must be turned on in the meeting policy for intelligent recap; the intelligent recap setting (`-AllowIntelligentRecap`) defaults to True.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** the roadmap lists Android, Desktop, iOS and Mac; Learn says Teams desktop and mobile clients. The Meeting Recaps app is on Teams desktop for Windows and Mac and on the web, with mobile support listed as coming soon.
- **Language:** English only, per the roadmap; Microsoft Support now lists Chinese, variations across English, French, German, Italian, Japanese, Portuguese and Spanish.
- **Status:** roadmap Launched (September CY2025 target); Learn marks it public preview.

## Governance guidance

### Before rollout
- Take stock of which users hold a Microsoft Copilot licence in the Microsoft 365 admin center, since that licence is what makes audio recap available.
- Check which Teams meeting policies have **Transcription** on and which still have `-AllowIntelligentRecap` at its default of True, so you know where audio recap already works.
- Ask records and legal teams to decide how AI-generated audio files in users' OneDrive **Recordings > AudioRecaps** folders should be treated under existing OneDrive retention and eDiscovery practice.
### At rollout
- Tell Copilot-licensed users that audio recaps are AI-generated, may contain inaccuracies, are saved to their OneDrive for 60 days, and are supported in the languages Microsoft Support lists: Chinese, variations across English, French, German, Italian, Japanese, Portuguese and Spanish.
- Set `-AllowIntelligentRecap $false` with `Set-CsTeamsMeetingPolicy` on policies for groups that must not have AI recaps, knowing it turns off all intelligent recap for those users, not only audio. The [cmdlet reference](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-allowintelligentrecap) still says this setting has no effect because the feature has not been fully released, conflicting with the intelligent recap admin article; confirm enforcement before relying on it.
### After rollout
- Ask pilot users to confirm that recaps land in **Recordings > AudioRecaps** and are removed after 60 days.
- Watch the intelligent recap admin page for audio recap leaving public preview and for any audio-specific setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users with the policy get intelligent recap, which includes audio recap</strong><br><small>User</small><br><small class="controls__note">Default True. Turns off intelligent recap for all meetings, not audio recap alone; Learn lists audio recap as an intelligent recap feature. The cmdlet reference says the setting has no effect yet; confirm enforcement.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policyname&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which audio recap draws on</strong><br><small>User</small><br><small class="controls__note">On by default for new policies. Microsoft Support says only meetings that have transcripts can be used to generate audio recaps.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that audio recap requires</strong><br><small>User</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for audio recap separate from other intelligent recap features</strong><br><small>User</small><br><small class="controls__note">Not documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch for audio recap alone at the time of writing (November 2026). The nearest control is the intelligent recap setting in the Teams meeting policy, which is documented in PowerShell only; turning it off removes every intelligent recap feature for users with that policy, and Learn lists audio recap among those features without stating separately that this setting removes it. The [intelligent recap prerequisites](https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings) require transcription to be enabled, and [Microsoft Support](https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984) says only meetings with transcripts can generate audio recaps. See [Intelligent recap](/concepts/intelligent-recap/) and [Teams meeting policy](/concepts/meeting-policy/).

## Open questions

- Does a retention policy, retention label or eDiscovery hold on a user's OneDrive keep files in **Recordings > AudioRecaps** beyond the 60-day storage period? Watch the intelligent recap privacy page.
- Can an administrator change the 60-day storage period, as the meeting policy allows for intelligent recap .docx files? Watch the intelligent recap admin page.
- Will Microsoft add a meeting-policy setting for audio recap separate from intelligent recap? Watch Message center and the Set-CsTeamsMeetingPolicy reference.
- When will audio recap leave public preview on Learn, given the roadmap lists it as launched?
- Does an audio recap draw only on meetings whose transcript the requesting user can already open, and is manual sharing of a recap file from OneDrive supported?

<!-- rationale
risk: Medium. Each recap is a new AI-generated audio copy of meeting content in the user's OneDrive, kept for 60 days, which records, legal and privacy teams have to account for in their OneDrive retention and eDiscovery practice.
cost: Low. Audio recap needs the Microsoft Copilot licence and no separate charge for it is published; the known extra costs are OneDrive storage for the audio files and time spent on communication.
impact: Medium. Users with a Microsoft Copilot licence who attend transcribed scheduled meetings see the option; other users do not.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls / absence: No admin UI for controlling intelligent recap is documented; it is PowerShell-only. | Found: Under **Copilot and other AI**, choose one of the **Intelligent recap** options: **For all meetings**, **Only for transcribed meetings**, or **Off**. | Fix: Set controls[0].ui to Teams admin center, path 'Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap', docs https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings. Replace 'documented in PowerShell only' with 'also documented in the Teams admin center where the meeting type controls are available; these controls are rolling out and might not be available in every tenant'. Update the rendered table to match. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings
- [contradicted, blocker] controls[0].api / command: The linked without-saving-transcripts article documents Set-CsTeamsMeetingPolicy -Identity <policyname> -AllowIntelligentRecap $false. | Found: For more information about how to manage intelligent recap availability and default settings, see [Manage intelligent recap for Teams meetings](manage-intelligent-recap-meetings). | Fix: Keep the command but change controls[0].api.docs and its rendered Learn link to https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#turn-off-intelligent-recap, which explicitly gives Set-CsTeamsMeetingPolicy -Identity "SalesMeetingPolicy" -AllowIntelligentRecap $false. The currently linked page no longer contains Set-CsTeamsMeetingPolicy or AllowIntelligentRecap. | Source: https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts
- [contradicted, blocker] controls[0].governs and note; Risk assessment: Security & identity; Governance guidance; Governance controls / applicability: Turning off intelligent recap removes every intelligent recap feature for all meetings of users assigned the policy. | Found: As an admin, you use Teams meeting policies to control intelligent recap for meetings created by organizers who are assigned the policy. ... Changes to the intelligent recap policy apply to newly created meetings. | Fix: Change controls[0].governs to 'Whether intelligent recap is allowed for newly created meetings organized by users assigned the policy'. Replace the all-meetings and all-features-for-those-users assertions with 'Policy changes apply to newly created meetings organized by assigned users; existing recaps from meetings with saved transcripts are not affected.' Apply this qualification to the rendered row, Security & identity, the rollout checklist and Governance controls. Retain the enforcement caveat and the statement that audio recap is listed among intelligent recap features. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings
- [contradicted, blocker] Scope: Policies; Governance controls / applicability: Transcription must be enabled for intelligent recap generally. | Found: For scheduled meetings, organizers with a Microsoft Copilot license can generate AI summaries without saving a transcript. | Fix: Replace 'transcription must be turned on in the meeting policy for intelligent recap' and 'the intelligent recap prerequisites require transcription to be enabled' with 'Audio recap requires meetings with transcripts, according to Microsoft Support.' Retain the audio-specific transcript requirement and its Support citation. | Source: https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; summary; Why it matters; Governance guidance / default: Audio recap is available without an administrator enabling intelligent recap for otherwise eligible licensed users. | Found: Intelligent recap is enabled by default in Teams meeting policies. | Fix: Cite https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings in sources and for the default-state explanation; retain the licensing and transcript prerequisites. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings
- [supported, minor] Open questions: changing the storage period / behaviour: The meeting policy supports configuring expiration for intelligent recap .docx files. | Found: This setting currently applies only to AI summary documents from meetings without a saved transcript. ... By default, they expire after 120 days. You can change the expiration period in the Teams admin center or by using PowerShell. | Fix: Narrow the comparison to 'AI summary .docx files from meetings without a saved transcript' and cite https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents. Add: 'The cmdlet reference still marks -IntelligentRecapDocxFileExpirationDays as having no effect yet; confirm enforcement.' Keep audio recap expiration configurability as an open question, not a documented capability. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings
-->
