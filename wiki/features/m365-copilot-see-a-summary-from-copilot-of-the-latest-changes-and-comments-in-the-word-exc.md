---
title: "Word, Excel and PowerPoint: Copilot summarises recent changes and comments in the backstage view before a file is opened"
slug: "m365-copilot-see-a-summary-from-copilot-of-the-latest-changes-and-comments-in-the-word-exc"
roadmapId: 489826
topic: "m365-copilot"
products: ["Excel","Word","PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans a Copilot summary of the latest changes and comments to Word, Excel and PowerPoint files, shown in the backstage view before the file opens, on desktop and Mac. No setting specific to it is documented; existing Copilot-in-apps controls apply."
status: "in-development"
releasePhase: ["Current Channel","General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's Copilot overview says users without the add-on (Microsoft 365 Copilot (Basic)) can use Copilot in Word, Excel and PowerPoint, and add-on holders get the full experience. Which tier includes this backstage summary is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["word","excel","powerpoint","m365-copilot","comments","microsoft-365-apps","sensitivity-labels","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap item 489826"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489826"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Whether Copilot features, this summary included, are available in Word, Excel and PowerPoint on Windows (Group Policy Management)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Whether files with a given sensitivity label are excluded from Copilot in Word, Excel and PowerPoint (PowerShell)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
videos: []
related: ["m365-copilot-overview-of-recent-comments-and-changes-in-word","m365-copilot-access-copilot-chat-in-your-m365-apps","sensitivity-labels","group-policy"]
controls:
  - governs: "Tenant-wide switch for the backstage changes and comments summary alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this summary at the time of writing (December 2026)."
  - governs: "Whether Copilot features, this summary included, are available in Word, Excel and PowerPoint on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy UserContentDisabled = 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Also settable through Cloud Policy. If not configured, these connected experiences are available. Turns off every connected experience that analyses content, not this summary alone."
  - governs: "Whether files with a given sensitivity label are excluded from Copilot in Word, Excel and PowerPoint"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell. Client support varies by version. Labelled content stays available to Copilot in other scenarios, such as Teams and Copilot Chat."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-12-01"
    note: "New briefing for roadmap item 489826: Copilot summary of recent changes and comments in the Word, Excel and PowerPoint backstage view."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 55 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 57 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 56
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "7106c190c6fd32d24bba5804a9b502aa"
---

## What's changing

Microsoft plans to show a Copilot summary of the latest changes and comments made to a Word, Excel or PowerPoint file in the app's backstage view (the File screen that lists files), before the user opens the file. The roadmap item says the backstage view is reached from the tile tab or the start menu.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the summary appears automatically or on request, which files it covers, or how far back "latest" reaches.

The roadmap item (489826) is **In development**, targeted for **June CY2026**, for Current Channel and General Availability, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) cloud. That target month has passed while the status is still In development, so expect the date to move. A related item for Word, which summarises recent comments and changes from the chat pane, is covered in [Word: Copilot summarises recent comments and changes in the chat pane](/features/m365-copilot-overview-of-recent-comments-and-changes-in-word/).

## Why it matters

This moves a Copilot summary to a screen users visit before they open a document, so people may read a summary of edits and comments instead of the comments themselves. For files with review threads (contracts, budgets, board decks), that is a change in how reviewers catch up, and support desks should expect questions about where the summary came from and whether it is complete.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes or that a new admin setting comes with it, so the controls that govern Copilot in these apps today are the ones to check now.

## Risk assessment

**Data exposure**
- The summary draws on changes and comments in the file. Microsoft states that Copilot only surfaces organisational data to which individual users have at least view permissions, so file permissions remain the boundary. Where comments are shared more widely than intended, fix sharing on the file or site; the summary does not change who can see them.
- A sensitivity label with the BlockContentAnalysisServices advanced setting excludes labelled content from Microsoft 365 Copilot in the named Office apps; its page says the content remains available to Copilot in other scenarios such as Teams and Copilot Chat.

**Security & identity**
- No change described: the roadmap item names no new sign-in, connection or service account.

**Autonomy & actions**
- The roadmap describes a read-only summary. No source describes Copilot editing or resolving comments from the backstage view.

**Change & support**
- Microsoft has not stated whether the summary is shown automatically. Users may treat it as a full record of changes; it is generated text and a reviewer still needs the comments and tracked changes.

## Cost and licensing

**Licence.** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes three tiers. Copilot Chat (Basic) users do not have access to Copilot in Word, Excel, PowerPoint and OneNote. Microsoft 365 Copilot (Basic) users, who have no add-on licence, have access to Copilot capabilities inside apps such as Word or Excel. Microsoft 365 Copilot (Premium) users hold the add-on licence and get the full experience of Copilot in those apps. Which tier includes this backstage summary is not yet published.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Communication to users and help desk staff about the new summary.

## Scope

- **Apps:** Word, Excel and PowerPoint, per the roadmap item.
- **Platforms:** Desktop and Mac, per the roadmap item.
- **Cloud:** Worldwide (Standard Multi-Tenant) is the only cloud the roadmap item lists.
- **Release:** Current Channel, General Availability.
- **Users:** users with access to Copilot in Word, Excel and PowerPoint; the tier needed for this summary is not yet published.
- **Prerequisite:** on Windows and Mac, Microsoft states Copilot features in these apps are unavailable when connected experiences that analyse content are turned off.

## Governance guidance

### Before rollout
- Check whether the Group Policy or Cloud Policy setting Allow the use of connected experiences in Office that analyze content is disabled for any users; for them, Copilot features in Word, Excel and PowerPoint, this summary included, are unavailable.
- Identify sensitivity labels that carry BlockContentAnalysisServices, and tell owners of labelled files that Copilot in the Office apps will not process them.
- Brief help desk staff that the summary is generated text and that tracked changes and comments remain the record.

### At rollout
- Watch Message center and the Microsoft 365 Copilot release notes for a notice on this feature that states its default and rollout window.
- Confirm on a Current Channel test device whether the summary appears without the user asking for it.

### After rollout
- Revisit this page when Microsoft documents which licence tier includes the summary.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the backstage changes and comments summary alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this summary at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features, this summary included, are available in Word, Excel and PowerPoint on Windows</strong><br><small>User</small><br><small class="controls__note">Also settable through Cloud Policy. If not configured, these connected experiences are available. Turns off every connected experience that analyses content, not this summary alone.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy UserContentDisabled = 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether files with a given sensitivity label are excluded from Copilot in Word, Excel and PowerPoint</strong><br><small class="controls__note">Security &amp; Compliance PowerShell. Client support varies by version. Labelled content stays available to Copilot in other scenarios, such as Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns off this backstage summary on its own at the time of writing (December 2026). The connected-experiences policy turns off every connected experience that analyses content, so it removes Copilot features from Word, Excel, PowerPoint, OneNote and Outlook, not this summary alone. Its page says the policy can be set through Group Policy or Cloud Policy. On Mac the equivalent is the preference key OfficeExperiencesAnalyzingContentPreference in the com.microsoft.office domain; set to FALSE, Copilot features are unavailable in certain apps ([Office for Mac privacy preferences](https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences)). Without either setting, connected experiences that analyse content are available to users. The sensitivity label setting cannot be set in the Microsoft Purview portal; it needs Security & Compliance PowerShell.

## Open questions

- Does the backstage summary appear automatically, or only when the user asks Copilot for it? Watch Message center for this item.
- Which licence tier, Microsoft 365 Copilot (Basic) or the add-on, includes the summary?
- Will Microsoft add a setting to turn off the backstage summary separately from other Copilot features in Word, Excel and PowerPoint?
- Does the summary cover files stored on the device, or only files in OneDrive and SharePoint?
- When will the June CY2026 target, now passed, be revised on the roadmap?

<!-- rationale
risk: Low. Microsoft documents that Copilot only surfaces organisational data the user can already view, and the summary covers files the user is about to open; no new data path is described.
cost: Low. Copilot in Word, Excel and PowerPoint comes with Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on licence; which tier includes this summary is not yet published, so the known cost is user communication.
impact: Medium. Users who open files from the backstage view in Word, Excel or PowerPoint on Windows or Mac may see a new Copilot summary there; administrators see no new setting.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The roadmap describes a read-only summary. | Found: Searched: Copilot backstage comments edit resolve; 489826 summary changes comments files timeframe read only. Opened roadmap record and Copilot release notes; viewing a summary is described, but no text establishes that the feature is read-only. | Fix: Replace 'The roadmap describes a read-only summary.' with 'The roadmap describes viewing a summary.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: backstage parenthesis / behaviour: The backstage view is the File screen. | Found: In Office applications, clicking the File tab opens the Backstage view. | Fix: Add https://learn.microsoft.com/visualstudio/vsto/office-ui-customization?view=visualstudio#backstage-view to sources for the File-screen explanation. | Source: https://learn.microsoft.com/visualstudio/vsto/office-ui-customization?view=visualstudio#backstage-view
- [supported, minor] What's changing: backstage parenthesis / behaviour: The File screen lists files. | Found: The items in the RecentFiles collection are displayed at the bottom of the File menu. | Fix: Add https://learn.microsoft.com/office/vba/api/word.recentfiles to sources for the statement that the File screen lists files. | Source: https://learn.microsoft.com/office/vba/api/word.recentfiles
- [supported, minor] What's changing: related Word item / record: The related Word item describes summaries of recent comments and changes through the Copilot chat pane. | Found: Use Copilot to see a summary of the latest comments and changes made to your Word files using the Copilot chat pane. | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=489825 to sources for the description of the related Word item.
-->
