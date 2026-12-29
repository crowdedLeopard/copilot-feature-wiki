---
title: "Word for Mac: Copilot shows key statistics from the document in a summary at the top"
slug: "m365-copilot-copilot-surfaces-key-statistics-in-the-top-of-a-document"
roadmapId: 487855
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Microsoft plans for Copilot in Word for Mac to show a summary of a document's key statistics at the top of the document. Low risk; no new admin control is documented, so communicate the change to Mac users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's Copilot overview says users with Microsoft 365 Copilot (Basic) can use Copilot in Word without the add-on, and add-on holders get the full experience. Which tier includes key statistics is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["word","m365-copilot","macos","cloud-policy","privacy"]
sources:
  - title: "Microsoft 365 Roadmap item 487855"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=487855"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Whether Copilot features, this summary included, are available in Word for Mac (Cloud Policy) (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences#setting-preferences"
    kind: "learn"
videos: []
related: ["m365-copilot-see-a-summary-from-copilot-of-the-latest-changes-and-comments-in-the-word-exc","m365-copilot-overview-of-recent-comments-and-changes-in-word","cloud-policy","m365-copilot-easier-access-to-researcher-in-microsoft-word"]
controls:
  - governs: "Whether Copilot features, this summary included, are available in Word for Mac (Cloud Policy)"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences#setting-preferences"
    api: null
    note: "Turning it off makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word, not only this summary. Office Apps Administrator is the recommended role."
  - governs: "Whether Copilot features are available in Word on a managed Mac (device preference)"
    scope: "user"
    ui: null
    api:
      kind: "other"
      call: "Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference set to FALSE"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Set with the defaults command, a Configuration Profile or an MDM server; version 16.28 and later. If unset, connected experiences that analyze content are available."
  - governs: "Switch for the key statistics summary in Word for Mac on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Not yet documented at the time of writing (December 2026); the controls above act on all Copilot features in the app."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-07-16T23:00:54"
changes:
  - date: "2026-12-02"
    note: "New briefing for the Mac roadmap item: key statistics summary in Word, with the Cloud Policy and Mac preference that govern Copilot in Word."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the Cloud Policy row's documentation link to the Office for Mac privacy preferences page that lists the setting, and noted that the Copilot effect applies to the most current app versions."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 47
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "ec94f14b58e50d296487884ee0ce04c0"
---

## What's changing

Microsoft plans for Copilot in Word for Mac to show a summary of the key statistics in a document at the top of that document. The roadmap item's whole description is: "Copilot includes a summary at the top of key statistics from your Word document." Microsoft Learn has no page for this feature on the Mac, so what follows about its behaviour is the roadmap's description.

The closest documented feature is on the web. Microsoft's May 13, 2025 Copilot release notes list **Key statistics at a glance in Copilot summaries** for Word on the web: "Instantly see critical numbers-totals, dates, percentages, and more-in the Understanding tab". The July 8, 2025 release notes also list an **Automatic summary of documents on file-open in Word** for Windows, Mac and web, in which Copilot generates a summary in the Word window when a user opens a document. Microsoft has not stated whether the Mac key statistics appear in that automatic summary or only when a user asks Copilot for one.

The roadmap item 487855 covers the Mac platform and the Worldwide (Standard Multi-Tenant) cloud, release phase General Availability, with status **In development** and a target of **August CY2025**. That target has passed and the record, last modified in July 2025, still says In development. Microsoft lists the same feature for Word on desktop under roadmap item 487850 (target June CY2025).

## Why it matters

This is a change to what Mac users see in Word rather than to data access or spend. The summary puts figures from the document (totals, dates, percentages, going by the web release note) in a prominent place, and users will read and quote them. AI-extracted numbers can be wrong or stripped of their context, so the practical risk is a wrong figure repeated in an email or a meeting, not a security exposure.

Microsoft has not stated whether the key statistics appear automatically on arrival or only when a user asks Copilot. If they appear automatically, expect questions from Mac users about what the new block is and how to hide it. The admin controls Microsoft documents for Copilot in Word for Mac act on Copilot in Word as a whole, so plan to answer those questions with communication rather than a setting.

## Risk assessment

**Data exposure**
- The roadmap describes statistics taken from the Word document the user has open. No source describes the feature reading any other content, so it shows the user nothing they could not already read.
- Figures from a confidential document shown at the top of the window are more visible on a shared screen; the document's own permissions are unchanged.

**Security & identity**
- No change described: no new sign-in, permission or identity is named in the roadmap or the release notes.

**Autonomy & actions**
- The roadmap describes a summary, not changes to the document. Accuracy is the main concern: users should check statistics against the text before reusing them.

**Change & support**
- Mac users get a new element at the top of documents. For the related automatic summary on file-open, Microsoft's release notes say users can hide the summary or open the Copilot chat pane.
- Microsoft Learn documents no setting that turns off this summary on its own at the time of writing (December 2026); the documented admin controls switch off Copilot features in Word as a whole.

## Cost and licensing

**Licence.** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes three entitlements. Microsoft 365 Copilot (Basic) users do not have the add-on licence "but can use Copilot in Word, Excel, PowerPoint, and OneNote". Microsoft 365 Copilot (Premium) users have the add-on licence "with access to the full experience of Copilot in Word". Copilot Chat (Basic) users do not have access to Copilot in Word. Which of the first two tiers includes key statistics is not yet published.

**Meter.** Microsoft publishes no meter for this feature at the time of writing (December 2026).

**Indirect costs.** Communication to Mac users and helpdesk time for questions about the new summary.

## Scope

- **Platform:** Mac, per this roadmap item. Word on desktop is roadmap item 487850; key statistics for Word on the web appear in the May 2025 release notes.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Users:** people who can use Copilot in Word for Mac, that is Microsoft 365 Copilot (Basic) or add-on holders; the tier this feature needs is not yet published.
- **Prerequisite:** Copilot features in Word for Mac are unavailable when connected experiences that analyze content are turned off for the device.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy in the Microsoft 365 Apps admin center.
- **Rollout:** In development, target August CY2025, per the record.

## Governance guidance

### Before rollout
- Tell Word for Mac users that Copilot may show a summary of key statistics at the top of documents, and that the figures should be checked against the text before they are reused.
- Check whether a Cloud Policy configuration or a macOS configuration profile already sets OfficeExperiencesAnalyzingContentPreference for your Mac users, since that decides whether any Copilot feature appears in Word for Mac.
- Brief the helpdesk that Microsoft documents no admin setting for this summary alone.

### At rollout
- Watch the roadmap item and Message center for a change in status from In development, and for whether the summary appears without the user asking.
- Collect questions from Mac users about the new summary to see whether more guidance is needed.

### After rollout
- Review whether staff are quoting Copilot-extracted figures in reports without checking them, and add a line to Copilot guidance if they are.
- Revisit this briefing when Microsoft publishes a setting or a licence tier for the feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, this summary included, are available in Word for Mac (Cloud Policy)</strong><br><small>Group</small><br><small class="controls__note">Turning it off makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word, not only this summary. Office Apps Administrator is the recommended role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences#setting-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features are available in Word on a managed Mac (device preference)</strong><br><small>User</small><br><small class="controls__note">Set with the defaults command, a Configuration Profile or an MDM server; version 16.28 and later. If unset, connected experiences that analyze content are available.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference set to FALSE</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the key statistics summary in Word for Mac on its own</strong><br><small>Tenant</small><br><small class="controls__note">Not yet documented at the time of writing (December 2026); the controls above act on all Copilot features in the app.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both documented controls work at the level of connected experiences that analyze content, not this summary. Turning that experience off makes Copilot features unavailable in the most current versions of Excel, OneNote, Outlook, PowerPoint and Word on Mac as well as Windows, iOS and Android, so it is a decision about Copilot in Office, not about key statistics.

Where both are set, Microsoft says policy settings implemented by using Cloud Policy take precedence over preference settings. Users signed in with a work or school account cannot turn off connected experiences that analyze content themselves. Cloud Policy changes are recorded in Microsoft Purview Audit when auditing is enabled. The recommended role is Office Apps Administrator.

## Open questions

- Does the key statistics summary appear automatically when a document opens in Word for Mac, or only when the user asks Copilot for a summary? Watch the roadmap item and Message center.
- Is the feature available to Microsoft 365 Copilot (Basic) users, or only to holders of the Microsoft 365 Copilot add-on?
- Will Microsoft add a Cloud Policy setting or Mac preference that turns off the summary without turning off all connected experiences that analyze content?
- With the August CY2025 target passed and the status still In development, when will the Mac version reach users, and will it match the Understanding tab described for Word on the web?

<!-- rationale
risk: Low. The roadmap describes statistics taken from the Word document the user already has open, so no new data source or action is described.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on; no licence or meter specific to this feature is published, so the known cost is user communication.
impact: Medium. Word for Mac users who use Copilot see a new element at the top of their documents; Windows and web users are covered by other roadmap items or release notes.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: first row / admin-path: The Cloud Policy route reaches the named content-analysis setting in the Microsoft 365 Apps admin center. | Found: Under Customization, select Policy Management. On the Policy configurations page, select Create. On the Start with the basics page, enter a name (required) and a description (optional), then select Next. | Fix: Make the route unambiguous by replacing controls[0].ui.path and the rendered route with 'Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content'. The already-cited Cloud Policy overview documents the wizard; retain the Mac privacy preferences docs link, which supplies the setting's exact label. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] controls[1].scope; Governance controls: second row / applicability: Office for Mac preferences have user scope. | Found: Because preferences are user-specific, you need to run the script in the user's context. | Fix: Add https://learn.microsoft.com/microsoft-365-apps/mac/deploy-preferences-for-office-for-mac to sources to support the Mac preference row's user scope. | Source: https://learn.microsoft.com/microsoft-365-apps/mac/deploy-preferences-for-office-for-mac
-->
