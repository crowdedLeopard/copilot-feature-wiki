---
title: "Word for Windows desktop: Activity tab in Copilot's document summary recaps recent comments and changes"
slug: "m365-copilot-recent-activity-is-part-of-copilot-s-dynamic-document-snapshot-in-word"
roadmapId: 497941
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans an Activity tab in the Copilot summary at the top of Word documents on Windows desktop, recapping comments and changes from the last 3 days, 1 week or 2 weeks. No feature-specific admin switch is documented."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Copilot in Word is available to users without the add-on (Microsoft 365 Copilot (Basic)) and in full to holders of the Microsoft 365 Copilot add-on licence (Premium), per the Microsoft Copilot overview. Which tier includes the Activity tab is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["word","m365-copilot","comments","group-policy","cloud-policy","sensitivity-labels","privacy"]
sources:
  - title: "Microsoft 365 Roadmap item 497941"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497941"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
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
related: ["m365-copilot-overview-of-recent-comments-and-changes-in-word","m365-copilot-see-a-summary-from-copilot-of-the-latest-changes-and-comments-in-the-word-exc","sensitivity-labels","cloud-policy","group-policy"]
controls:
  - governs: "Whether Copilot features, this tab included, are available in Word on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy UserContentDisabled = 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Also settable through Cloud Policy. If not configured, these connected experiences are available. Turns off every connected experience that analyses content, not this tab alone."
  - governs: "Whether content with a given sensitivity label is excluded from Microsoft 365 Copilot in Word"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell; not available in the Microsoft Purview portal. Also stops other content-analysis services, such as automatic and recommended labelling."
  - governs: "Switch for the Activity tab or document summary on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Use row 1 or row 2, which remove Copilot features in Word more broadly."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-07-21T23:15:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: Activity tab in Copilot's document summary in Word for Windows desktop recaps recent comments and changes; in development."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the first sentence of Why it matters: the recap is described for Copilot in Word users who select the Activity tab, not for anyone who opens a shared document."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-12"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 60
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "6b50db1e2bde5383ff447297edadad33"
---

## What's changing

Microsoft plans to add an **Activity** tab to the Copilot summary that appears at the top of a Word document, giving a summary of recent comments and changes. The roadmap item states that users choose a time window of 3 days, 1 week or 2 weeks.

The summary this tab sits in is already documented. Microsoft's July 8, 2025 release notes for Microsoft 365 Copilot say that when users open a document, Copilot generates a summary in the Word window, which users can hide or follow up in the Copilot chat pane. The July 22, 2025 release notes describe a **Discussion** tab in the top of the document that summarises open comments, listed for Word on the web. Microsoft Learn does not describe the Activity tab yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the tab appears for every user who sees the summary or what happens on arrival.

Roadmap item 497941 covers **Desktop** and is **In development**, with a target of September CY2025 (now past), for General Availability in the Worldwide (Standard Multi-Tenant) cloud. Microsoft lists the same feature under item 497936 (Web, target August CY2025) and item 497940 (Mac, target August CY2025). No Message center post was supplied for this item.

## Why it matters

This would give Copilot in Word users who select the Activity tab a recap of recent comments and changes, rather than leaving them to scroll through comments or version history. Expect it to change how reviewers catch up: a short AI summary of a fortnight of edits will be read in place of the edits themselves, and Microsoft's own privacy page says generative AI responses aren't guaranteed to be 100% factual.

Microsoft has not stated whether the tab is on by default or which licence tier gets it. No source says existing behaviour changes for users who do not open the summary. Administrators who already remove Copilot from Word through the connected-experiences policy or a label setting have their existing controls; there is no documented switch for this tab alone.

## Risk assessment

**Data exposure**
- Per the roadmap, the tab summarises comments and changes in the open document, which the reader can already see. Microsoft has not said whether it draws on version history or on deleted or resolved comments; confirm before relying on it for sensitive review workflows.
- A sensitivity label with the advanced setting BlockContentAnalysisServices excludes labelled content from Microsoft 365 Copilot in Word, Excel, PowerPoint and Outlook (row 2). Microsoft's page notes the content stays available to Microsoft 365 Copilot in other scenarios, such as Teams and Microsoft 365 Copilot Chat.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or identity.

**Autonomy & actions**
- No change: the roadmap describes a summary shown to the user, not an edit to the document.

**Change & support**
- A summary that misattributes a change or misses a comment is the likely support case; the privacy page says generative AI responses aren't guaranteed to be 100% factual.
- Chat experiences in Microsoft 365 apps vary with tenant configuration and licence, so expect "I don't see the Activity tab" tickets until Microsoft says which tier includes it.

## Cost and licensing

**Licence.** The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says users without the Microsoft 365 Copilot add-on licence can use Copilot in Word, Excel, PowerPoint and OneNote (Microsoft 365 Copilot (Basic)), with in-app features including "Word: Draft, rewrite, and summarize documents". Add-on holders (Microsoft 365 Copilot (Premium)) get the full experience of Copilot in Word. Users with only Copilot Chat (Basic) do not have access to Copilot in Word. Which tier includes the Activity tab is not yet published.

**Base subscription.** [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) lists an eligible Microsoft 365 subscription or base licence as required.

**Meter.** No meter is documented for this feature at the time of writing (December 2026). The overview page says some features are subject to fair use limits.

**Indirect cost.** A note to document owners and reviewers, and help desk guidance.

## Scope

- **Users:** Copilot in Word users; the licence tier that includes the Activity tab is not yet published.
- **Platform:** Desktop on this roadmap item; Web and Mac are separate items (497936 and 497940).
- **Release phase:** General Availability.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap item; US Government clouds are not listed.
- **Configuration roles:** the controls in the table are set by whoever manages Office policy (Group Policy or Cloud Policy) and sensitivity labels.

## Governance guidance

### Before rollout
- Decide whether any group should not have Copilot in Word at all, and if so set **Allow the use of connected experiences in Office that analyze content** for them (row 1), knowing it removes every Copilot feature in Word, not just this tab.
- Identify sensitivity labels for content that should not be summarised by Copilot in Office apps and set BlockContentAnalysisServices on them in Security & Compliance PowerShell (row 2).
- Brief document owners that reviewers may read a Copilot recap of up to two weeks of comments and changes instead of the changes themselves.

### At rollout
- Check on a Windows test device whether the Activity tab appears without action and for which licence tier, since Microsoft has not stated either.
- Give the help desk a short answer for users who cannot see the tab: it depends on licence and tenant configuration.

### After rollout
- Watch Microsoft 365 Copilot release notes and Message center for a feature-specific setting or a statement of the default.
- Collect reports of inaccurate recaps from teams that rely on tracked changes for approvals, and remind them the summary is not a record of who changed what.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, this tab included, are available in Word on Windows</strong><br><small>User</small><br><small class="controls__note">Also settable through Cloud Policy. If not configured, these connected experiences are available. Turns off every connected experience that analyses content, not this tab alone.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy UserContentDisabled = 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether content with a given sensitivity label is excluded from Microsoft 365 Copilot in Word</strong><br><small class="controls__note">Security &amp; Compliance PowerShell; not available in the Microsoft Purview portal. Also stops other content-analysis services, such as automatic and recommended labelling.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the Activity tab or document summary on its own</strong><br><small>Tenant</small><br><small class="controls__note">Use row 1 or row 2, which remove Copilot features in Word more broadly.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns off the Activity tab or the document summary on its own at the time of writing (December 2026); rows 1 and 2 remove Copilot features in Word more broadly. Row 1 is a per-user Office policy that can be deployed through Group Policy or Cloud Policy; if it is not configured, these connected experiences are available. Row 2 cannot be set in the Microsoft Purview portal and needs Security & Compliance PowerShell.

## Open questions

- Does the Activity tab appear by default for every user who sees the Copilot summary in Word, or must a user or administrator turn it on? Watch Message center.
- Is the Activity tab available with Microsoft 365 Copilot (Basic), or only with the Microsoft 365 Copilot add-on licence?
- Does "changes" mean tracked changes, version history or both, and are resolved or deleted comments included?
- Will Microsoft add a setting to turn off the document summary or its tabs without removing all of Copilot in Word?

<!-- rationale
risk: Low. The roadmap describes a summary of comments and changes already in the document, shown to someone who has it open; no new data source, sharing or action is described.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) and the Microsoft 365 Copilot add-on licence; no meter is documented for this tab, and which tier includes it is not yet published. The known cost is communication and help desk time.
impact: Medium. Copilot in Word users on Windows desktop who work on shared, commented documents will see a new tab; administrators see no new setting.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Base subscription / licensing: Microsoft Copilot requirements lists an eligible Microsoft 365 subscription or base licence as required. | Found: You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. Users need licenses for the Microsoft 365 apps and services where they plan to use Copilot. | Fix: Replace the Base subscription paragraph with: '**App licences.** Microsoft Copilot requirements says Copilot can be purchased without a qualifying Microsoft 365 subscription; users need licences for the Microsoft 365 apps and services where they plan to use it.' Keep the existing requirements-page link. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: The July 8, 2025 release notes say Copilot generates a summary in the Word window when users open a document. | Found: Automatic summary of documents on file-open in Word [Windows, Mac, Web] When users open a document, Copilot generates a summary in the Word window. | Fix: Keep the historical release-note attribution, but add: 'The current support page qualifies automatic summaries: they only show as open with a Microsoft Copilot (work) license and a document saved in OneDrive or SharePoint; automatic generation requires at least 200 words.' Cite https://support.microsoft.com/office/create-a-summary-of-your-document-with-copilot-in-word-79bb7a0a-3bf7-41fe-8c09-56f855b669bf. | Source: https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes
-->
