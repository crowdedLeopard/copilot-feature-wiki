---
title: "Microsoft Teams: intelligent meeting recap summarises content shared on screen"
slug: "m365-copilot-intelligent-meeting-recap-can-summarize-content-shared-on-screen"
roadmapId: 490052
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Intelligent meeting recap can draw on what presenters show on screen, not only what is said, when it writes the AI summary. Recap users with Teams Premium or Microsoft Copilot licences are affected; review recap and screen sharing policies."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Intelligent recap needs a Teams Premium or Microsoft Copilot licence, both add-ons, on top of a subscription that includes Teams. No licence, meter or price specific to summarising on-screen content is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["intelligent-recap","m365-copilot","teams","screen-sharing","meeting-policy","teams-premium"]
sources:
  - title: "Microsoft 365 Roadmap item 490052"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=490052"
    kind: "roadmap"
  - title: "Intelligent recap for Teams calls, meetings, and events"
    url: "https://learn.microsoft.com/microsoftteams/intelligent-recap-calls-meetings"
    kind: "learn"
  - title: "Manage intelligent recap for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    kind: "learn"
  - title: "Data, privacy, and security for intelligent recap in Teams Premium"
    url: "https://learn.microsoft.com/microsoftteams/privacy/intelligent-recap"
    kind: "learn"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Manage Teams meeting transcription"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    kind: "learn"
videos: []
related: ["intelligent-recap","meeting-policy","microsoft-teams-enhanced-copilot-and-ai-controls-for-meetings","teams-premium","meeting-transcripts"]
controls:
  - governs: "Whether intelligent recap is generated for meetings that organisers with the policy create"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    note: "UI options: For all meetings, Only for transcribed meetings, Off (rolling out). The cmdlet turns recap off for both meeting types. Covers recap as a whole."
  - governs: "What a user can share on screen in meetings: entire screen, one application, or nothing"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > Screen sharing mode"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ScreenSharingMode SingleApplication"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Existing control: limits what is shown, and so what recap can see. It does not decide whether recap uses shared content."
  - governs: "Whether intelligent recap uses content shared on screen, separately from recap itself"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-10"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-12-04"
    note: "New briefing: intelligent recap draws on on-screen content per the roadmap; recap and screen sharing policies, and the gaps Learn leaves, described."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the AllowIntelligentRecap notes: the cmdlet reference no longer says the parameter has no effect; it says Teams honours it for newly created meetings that save a transcript."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 57
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "2c6bda6d934fb0e6c4548d9bda31ee2b"
---

## What's changing

Intelligent meeting recap in Teams can now include what participants show on screen in the AI summary it writes after a meeting. The roadmap item states that recap captures details shown when a participant shares their screen, so that information that is shown but not spoken becomes part of the recap.

Microsoft Learn does not describe this capability at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Learn's data and privacy page for intelligent recap still lists the meeting transcript as what AI-generated notes are created from, and lists the meeting recording only as a source for the timeline markers that show when a screen was shared. The roadmap and Learn therefore give different accounts of what feeds the notes.

Microsoft has not stated whether on-screen content is included automatically in every recap, whether it needs the meeting to be recorded, or whether it applies to recaps generated without a saved transcript.

The roadmap item is marked Launched, with a target of February CY2026, in General Availability and Targeted Release, for Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS, Mac and Web.

## Why it matters

On the roadmap's description, an inbox, a spreadsheet or a chat window that a presenter shows can be summarised into AI meeting notes even if nobody reads it aloud. Learn says AI-generated notes are stored in an Exchange folder in the mailboxes of the meeting participants, and recaps can be shared with external attendees through Outlook. For compliance teams, that makes the written record of a meeting broader than what was said.

Microsoft has not stated whether this is on by default for every recap. Intelligent recap itself is enabled by default in Teams meeting policies, so where recaps already run, plan on the assumption that screen content may already appear in them and test it in your own tenant.

## Risk assessment

**Data exposure**
- Content shown but not spoken (an open email, a customer list in a spreadsheet, a notification) can become text in the AI notes. AI-generated notes are stored in participants' mailboxes and follow the meeting recording retention policy.
- Recaps can be shared with external attendees from the Recap tab (Share > Share via Outlook), which can carry screen-derived summaries outside the organisation.
- The screen sharing mode policy limits what a presenter can share (one application or the entire screen); no setting that keeps shared content out of the recap is documented.

**Security & identity**
- No new identity, permission or connection is documented. Learn states that intelligent recap inherits the organisation's security, compliance and privacy policies for Microsoft Teams.

**Autonomy & actions**
- No change: the roadmap describes richer summaries, not new actions taken on anyone's behalf.

**Change & support**
- Users may find summaries citing figures or names that were only on screen and ask where they came from, or object to being summarised from what they showed. Learn's description of recap sources has not caught up, so support staff should not rely on it to answer those questions.

## Cost and licensing

**Licence.** The intelligent recap Learn page requires a Microsoft 365 subscription that includes Teams (or a Microsoft 365 no-Teams subscription with a separate Teams licence), plus a Teams Premium or Microsoft Copilot licence; audio recap needs a Microsoft Copilot licence. Teams Premium and the Microsoft Copilot licence are both add-on licences. The roadmap lists this item under Microsoft Copilot (Microsoft 365); whether screen content is summarised for users who hold Teams Premium but no Microsoft Copilot licence is not yet published.

**Meter.** No meter or price specific to this capability is published.

**Indirect costs.** Admin time to review recap and screen sharing policies, and communication to presenters. Screen-sharing timeline markers are stored in OneDrive or SharePoint with the meeting recording.

## Scope

- **Who:** users who receive intelligent recap, which needs a Teams Premium or Microsoft Copilot licence. For scheduled meetings, organisers with a Microsoft Copilot licence can also generate AI summaries without saving a transcript; whether on-screen content is used in that case is not stated.
- **Prerequisites for recap:** a saved transcript for the full meeting recap; without recording, recap has no recording, speakers, topics or chapters. Any prerequisite specific to screen content is not stated.
- **Clouds:** Worldwide (Standard Multi-Tenant) only, as the roadmap record lists it.
- **Platforms:** Android, Desktop, iOS, Mac and Web.
- **Rollout:** General Availability and Targeted Release; status Launched, target February CY2026.

## Governance guidance

### Before rollout
- Decide which organisers' meetings should produce intelligent recaps, and set the **Intelligent recap** option under **Copilot and other AI** in the Teams meeting policy for groups that handle sensitive material.
- Check the **Screen sharing mode** in the meeting policies of users who regularly present confidential data, and consider **Single application**, which limits sharing to one application at a time.
- Tell presenters that what they show, not only what they say, may appear in the written recap, and to close mail and chat windows before sharing.

### At rollout
- Run a pilot meeting with transcription on, share a document containing distinctive test text without reading it aloud, and check whether the AI notes mention it, to establish how the feature behaves in your tenant.
- Brief compliance and records staff that AI notes may now contain material that was shown rather than spoken, and are kept under the meeting recording retention policy.

### After rollout
- Watch Message center and the intelligent recap Learn pages for documentation of a screen content setting and of where screen-derived content is processed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether intelligent recap is generated for meetings that organisers with the policy create</strong><br><small>User</small><br><small class="controls__note">UI options: For all meetings, Only for transcribed meetings, Off (rolling out). The cmdlet turns recap off for both meeting types. Covers recap as a whole.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>What a user can share on screen in meetings: entire screen, one application, or nothing</strong><br><small>User</small><br><small class="controls__note">Existing control: limits what is shown, and so what recap can see. It does not decide whether recap uses shared content.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › Screen sharing mode <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ScreenSharingMode SingleApplication</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether intelligent recap uses content shared on screen, separately from recap itself</strong><br><small>Tenant</small><br><small class="controls__note">No setting documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns on-screen content off in recaps while leaving recap on, at the time of writing (December 2026). The controls in the table govern recap as a whole and screen sharing itself.

- **AllowIntelligentRecap** set to `$false` turns off recap for meetings with or without a saved transcript and takes precedence over the meeting-type controls. It does not turn off Copilot. The cmdlet reference says Teams honours the policy for newly created meetings that save a transcript, not retroactively for earlier meetings.
- The meeting-type **Intelligent recap** options are still rolling out and may not appear in every tenant. Recap policy changes apply to newly created meetings; existing recaps from meetings with saved transcripts are not affected.
- **Screen sharing mode** is a per-user policy. It decides what a presenter can share, not what recap does with it. In Teams on the web, **Single application** behaves as **Not enabled**.

## Open questions

- Is on-screen content included in every intelligent recap by default, and will Microsoft add a setting to exclude it while keeping recap on? Watch the Manage intelligent recap Learn page.
- Does screen summarisation need the meeting to be recorded, or does it also work in transcript-only meetings and in recaps generated without a saved transcript?
- Does it apply to users with Teams Premium but no Microsoft Copilot licence?
- Where is screen content processed and stored for the summary, and will Learn's data and privacy table for intelligent recap be updated to list it as a source?
- Is content in a shared window treated differently when the file carries a sensitivity label?

<!-- rationale
risk: Medium. Material a presenter shows but never speaks about can, per the roadmap, end up in AI meeting notes that participants keep; recap and screen sharing policies govern it, but no separate switch for screen content is documented.
cost: Low. Intelligent recap already needs a Teams Premium or Microsoft Copilot licence; no licence or meter specific to on-screen content is published, so the known cost is admin time and user communication.
impact: Medium. People who read intelligent recaps, which needs a Teams Premium or Microsoft Copilot licence, notice richer summaries; presenters whose screens feed them are affected too.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: AI-generated notes are stored in an Exchange folder in meeting participants' mailboxes. | Found: AI-generated notes are stored in an Exchange folder in the mailboxes of the meeting participants. | Fix: Qualify both occurrences: 'For transcript-based recaps, Learn's privacy page says AI-generated notes are stored in an Exchange folder in meeting participants' mailboxes.' Add https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts: it says 'The AI summary is stored as a read-only Word document in the organizer's OneDrive.' Applicability of screen summaries to that experience remains unstated. | Source: https://learn.microsoft.com/microsoftteams/privacy/intelligent-recap
- [supported, minor] Risk assessment: Data exposure; Governance guidance: At rollout / behaviour: AI-generated notes follow the meeting recording retention policy. | Found: All the features listed in the table follow the meeting recording retention policy. | Fix: Replace both unqualified statements with 'Learn's privacy page says the AI-generated notes in its transcript-based recap table follow the meeting recording retention policy.' The already cited https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents separately says AI summary documents without a saved transcript expire after 120 days by default; do not extend the privacy table's retention statement to that experience. | Source: https://learn.microsoft.com/microsoftteams/privacy/intelligent-recap
- [supported, minor] licensing.notes; Cost and licensing: Licence / licensing: The Microsoft Copilot license is an add-on license. | Found: An add-on Microsoft Copilot license for intended users. | Fix: Replace 'both add-ons' in licensing.notes with 'Teams Premium is an add-on; Microsoft Copilot is available with Microsoft 365 E7 or as an add-on'. Replace the matching body sentence with 'Teams Premium is an add-on licence; Microsoft Copilot is available with Microsoft 365 E7 or as an add-on.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options, which states 'Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education Microsoft 365 subscription plans.' | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-transcription
-->
