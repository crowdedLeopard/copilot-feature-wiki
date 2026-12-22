---
title: "Word for Mac: Copilot keeps your existing formatting when drafting on a selection"
slug: "word-draft-on-a-selection-and-retain-your-existing-formatting-473444"
roadmapId: 473444
topic: "modern-work"
products: ["Word"]
summary: "In Word for Mac, content Copilot drafts from selected text is planned to keep the document's existing formatting. Copilot users on Mac notice it; no new admin control is documented and the existing Copilot controls for Word on Mac apply."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "January CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "mixed"
  notes: "Microsoft 365 Copilot (Basic) users can use Copilot in Word without the add-on licence; Microsoft 365 Copilot add-on holders get the full experience of Copilot in Word (Microsoft Copilot overview). Which of the two includes this behaviour is not yet published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["word","m365-copilot","macos","connected-experiences","sensitivity-labels","cloud-policy"]
sources:
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Minimum versions for sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-versions"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/release-notes-archive"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 473461"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=473461"
    kind: "roadmap"
videos: []
related: ["word-draft-on-a-selection-and-retain-your-existing-formatting","m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-people-485729","connected-experiences","sensitivity-labels","cloud-policy"]
controls:
  - governs: "Whether Copilot features, including drafting, are available in Word on Mac"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api:
      kind: "other"
      call: "Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference = FALSE (Boolean)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Turns off all connected experiences that analyse content, not only Copilot. If not set, these experiences are available. Preference enforced by Configuration Profile or MDM."
  - governs: "Whether documents with a given sensitivity label are processed by Copilot in Word"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell; not available in the Microsoft Purview portal. Mac support is listed as rolling out from 16.110. Content stays available to Copilot in Teams and Copilot Chat."
  - governs: "Separate switch for retained formatting when drafting on a selection"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this behaviour at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2024-12-18T00:15:02"
changes:
  - date: "2026-12-10"
    note: "New briefing: Word for Mac drafting on a selection keeps existing formatting; the passed January CY2025 target and the Windows and web release notes are reported side by side."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-22"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 45
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "2159f9317aceba83ca49f266bc418890"
---

## What's changing

When a user selects text in a Word document on a Mac and asks Copilot to draft from it, Microsoft plans for the drafted content to keep the document's existing formatting, so that it fits the rest of the document. That is the whole of the roadmap description, and Microsoft Learn does not describe this Mac change on its own, so what follows about its behaviour is the roadmap's description.

Drafting from a selection is not new on Mac: the June 2024 Copilot release notes list "Use Draft with Copilot in Word based on text, list, or table selection" for Windows and Mac. The 2025 Copilot release notes describe formatting being kept for other platforms: on July 22, 2025 "Preserve text formatting in drafted content" for Windows, and on September 3, 2025 "Preserve formatting when drafting from selected text" for the web, where Copilot retains the formatting of the selected text and lets users apply new formatting such as bold, underline and italic. The release notes carry no Mac entry for this change at the time of writing (December 2026).

The roadmap item is **In development**, with a target of **January CY2025**, for **Mac**, in the **Worldwide (Standard Multi-Tenant)** cloud, at General Availability. That target passed almost two years ago and the record has not been updated since December 2024. Microsoft lists the same feature for Word on desktop under roadmap item 473461, which has its own status and dates; see [/features/word-draft-on-a-selection-and-retain-your-existing-formatting/](/features/word-draft-on-a-selection-and-retain-your-existing-formatting/).

## Why it matters

For a service owner this is a quality change inside an existing Copilot capability in Word for Mac, not a new one. Users who already draft with Copilot should spend less time reformatting its output, and the help desk may hear fewer complaints about drafts that ignore a document's styles. Microsoft has not stated what happens on arrival or whether the behaviour can be turned off; no source describes a new user choice or admin setting for it.

The roadmap describes formatting, not a change to who can use Copilot or what content it can reach. The controls that decide that today on a Mac, the connected experiences preference and sensitivity labels that block content analysis, decide it for this behaviour too.

## Risk assessment

**Data exposure**
- No change described: the roadmap item is about the formatting of drafted text, not what Copilot reads. Turning off connected experiences that analyse content makes Copilot features unavailable in Word on Mac.

**Security & identity**
- No change: no source describes a new sign-in, permission or identity for this behaviour.

**Autonomy & actions**
- Copilot drafts when a user asks it to from a selection. Drafted text that matches the document's formatting is harder to tell apart from text a person wrote, so guidance asking users to review Copilot output before sharing still applies.

**Change & support**
- Word for Mac users may see different results from colleagues on Windows or the web, where the 2025 release notes already list the formatting change. The roadmap's January CY2025 target has passed while the status is still In development, so the arrival date on Mac is unclear.

## Cost and licensing

The Microsoft Copilot overview says Microsoft 365 Copilot (Basic) users, who do not have the Microsoft 365 Copilot add-on licence, can use Copilot in Word, Excel, PowerPoint and OneNote, and that users with the add-on licence have access to the full experience of Copilot in those apps. Some features in both are subject to fair use limits. Which of these two experiences includes drafting on a selection with retained formatting is not yet published.

No separate licence, price or meter is published for this change. The indirect cost is a line in user communications about Copilot in Word for Mac.

## Scope

- **Platforms:** Mac, as the roadmap record lists it. Word on desktop is roadmap item 473461; the 2025 release notes list the change for Windows and the web.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Users:** people who can use Copilot in Word, through Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on licence.
- **Prerequisites:** Copilot features in Word are unavailable on Mac where connected experiences that analyse content are turned off.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy in the Microsoft 365 Apps admin center.
- **Rollout:** the record names no app version or channel for Mac.

## Governance guidance

### Before rollout
- Check whether OfficeExperiencesAnalyzingContentPreference is set to FALSE on managed Macs, or the Cloud Policy setting Allow the use of connected experiences in Office that analyze content is disabled, for groups that should not use Copilot in Word.
- Confirm which sensitivity labels carry the BlockContentAnalysisServices advanced setting, and that your Word for Mac builds meet the version in the sensitivity label capabilities table, so you know which documents Copilot in Word will not process.

### At rollout
- Tell Copilot users on Mac that drafts from a selection are planned to keep the document's formatting, and that they still need to review drafted text.
- Brief the help desk that Word for Mac, Windows and the web may behave differently while the separate roadmap items arrive.

### After rollout
- Watch roadmap item 473444 and the Microsoft 365 Copilot release notes for a status change or a Mac entry for this behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, including drafting, are available in Word on Mac</strong><br><small>User</small><br><small class="controls__note">Turns off all connected experiences that analyse content, not only Copilot. If not set, these experiences are available. Preference enforced by Configuration Profile or MDM.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Start with the basics › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference = FALSE (Boolean)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether documents with a given sensitivity label are processed by Copilot in Word</strong><br><small class="controls__note">Security &amp; Compliance PowerShell; not available in the Microsoft Purview portal. Mac support is listed as rolling out from 16.110. Content stays available to Copilot in Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for retained formatting when drafting on a selection</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this behaviour at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Neither documented control is specific to this feature. The connected experiences setting turns Copilot features in Word on Mac off as a whole; it does not adjust formatting. On a Mac it can be enforced as a preference through a Configuration Profile or MDM server, or through Cloud Policy; when a preference is enforced, users cannot change it. Policy settings from Cloud Policy take precedence over preference settings. The sensitivity label setting is configured only in Security & Compliance PowerShell, and labelled content stays available to Microsoft 365 Copilot in other scenarios, such as Teams and Microsoft 365 Copilot Chat. Office Apps Administrator is the recommended role for Cloud Policy.

## Open questions

- Which Word for Mac version carries the retained-formatting behaviour, given the January CY2025 target has passed and the record still shows In development? Watch the roadmap item and the Microsoft 365 Copilot release notes.
- Does the behaviour reach both Microsoft 365 Copilot (Basic) users and add-on licence holders in Word for Mac? Watch the Microsoft Copilot overview.
- Will the behaviour arrive on by default, and can a user or administrator turn it off separately from Copilot in Word? Watch Message center and the release notes.

<!-- rationale
risk: Low. The roadmap describes a change to how drafted text is formatted, not to what Copilot can read or do, and existing controls over Copilot in Word on Mac still apply.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on licence; no separate licence or meter is published for this change, so the cost is a line in user communications.
impact: Low. Only people who draft with Copilot in Word for Mac notice, and what they notice is fewer formatting fixes.
-->

<!-- verifier-findings (2026-12-22, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].ui; Governance controls: first row / admin-path: The control's linked Cloud Policy overview documents the printed route through Configure Settings to Allow the use of connected experiences in Office that analyze content. | Found: Searched: exact setting label in the cited Cloud Policy overview, read in full; it documents the wizard through Configure Settings but not the setting itself. The label and its Cloud Policy availability are documented on the separately cited Mac privacy preferences page. | Fix: Keep the printed path, which is supported across the two cited pages. Change controls[0].ui.docs and the corresponding Admin UI Learn link to https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences#setting-preferences; retain the Cloud Policy overview in sources for the wizard route.
-->
