---
title: "Word desktop: Copilot keeps your existing formatting when drafting on a selection"
slug: "word-draft-on-a-selection-and-retain-your-existing-formatting"
roadmapId: 473461
topic: "modern-work"
products: ["Word"]
summary: "On Word desktop, content Copilot drafts from selected text is planned to keep the document's existing formatting. Copilot users in Word notice it; no new admin control is documented and existing Copilot controls in Word apply."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "mixed"
  notes: "Copilot in Word is available to Microsoft 365 Copilot (Basic) users without the add-on licence, and in full with the Microsoft 365 Copilot add-on licence (Microsoft Copilot overview). Which of the two includes this formatting behaviour is not yet published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["word","m365-copilot","connected-experiences","sensitivity-labels","microsoft-365-apps"]
sources:
  - title: "Microsoft 365 Roadmap 473461"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=473461"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap 473444"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=473444"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/release-notes-archive"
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
  - title: "Required configuration for Copilot guidance for Sensitive and Regulated customers"
    url: "https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
videos: []
related: ["m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-people-emails","connected-experiences","sensitivity-labels","m365-copilot-referenced-sources-are-cited-in-drafted-content"]
controls:
  - governs: "Whether Copilot features, including drafting, are available in Word on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy UserContentDisabled = 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Turns off all connected experiences that analyse content, not only Copilot. If not configured, these experiences are available."
  - governs: "Whether documents with a given sensitivity label are processed by Copilot in Word"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell. Labelled content stays available to Microsoft 365 Copilot in other scenarios, such as Teams."
  - governs: "Separate switch for retained formatting when drafting on a selection"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this behaviour at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-10"
roadmapModified: "2025-07-21T23:15:32"
changes:
  - date: "2026-12-09"
    note: "New briefing: Word desktop drafting on a selection keeps existing formatting; roadmap status and July 2025 release notes reported side by side."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the release channel statements (the 2025 release notes cover Current Channel) and narrowed the claim about Copilot eligibility and content access to what the sources describe; added the Mac roadmap item and archived release notes as sources."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 48
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "1d8e27dc418ad5d2534836bbefd0535d"
---

## What's changing

When a user selects text in a Word document on desktop and asks Copilot to draft from it, Microsoft plans for the drafted content to retain the existing formatting, so that it fits the rest of the document. That is the whole of the roadmap description.

Microsoft's Copilot release notes describe closely matching behaviour without naming this roadmap item. The July 22, 2025 notes list "Preserve text formatting in drafted content" for Windows: Copilot in Word preserves the styling of surrounding content when it generates text, in lists, tables, headings and styled paragraphs, including bold, italic, underline and links. The September 3, 2025 notes list "Preserve formatting when drafting from selected text" for the web: Copilot retains the formatting of the selected text and lets users apply new formatting. The June 10, 2025 notes say that on Windows, drafting from a highlighted sentence or list item no longer expands the selection to the whole paragraph or table.

The roadmap item is **In development**, with a target of **September CY2025**, for **Desktop**, in the **Worldwide (Standard Multi-Tenant)** cloud, at General Availability. That target has passed, and the record still shows In development, while the release notes describe the Windows behaviour as shipped in July 2025. Both are reported here. The 2025 release notes cover generally available changes in Current Channel for Microsoft 365 apps; the roadmap record does not name a channel or build. Microsoft lists the same feature for Word for Mac under roadmap item 473444, which has its own status and dates.

## Why it matters

For a service owner this is a quality change inside an existing Copilot capability, not a new one. Users who already draft with Copilot in Word should spend less time reformatting its output, and help desks may see fewer questions about drafts that ignore a document's styles. Microsoft has not stated whether the behaviour can be turned off or what happens on arrival, but no source describes a new user choice or a new admin setting for it.

The roadmap and formatting release notes describe formatting changes, not changes to Copilot eligibility or content access. The controls that already decide that (the connected experiences policy and sensitivity labels that block content analysis) decide it for this behaviour too.

## Risk assessment

**Data exposure**
- No change documented: the release notes describe a change to formatting of drafted text, not to what Copilot reads. Content with a sensitivity label that blocks content analysis is excluded from Microsoft 365 Copilot in the named Office apps, Word included.

**Security & identity**
- No change: the feature adds no sign-in, permission or identity of its own in any source.

**Autonomy & actions**
- Copilot drafts only when a user asks it to from a selection, and the user decides whether to keep the draft. Generated text keeps the document's formatting, so it is harder to tell apart from text a person wrote; adoption guidance that asks users to review Copilot output still applies.

**Change & support**
- Users on desktop may see different results from colleagues on Word for the web or Mac while the separate roadmap items roll out at different times. The roadmap status (In development) and the July 2025 release notes disagree, so expect some users to have the behaviour already.

## Cost and licensing

The Microsoft Copilot overview says Microsoft 365 Copilot (Basic) users, who do not have the Copilot add-on licence, can use Copilot in Word, and that users with the Microsoft 365 Copilot add-on licence have access to the full experience of Copilot in Word. Some features in both are subject to fair use limits. Which of these two experiences includes drafting on a selection with retained formatting is not yet published.

No meter or separate licence is published for this change. The indirect cost is a line in user communications about Copilot in Word.

## Scope

- **Platforms:** Desktop, as the roadmap record lists it. The release notes give Windows for the July 2025 change. Word for Mac is roadmap item 473444; the web behaviour appears in the September 2025 release notes.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Users:** people who can use Copilot in Word, through Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on licence.
- **Prerequisites:** Copilot features in Word are unavailable where connected experiences that analyse content are turned off.
- **Roles:** creating Cloud Policy settings for Microsoft 365 apps requires the Office Apps admin role.
- **Rollout:** the 2025 release notes cover generally available changes in Current Channel for Microsoft 365 apps; the roadmap record does not name a channel or build.

## Governance guidance

### Before rollout
- Check whether the Allow the use of connected experiences in Office that analyze content policy is set for groups that should not use Copilot in Word, since disabling it removes Copilot features from Word.
- Confirm which sensitivity labels carry the BlockContentAnalysisServices advanced setting, so you know which documents Copilot in Word will not process.

### At rollout
- Tell Copilot users in Word that drafts from a selection keep the document's formatting, and that they still need to review the drafted text.
- Brief the help desk that desktop, web and Mac may behave differently while the separate roadmap items roll out.

### After rollout
- Watch the roadmap item and the Microsoft 365 Copilot release notes for a status change, a build number, or confirmation that the July 2025 Windows entry is this roadmap item.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, including drafting, are available in Word on Windows</strong><br><small>User</small><br><small class="controls__note">Turns off all connected experiences that analyse content, not only Copilot. If not configured, these experiences are available.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy UserContentDisabled = 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether documents with a given sensitivity label are processed by Copilot in Word</strong><br><small class="controls__note">Security &amp; Compliance PowerShell. Labelled content stays available to Microsoft 365 Copilot in other scenarios, such as Teams.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for retained formatting when drafting on a selection</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this behaviour at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Neither control is specific to this feature. The connected experiences policy turns Copilot features in Word off as a whole; it does not adjust formatting behaviour. The same policy setting can be set with Group Policy or Cloud Policy, and on the Windows desktop apps Group Policy takes precedence where both are used. The sensitivity label setting is configured only in Security & Compliance PowerShell, and the label's content remains available to Microsoft 365 Copilot in other places, such as Teams and Microsoft 365 Copilot Chat. Creating Cloud Policy settings requires the Office Apps admin role.

## Open questions

- Which Word desktop build carries the retained-formatting behaviour, given the roadmap still shows In development? Watch the roadmap item and the Microsoft 365 Copilot release notes.
- Is the July 2025 Windows release note the same change as roadmap item 473461, or an earlier step towards it?
- Is drafting on a selection with retained formatting part of the Microsoft 365 Copilot (Basic) experience in Word, or only the add-on experience?
- Will Microsoft offer any user or admin setting to turn the behaviour off, or is it fixed behaviour of Copilot drafting?

<!-- rationale
risk: Low. The change is to how Copilot's draft is formatted, not to what data Copilot reads, and Microsoft documents no new data access or action for it.
cost: Low. No separate licence or meter is published for this change; Copilot in Word comes with the Microsoft 365 Copilot (Basic) experience or the Microsoft 365 Copilot add-on, and the only known cost is telling users.
impact: Low. Only people who draft on a selection with Copilot in Word on desktop notice, and what they notice is less reformatting of the drafted text.
-->
