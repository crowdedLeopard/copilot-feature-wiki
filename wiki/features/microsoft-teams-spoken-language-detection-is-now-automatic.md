---
title: "Microsoft Teams: automatic spoken language detection for captions and transcripts"
slug: "microsoft-teams-spoken-language-detection-is-now-automatic"
roadmapId: 558543
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Teams detects each speaker's language for live captions and transcripts when Interpreter or multilingual speech recognition is on; Microsoft Support documents a participant override. No admin action; tell multilingual teams."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The roadmap item names no licence for the change itself. It applies inside Interpreter, which Microsoft Learn says is part of the Microsoft Copilot licence, and inside multilingual speech recognition, for which Microsoft Support names Microsoft Copilot or Teams Premium for the meeting organiser."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","interpreter-agent","live-captions","meeting-transcripts","meeting-policy","m365-copilot"]
sources:
  - title: "Microsoft 365 Roadmap item 558543"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558543"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Manage Interpreter agent for your organization"
    url: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy (MicrosoftTeams)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Overview- Recording and transcription for Teams meetings, events, and calls"
    url: "https://learn.microsoft.com/microsoftteams/recording-transcription-overview"
    kind: "learn"
  - title: "Interpreter in Microsoft Teams meetings and calls"
    url: "https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d"
    kind: "docs"
  - title: "Use live captions in Microsoft Teams meetings"
    url: "https://support.microsoft.com/office/use-live-captions-in-microsoft-teams-meetings-4be2d304-f675-4b57-8347-cbd000a21260"
    kind: "docs"
videos: []
related: ["microsoft-teams-consecutive-interpretation-in-interpreter","meeting-transcripts","meeting-policy","intelligent-recap"]
controls:
  - governs: "Whether spoken language is detected automatically or chosen by hand"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap item states manual spoken language selection will no longer be available. Microsoft Support documents a participant override from Auto-detect in captions or transcript language settings."
  - governs: "Whether users can use Interpreter in meetings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled by default. Covers simultaneous and consecutive interpretation; switches Interpreter off, not language detection."
  - governs: "Whether users can turn on live captions in meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Live captions"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -LiveCaptionsEnabledType Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Default is Not enabled, but users can enable (DisabledUserOverride). Removes captions; does not change language detection."
  - governs: "Whether users can transcribe meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "On by default for new policies. Set to $false to prevent transcription; does not change language detection."
confidence: "medium"
created: "2026-11-29"
updated: "2026-12-13"
roadmapModified: "2026-04-06T23:15:32"
changes:
  - date: "2026-11-29"
    note: "New briefing: automatic spoken language detection replaces manual selection in Interpreter and multilingual speech recognition meetings."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected the Scope section: the listed licence prerequisites are now labelled as those for simultaneous interpretation, since consecutive interpretation reaches participants without a Microsoft Copilot licence."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-13"
    note: "Corrected statements that manual spoken language selection is gone: Microsoft Support documents a participant override from Auto-detect. Added the organiser licence Microsoft Support names for multilingual speech recognition and the alternative licences for translated captions."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 63 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 60
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7c77582b2f316e71da93ff76f80c9c16"
---

## What's changing

Teams is making spoken language detection automatic for live captions and transcripts in multilingual meetings. The roadmap item states that Teams will detect each speaker's spoken language and update it in real time as the conversation evolves, and that manual spoken language selection will no longer be available. It applies when Interpreter (the Copilot agent that translates meeting speech into each listener's chosen language) is enabled, or when multilingual speech recognition is turned on in meeting options.

Current Microsoft Support guidance differs from the roadmap item. [Microsoft Support documents a participant override](https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d): in the **Transcript** pane select **Language settings**, or next to captions select **Open caption settings** > **Language settings**, then change **Your spoken language** from **Auto-detect** to a preferred language.

Microsoft's release notes for Teams admin features describe the Interpreter part of this change in an entry dated December 11, 2025. They say that previously Interpreter detected the spoken language automatically, but live captions and live transcripts required users to configure their spoken language by hand, even in the same meeting; with the change, spoken language "is now autodetected and autoupdated consistently across Interpreter, Live Captions, and Live Transcripts". The release note does not mention multilingual speech recognition, so what this page says about that case is the roadmap's description.

The roadmap item is **Rolling out** for General Availability and Targeted Release, with a target of April CY2026, which has passed. It lists the Worldwide (Standard Multi-Tenant) cloud and Android, Desktop, iOS, Mac and Web. The release note is dated before the roadmap item was created (March 2026), so check meetings in your own tenant rather than rely on either date.

## Why it matters

This is a change users notice rather than one administrators configure. Where detection works, captions and transcripts follow each speaker without anyone touching settings. People who set their spoken language by hand so captions came out right will find **Auto-detect** in its place; the participant override Microsoft Support documents lets them change it back to a preferred language. Where detection picks the wrong language and nobody changes that setting, the error lands in the transcript.

Transcripts outlast the meeting: they are stored with recordings in OneDrive and SharePoint, and intelligent recap depends on them. Expect help-desk questions from multilingual teams used to setting their spoken language by hand, and give support staff the override steps before the rollout reaches them.

## Risk assessment

**Data exposure**
- No change in reach: the roadmap item describes how the spoken language is chosen, not new content being captured. Transcripts are still stored with meeting recordings in OneDrive and SharePoint, under the existing **Transcription** meeting policy setting.

**Security & identity**
- No change: the roadmap item describes no new identity, permission or sign-in.

**Autonomy & actions**
- Teams now detects each speaker's language automatically. A wrong detection produces inaccurate caption and transcript text unless the participant changes **Your spoken language** from **Auto-detect**, and recap features that depend on the transcript work from that text. Microsoft Learn documents no meeting policy setting or PowerShell parameter for spoken language detection at the time of writing (December 2026).

**Change & support**
- The roadmap item says manual spoken language selection goes in Interpreter-enabled meetings and in meetings with multilingual speech recognition; Microsoft Support still documents the **Auto-detect** override in captions and transcript language settings. The admin settings documented for Interpreter, live captions and transcription each switch a whole feature off; none of them is described as changing how the language is detected.

## Cost and licensing

The roadmap item names no licence or charge for this change; it alters how features users already have choose a language. The licences of those features still apply:

- **Interpreter.** The Interpreter admin page states that Interpreter agent "is available as part of the Microsoft Copilot license", with 20 hours of interpretation included per user per month. Consecutive interpretation is billed separately in Copilot Credits through the organiser's applicable spending policy (see /features/microsoft-teams-consecutive-interpretation-in-interpreter/).
- **Live translated captions and transcription**, a separate feature from language detection: the [transcription and captions admin page](https://learn.microsoft.com/microsoftteams/meeting-transcription-captions) names Teams Premium for organiser-enabled live translated captions and transcription. [Microsoft Support](https://support.microsoft.com/office/use-live-captions-in-microsoft-teams-meetings-4be2d304-f675-4b57-8347-cbd000a21260) also documents Microsoft Copilot as an alternative and access for individually licensed participants.
- **Multilingual speech recognition.** [Microsoft Support](https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d) names Microsoft Copilot or Teams Premium for the meeting organiser to enable multilingual speech recognition.

The indirect cost is communication to multilingual teams and help-desk time.

## Scope

- **Who:** participants in Teams meetings where Interpreter is enabled or multilingual speech recognition is turned on in meeting options, as the roadmap item describes.
- **Simultaneous interpretation prerequisites:** an eligible Microsoft 365 base licence, an eligible Teams licence and a Microsoft Copilot licence, or a Teams Rooms Pro licence for Teams Rooms devices. Interpreter is not supported in Teams events, on Microsoft Teams Rooms on Android or in Microsoft Teams free.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the roadmap item lists.
- **Platforms:** Android, Desktop, iOS, Mac and Web.
- **Rollout:** General Availability and Targeted Release; status Rolling out, target April CY2026.

## Governance guidance

### Before rollout
- Identify the teams that run meetings with Interpreter or multilingual speech recognition, tell them spoken language detection is now automatic, and show them how to change **Your spoken language** from **Auto-detect** in the captions or **Transcript** language settings.
- Check the -AIInterpreter value in the meeting policies assigned to those users, so you know who can use Interpreter.
- Brief the help desk that automatic detection is by design, according to the roadmap item, that no documented admin setting turns it off, and that participants can change **Your spoken language** from **Auto-detect** in captions or transcript language settings.

### At rollout
- Test a meeting in which speakers switch between two languages, with Interpreter on, on desktop and mobile, and compare the captions and transcript with what was said.
- Record the languages or speaking patterns where detection goes wrong, to support a ticket with Microsoft.

### After rollout
- Review transcripts from multilingual meetings before relying on them, or on recaps built from them, for decisions or records.
- Turn live captions or transcription off in a meeting policy only for users where inaccurate text is unacceptable; this removes the feature, not the detection.
- Watch Message center and the Teams admin release notes for any setting that governs spoken language detection.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether spoken language is detected automatically or chosen by hand</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap item states manual spoken language selection will no longer be available. Microsoft Support documents a participant override from Auto-detect in captions or transcript language settings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can use Interpreter in meetings</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Covers simultaneous and consecutive interpretation; switches Interpreter off, not language detection.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can turn on live captions in meetings</strong><br><small>User</small><br><small class="controls__note">Default is Not enabled, but users can enable (DisabledUserOverride). Removes captions; does not change language detection.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Live captions <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -LiveCaptionsEnabledType Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings</strong><br><small>User</small><br><small class="controls__note">On by default for new policies. Set to $false to prevent transcription; does not change language detection.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No row in the table changes how Teams detects the spoken language. The Interpreter, live captions and transcription settings each switch a whole feature on or off for the users a meeting policy is assigned to. Interpreter has no Teams admin center setting: its admin page says PowerShell is required to manage Interpreter for the organisation. Transcription is both a per-organiser and a per-user policy setting, so a meeting has a transcript only when the organiser's policy and the policy of the user who starts it both allow it. Live captions is a per-user setting.

## Open questions

- Will Microsoft add an admin or organiser setting to fix the spoken language for meetings where automatic detection performs poorly? Watch Message center and the Teams admin release notes.
- Which languages does automatic detection cover for live captions and transcripts, and is it limited to Interpreter's supported languages when Interpreter is on?
- Can administrators turn multilingual speech recognition off by policy?
- Has the change reached all Worldwide tenants, given that the April CY2026 target has passed and the status is still Rolling out?

<!-- rationale
risk: Low. The change alters how the spoken language is chosen, not what Teams captures or where transcripts are stored; the main exposure is inaccurate text where detection misjudges a language.
cost: Low. The roadmap item names no licence or charge for the change; the cost is communication and help-desk time. Interpreter keeps its Microsoft Copilot licence requirement.
impact: Medium. People who hold meetings with Interpreter or multilingual speech recognition get automatic spoken language detection in captions and transcripts; other meetings are not named in the roadmap item.
-->
