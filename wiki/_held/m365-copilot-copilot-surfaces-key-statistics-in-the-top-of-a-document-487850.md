---
title: "Word on desktop: Copilot shows key statistics from the document in a summary at the top"
slug: "m365-copilot-copilot-surfaces-key-statistics-in-the-top-of-a-document-487850"
roadmapId: 487850
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Microsoft plans for Copilot in Word on desktop to show a summary of a document's key statistics at the top of the document. Low risk; no switch for the summary alone is documented, so tell desktop Word users what to expect."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's Copilot overview says Microsoft 365 Copilot (Basic) users can use Copilot in Word without the add-on, and add-on holders get the full experience of Copilot in Word. Which tier includes key statistics is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["word","m365-copilot","group-policy","cloud-policy","privacy"]
sources:
  - title: "Microsoft 365 Roadmap item 487850"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=487850"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-surfaces-key-statistics-in-the-top-of-a-document","m365-copilot-recent-activity-is-part-of-copilot-s-dynamic-document-snapshot-in-word","m365-copilot-see-a-summary-from-copilot-of-the-latest-changes-and-comments-in-the-word-exc","cloud-policy","group-policy"]
controls:
  - governs: "Whether Copilot features, this summary included, are available in Word on Windows (Group Policy)"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Turning it off makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word, not only this summary. Needs the current ADMX/ADML files."
  - governs: "Whether Copilot features, this summary included, are available in Word (Cloud Policy)"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    api: null
    note: "Applies to all Copilot features in the Office apps, not only this summary. Office Apps Administrator is the recommended role."
  - governs: "Switch for the key statistics summary in Word on desktop on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Not yet documented at the time of writing (December 2026); the controls above act on all Copilot features in the app."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-04-08T23:00:23"
changes:
  - date: "2026-12-03"
    note: "New briefing for the desktop roadmap item: key statistics summary in Word, with the Group Policy and Cloud Policy settings that govern Copilot in Word."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 51 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "1c52678220c77e3509afb9280db8545a"
---

## What's changing

Microsoft plans for Copilot in Word on desktop to show a summary of the key statistics in a document at the top of that document. The roadmap item's whole description is: "Copilot includes a summary at the top of key statistics from your Word document." Microsoft Learn has no page for this feature on desktop, so what follows about its behaviour is the roadmap's description.

The closest documented features are in Microsoft's 2025 Copilot release notes. The May 13, 2025 notes list **Key statistics at a glance in Copilot summaries** for Word on the web: "Instantly see critical numbers-totals, dates, percentages, and more-in the Understanding tab". The July 8, 2025 notes list an **Automatic summary of documents on file-open in Word** for Windows, Mac and web, in which Copilot generates a summary in the Word window when a user opens a document, and the user can hide it or open the Copilot chat pane. Microsoft has not stated whether the desktop key statistics appear in that automatic summary or only when a user asks Copilot for one.

Roadmap item 487850 covers the Desktop platform and the Worldwide (Standard Multi-Tenant) cloud, release phase General Availability, with status **In development** and a target of **June CY2025**. That target has passed, and the record, last modified in April 2025, still says In development. Microsoft lists the same feature for Word for Mac under roadmap item 487855 (target August CY2025).

## Why it matters

This changes what desktop Word users see rather than what Copilot can reach or what it costs. The summary puts figures from the document (totals, dates and percentages, going by the web release note) in a prominent place, and users will read and quote them. AI-extracted numbers can be wrong or lose their context, so the practical risk is a wrong figure repeated in a report or an email, not a security exposure.

Microsoft has not stated what happens on arrival: whether the statistics appear automatically or only when a user asks Copilot. If they appear automatically, expect helpdesk questions about the new block at the top of documents. The admin controls Microsoft documents for Copilot in Word act on Copilot features as a whole, so plan to answer those questions with communication rather than a setting.

## Risk assessment

**Data exposure**
- The roadmap describes statistics taken from the Word document the user has open. No source describes the feature reading any other content. Microsoft's privacy page says Copilot only surfaces organisational data to which individual users have at least view permissions.
- Figures from a confidential document shown at the top of the window are more visible on a shared screen; the document's own permissions are unchanged.

**Security & identity**
- No change described: the roadmap and the release notes name no new sign-in, permission or identity.

**Autonomy & actions**
- The roadmap describes a summary, not edits to the document. Accuracy is the concern: users should check statistics against the text before reusing them.

**Change & support**
- Desktop users get a new element at the top of documents. For the related automatic summary on file-open, Microsoft's release notes say users can hide the summary or open the Copilot chat pane.
- Microsoft Learn documents no setting that turns off this summary on its own at the time of writing (December 2026); the documented admin controls make Copilot features unavailable in Word as a whole.

## Cost and licensing

**Licence.** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) compares three entitlements. Microsoft 365 Copilot (Basic) users don't have the add-on licence "but can use Copilot in Word, Excel, PowerPoint, and OneNote". Microsoft 365 Copilot (Premium) users have the add-on licence "with access to the full experience of Copilot in Word, Excel, PowerPoint, and OneNote". Copilot Chat (Basic) users don't have access to Copilot in Word. The page says some features are subject to fair use limits. Which of the first two tiers includes key statistics is not yet published.

**Meter.** No meter for this feature is documented at the time of writing (December 2026).

**Indirect costs.** Communication to desktop Word users and helpdesk time for questions about the new summary.

## Scope

- **Platform:** Desktop, per this roadmap item. Word for Mac is roadmap item 487855; key statistics for Word on the web appear in the May 13, 2025 release notes.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Users:** people who can use Copilot in Word, that is Microsoft 365 Copilot (Basic) users or add-on holders; the tier this feature needs is not yet published.
- **Prerequisite:** Copilot features in Word are unavailable when connected experiences that analyze content are turned off; Microsoft says this applies to the most current versions of the apps on Windows, Mac, iOS and Android.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy in the Microsoft 365 Apps admin center.
- **Rollout:** In development, target June CY2025, per the record.

## Governance guidance

### Before rollout
- Tell desktop Word users that Copilot may show a summary of key statistics at the top of documents, and that the figures should be checked against the text before they are reused.
- Check whether a Group Policy object or a Cloud Policy configuration already sets Allow the use of connected experiences in Office that analyze content, since that decides whether any Copilot feature appears in Word.
- Brief the helpdesk that Microsoft documents no admin setting for this summary alone.

### At rollout
- Watch the roadmap item and Message center for a change in status from In development, and for whether the summary appears without the user asking.
- Collect questions from desktop users about the new summary to see whether more guidance is needed.

### After rollout
- Review whether staff quote Copilot-extracted figures in reports without checking them, and add a line to your Copilot guidance if they do.
- Revisit this briefing when Microsoft publishes a setting or a licence tier for the feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, this summary included, are available in Word on Windows (Group Policy)</strong><br><small>User</small><br><small class="controls__note">Turning it off makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word, not only this summary. Needs the current ADMX/ADML files.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled set to 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features, this summary included, are available in Word (Cloud Policy)</strong><br><small>Group</small><br><small class="controls__note">Applies to all Copilot features in the Office apps, not only this summary. Office Apps Administrator is the recommended role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch for the key statistics summary in Word on desktop on its own</strong><br><small>Tenant</small><br><small class="controls__note">Not yet documented at the time of writing (December 2026); the controls above act on all Copilot features in the app.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both documented controls work at the level of connected experiences that analyze content, not this summary. Microsoft says that if you turn off connected experiences that analyze your content, Copilot features won't be available in Excel, OneNote, Outlook, PowerPoint and Word, so this is a decision about Copilot in Office, not about key statistics. Disabling the broader Allow the use of connected experiences in Office setting has the same effect on Copilot and also turns off most other connected experiences.

If the policy is not configured, these connected experiences are available. Users signed in with a work or school account can't turn them on or off themselves. Group Policy needs the most current Administrative Template files (ADMX/ADML). Cloud Policy settings take precedence over Group Policy and are applied when the Office app is restarted; Cloud Policy changes are recorded in Microsoft Purview Audit when auditing is enabled. The recommended Cloud Policy role is Office Apps Administrator. See [Cloud Policy](/concepts/cloud-policy/) and [Group Policy](/concepts/group-policy/).

## Open questions

- Does the key statistics summary appear automatically when a document opens in Word on desktop, or only when the user asks Copilot for a summary? Watch the roadmap item and Message center.
- Is the feature available to Microsoft 365 Copilot (Basic) users, or only to holders of the Microsoft 365 Copilot add-on?
- Will Microsoft add a policy setting that turns off the summary without turning off all connected experiences that analyze content?
- With the June CY2025 target passed and the status still In development, when will the desktop version reach users, and will it match the Understanding tab described for Word on the web?

<!-- rationale
risk: Low. The roadmap describes statistics taken from the Word document the user already has open, so no new data source, permission or action is described.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on; no licence or meter specific to this feature is published, so the known cost is user communication.
impact: Medium. People who use Copilot in Word on desktop see a new element at the top of their documents; Word for Mac is covered by a separate roadmap item.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[1].ui; Governance controls table / admin-path: The Cloud Policy row's linked overview documents its route through Policy Management and Configure Settings to Allow the use of connected experiences in Office that analyze content. | Found: Searched: read Cloud Policy overview in full and privacy manage-privacy-controls. The overview documents Policy Management and Configure Settings, but never names the analyze-content setting; the privacy page documents that setting and its Cloud Policy availability. | Fix: Set controls[1].ui.docs and that row's rendered Learn link to https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls, which names the actual setting and explicitly permits Cloud Policy. Keep the Cloud Policy overview in sources for the navigation.
- [unsupported, blocker] Why it matters: opening sentence / cost: The change does not change what Copilot costs. | Found: Searched: Copilot Word key statistics summary license billing meter Basic Premium; "Word" "key statistics" "Copilot" "licensing". Read Copilot overview, release notes and meter search excerpt; none states that this desktop feature leaves costs unchanged. | Fix: Replace 'This changes what desktop Word users see rather than what Copilot can reach or what it costs.' with 'The roadmap describes a change to what desktop Word users see.' Keep the later statements that feature-specific licensing and a meter are not yet published.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls / behaviour: Cloud Policy takes precedence over Group Policy. | Found: policy settings implemented by using Cloud Policy take precedence over policy settings implemented by using Group Policy on Windows Server | Fix: Replace the precedence clause with: 'The Cloud Policy overview says Cloud Policy takes precedence over Group Policy on Windows Server; Microsoft's sensitive-and-regulated Copilot guidance instead says Group Policy takes precedence for Win32 Office apps where both are used, and advises keeping them aligned.' Cite https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig#connected-experiences alongside the overview. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] Governance controls / behaviour: Cloud Policy settings are applied when the Office app is restarted. | Found: Policies from Cloud Policy are applied only when the Office app is restarted. ... Some policies related to privacy controls will apply without restarting any Office apps. | Fix: After the restart statement, add: 'Some policies related to privacy controls apply without restarting any Office apps.' | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
