---
title: "Outlook: choose the language of Copilot email summaries in classic Outlook for Windows"
slug: "outlook-language-support-for-summarize-in-classic-outlook"
roadmapId: 569023
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to let classic Outlook for Windows users pick the language of a Copilot Summarize response when the email and Outlook languages differ. A user-side choice in an existing feature; no admin action is needed."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "October CY2026"
previewDate: "September CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview lists summarising threads in Outlook among the in-app features of Microsoft 365 Copilot (Basic), for users without the add-on licence, and Premium includes everything in Basic. No separate licence or price for the language option is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","m365-copilot","translation","connected-experiences","sensitivity-labels","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 569023"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569023"
    kind: "roadmap"
  - title: "Summarize an email thread with Copilot in Outlook"
    url: "https://support.microsoft.com/en-us/office/summarize-an-email-thread-with-copilot-in-outlook-a79873f2-396b-46dc-b852-7fe5947ab640"
    kind: "docs"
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
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes-archive"
    kind: "learn"
  - title: "Audit search for Copilot interactions in Outlook (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-copilot-settings-in-classic-outlook-for-windows","outlook-user-initiated-copilot-insights-in-classic-outlook","m365-copilot-summarize-email-with-copilot-chat-in-outlook","connected-experiences","outlook-summarize-email-with-copilot-chat-in-outlook"]
controls:
  - governs: "Whether Copilot features, Summarize included, are available in Outlook"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value usercontentdisabled = 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Disabled, Copilot features are unavailable in Excel, OneNote, Outlook, PowerPoint and Word, not only this option. Not configured means available. Also set through Cloud Policy."
  - governs: "Whether email with a given sensitivity label is excluded from Microsoft 365 Copilot in Outlook"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell. Labelled content remains available to Microsoft 365 Copilot in other scenarios, such as Teams and Copilot Chat."
  - governs: "Audit search for Copilot interactions in Outlook"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Records carry the AppHost value Outlook for Copilot in Outlook (desktop, web, or mobile). Logged automatically as part of Audit (Standard) where auditing is enabled."
  - governs: "Admin switch for the summary language option in classic Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026). The roadmap presents the choice as a user selection."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-08-07T21:45:15"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned language choice for Copilot Summarize responses in classic Outlook for Windows, with the connected-experiences, label and audit controls that govern Copilot in Outlook."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 53 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 57 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 57
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "d2653fb0edd744ad0a2a454b7d1fa347"
---

## What's changing

Microsoft plans to let users of classic Outlook for Windows choose the language in which a Copilot **Summarize** response is shown when the email's language and Outlook's language differ. The roadmap item states: "When the content language and the Outlook language do not match, you will be able to select a different language to view summarize Copilot responses." Microsoft Learn does not describe this option for classic Outlook yet, so what follows about its behaviour is the roadmap's description.

Summarize itself is not new: Microsoft's archived Copilot release notes list "Summarize email threads in Classic Outlook for Windows". The support article describes the user selecting **Summary by Copilot** (or **Summarize**) at the top of an email thread. For Outlook for Mac, iOS and Android, the same article says the summary defaults to the language of the email and can be switched to the language of Outlook's menus and buttons, but that the change doesn't persist after Outlook restarts. Its Outlook for Windows steps carry no language note at the time of writing (December 2026), and Microsoft has not stated which languages the classic Outlook option will offer or whether the choice will persist.

The roadmap item is **In development**, with preview targeted for September CY2026 and general availability for October CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop. Both targets have passed while the record still shows In development, so expect the dates to move.

## Why it matters

For an organisation whose staff read mail in more than one language, this is a usability change inside a Copilot feature they already have, not a new capability to govern. The roadmap presents the language choice as something each user selects, and Microsoft Learn documents no admin setting for it at the time of writing (December 2026). Microsoft has not stated which language classic Outlook will show by default.

The practical effect is on support and on trust in summaries. A summary shown in a language other than the email's puts the reader one step further from the original wording, and Microsoft's privacy page notes that generative AI responses aren't guaranteed to be 100% factual. Tell the helpdesk and multilingual teams that the option is coming, and that the original thread remains the authority.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes a choice of display language for an existing summary, not a new data source. Copilot features in Outlook depend on the *Allow the use of connected experiences in Office that analyze content* policy, and email under a label with *BlockContentAnalysisServices* set is excluded from Microsoft 365 Copilot in Outlook (see the controls table).

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or identity.

**Autonomy & actions**
- No change: Summarize runs when the user selects it, per the support article, and the roadmap describes no action taken on the user's behalf.

**Change & support**
- A language selector appears in a feature users already know. Users who have seen the Mac or mobile behaviour may expect the choice not to persist; Microsoft has not said how classic Outlook will behave.
- A summary read in a different language from the source is harder to check against it; remind users to open the original before acting on a translated summary.

## Cost and licensing

**Licence.** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Microsoft 365 Copilot (Basic) as users without the Copilot add-on licence who have access to Copilot capabilities inside apps, and lists "Outlook: Draft emails, summarize threads, and use the coaching tips to improve clarity, sentiment and tone" among its in-app features. Microsoft 365 Copilot (Premium), the add-on, includes everything in Basic. The same page lists the Microsoft 365 apps through which Basic is reached as Word, Excel, PowerPoint and OneNote, so confirm in your tenant which classic Outlook users see Summarize.

**Meter.** The overview says some features are subject to fair use limits. A licence, meter or price specific to the language option is not yet published.

**Indirect costs.** A short note to the helpdesk and to teams that work across languages.

## Scope

- **Users:** classic Outlook for Windows users who already have Summarize (see Cost and licensing).
- **Platform:** Desktop, per the roadmap record.
- **Cloud:** the record lists Worldwide (Standard Multi-Tenant); it lists no US Government cloud.
- **Release phase:** Preview targeted for September CY2026 and General Availability for October CY2026; status In development.
- **Prerequisite:** Microsoft's privacy page says that if connected experiences that analyze content are turned off, Microsoft Copilot features won't be available to users in Outlook, so users under that policy will not see Summarize or this option.

## Governance guidance

### Before rollout
- Check whether the *Allow the use of connected experiences in Office that analyze content* policy is disabled for any users through Group Policy or the usercontentdisabled registry value; those users have no Copilot features in Outlook.
- Identify the teams most likely to use the option: staff whose Outlook display language differs from the language of much of their mail.
- Brief the helpdesk that the summary language becomes a user choice in classic Outlook, and that on Mac, iOS and Android Microsoft documents the choice as not persisting after a restart.

### At rollout
- Watch Message center and the Microsoft 365 Copilot release notes for roadmap item 569023 to learn the real release date.
- Confirm on a test device which languages the selector offers and whether the choice survives an Outlook restart.

### After rollout
- Search the audit log for CopilotInteraction events with the AppHost value Outlook (Microsoft Purview portal > Audit) to see Copilot use in Outlook, Summarize included.
- Review labels that set *BlockContentAnalysisServices* when users report that Summarize is missing on some emails.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, Summarize included, are available in Outlook</strong><br><small>User</small><br><small class="controls__note">Disabled, Copilot features are unavailable in Excel, OneNote, Outlook, PowerPoint and Word, not only this option. Not configured means available. Also set through Cloud Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value usercontentdisabled = 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether email with a given sensitivity label is excluded from Microsoft 365 Copilot in Outlook</strong><br><small class="controls__note">Security &amp; Compliance PowerShell. Labelled content remains available to Microsoft 365 Copilot in other scenarios, such as Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions in Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Records carry the AppHost value Outlook for Copilot in Outlook (desktop, web, or mobile). Logged automatically as part of Audit (Standard) where auditing is enabled.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for the summary language option in classic Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026). The roadmap presents the choice as a user selection.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for the summary language option on its own at the time of writing (December 2026); the controls above govern Copilot in Outlook as a whole. The connected-experiences policies can be implemented with Group Policy or Cloud Policy, and disabling the broader *Allow the use of connected experiences in Office* policy also makes Copilot features unavailable in certain apps. The label setting has no Microsoft Purview portal control and is set in Security & Compliance PowerShell; its page notes that labelled content stays available to Microsoft 365 Copilot in other scenarios, such as Teams and Microsoft 365 Copilot Chat. Copilot interactions are logged automatically as part of Audit (Standard) where the organisation enables auditing.

## Open questions

- Which languages will the classic Outlook selector offer? Watch the Summarize support article.
- Will the choice persist after Outlook restarts, unlike the documented behaviour on Mac, iOS and Android?
- Will classic Outlook default to the email's language, as on Mac and mobile, or to Outlook's display language?
- When will the item leave In development, now that both target dates have passed? Watch the roadmap item and Message center.
- Do Microsoft 365 Copilot (Basic) users get Summarize in classic Outlook, given that the overview's feature list names Outlook but its list of apps for Basic does not?

<!-- rationale
risk: Low. The roadmap describes a choice of display language for a summary Copilot already produces, with no new data source, permission or action.
cost: Low. Summarize is listed among Microsoft 365 Copilot (Basic) in-app features for users without the add-on; no licence or charge for the language option is published, so the known cost is a note to the helpdesk.
impact: Low. Noticed by classic Outlook users who summarise mail written in a language other than their Outlook language and choose to switch it.
-->
