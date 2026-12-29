---
title: "Word for Mac: Activity tab in Copilot's document summary recaps recent comments and changes"
slug: "m365-copilot-recent-activity-is-part-of-copilot-s-dynamic-document-snapshot-in-word-497940"
roadmapId: 497940
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans an Activity tab in the Copilot summary at the top of Word documents on Mac, recapping comments and changes from the last 3 days, 1 week or 2 weeks. No admin switch for the tab alone is documented."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Microsoft Copilot overview says users without the Microsoft 365 Copilot add-on licence can use Copilot in Word (Microsoft 365 Copilot (Basic)) and add-on holders get the full experience (Premium). Which tier includes the Activity tab is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["word","m365-copilot","comments","macos","cloud-policy","sensitivity-labels","privacy"]
sources:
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
  - title: "Microsoft 365 Roadmap item 497940"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497940"
    kind: "roadmap"
videos: []
related: ["m365-copilot-overview-of-recent-comments-and-changes-in-word","m365-copilot-see-a-summary-from-copilot-of-the-latest-changes-and-comments-in-the-word-exc","sensitivity-labels"]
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
  - governs: "Switch for the Activity tab alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to the Activity tab at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-07-08T23:15:08"
changes:
  - date: "2026-12-02"
    note: "New briefing for the Word for Mac roadmap item: Activity tab in Copilot's document summary, with the Mac connected-experiences preference and label controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 48 statements contradicted, 8 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected after the independent check: the Mac preference row now gives the defaults write command and links the page naming the Cloud Policy setting; unsupported statements about sign-in, connections, sharing, editing and tab visibility were narrowed."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 59
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fc7903f9033b97458318cb081b0ae29e"
---

## What's changing

Microsoft plans to add an **Activity** tab to the Copilot summary that appears at the top of a Word document, giving a summary of recent comments and changes. The roadmap item states that the reader chooses a time window of 3 days, 1 week or 2 weeks. This roadmap item covers Word for Mac.

Microsoft Learn does not describe the Activity tab yet, so what follows about its behaviour is the roadmap's description. The summary it sits in already exists: the 2025 Microsoft 365 Copilot release notes list an automatic summary on file-open in Word for Windows, Mac and the web, where "Copilot generates a summary in the Word window" that users can hide. The same release notes list a Discussion tab that summarises open comments, for Word on the web only.

The roadmap record lists the item as **In development**, targeted for **August CY2025**, General Availability, Worldwide (Standard Multi-Tenant) cloud, Mac platform. That target has passed, and the Microsoft 365 Copilot release notes (2025 and 2026) list no Activity tab entry for Word at the time of writing (December 2026). Microsoft lists the same feature under two other roadmap ids: 497936 for Word on the web (August CY2025) and 497941 for Word desktop (September CY2025).

## Why it matters

The tab turns a document's review trail into a short Copilot-written recap, so co-authors on Mac can catch up without reading every comment. For a service owner the questions are support and accuracy: users may rely on the recap instead of reading comments themselves, and the Copilot privacy page reminds users that generative AI responses "aren't guaranteed to be 100% factual".

Microsoft has not stated whether the tab appears automatically or what happens on arrival. No source says existing Copilot behaviour in Word changes, and the roadmap describes selecting the tab to view a recap, so there is nothing to configure in advance beyond deciding whether your existing Copilot settings for Word on Mac still fit.

## Risk assessment

**Data exposure**
- The recap is drawn from comments and changes in the open document, per the roadmap. Microsoft has not described which change history it reads. Content under a sensitivity label set with *BlockContentAnalysisServices* is excluded from Microsoft 365 Copilot in Word, which covers this tab as a Copilot feature in Word.

**Security & identity**
- Microsoft has not documented a change to sign-in for this tab. Microsoft has not documented a change to connections for this tab. Microsoft has not documented a change to sharing for this tab.

**Autonomy & actions**
- The roadmap describes a summary of recent comments and changes; it does not describe document editing or comment resolution.

**Change & support**
- A recap can omit or misstate a comment or change. Expect questions from document owners who rely on it in place of reviewing comments, and brief them before the tab appears.
- Three roadmap ids (Mac, web, desktop) carry different targets, so users on different platforms may see the tab at different times.

## Cost and licensing

**Licence.** Microsoft publishes no licence specific to the Activity tab. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Copilot in Word in three tiers: Copilot Chat (Basic) users don't have access to Copilot in Word; Microsoft 365 Copilot (Basic) users, without the add-on licence, can use Copilot in Word; Microsoft 365 Copilot (Premium) users hold the add-on licence and get the full experience of Copilot in Word. The same page says some features are subject to fair use limits. Which tier includes the Activity tab is not yet published.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect cost.** Time to update user guidance and support scripts for Word on Mac.

## Scope

- **Platform:** Word for Mac (this roadmap item). Web and desktop are separate items, 497936 and 497941.
- **Users:** people who have Copilot in Word, which the Copilot overview gives as Microsoft 365 Copilot (Basic) and (Premium) users.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability, per the record.
- **Prerequisites:** the Copilot privacy page says turning off connected experiences that analyse content makes Copilot features unavailable in Word on Mac, so the tab depends on that preference being left on.

## Governance guidance

### Before rollout
- Check whether your Mac configuration profiles set OfficeExperiencesAnalyzingContentPreference to FALSE; if so, Copilot features, this tab included, are unavailable in Word for Mac.
- Check any Cloud Policy configuration in the Microsoft 365 Apps admin center that sets **Allow the use of connected experiences in Office that analyze content** for Mac users.
- Identify sensitivity labels that should keep documents out of Copilot in Word, and set *BlockContentAnalysisServices* on them with Security & Compliance PowerShell.

### At rollout
- Tell Word for Mac users that the Activity tab is a Copilot recap of comments and changes, and that the comments themselves remain the record.
- Confirm on a test Mac which licence tier shows the tab, since Microsoft has not published it.

### After rollout
- Watch the Microsoft 365 Copilot release notes for the Activity tab entry and any admin setting that accompanies it.
- Log support calls about missing or inaccurate recaps to see whether the tab needs extra guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, this tab included, are available in Word for Mac</strong><br><small>User</small><br><small class="controls__note">Turns off every connected experience that analyses content, so all Copilot features in Word, not this tab alone. If not set, these experiences are available. The defaults command runs in the user's context.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>defaults write com.microsoft.office OfficeExperiencesAnalyzingContentPreference -bool false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether documents with a given sensitivity label are excluded from Copilot in Word</strong><br><small class="controls__note">Security &amp; Compliance PowerShell. Also stops other content-analysis services for the label. Labelled content stays available to Copilot in Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the Activity tab alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to the Activity tab at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns off the Activity tab on its own at the time of writing (December 2026). The connected-experiences control turns off every Copilot feature in Word, Excel, PowerPoint, OneNote and Outlook, not this tab alone. On Mac it is a preference in the com.microsoft.office domain that can be set with the defaults command or enforced through a configuration profile or MDM (mobile device management) server; when enforced, users can't change it. If it is not set, connected experiences that analyse content are available. The same policy can be set through Cloud Policy. The sensitivity label setting is not available in the Microsoft Purview portal; it needs Security & Compliance PowerShell, and labelled content stays available to Microsoft 365 Copilot in other scenarios such as Teams and Copilot Chat.

## Open questions

- Does the Activity tab appear automatically in the Copilot summary, or must users or admins enable it? Watch Message center and the Word release notes.
- Is the tab available to Microsoft 365 Copilot (Basic) users or only to add-on (Premium) holders?
- Which change history does the recap read (tracked changes, version history or both), and does it cover edits from co-authors on other platforms?
- With the August CY2025 target passed, when will the Mac release ship, and will it arrive before or after the web (497936) and desktop (497941) items?

<!-- rationale
risk: Low. The tab summarises comments and changes in the document the user already has open, and the Mac connected-experiences preference and sensitivity labels already govern Copilot in Word.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on licence; which tier includes this tab is not yet published. The known cost is communication time.
impact: Low. The roadmap describes a recap accessed by selecting the Activity tab in Word for Mac; Microsoft has not stated whether the tab appears automatically.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The Apps admin center path is Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content. | Found: Select **Customization** from the left pane. 3. Select **Policy Management**. 4. Create a new policy configuration or edit an existing one. 5. From the **Choose the scope** dropdown list | Fix: Add https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration?view=o365-worldwide to sources for the existing-policy route through Choose the scope and Configure Settings. Keep the path unchanged: the cited Cloud Policy overview supplies navigation and mac-privacy-preferences supplies the exact final policy label. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration?view=o365-worldwide
- [supported, minor] controls[0].api; Governance controls table / command: defaults write com.microsoft.office OfficeExperiencesAnalyzingContentPreference -bool false disables the documented Mac content-analysis preference. | Found: **Preference Domain** | `com.microsoft.office` | | **Key** | `OfficeExperiencesAnalyzingContentPreference` | | **Data Type** | Boolean | | **Possible values** | `TRUE`*(enabled)*`FALSE`*(disabled)* | Fix: Add https://learn.microsoft.com/office/dev/add-ins/testing/debug-office-add-ins-on-ipad-and-mac to sources for the documented defaults write ... -bool syntax. Keep the command unchanged: mac-privacy-preferences documents its domain, key, Boolean type and disabled value; deploy-preferences-for-office-for-mac documents defaults write. | Source: https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences
-->
