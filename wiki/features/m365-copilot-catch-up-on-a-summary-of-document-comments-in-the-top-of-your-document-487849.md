---
title: "Word for Mac: Copilot Discussion tab summarises open comments at the top of the document"
slug: "m365-copilot-catch-up-on-a-summary-of-document-comments-in-the-top-of-your-document-487849"
roadmapId: 487849
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Microsoft plans a Copilot Discussion tab at the top of Word for Mac documents that summarises open comments. No switch for the tab alone is documented; existing Copilot controls for Word on Mac apply, so communicate the change."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Microsoft Copilot overview says Microsoft 365 Copilot (Basic) users, without the add-on licence, can use Copilot in Word, and add-on (Premium) holders get the full experience. Which tier includes the Discussion tab is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["word","m365-copilot","comments","macos","cloud-policy","sensitivity-labels","privacy"]
sources:
  - title: "Microsoft 365 Roadmap item 487849"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=487849"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Deploy preferences for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/deploy-preferences-for-office-for-mac"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
videos: []
related: ["m365-copilot-recent-activity-is-part-of-copilot-s-dynamic-document-snapshot-in-word-497940","m365-copilot-copilot-surfaces-key-statistics-in-the-top-of-a-document","m365-copilot-overview-of-recent-comments-and-changes-in-word","cloud-policy","sensitivity-labels"]
controls:
  - governs: "Whether Copilot features, this tab included, are available in Word for Mac"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api:
      kind: "other"
      call: "defaults write com.microsoft.office OfficeExperiencesAnalyzingContentPreference -bool false"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Turns off every connected experience that analyses content, so all Copilot features in Word, not this tab alone. If not set, these experiences are available. The defaults command runs in the user's context."
  - governs: "Whether documents with a given sensitivity label are excluded from Copilot in Word"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell. Also stops other content-analysis services for the label. Labelled content stays available to Copilot in Teams and Copilot Chat."
  - governs: "Switch for the Discussion tab alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to the Discussion tab at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-04-08T23:00:23"
changes:
  - date: "2026-12-03"
    note: "New briefing for the Word for Mac roadmap item: Copilot Discussion tab summarising open comments, with the Mac connected-experiences preference and label controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 59 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 58
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "c4f4b41e0531f5e62fc2537bdfcb3224"
---

## What's changing

Microsoft plans a **Discussion** tab from Copilot at the top of a Word document that summarises open comments, so a reader can see what people have said without reading every comment. This roadmap item covers Word for Mac.

Microsoft Learn does not describe the Mac release yet, so what follows about its behaviour is the roadmap's description. The same feature already appears for Word on the web: the 2025 Microsoft 365 Copilot release notes (July 22, 2025) list "Catch up on a summary of document comments in the top of your document" for Web, saying "Copilot now has a Discussion tab in the top of your document to summarize open comments". The summary area it sits in also exists: the July 8, 2025 release notes list an automatic summary on file-open in Word for Windows, Mac and the web, where "Copilot generates a summary in the Word window" that users can hide.

The roadmap record lists this item as **In development**, targeted for **July CY2025**, General Availability, Worldwide (Standard Multi-Tenant) cloud, Mac platform. That target has passed, and at the time of writing (December 2026) the 2025 and current Microsoft 365 Copilot release notes list the Discussion tab for Web only. Microsoft lists the feature under two other roadmap ids: 483519 for Word on the web (Launched, June CY2025) and 487851 for Word desktop (In development, August CY2025).

## Why it matters

The tab turns a document's open comment threads into a short Copilot-written summary, so co-authors on Mac can catch up quickly. For a service owner the questions are accuracy and support: users may rely on the summary instead of reading the comments, and Microsoft's Copilot privacy page reminds users that generative AI responses "aren't guaranteed to be 100% factual".

Microsoft has not stated whether the tab appears automatically or what happens on arrival. No source says existing Copilot behaviour in Word for Mac changes beyond the new tab, so the decision is whether your existing Copilot settings for Word on Mac still fit, and what to tell users.

## Risk assessment

**Data exposure**
- The roadmap describes a summary of open comments in the open document. Content under a sensitivity label set with *BlockContentAnalysisServices* is excluded from Microsoft 365 Copilot in Word, so labelled documents stay out of Copilot features in Word, this tab included.

**Security & identity**
- No change described: the roadmap describes a summary of existing comments and nothing about sign-in, sharing or permissions.

**Autonomy & actions**
- The roadmap describes a summary to read; it does not describe Copilot replying to, resolving or editing comments.

**Change & support**
- A summary can omit or misstate a comment. Expect questions from document owners who rely on it in place of reviewing comment threads.
- Web, Mac and desktop are separate roadmap items with different statuses, so users on different platforms may see the tab at different times.

## Cost and licensing

**Licence.** Microsoft publishes no licence specific to the Discussion tab. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Copilot in Word in three tiers: Copilot Chat (Basic) users don't have access to Copilot in Word; Microsoft 365 Copilot (Basic) users, without the add-on licence, can use Copilot in Word; Microsoft 365 Copilot (Premium) users hold the add-on licence and get the full experience of Copilot in Word. The same page says some features are subject to fair use limits. Which tier includes the Discussion tab is not yet published.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect cost.** Time to update user guidance and support scripts for Word on Mac.

## Scope

- **Platform:** Word for Mac (this roadmap item). Web and desktop are separate items, 483519 and 487851.
- **Users:** people who have Copilot in Word, which the Copilot overview gives as Microsoft 365 Copilot (Basic) and (Premium) users.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability, per the record.
- **Prerequisites:** the Copilot privacy page says that if connected experiences that analyse content are turned off, Copilot features won't be available in Word, including on Mac, so the tab depends on that preference being left on.

## Governance guidance

### Before rollout
- Check whether your Mac configuration profiles set OfficeExperiencesAnalyzingContentPreference to FALSE; if so, Copilot features, this tab included, are unavailable in Word for Mac.
- Check any Cloud Policy configuration in the Microsoft 365 Apps admin center that sets **Allow the use of connected experiences in Office that analyze content** for Mac users.
- Identify sensitivity labels that should keep documents out of Copilot in Word, and set *BlockContentAnalysisServices* on them with Security & Compliance PowerShell.

### At rollout
- Tell Word for Mac users that the Discussion tab is a Copilot summary of open comments, and that the comment threads remain the record.
- Confirm on a test Mac which licence tier shows the tab, since Microsoft has not published it.

### After rollout
- Watch the Microsoft 365 Copilot release notes for a Mac entry for the Discussion tab and any admin setting that accompanies it.
- Log support calls about missing or inaccurate comment summaries to see whether the tab needs extra guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, this tab included, are available in Word for Mac</strong><br><small>User</small><br><small class="controls__note">Turns off every connected experience that analyses content, so all Copilot features in Word, not this tab alone. If not set, these experiences are available. The defaults command runs in the user's context.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>defaults write com.microsoft.office OfficeExperiencesAnalyzingContentPreference -bool false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether documents with a given sensitivity label are excluded from Copilot in Word</strong><br><small class="controls__note">Security &amp; Compliance PowerShell. Also stops other content-analysis services for the label. Labelled content stays available to Copilot in Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the Discussion tab alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to the Discussion tab at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns off the Discussion tab on its own at the time of writing (December 2026). The connected-experiences control turns off Copilot features in Excel, OneNote, Outlook, PowerPoint and Word, not this tab alone. On Mac it is a preference in the com.microsoft.office domain that can be set with the defaults command or enforced through a configuration profile or MDM (mobile device management) server; when enforced, users can't change it. If it is not set, connected experiences that analyse content are available. The same setting is available through Cloud Policy, where Office Apps Administrator is the recommended role. The sensitivity label setting is not available in the Microsoft Purview portal; it needs Security & Compliance PowerShell, and labelled content stays available to Microsoft 365 Copilot in other scenarios such as Teams and Copilot Chat.

## Open questions

- Does the Discussion tab appear automatically in the Copilot summary on Mac, or must users or admins enable it? Watch Message center and the Microsoft 365 Copilot release notes.
- Is the tab available to Microsoft 365 Copilot (Basic) users or only to add-on (Premium) holders?
- Does the summary cover only open comments, or also resolved threads and replies, and does it respect comments a reader cannot otherwise see?
- With the July CY2025 target passed, when will the Mac release ship?

<!-- rationale
risk: Low. The tab summarises comments in the document the user already has open, and the Mac connected-experiences preference and sensitivity labels already govern Copilot in Word.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on licence; which tier includes this tab is not yet published. The known cost is communication time.
impact: Low. Mac users of Copilot in Word see a summary of open comments in a tab; Microsoft has not stated whether the tab appears automatically.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: The summary area it sits in also exists / behaviour: The Discussion tab sits in the existing automatic document-summary area. | Found: Searched: Word Copilot Discussion tab summarizing open comments automatic summary; Word Copilot Discussion tab disable admin policy default automatic summary area. Opened both Copilot release-notes pages and Create a summary of your document with Copilot in Word; none states this connection. | Fix: Replace 'The summary area it sits in also exists:' with 'Separately, automatic document summaries already exist:' and retain the following July 8 release-notes description.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment; Scope: separate Web item / record: Roadmap item 483519 is the separate Web item for the same Discussion-tab feature. | Found: "id": 483519; "platforms": ["Web"]; "description": "Copilot will have a Discussion tab in the top of your document to summarize open comments | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=483519 to sources for the Web item's platform, status and target.
- [supported, minor] What's changing; Risk assessment; Scope: separate desktop item / record: Roadmap item 487851 is the separate Desktop item for the same Discussion-tab feature. | Found: "id": 487851; "platforms": ["Desktop"]; "description": "Copilot will have a Discussion tab in the top of your document to summarize open comments | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=487851 to sources for the Desktop item's platform, status and target.
- [supported, minor] controls[0].api; Governance controls table / command: defaults write com.microsoft.office OfficeExperiencesAnalyzingContentPreference -bool false disables the documented content-analysis preference. | Found: can be set using the `defaults` command in Terminal ... **Preference Domain** | `com.microsoft.office` ... **Key** | `OfficeExperiencesAnalyzingContentPreference` ... **Data Type** | Boolean ... `FALSE`*(disabled)* | Fix: Add https://learn.microsoft.com/microsoft-365/enterprise/network-requests-in-office-2016-for-mac?view=o365-worldwide#options-for-reducing-network-requests-and-traffic to sources for the documented defaults write ... -bool FALSE syntax. Retain the preference-specific docs link. | Source: https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Apps admin center route is Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content. | Found: Select **Customization** from the left pane. ... Select **Policy Management**. ... Create a new policy configuration or edit an existing one. ... From the **Choose the scope** dropdown list ... In **Configure Settings** | Fix: Add https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration?view=o365-worldwide#settings-management-in-cloud-policy to sources for the existing-configuration route. Retain the Mac privacy reference, which supplies the final policy label and supports Cloud Policy. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration?view=o365-worldwide#settings-management-in-cloud-policy
-->
