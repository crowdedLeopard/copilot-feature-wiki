---
title: "Microsoft Teams: voice tethering attributes an interpreter's voicing to the signer in captions and transcripts"
slug: "microsoft-teams-voice-tethering"
roadmapId: 553223
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams captions, transcripts and Copilot meeting outputs attribute what an interpreter voices to the deaf or hard of hearing signer. Launched; no admin setting is documented, so the work is checking meeting policies and briefing signers."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU (Teams service description). Nothing specific to voice tethering is published at the time of writing (November 2026)."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["teams","accessibility","speaker-attribution","live-captions","meeting-transcripts","meeting-policy","guest-access","gcc"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Voice tethering"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553223"
    kind: "roadmap"
  - title: "Accessibility guide for Microsoft Teams Admins"
    url: "https://learn.microsoft.com/microsoftteams/accessibility-guide-admin"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Teams Rooms and Copilot overview"
    url: "https://learn.microsoft.com/microsoftteams/rooms/copilot-admin-mtr"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["meeting-transcripts","meeting-policy","intelligent-recap","guest-access"]
controls:
  - governs: "Whether voice tethering or Sign Language Mode is available to users"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for either is documented at the time of writing (November 2026)."
  - governs: "Whether speakers are identified in transcription, and whether users can change it"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -SpeakerAttributionMode Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Listed as a PowerShell-only meeting policy setting; default EnabledUserOverride. Values: Enabled, EnabledUserOverride, DisabledUserOverride, Disabled."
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
    note: "The organiser and the user who starts the transcript both need it on. On by default for new policies."
  - governs: "Whether live captions are available in meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Live captions"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -LiveCaptionsEnabledType Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Default is Not enabled, but users can enable (DisabledUserOverride)."
confidence: "low"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-05T22:47:32"
changes:
  - date: "2026-11-29"
    note: "New briefing: voice tethering attributes interpreted speech to the signer; no admin setting is documented, with the caption, transcription and speaker identification policies listed."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 42
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "176aa03092996c6a62652aa55ca00514"
---

## What's changing

Voice tethering makes Teams attribute the words a sign language interpreter speaks on behalf of a deaf or hard of hearing (D/HH) signer to the signer, not to the interpreter, in captions and transcripts. Microsoft Learn does not describe voice tethering at the time of writing (November 2026), so what follows about its behaviour is the roadmap's description.

The roadmap item states that the feature builds on Sign Language Mode, and that when an interpreter voices for a D/HH signer, captions and transcripts attribute the spoken content to the signer rather than the interpreter. It adds that downstream meeting intelligence such as Copilot benefits, so that notes, summaries, action items and insights are attributed to the correct participant. Microsoft has not stated whether this applies automatically whenever Sign Language Mode is in use, whether signers or interpreters have to set anything up, or what happens in a tenant on arrival.

The roadmap item lists the feature as Launched, with a target date of March CY2026, in the General Availability and Targeted Release phases, for Teams on Desktop, Mac and Web in Worldwide (Standard Multi-Tenant) and GCC.

## Why it matters

For a service owner this is an accuracy change to meeting records rather than a new data flow. Transcripts are stored together with meeting recordings in OneDrive and SharePoint, and the roadmap says the corrected attribution carries through to Copilot notes, summaries and action items. The name against a line in those records is what colleagues, reviewers and eDiscovery searches see, so after this change a line voiced by an interpreter carries the signer's name: closer to who contributed, and worth explaining to records and legal teams who read transcripts as evidence of who said what.

Microsoft has not stated what happens on arrival. The administrator's work is mostly communication with D/HH colleagues and the interpreters they book, plus a check that the meeting policies those people hold allow transcription, captions and speaker identification.

## Risk assessment

**Data exposure**
- No new data source is described: the roadmap describes a change to attribution inside captions and transcripts Teams already produces. Transcripts sit with meeting recordings in OneDrive and SharePoint, so the change affects the speaker name stored in those files.

**Security & identity**
- Interpreters often come from outside: Microsoft's accessibility guide says they likely don't work for your organisation and can be invited through guest access. With voice tethering, words spoken by that guest appear under an employee's name in the record. Microsoft has not described how a signer and interpreter are paired, so confirm how that happens before treating transcripts as evidence of attribution.

**Autonomy & actions**
- No change: the roadmap describes no action taken on anyone's behalf. Copilot outputs change in whom they attribute content to.

**Change & support**
- Expect questions from signers, interpreters and organisers when attribution in captions, transcripts or Copilot recaps does not match what they expect, for example when an interpreter also speaks for themselves. Microsoft has not documented how such cases are handled.
- The SpeakerAttributionMode meeting policy setting decides whether speakers are identified in transcription; with Disabled or DisabledUserOverride, speakers are not identified. How voice tethering behaves under those values is not documented.

## Cost and licensing

Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and the Teams service description lists Meetings as a feature of its Business, Enterprise, GCC and Education plans (Microsoft Teams service description). Voice tethering is a behaviour of Teams meeting captions and transcripts; Microsoft has published no licence, price or meter specific to it at the time of writing (November 2026).

Indirect cost is admin and accessibility-team time: checking the meeting policies of signers and organisers, briefing signers and interpreters, and testing attribution in a pilot meeting.

## Scope

- **Users:** D/HH signers who use Sign Language Mode in Teams meetings, the interpreters who voice for them, and participants who read captions, transcripts and Copilot outputs from those meetings (roadmap description).
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC on the roadmap item. GCC High and DoD are not listed.
- **Platforms:** Desktop, Mac and Web.
- **Release:** General Availability and Targeted Release; status Launched, target March CY2026.
- **Prerequisites:** Sign Language Mode, per the roadmap. For a meeting to include a transcript, the organiser and the user who starts the transcript both need the Transcription meeting policy setting on. Users whose meeting policy sets Live captions to Off can't use live captions.

## Governance guidance

### Before rollout
- Identify, with your accessibility lead, the D/HH colleagues who use Sign Language Mode and the interpreters, internal or guest, who voice for them.
- Check that the meeting policies assigned to those signers and to the organisers of their meetings have Transcription on and Live captions not set to Off.
- Check the SpeakerAttributionMode value of the same policies with Teams PowerShell; Disabled and DisabledUserOverride mean speakers are not identified in transcription.
- Brief records management and eDiscovery owners that, per the roadmap, lines voiced by an interpreter appear under the signer's name in transcripts.

### At rollout
- Run a pilot meeting with a signer and an interpreter, and compare live captions, the saved transcript and any Copilot recap for who each line is attributed to.
- Ask signers to confirm that Settings > Captions and transcripts > Automatically identify me in meeting captions and transcripts is turned on in their Teams app.
- Tell signers and interpreters how to report a misattributed line to your service desk.

### After rollout
- Sample transcripts from meetings with interpreters for misattribution and raise faults with Microsoft support.
- Watch Message center and the Teams admin documentation for a voice tethering or Sign Language Mode setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether voice tethering or Sign Language Mode is available to users</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for either is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether speakers are identified in transcription, and whether users can change it</strong><br><small>User</small><br><small class="controls__note">Listed as a PowerShell-only meeting policy setting; default EnabledUserOverride. Values: Enabled, EnabledUserOverride, DisabledUserOverride, Disabled.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -SpeakerAttributionMode Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings</strong><br><small>User</small><br><small class="controls__note">The organiser and the user who starts the transcript both need it on. On by default for new policies.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether live captions are available in meetings</strong><br><small>User</small><br><small class="controls__note">Default is Not enabled, but users can enable (DisabledUserOverride).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Live captions <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -LiveCaptionsEnabledType Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no tenant or policy setting for voice tethering or Sign Language Mode in the Teams settings and policies reference or the Set-CsTeamsMeetingPolicy reference at the time of writing (November 2026). The other rows are existing controls over transcription, live captions and speaker identification in general; none is documented as a switch for voice tethering, and how each interacts with it is not documented.

SpeakerAttributionMode is listed among the PowerShell-only recording and transcription policies, with a default of EnabledUserOverride, under which users can choose not to be identified in their Teams settings. Transcription is both a per-organiser and per-user setting. Meeting policies apply to users through policy assignment to users or groups, or through the Global policy.

## Open questions

- Does voice tethering apply automatically whenever Sign Language Mode is used, or must the signer or interpreter set up the pairing for each meeting? Watch Message center and Microsoft's Teams support articles.
- Will Microsoft add a meeting policy setting or cmdlet parameter to turn voice tethering or Sign Language Mode off for some users?
- How does voice tethering behave when the signer's policy sets SpeakerAttributionMode to Disabled, or the signer has turned off Automatically identify me in meeting captions and transcripts?
- Does attribution to the signer work when the interpreter joins as a guest or external participant, and is the interpreter's own speech kept under the interpreter's name?
- Is the interpreter recorded anywhere in the transcript, for example for records or eDiscovery review of who actually spoke?

<!-- rationale
risk: Low. The roadmap describes a change to whose name appears against interpreted speech in captions and transcripts Teams already produces, not a new data source or action.
cost: Low. Teams comes with qualifying Microsoft 365 offerings or a standalone SKU; Microsoft has published no licence or meter specific to voice tethering, so the known cost is admin and accessibility-team time.
impact: Low. Signers who use Sign Language Mode, their interpreters and the people in their meetings notice it; other meetings are not described as changing.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: With voice tethering, words spoken by a guest interpreter appear under an employee's name. | Found: Searched: Teams "voice tethering" captions interpreter own speech guest SpeakerAttributionMode. Read roadmap record and accessibility-guide-admin; they describe signer attribution and guest admission separately but do not establish guest-interpreter voice tethering support. | Fix: Replace 'With voice tethering, words spoken by that guest appear under an employee's name in the record.' with 'Confirm whether voice tethering supports guest interpreters before relying on signer attribution in those meetings.'
- [contradicted, blocker] Risk assessment: Change & support; Governance guidance: Before rollout / behaviour: Disabled and DisabledUserOverride mean speakers are not identified in transcription, without qualification. | Found: DisabledUserOverride: Speakers are not identified in transcription. If enabled, users can override this setting and choose to be identified in their Teams profile settings. | Fix: Replace this assertion in both locations with 'Disabled prevents speaker identification in transcription. DisabledUserOverride leaves speakers unidentified by default, but users can override it and choose to be identified in their Teams profile settings.' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: eDiscovery searches / behaviour: Meeting transcript content is available to eDiscovery searches and review. | Found: The following table shows the Teams content types that you can search for using Microsoft eDiscovery tools: ... Meeting recordings and transcripts | Transcripts of the meeting audio are extracted and provided as a separate file. | Fix: Cite https://learn.microsoft.com/purview/edisc-search-teams in sources for the eDiscovery premise. Narrow the sentence to 'Colleagues and reviewers see speaker attribution in transcripts, and meeting transcript content can be searched and reviewed with eDiscovery.' | Source: https://learn.microsoft.com/purview/edisc-search-teams
- [supported, minor] controls[3].ui; Governance controls table / admin-path: Teams admin center > Meetings > Meeting policies > policy > Live captions reaches the live-caption control. | Found: In the left navigation of the Teams admin center, go to Meetings > Meeting policies. ... Select the policy that you want to edit or create a new one. ... From the drop-down for Live captions, select Not enabled, but users can enable(default value) or Off. | Fix: Include the section heading documented by the already cited accessibility guide: set controls[3].ui.path and the rendered table to 'Meetings > Meeting policies > policy > Recording & transcription > Live captions'. | Source: https://learn.microsoft.com/microsoftteams/meeting-transcription-captions
- [supported, minor] controls[3].note; Governance controls table / default: The live-caption default is Not enabled, but users can enable, mapped to DisabledUserOverride. | Found: | Not enabled, but users can enable | DisabledUserOverride | This value is the default setting. Live captions are off by default, but users with this assigned policy can turn on live captions during meetings or events. | | Fix: Append to the note: 'The Teams settings and policies reference and accessibility guide instead label the default option "Off, but organizers and co-organizers can turn them on"; the cited transcription-and-captions page uses "Not enabled, but users can enable".' | Source: https://learn.microsoft.com/microsoftteams/meeting-transcription-captions
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist tells signers to check their app identification preference, but the controls table has no row for that user setting. | Found: Ask signers to confirm that Settings > Captions and transcripts > Automatically identify me in meeting captions and transcripts is turned on in their Teams app. ... Whether speakers are identified in transcription, and whether users can change it | Fix: Remove the checklist bullet asking signers to confirm Automatically identify me in meeting captions and transcripts; the table does not inventory this separate user control.
-->
