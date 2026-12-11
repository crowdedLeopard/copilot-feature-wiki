---
title: "Microsoft Teams: audio recap of meetings in eight more languages"
slug: "microsoft-teams-audio-recap-language-expansion"
roadmapId: 554926
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Copilot's spoken audio recap of Teams meetings adds Chinese, English variants, French, German, Italian, Japanese, Portuguese and Spanish. No new control or licence is published; check who can use audio recap and tell users."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn states that audio recap requires a Microsoft Copilot licence, alongside a Microsoft 365 subscription that includes Teams. No separate licence or price for the added languages is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","m365-copilot","intelligent-recap","meeting-transcripts","meeting-policy","onedrive","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 554926"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554926"
    kind: "roadmap"
  - title: "Intelligent recap for Teams calls, meetings, and events"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings"
    kind: "learn"
  - title: "Manage intelligent recap for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-copilot-in-teams-can-generate-an-audio-overview-of-your-meetings","intelligent-recap","meeting-policy","meeting-transcripts","microsoft-teams-multilingual-recap-available-with-translation-button"]
controls:
  - governs: "Whether intelligent recap, which Learn lists audio recap under, is allowed in policy holders' meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    note: "AllowIntelligentRecap defaults to True and overrides the admin centre presets when $false. Applies to newly created meetings. The page does not name audio recap."
  - governs: "Whether users can transcribe meetings, which audio recap is generated from"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "On by default for new policies. Learn describes audio recap as for transcribed (or recorded) scheduled meetings."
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
    note: "Needs at least the License or User Administrator role."
  - governs: "Switch for audio recap, or for its languages, separate from intelligent recap"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting in the meeting policy or the Set-CsTeamsMeetingPolicy reference at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-11T23:15:11"
changes:
  - date: "2026-12-11"
    note: "New briefing: audio recap language expansion, its Microsoft Copilot licence requirement, the preview label on Learn and the meeting-policy controls that apply."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "dc6ca64bd1ad8722c20df177257c2944"
---

## What's changing

Audio recap in Microsoft Teams, Copilot's podcast-style spoken summary of meetings, gains support for more languages. The roadmap item states that audio recap "will begin supporting 8 new languages": Chinese, variations across English, French, German, Italian, Japanese, Portuguese and Spanish.

Microsoft Learn describes audio recap as one of the intelligent meeting recap features on the **Recap** tab. It creates a single content summary of up to eight meetings, and users generate and listen to audio recaps for transcribed (or recorded) scheduled meetings on Teams desktop and mobile clients. The finished audio is stored for 60 days in the user's OneDrive under **Documents** (or **My files** online) > **Recordings** > **AudioRecaps**. Learn does not list the languages audio recap supports, and does not say how the language of a recap is chosen, so the language detail here is the roadmap's description. Microsoft has not stated whether the added languages need any admin action.

The roadmap record lists the item as Launched, with a target of March CY2026, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS and Web. The two sources differ: the Learn page still marks audio recap as "currently in Public preview", and it names Teams desktop and mobile clients without mentioning the web.

## Why it matters

Where meetings are held in one of the listed languages, audio recap becomes usable for more Copilot-licensed users, so expect more AI-generated audio files built from meeting content to appear in users' OneDrive. The governing switches are the ones that already apply to audio recap: the Microsoft Copilot licence, the meeting policy's intelligent recap setting and transcription. Microsoft has not stated what happens on arrival for the new languages, and no source says that any existing policy setting changes.

The practical work is communication and support. Learn warns that audio recaps, including voices, are AI-generated and might contain inaccuracies or audio glitches, and the roadmap does not say which Chinese, English, Portuguese or Spanish variants are covered. Plan for users in those language groups to ask whether their recap should work and how far to rely on it.

## Risk assessment

**Data exposure**
- Audio recap summarises the content of meetings the user selects and saves the audio in that user's OneDrive (**Recordings** > **AudioRecaps**) for 60 days. The roadmap item describes no new data source; more users generating recaps means more such files. The meeting policy's **Intelligent recap** and **Transcription** settings are the existing controls (see the table).

**Security & identity**
- No change described: the roadmap item covers language support only and names no new identity, permission or sharing behaviour.

**Autonomy & actions**
- No change described: Learn describes audio recaps as something users generate and listen to; the roadmap item adds no automatic generation or actions.

**Change & support**
- Learn lists known limitations: meetings with a transcription too short to generate insight are left out, some chapters may fail and be skipped, and AI-generated voices might contain inaccuracies or audio glitches. In newly supported languages, expect users to check key decisions against the transcript.
- Learn still labels audio recap as public preview while the roadmap lists the item as Launched, and Learn publishes no audio recap language list, so the helpdesk has no Microsoft page to point to for which language variants work.

## Cost and licensing

**Licence.** The Microsoft Learn page [Intelligent recap for Teams calls, meetings, and events](https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings) says users need a Microsoft 365 subscription that includes Teams, or a Microsoft 365 (no Teams) subscription with a separate Teams licence, and that "for audio recap, you must assign a Microsoft Copilot license".

**Meter and price.** Microsoft Learn documents no meter for audio recap, and no separate licence or price for the added languages is published at the time of writing (December 2026).

**Indirect costs.** Audio files are kept in users' OneDrive for the 60 days Learn gives; communication to users in the newly supported languages; helpdesk time while Learn publishes no language list.

## Scope

- **Users:** those with a Microsoft Copilot licence and a Microsoft 365 subscription that includes Teams (Learn). Licence assignment in the Microsoft 365 admin center needs at least the License or User Administrator role.
- **Meetings:** Learn says audio recap is only available for scheduled meetings, and users generate it for transcribed (or recorded) scheduled meetings.
- **Languages:** Chinese, variations across English, French, German, Italian, Japanese, Portuguese and Spanish, as the roadmap item lists them; specific variants are not yet published.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Android, Desktop, iOS and Web in the roadmap record; Learn names Teams desktop and mobile clients.
- **Rollout:** General Availability and Targeted Release, status Launched, target March CY2026.

## Governance guidance

### Before rollout
- Take stock of which users hold a Microsoft Copilot licence in the Microsoft 365 admin center, since Learn makes it the licence audio recap needs.
- Check the **Intelligent recap** option under **Copilot and other AI** in each Teams meeting policy, to see which organisers' meetings can produce recaps.
- Check the **Transcription** setting in the same meeting policies, since Learn describes audio recap as built from transcribed (or recorded) scheduled meetings.

### At rollout
- Tell users who hold meetings in the eight listed languages that audio recap may now work in their language, and repeat Learn's warning that the audio might contain inaccuracies.
- Test an audio recap from a transcribed scheduled meeting in each language your organisation uses, and note which Chinese, English, Portuguese and Spanish variants work.

### After rollout
- Watch the intelligent recap Learn page for a published audio recap language list and for the end of the public preview label.
- Revisit the meeting policy settings if users report recaps in these languages that they cannot rely on.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether intelligent recap, which Learn lists audio recap under, is allowed in policy holders' meetings</strong><br><small>User</small><br><small class="controls__note">AllowIntelligentRecap defaults to True and overrides the admin centre presets when $false. Applies to newly created meetings. The page does not name audio recap.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which audio recap is generated from</strong><br><small>User</small><br><small class="controls__note">On by default for new policies. Learn describes audio recap as for transcribed (or recorded) scheduled meetings.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that audio recap requires</strong><br><small>User</small><br><small class="controls__note">Needs at least the License or User Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for audio recap, or for its languages, separate from intelligent recap</strong><br><small>User</small><br><small class="controls__note">Microsoft Learn documents no such setting in the meeting policy or the Set-CsTeamsMeetingPolicy reference at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn lists audio recap among the intelligent meeting recap features on the **Recap** tab. The *Manage intelligent recap for Teams meetings* page does not name audio recap, so how the intelligent recap policy setting acts on audio recap specifically is not described. `AllowIntelligentRecap` defaults to True, policy changes apply to newly created meetings, and existing recaps from meetings with saved transcripts are not affected. The admin centre presets set the two meeting types without changing `AllowIntelligentRecap`, and the meeting type controls are still rolling out.

The `Set-CsTeamsMeetingPolicy` reference lists no parameter for audio recap or its language at the time of writing (December 2026). Assigning licences in the Microsoft 365 admin center needs at least the License or User Administrator role.

## Open questions

- Which Chinese variants (Simplified, Traditional) and which English, Portuguese and Spanish variants does audio recap support? Watch the intelligent recap Learn page.
- How does Teams decide the language of an audio recap: the language spoken in the meeting, the user's Teams language, or a choice the user makes?
- Does setting **Intelligent recap** to **Off**, or `AllowIntelligentRecap` to `$false`, stop users generating audio recaps from meetings organised under that policy?
- Can one audio recap combine meetings held in different languages, and which language does it use then?
- When will Learn drop the public preview label for audio recap, given the roadmap lists the item as Launched for General Availability?

<!-- rationale
risk: Low. The roadmap item adds languages to an existing feature; it describes no new data source, and audio recaps still sit in each user's own OneDrive under the same meeting policy and licence rules.
cost: Low. Microsoft Learn says audio recap needs a Microsoft Copilot licence; no separate licence, price or meter for the new languages is published, so the known cost is admin and communication time.
impact: Medium. Copilot-licensed users who hold meetings in the eight listed languages notice it; other users see no change.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; Risk assessment: Change & support; Cost and licensing; Governance guidance / absence: Microsoft Learn publishes no audio recap language list, so the language detail is known only from the roadmap. | Found: Audio Recap — Expanded language support: This feature enables Audio Recap to support additional languages, including variations across English, Spanish, French, Chinese, Japanese, German, Italian, and Portuguese. | Fix: Replace the language-list absence and roadmap-only attribution with: 'Microsoft Learn release notes dated April 08, 2026 also describe expanded audio recap support across English, Spanish, French, Chinese, Japanese, German, Italian and Portuguese, without enumerating specific variants.' Cite https://learn.microsoft.com/officeupdates/teams-admin. Remove the repeated claims that Learn publishes no audio recap language list; in the checklist, watch for a detailed variant list instead. | Source: https://learn.microsoft.com/officeupdates/teams-admin#may-06,-2026
- [contradicted, blocker] Governance controls prose; Open questions: Intelligent recap Off / absence: How the intelligent recap policy acts on audio recap is undocumented, leaving it open whether disabling intelligent recap stops audio recap. | Found: As an admin, you use Teams meeting policies to control intelligent recap for meetings created by organizers who are assigned the policy. You can enable or disable intelligent recap for meetings with or without a saved transcript | Fix: Replace the prose sentence beginning 'The Manage intelligent recap' with: 'The meeting policy controls intelligent recap for meetings created by organisers assigned the policy; Learn lists audio recap as an intelligent meeting recap feature.' Remove the open question asking whether turning off intelligent recap governs audio recap. The existing manage-intelligent-recap-meetings and intelligent-recap-calls-meetings citations establish the general control's reach and audio recap's membership in that class. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; controls[2]; rationale: cost / licensing: Audio recap comes with the Microsoft Copilot licence, supporting an included model for the language expansion. | Found: You must assign a Teams Premium license or Microsoft Copilot license to your users. For audio recap, you must assign a Microsoft Copilot license. | Fix: Keep the specific Microsoft Copilot requirement and included model. Add: 'The AI overview table also lists audio recap under features included with Teams Premium, whereas the detailed intelligent recap licensing page specifically requires Microsoft Copilot for audio recap.' Cite https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview#ai-features-included-with-teams-premium alongside the existing detailed feature source. | Source: https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings
- [supported, minor] controls[0].governs and note; Why it matters; Risk assessment; Governance guidance / applicability: The intelligent recap policy governs meetings organised by users assigned the policy, and Learn places audio recap within intelligent meeting recap. | Found: As an admin, you use Teams meeting policies to control intelligent recap for meetings created by organizers who are assigned the policy. | Fix: Replace 'The page does not name audio recap' in controls[0].note and the rendered row with: 'Controls intelligent recap for meetings created by organizers assigned the policy; Learn lists audio recap among intelligent meeting recap features.' Both facts are on the existing manage-intelligent-recap-meetings and intelligent-recap-calls-meetings sources. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings
-->
