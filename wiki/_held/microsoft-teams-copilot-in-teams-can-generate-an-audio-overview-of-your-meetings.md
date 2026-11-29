---
title: "Microsoft Teams: Copilot audio overviews (audio recaps) of transcribed meetings"
slug: "microsoft-teams-copilot-in-teams-can-generate-an-audio-overview-of-your-meetings"
roadmapId: 490051
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Teams"]
summary: "Users with a Microsoft Copilot licence can turn up to eight transcribed or recorded scheduled meetings into one podcast-style audio recap saved in their OneDrive for 60 days. It is on for licensed users; decide whether to keep it."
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
    note: "Default True. Turns off intelligent recap for all meetings, not audio recap alone; Learn lists audio recap as an intelligent recap feature."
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
    note: "On by default for new policies. Learn names transcribed (or recorded) meetings as the source, so recording policy also bears on it."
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
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 46
  unconfirmed: 0
  contradicted: 6
  attempts: 1
  hash: "38520c749d88da0e487e4c6ed183d08f"
---

## What's changing

Copilot in Teams can turn one or more transcribed meetings into an audio overview that users listen to like a podcast. Microsoft Learn calls the feature **audio recap** and lists it among the intelligent meeting recap features on the **Recap** tab: it "provides a podcast-like summary of the selected meeting's content" and can combine up to eight meetings into a single summary.

Users generate and listen to audio recaps for transcribed (or recorded) scheduled meetings on Teams desktop and mobile clients. Learn says audio recap is only available for scheduled meetings. The finished audio is stored for 60 days in the user's OneDrive under **Documents** (or **My files** online) > **Recordings** > **AudioRecaps**. The Meeting Recaps app also offers audio recap alongside text and video recap. The roadmap item adds that users can choose one or two speakers, a tone from concise to playful, and the length, and that the capability is only available in English.

The roadmap record lists the item as **Launched**, targeted for September CY2025, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud, on Android, Desktop, iOS and Mac. Microsoft Learn's admin page still marks audio recap as "currently in Public preview" at the time of writing (November 2026). Learn lists known limitations: meetings with transcripts too short to generate insight are left out, some chapters can fail and be skipped, and the AI-generated audio and voices "might contain inaccuracies or audio glitches".

## Why it matters

Intelligent recap is automatically available to users who hold the required licences and policies, so every Copilot-licensed user whose meetings are transcribed or recorded can already create audio recaps without an administrator doing anything. Each one is a new file: an AI-generated, synthetic-voice retelling of up to eight meetings, sitting in the requester's OneDrive. That is a derivative copy of meeting content that records, legal and privacy teams may not expect, and its stated 60-day storage period may not match the retention rules the organisation applies to transcripts and recordings.

The controls an administrator has are the broad ones: the intelligent recap switch in the Teams meeting policy, the transcription policy, and who holds a Copilot licence. Microsoft Learn documents no setting that turns off audio recap on its own, so a tenant that wants text recap but not audio recap has no documented way to separate them. Users also need to know the audio is AI-generated and can be wrong before they rely on it in place of the meeting or its transcript.

## Risk assessment

**Data exposure**
- An audio recap condenses up to eight meetings into one file in the requester's OneDrive. Learn says these files are stored for 60 days but does not say whether OneDrive retention policies, retention labels or eDiscovery apply to them; confirm before relying on them for records or holds.
- Learn does not describe which meetings a user may include beyond transcribed (or recorded) scheduled meetings, or who else can open the resulting file. Treat sharing of the AudioRecaps folder like sharing of any OneDrive file until Microsoft says otherwise.

**Security & identity**
- Access is gated by the Microsoft Copilot licence and the user's meeting policy (controls table).

**Autonomy & actions**
- Learn describes audio recaps as something users generate and listen to: a user selects the meetings, and the recap is produced for that user.

**Change & support**
- The voices and content are AI-generated and Learn warns of inaccuracies and audio glitches. Expect questions when a recap misstates a decision or skips a chapter.
- Learn marks audio recap as public preview while the roadmap lists it as launched, so behaviour and limits may still change.
- The roadmap states the capability is English-only, which matters for multilingual organisations.

## Cost and licensing

- **Licence.** The Teams intelligent recap admin page says users need a Microsoft 365 subscription that includes Teams (or Microsoft 365 without Teams plus a separate Teams licence), and "For audio recap, you must assign a Microsoft Copilot license." The Meeting Recaps app page repeats that audio and video recap require a Microsoft Copilot licence. A Teams Premium licence alone covers intelligent text recap, not audio recap.
- **Meter.** No price or meter specific to audio recap is published on these pages.
- **Caps.** With no meter published, availability is governed through licences and the meeting policy (controls table).
- **Indirect costs.** Audio files sit in users' OneDrive for the 60 days they are kept, so allow for the storage they take, plus time for user communication and for compliance teams to decide how these files are treated.

## Scope

- **Users:** those assigned a Microsoft Copilot licence and a Microsoft 365 subscription that includes Teams.
- **Meetings:** transcribed (or recorded) scheduled meetings only; up to eight per recap.
- **Policies:** transcription must be turned on in the meeting policy for intelligent recap; the intelligent recap setting (`-AllowIntelligentRecap`) defaults to True.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** the roadmap lists Android, Desktop, iOS and Mac; Learn says Teams desktop and mobile clients. The Meeting Recaps app is on Teams desktop for Windows and Mac and on the web, with mobile support listed as coming soon.
- **Language:** English only, per the roadmap.
- **Status:** roadmap Launched (September CY2025 target); Learn marks it public preview.

## Governance guidance

### Before rollout
- Take stock of which users hold a Microsoft Copilot licence in the Microsoft 365 admin center, since that licence is what makes audio recap available.
- Check which Teams meeting policies have **Transcription** on and which still have `-AllowIntelligentRecap` at its default of True, so you know where audio recap already works.
- Ask records and legal teams to decide how AI-generated audio files in users' OneDrive **Recordings > AudioRecaps** folders should be treated under existing OneDrive retention and eDiscovery practice.
### At rollout
- Tell Copilot-licensed users that audio recaps are AI-generated, English-only, may contain inaccuracies and are saved to their OneDrive for 60 days.
- Set `-AllowIntelligentRecap $false` with `Set-CsTeamsMeetingPolicy` on policies for groups that must not have AI recaps, knowing it turns off all intelligent recap for those users, not only audio.
### After rollout
- Ask pilot users to confirm that recaps land in **Recordings > AudioRecaps** and are removed after 60 days.
- Watch the intelligent recap admin page for audio recap leaving public preview and for any audio-specific setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users with the policy get intelligent recap, which includes audio recap</strong><br><small>User</small><br><small class="controls__note">Default True. Turns off intelligent recap for all meetings, not audio recap alone; Learn lists audio recap as an intelligent recap feature.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policyname&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which audio recap draws on</strong><br><small>User</small><br><small class="controls__note">On by default for new policies. Learn names transcribed (or recorded) meetings as the source, so recording policy also bears on it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that audio recap requires</strong><br><small>User</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for audio recap separate from other intelligent recap features</strong><br><small>User</small><br><small class="controls__note">Not documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch for audio recap alone at the time of writing (November 2026). The nearest control is the intelligent recap setting in the Teams meeting policy, which is documented in PowerShell only; turning it off removes every intelligent recap feature for users with that policy, and Learn lists audio recap among those features without stating separately that this setting removes it. The audio recap section names transcribed (or recorded) meetings as its source, so turning off transcription alone may not stop recaps of recorded meetings. See [Intelligent recap](/concepts/intelligent-recap/) and [Teams meeting policy](/concepts/meeting-policy/).

## Open questions

- Do OneDrive retention policies, retention labels and eDiscovery holds apply to files in **Recordings > AudioRecaps**, and do they override the 60-day storage period? Watch the intelligent recap privacy page.
- Can an administrator change the 60-day storage period, as the meeting policy allows for intelligent recap .docx files? Watch the intelligent recap admin page.
- Will Microsoft add a meeting-policy setting for audio recap separate from intelligent recap? Watch Message center and the Set-CsTeamsMeetingPolicy reference.
- When will audio recap leave public preview on Learn, given the roadmap lists it as launched, and will languages beyond English follow?
- Does an audio recap draw only on meetings whose transcript the requesting user can already open, and can recap files be shared from OneDrive like other files?

<!-- rationale
risk: Medium. Each recap is a new AI-generated audio copy of meeting content in the user's OneDrive, kept for 60 days, and Learn does not say how retention policies or eDiscovery treat these files.
cost: Low. Audio recap needs the Microsoft Copilot licence and no separate charge for it is published; the known extra costs are OneDrive storage for the audio files and time spent on communication.
impact: Medium. Users with a Microsoft Copilot licence who attend transcribed or recorded scheduled meetings see the option; other users do not.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; Open questions; rationale: risk / absence: Microsoft has not confirmed whether OneDrive retention policies apply to audio recap files. | Found: All files stored in SharePoint (and SharePoint Embedded) or OneDrive sites can be retained by applying a retention policy or retention label. | Fix: Replace this absence in Risk assessment and the risk rationale with: 'Audio recap files are stored in OneDrive, where all files can be retained by a retention policy or retention label.' Cite https://learn.microsoft.com/purview/retention-policies-sharepoint. Remove the open question asking whether these policies apply. | Source: https://learn.microsoft.com/purview/retention-policies-sharepoint
- [contradicted, blocker] Risk assessment: Data exposure; Open questions / absence: Microsoft has not confirmed whether OneDrive retention labels apply to audio recap files. | Found: All files stored in SharePoint (and SharePoint Embedded) or OneDrive sites can be retained by applying a retention policy or retention label. | Fix: Remove the claim that retention-label applicability is unknown; use the same OneDrive retention sentence specified for retention policies and cite https://learn.microsoft.com/purview/retention-policies-sharepoint. | Source: https://learn.microsoft.com/purview/retention-policies-sharepoint
- [contradicted, blocker] Risk assessment: Data exposure; Open questions; rationale: risk / absence: Microsoft has not confirmed whether eDiscovery holds apply to audio recap files in OneDrive. | Found: Place a hold on the Exchange mailboxes and OneDrive accounts of people you're investigating in the case. ... Create an infinite hold where all content in the specified locations is placed on hold. | Fix: Replace this absence with: 'An eDiscovery hold can preserve all content in a user's OneDrive account; an eligible licence is required for each user whose content is preserved.' Cite https://learn.microsoft.com/purview/edisc-hold-create. Remove the open question asking whether these holds apply; do not imply that the audio file's contents are necessarily text-indexed. | Source: https://learn.microsoft.com/purview/edisc-hold-create
- [contradicted, blocker] Risk assessment: Data exposure / absence: Microsoft does not describe eligible meetings beyond transcribed or recorded scheduled meetings. | Found: Only meetings that have transcripts can be used to generate audio recaps. ... You can't create audio recaps of meetings that are older than 120 days. | Fix: Replace that clause with: 'Microsoft Support says only meetings with transcripts can be used, and meetings older than 120 days cannot be included.' Cite https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984. The narrower question about the requesting user's transcript permissions can remain. | Source: https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984
- [contradicted, blocker] Risk assessment: Data exposure; Open questions / absence: Microsoft does not say who can access the generated audio recap. | Found: The generated audio recap is exclusively accessible to you and will expire after 60 days. | Fix: Replace the access absence with: 'Microsoft Support says the generated audio recap is exclusively accessible to the user who generated it.' Cite https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984. Remove the advice to treat sharing like any OneDrive file; keep any sharing question narrowly about whether manual sharing is supported. | Source: https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984
- [contradicted, blocker] Governance controls / applicability: Turning off transcription alone may not stop audio recaps of recorded meetings. | Found: If you toggle the Transcription setting to Off in your Meeting policies, intelligent meeting recap isn't available for users with this policy. | Fix: Remove the speculative sentence. Replace it with: 'The intelligent recap prerequisites require transcription to be enabled, and Microsoft Support says only meetings with transcripts can generate audio recaps.' Cite the existing intelligent recap admin page and https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984; do not claim that a policy change deletes existing recaps. | Source: https://learn.microsoft.com/microsoftteams/enhanced-teams-experience#intelligent-meeting-features
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment; Scope; Governance guidance; Open questions / record: The roadmap states that audio overview is English-only. | Found: This capability is only available in English currently. | Fix: Keep the roadmap attribution, but add: 'Microsoft Support now lists Chinese, variations across English, French, German, Italian, Japanese, Portuguese and Spanish.' Cite https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984. Replace the English-only user communication with this language list and remove the open question about languages beyond English.
- [supported, minor] summary; What's changing; Why it matters; Scope; controls[1].note; rationale: impact / behaviour: Users can generate audio recaps from transcribed or recorded meetings. | Found: Users can generate and listen to audio recaps for transcribed (or recorded) scheduled meetings on Teams desktop and mobile clients. | Fix: Add: 'Microsoft Support qualifies this: only meetings that have transcripts can be used to generate audio recaps.' Cite https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984. In the summary, use 'up to eight transcribed scheduled meetings' rather than implying recording alone suffices. | Source: https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings
- [supported, minor] Risk assessment: Autonomy & actions; What's changing / behaviour: A user selects meetings and generates a recap for that user. | Found: You can select up to 8 meetings that have transcripts for one audio recap. ... Select the Generate button, and Copilot will generate an audio recap. | Fix: Add https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984 to sources for the meeting-selection and generation steps. | Source: https://support.microsoft.com/office/04bd2828-5c4e-4132-ac86-a87b9ec28984
- [supported, minor] Cost and licensing / licensing: Teams Premium alone covers intelligent text recap, not audio recap. | Found: AI-generated recap experiences, including audio recap and video recap, require a Microsoft Copilot license. Intelligent text recap requires a Teams Premium or Microsoft Copilot license. | Fix: Add: 'The AI overview page inconsistently lists audio recap under features included with Teams Premium; the feature-specific licensing pages require Microsoft Copilot.' Cite https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview#ai-features-included-with-teams-premium alongside the existing feature-specific sources. | Source: https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app
- [supported, minor] controls[0].api; rendered table; Governance guidance / command: Set-CsTeamsMeetingPolicy -Identity <policyname> -AllowIntelligentRecap $false turns off intelligent recap. | Found: To turn off intelligent recap, use the Set-CsTeamsMeetingPolicy cmdlet and set the -AllowIntelligentRecap parameter to $false. ... Set-CsTeamsMeetingPolicy -Identity <policyname> -AllowIntelligentRecap $false | Fix: Retain the documented call, but add to the row note and governance advice: 'The cmdlet reference still says this setting has no effect because the feature has not been fully released, conflicting with the intelligent recap admin article; confirm enforcement before relying on it.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy#-allowintelligentrecap. | Source: https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts
-->
