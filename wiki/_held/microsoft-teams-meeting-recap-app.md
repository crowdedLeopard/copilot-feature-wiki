---
title: "Microsoft Teams: Meeting Recaps app gathers recent meeting recaps in one place"
slug: "microsoft-teams-meeting-recap-app"
roadmapId: 564614
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "A preinstalled Teams app lists recaps of recorded or transcribed meetings from the past 30 days, with filters and audio recap. No admin action is required; AI recaps need Microsoft Copilot or Teams Premium licences."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "All Teams users can open the homepage. Audio recap and video recap need a Microsoft Copilot licence; intelligent text recap needs Teams Premium or a Microsoft Copilot licence (Manage the Meeting Recaps app, Microsoft Learn)."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["intelligent-recap","meeting-transcripts","meeting-policy","app-management","onedrive","teams-premium"]
sources:
  - title: "Microsoft 365 Roadmap 564614"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=564614"
    kind: "roadmap"
  - title: "Manage the Meeting Recaps app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app"
    kind: "learn"
  - title: "Intelligent recap for Teams calls, meetings, and events"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings"
    kind: "learn"
  - title: "Manage intelligent recap for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Set-CsTeamsAppSetupPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    kind: "learn"
videos: []
related: ["intelligent-recap","meeting-transcripts","meeting-policy","teams-premium","microsoft-teams-video-recap-in-teams"]
controls:
  - governs: "Whether intelligent recap is available for meetings created by organisers with the policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    note: "Applies to newly created meetings. The admin centre's meeting type options are rolling out and might not be in every tenant yet."
  - governs: "Whether the Meeting Recaps app is pinned to users' Teams app bar"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Setup policies > policy > Pinned apps > Add apps"
      docs: "https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAppSetupPolicy -Identity <policy name> -PinnedAppBarApps <PinnedApp[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    note: "The cmdlet reference says to create and modify app setup policies in the Teams admin center, not with this cmdlet."
  - governs: "Whether users can transcribe meetings; the app lists only recorded or transcribed meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "On by default for new policies."
confidence: "high"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-12-08"
    note: "New briefing: the launched Meeting Recaps app, its licensing, pinning control and the meeting policy settings that decide what it shows."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 60
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "a50dbee6974e23c890412526e15d79d0"
---

## What's changing

Microsoft Teams has a **Meeting Recaps** app that brings a user's meeting recaps into one view, where they can search, filter and catch up on recent meetings. Microsoft's admin article says the app supports intelligent text recap, video recap and audio recap, and that audio recap can combine several meetings into a single podcast-style summary.

The app is preinstalled in Teams but is not pinned by default; users can pin it themselves, or an admin can pin it through an app setup policy. All Teams users can open the homepage and view meetings in a list or grid. Only recorded or transcribed meetings appear, and only those from the previous 30 days. The **Missed** status on the homepage relies on attendance report data, so it can be wrong where attendance reporting is turned off.

The roadmap item is **Launched**, with a target of July CY2026, for Teams on desktop, Mac and web in the Worldwide cloud, released through Targeted Release and General Availability. Microsoft's Teams admin release notes list the app under July 29, 2026. The admin article says mobile support is coming soon. Note one difference between sources: the roadmap item is Launched, but the intelligent recap admin article still marks audio recap as **Public preview** at the time of writing (December 2026).

## Why it matters

This is a new place to read existing content, not new content. The app shows recaps that already exist because a meeting was recorded or transcribed, so your transcription, recording and intelligent recap policies remain the controls that matter. If nobody acts, users can find the app in Teams and open it; nothing is pinned for them.

Expect questions from users without the right licence. The homepage is open to everyone, but AI recaps (text, audio and video) need a Microsoft Copilot or Teams Premium licence, so unlicensed users can open the app but not its AI summaries. Audio recap also writes new files to each user's OneDrive, which retention and storage owners should know about.

## Risk assessment

**Data exposure**
- The app lists recaps of recorded or transcribed meetings from the past 30 days. Microsoft's admin article does not say which meetings populate a user's list beyond that rule; confirm it matches who can already open each recap.
- Audio recaps are stored for 60 days in the user's OneDrive under **Documents** > **Recordings** > **AudioRecaps**, so a recap that combines up to eight meetings becomes a file in one person's OneDrive.

**Security & identity**
- Microsoft's Meeting Recaps admin article describes no new permission or sharing setting for the app. It says users without a Microsoft Copilot licence can still open transcripts they have permission to view.

**Autonomy & actions**
- Audio and video recaps are AI-generated. Microsoft notes that audio recaps might contain inaccuracies or audio glitches, and that chapters can be skipped when transcription quality is poor.

**Change & support**
- Unlicensed users can open the homepage but not AI recaps, which is likely to produce licence requests.
- The **Missed** status depends on attendance reports; where attendance reporting is disabled by policy, users may see the wrong status.

## Cost and licensing

- **Licence:** all Teams users can access the homepage. Intelligent recap needs a Microsoft 365 subscription that includes Teams (or Microsoft 365 without Teams plus a separate Teams licence) (Intelligent recap for Teams calls, meetings, and events).
- **AI recaps:** audio recap and video recap need a Microsoft Copilot licence; intelligent text recap needs Teams Premium or a Microsoft Copilot licence. Users without a Microsoft Copilot licence can still open transcripts they have permission to view (Manage the Meeting Recaps app).
- **Meter:** no meter is documented for the app.
- **Indirect costs:** OneDrive storage for audio recap files kept for 60 days, and video recap data added to the recording file (up to 100 highlights per recording); help-desk time for licence questions.

## Scope

- **Users:** all Teams users can open the homepage; AI recap content depends on the licences above.
- **Meetings:** only recorded or transcribed meetings from the previous 30 days. Audio recap is only available for scheduled meetings.
- **Platforms:** Teams desktop for Windows and Mac, and Teams web. Mobile support is described as coming soon.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Rollout:** Targeted Release and General Availability; status Launched.
- **Configuration:** Teams administrators pin the app through app setup policies in the Teams admin center.

## Governance guidance

### Before rollout
- Check the **Transcription** and **Intelligent recap** settings in the meeting policies assigned to organisers, because they decide which meetings and recaps the app can show.
- Confirm with records owners how long audio recap files kept in users' OneDrive under **Recordings** > **AudioRecaps** fit your retention rules.
- Prepare a short user note explaining that the AI summaries in the app need a Microsoft Copilot or Teams Premium licence.

### At rollout
- Decide whether to pin **Meeting Recaps** for a pilot group through a custom app setup policy, or leave users to pin it themselves.
- Tell help-desk staff that only recorded or transcribed meetings from the last 30 days appear, and that the **Missed** status depends on attendance reports.

### After rollout
- Review licence requests from users who open the app without AI recaps, and route them to whoever owns Microsoft Copilot and Teams Premium budgets.
- Recheck the intelligent recap admin article for when audio recap leaves Public preview.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether intelligent recap is available for meetings created by organisers with the policy</strong><br><small>User</small><br><small class="controls__note">Applies to newly created meetings. The admin centre's meeting type options are rolling out and might not be in every tenant yet.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Meeting Recaps app is pinned to users' Teams app bar</strong><br><small>User</small><br><small class="controls__note">The cmdlet reference says to create and modify app setup policies in the Teams admin center, not with this cmdlet.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Setup policies › policy › Pinned apps › Add apps <a href="https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAppSetupPolicy -Identity &lt;policy name&gt; -PinnedAppBarApps &lt;PinnedApp[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings; the app lists only recorded or transcribed meetings</strong><br><small>User</small><br><small class="controls__note">On by default for new policies.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Meeting Recaps admin article documents one app-specific control, pinning through app setup policies. What the app can show is governed by existing meeting policy settings: intelligent recap and transcription apply to meetings created by organisers assigned the policy. Microsoft says intelligent recap is enabled by default in Teams meeting policies, that policy changes apply to newly created meetings, and that existing recaps from meetings with saved transcripts are not affected. Microsoft's cmdlet reference for app setup policies asks admins to create and modify those policies in the Teams admin center rather than with PowerShell.

## Open questions

- Can the Meeting Recaps app be blocked or limited to some users on the **Manage apps** page, like other Microsoft apps? Microsoft's Meeting Recaps admin article covers pinning only; watch that article.
- Which meetings appear in a user's list: those they were invited to, attended, or can open the recap for? The admin article does not say.
- When will audio recap leave Public preview, given that the roadmap item is Launched? Watch the intelligent recap admin article.
- When does mobile support arrive, and will it follow the same 30-day window?

<!-- rationale
risk: Low. The app surfaces recaps of meetings that were already recorded or transcribed, and the meeting policy settings for transcription and intelligent recap still decide what exists to show.
cost: Low. The homepage is open to all Teams users; AI recaps need a Microsoft Copilot licence (or Teams Premium for text recap), so the main cost is user requests for licences and support time.
impact: Medium. Every Teams user can open the app, but it is not pinned by default, so most people notice it only if they look for it or an admin pins it.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls prose; Governance guidance: Before rollout / applicability: The transcription policy requirement is presented only as a check of the meeting organiser's assigned policy. | Found: Transcription is both a per-organizer and per-user policy setting. For meetings and events to include transcripts, the organizer must have this setting turned on. The user who starts the recording or transcript must also have this setting turned on. | Fix: Replace the Before rollout transcription/intelligent recap bullet with 'Check Intelligent recap in the meeting policies assigned to organisers. Check Transcription for both the organiser and the user who starts the recording or transcript; both must have it enabled.' Replace the Governance controls sentence beginning 'What the app can show' with 'Intelligent recap is controlled by the organiser's assigned meeting policy. Transcription must be enabled for both the organiser and the user who starts the recording or transcript.' Cite https://learn.microsoft.com/microsoftteams/meeting-transcription-captions. | Source: https://learn.microsoft.com/microsoftteams/meeting-transcription-captions
- [contradicted, blocker] Why it matters: opening paragraph / behaviour: The app is a place to read existing content, not new content, and shows recaps that already exist. | Found: Audio recaps create a single content summary of up to eight meetings. Users can generate and listen to audio recaps for transcribed (or recorded) scheduled meetings on Teams desktop and mobile clients. | Fix: Replace the first two sentences of Why it matters with 'The app centralizes meeting recaps and supports audio recap, which can combine multiple meetings into a single podcast-style summary.' This removes the read-only/no-new-content assertion while preserving the documented purpose; the later OneDrive paragraph already explains the generated files. | Source: https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: The low cost rating treats the documented AI recap licence requirements as indirect support costs only. | Found: cost: "low"; rationale: 'the main cost is user requests for licences and support time'; Cost and licensing: 'audio recap and video recap need a Microsoft Copilot licence; intelligent text recap needs Teams Premium or a Microsoft Copilot licence.' | Fix: Set cost to 'medium' under the schema's add-on-licences-for-a-subset definition. Replace the cost rationale with 'Medium. All Teams users can open the homepage, but AI recaps require additional licences: Microsoft Copilot for audio and video, or Teams Premium or Microsoft Copilot for text. Users who lack those entitlements need licences to use those experiences.' The requirements are stated at https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Teams apps > Setup policies > policy > Pinned apps > Add apps is the route to pinning Meeting Recaps. | Found: Under Pinned apps, select Add apps. Search for and select Meeting Recaps, and then select Add. | Fix: Extend controls[1].ui.path and the matching table path to 'Teams apps > Setup policies > policy > Pinned apps > Add apps > Meeting Recaps > Add'. The printed route is correct but stops before choosing the app and adding its pin. | Source: https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app
-->
