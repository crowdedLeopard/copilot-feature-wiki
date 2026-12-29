---
title: "Word desktop: Copilot Discussion tab summarises open comments at the top of the document"
slug: "m365-copilot-catch-up-on-a-summary-of-document-comments-in-the-top-of-your-document"
roadmapId: 487851
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Microsoft plans a Discussion tab in Copilot's area at the top of Word documents on desktop that summarises open comments. No feature-specific switch is documented; communicate it and check the connected-experiences and label settings."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Microsoft's Copilot overview says users without the Microsoft 365 Copilot add-on can use Copilot in Word (Basic) and add-on holders get the full experience (Premium). Which of these includes the Discussion tab is not yet published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["word","m365-copilot","comments","sensitivity-labels","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 487851"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=487851"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
videos: []
related: ["m365-copilot-recent-activity-is-part-of-copilot-s-dynamic-document-snapshot-in-word","m365-copilot-overview-of-recent-comments-and-changes-in-word","m365-copilot-content-suggestions-in-word","sensitivity-labels"]
controls:
  - governs: "Per-feature switch for the Copilot Discussion tab in Word"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this tab alone at the time of writing (December 2026); use the wider controls below."
  - governs: "Whether Copilot features, including document summaries, are available in Word for the users the policy applies to"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy UserContentDisabled = 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Turns off all connected experiences that analyse content, not only Copilot. Can also be set with Cloud Policy. Unconfigured means available."
  - governs: "Whether Word documents with a given sensitivity label are excluded from Microsoft 365 Copilot on supported clients"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Not available in the Microsoft Purview portal. Labelled content stays available to Copilot in other scenarios such as Teams and Copilot Chat."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-04-08T23:00:23"
changes:
  - date: "2026-12-03"
    note: "New briefing for the desktop roadmap item: Discussion tab comment summary, its licensing tiers and the Copilot controls that apply in Word."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 42
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "5a3827450eeaefcb57567d9eb06bda7e"
---

## What's changing

Microsoft plans to add a **Discussion tab** to Copilot's area at the top of a Word document on desktop. According to the roadmap item, the tab summarises the document's open comments so that a reader can see what people have said without reading every comment thread.

Microsoft Learn does not describe the desktop version yet, so what follows about its behaviour is the roadmap's description. The same capability has already shipped on the web: the [2025 Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes) list "Catch up on a summary of document comments in the top of your document" for Word on the web in the July 22, 2025 update. Microsoft has not stated whether the tab appears automatically on desktop or only when a user opens it.

This item (487851) covers the **Desktop** platform, Worldwide (Standard Multi-Tenant), General Availability. Its status is In development with a target of August CY2025, a target that has passed without a status change in the record. Microsoft lists the same feature under item 483519 for the web (Launched, June CY2025) and item 487849 for Mac (In development, July CY2025).

## Why it matters

For most tenants this is a change in how people read documents, not in what they can reach: the summary is built from comments already in the file. The practical effects are support questions ("what is this tab, and why does Copilot say a comment says X?") and the chance that a reviewer relies on a summary rather than reading a disputed comment in full. In legal, HR or contract review, where the exact wording of a comment matters, that is worth a line in user guidance.

Microsoft has not stated what happens on arrival for desktop users, and no source says existing Copilot settings change. The controls that govern Copilot in Word today (the connected-experiences privacy policy and sensitivity labels that block content analysis) are the ones that decide whether Copilot can process a document at all.

## Risk assessment

**Data exposure**
- The roadmap describes a summary of open comments in the open document; no source says it reaches other files. Expect it to restate comment content from the file the reader has open rather than add new data.
- Documents carrying a sensitivity label with the `BlockContentAnalysisServices` advanced setting are excluded from Microsoft 365 Copilot in Word on supported clients; Microsoft notes that such content stays available to Copilot elsewhere, for example in Teams and Copilot Chat.

**Security & identity**
- No change: Microsoft documents no new identity, permission or connection for this tab.

**Autonomy & actions**
- The roadmap describes a read-only summary. No source says the tab resolves, edits or replies to comments.

**Change & support**
- AI summaries can misstate what a comment says; Microsoft's Copilot privacy page says generated responses "aren't guaranteed to be 100% factual". Expect questions from reviewers who act on the summary.
- Microsoft Learn documents no setting that hides the Discussion tab alone at the time of writing (December 2026), so the only documented ways to stop it are the wider Copilot controls.

## Cost and licensing

**Licence.** The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says users who don't have the Microsoft 365 Copilot add-on licence "can use Copilot in Word, Excel, PowerPoint, and OneNote" (Microsoft 365 Copilot (Basic)), and that add-on holders get "the full experience of Copilot in Word" (Premium). Microsoft has not published which of these tiers includes the Discussion tab, so whether users without the add-on will see it is not yet published.

**Meter.** No meter specific to this feature is documented.

**Indirect costs.** Communication to document-heavy teams and service desk time for questions about the tab.

## Scope

- **Platform:** Desktop, as the roadmap record lists it. Web (483519) and Mac (487849) are separate roadmap items.
- **Cloud:** Worldwide (Standard Multi-Tenant) only on this record.
- **Users:** people who can use Copilot in Word; the licence tier that includes the tab is not yet published.
- **Prerequisite:** Copilot features in Word need the connected experiences that analyse content to be allowed; the [Copilot privacy page](https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy) says turning that control off makes Copilot features unavailable in Word, for the most current app versions on Windows, Mac, iOS and Android.
- **Content:** the roadmap says the tab summarises open comments.

## Governance guidance

### Before rollout
- Check whether the *Allow the use of connected experiences in Office that analyze content* policy is set for any user groups, since disabling it turns off Copilot features in Word for those users.
- Identify sensitivity labels that already use the `BlockContentAnalysisServices` advanced setting, and decide whether any other label used for contracts or HR files should carry it.
- Brief legal, HR and contract-review teams that a Copilot summary of comments is not a substitute for reading a disputed comment in full.

### At rollout
- Watch Message center and the Microsoft 365 Copilot release notes for the desktop release of this item, since the record still shows In development.
- Tell users where the Discussion tab appears and that it summarises open comments only, as the roadmap describes.

### After rollout
- Review service desk tickets about Copilot comment summaries in Word and feed recurring confusion into user guidance.
- Re-check Microsoft Learn for a setting that governs the document summary or the Discussion tab on its own, and add it to your Copilot baseline if one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Per-feature switch for the Copilot Discussion tab in Word</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this tab alone at the time of writing (December 2026); use the wider controls below.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features, including document summaries, are available in Word for the users the policy applies to</strong><br><small>User</small><br><small class="controls__note">Turns off all connected experiences that analyse content, not only Copilot. Can also be set with Cloud Policy. Unconfigured means available.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy UserContentDisabled = 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Word documents with a given sensitivity label are excluded from Microsoft 365 Copilot on supported clients</strong><br><small class="controls__note">Not available in the Microsoft Purview portal. Labelled content stays available to Copilot in other scenarios such as Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting specific to the Discussion tab at the time of writing (December 2026). The two rows with paths are wider controls: each turns off Copilot processing in Word altogether (privacy policy) or for labelled files (label setting), not just this tab.
- The privacy policy can also be set through Cloud Policy, which the privacy controls page names as an alternative to Group Policy. If it is not configured, these connected experiences are available to users.
- The label setting has no Microsoft Purview portal equivalent; it is set in Security & Compliance PowerShell. Support differs by client version, so check the sensitivity label capabilities tables before relying on it.

## Open questions

- Does the Discussion tab appear automatically when a commented document opens on desktop, or only when the user selects it? Watch Message center and the Copilot release notes.
- Is the tab part of Microsoft 365 Copilot (Basic) in Word, or only for Microsoft 365 Copilot add-on holders?
- Will Microsoft add a policy that hides Copilot's document summary or its Discussion tab without turning off Copilot in Word?
- When will item 487851 move from In development, given its August CY2025 target has passed?

<!-- rationale
risk: Low. The tab summarises open comments in a document the user already has open, so it shows nothing new beyond that document; existing Copilot controls in Word apply.
cost: Low. Copilot in Word comes with or without the Microsoft 365 Copilot add-on, but Microsoft has not published which tier includes the Discussion tab; the known cost is communication and support time.
impact: Medium. People who review and discuss documents through comments in Word on desktop will notice the new tab; others see no change.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The roadmap describes a read-only summary. | Found: Searched: Word Discussion tab comments summary Microsoft Graph PowerShell policy setting read only edit reply. Read roadmap and July 22, 2025 release notes; both describe summarising open comments, neither calls the summary read-only. | Fix: Replace 'The roadmap describes a read-only summary.' with 'The roadmap describes a summary of open comments.'
-->
