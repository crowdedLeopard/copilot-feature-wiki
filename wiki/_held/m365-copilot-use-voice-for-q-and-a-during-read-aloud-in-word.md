---
title: "Word: ask Copilot questions by voice while Read Aloud plays"
slug: "m365-copilot-use-voice-for-q-and-a-during-read-aloud-in-word"
roadmapId: 523205
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Word on Windows lets users ask Copilot spoken questions about a document while Read Aloud reads it. The roadmap lists it as Launched. No feature-specific admin switch is documented; tell users and decide on the broader Copilot policies."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Microsoft's Copilot overview says users without the Microsoft 365 Copilot add-on can use Copilot in Word (Basic) and add-on holders get the full experience (Premium). Which of these includes voice Q&A during Read Aloud is not yet published."
audiences: ["m365-admin","change-adoption","security"]
tags: ["m365-copilot","word","speech","accessibility","real-time","user-experience","sensitivity-labels","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap 523205"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523205"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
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
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Updated Windows and Microsoft Copilot Chat experience"
    url: "https://learn.microsoft.com/windows/client-management/manage-windows-copilot"
    kind: "learn"
  - title: "copilotAdminSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminsetting"
    kind: "learn"
videos: []
related: ["m365-copilot-realtime-voice-interactions-in-word-and-powerpoint","sensitivity-labels","cloud-policy","group-policy"]
controls:
  - governs: "Whether Copilot features, this one included, are available in Word on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled = 2 (Disabled) under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Turns off all connected experiences that analyze content, including Copilot in Excel, OneNote, Outlook, PowerPoint and Word; not specific to Read Aloud. Also settable through Cloud Policy."
  - governs: "Whether documents with a given sensitivity label are excluded from Copilot in Office apps"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell. Microsoft says labelled content stays available to Microsoft 365 Copilot in Teams and Copilot Chat."
  - governs: "A switch for voice Q&A during Read Aloud in Word alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting in Copilot settings, Cloud Policy or the Graph Copilot admin settings at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-08-05T22:47:32"
changes:
  - date: "2026-11-30"
    note: "New briefing: voice Q&A during Read Aloud in Word on Windows (Launched; in the August 25, 2026 release notes); no feature-specific admin switch documented."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 39
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "729c675ae8fafcf7397eb695b5cc49e3"
---

## What's changing

While Word reads a document aloud, users can now ask Copilot questions out loud, such as "What does this mean?" or "Summarize this section", and hear the answer without stopping playback.

Microsoft's Copilot release notes describe it this way: "Word’s Read Aloud now supports real-time voice interactions powered by Copilot Q&A." The user starts Read Aloud from the Review tab, speaks a question while listening and hears Copilot's spoken answer "without pausing the reading". The release notes list the feature for Windows only.

The release notes include it in the August 25, 2026 entry, which covers updates released between August 11, 2026 and August 25, 2026. That page covers changes that are generally available in Current Channel for Microsoft 365 apps, and says Copilot features roll out gradually to a subset of users in a tenant before expanding across the organisation. The roadmap record lists the item as Launched, with a target of February CY2026, General Availability, Desktop and the Worldwide (Standard Multi-Tenant) cloud. The roadmap target and the release-notes date differ; the release notes are the later statement.

## Why it matters

Users get this when it rolls out to them; the release notes describe no admin step. Expect it to change how people use Read Aloud more than what an administrator configures. The practical effects are spoken prompts in shared spaces, questions to the help desk about microphones and Read Aloud, and users relying on spoken summaries of documents they have not read in full.

Microsoft documents no switch for this feature alone. An organisation that wants to withhold it today has only the broader controls: the policy that turns off Copilot in Word along with other content-analysis features, and sensitivity label settings that keep labelled documents away from Copilot in Office apps.

## Risk assessment

**Data exposure**
- Answers draw on the document being read aloud, through Copilot in Word. Turning off connected experiences that analyze content makes Copilot features unavailable in Word, and a sensitivity label set with BlockContentAnalysisServices excludes labelled content from Microsoft 365 Copilot in the named Office apps.
- For voice chats in Microsoft Copilot (the Copilot app on Windows), Microsoft states that transcripts are stored and managed like regular Copilot conversations and that no audio is stored. Microsoft Learn does not say whether Read Aloud Q&A in Word handles voice the same way.

**Security & identity**
- Nothing new to report: the release notes describe no new connection, sign-in or permission for this feature.

**Autonomy & actions**
- The release notes describe spoken questions and spoken answers. They do not describe edits or other actions taken by voice during Read Aloud.

**Change & support**
- Users may speak prompts aloud in open-plan offices and meetings, and others nearby hear both the document and the answer. No feature-specific switch exists to withhold it from a group (see the controls table).

## Cost and licensing

Which licence a user needs for voice Q&A during Read Aloud is not yet published. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says users without the Microsoft 365 Copilot add-on "can use Copilot in Word, Excel, PowerPoint, and OneNote" (Microsoft 365 Copilot (Basic)), while add-on holders have "the full experience of Copilot in Word" (Premium). The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page adds that chat experiences in Word vary with the user's licence and tenant configuration.

No Copilot Credits or pay-as-you-go meter is documented for this feature at the time of writing (November 2026). The known indirect cost is admin, communications and help-desk time.

## Scope

- **Users:** Word users on Windows with Copilot in Word; the licence tier is not yet published.
- **Platforms:** the roadmap record lists Desktop; the release notes list Windows.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant) only. It lists no US Government cloud, and Microsoft Learn states nothing about government availability for this item.
- **Rollout:** the release notes cover Current Channel and describe Copilot features rolling out gradually within a tenant.
- **Roles:** creating Cloud Policy settings for Microsoft 365 apps requires the Office Apps admin role, according to the Copilot settings page.

## Governance guidance

### Before rollout
- Tell Word users on Windows that they can ask Copilot questions aloud during Read Aloud, and agree guidance on speaking prompts in shared spaces.
- Check whether the Allow the use of connected experiences in Office that analyze content policy is set for any group, since it decides whether Copilot is available in Word at all.
- Confirm which sensitivity labels carry BlockContentAnalysisServices, so users know which documents Copilot in Word will not process.

### At rollout
- Test the feature with a pilot user on Current Channel: start Read Aloud from the Review tab, ask a question and note what is kept in Copilot history.
- Brief the help desk on microphone permissions and on Read Aloud starting from the Review tab.

### After rollout
- Watch the Copilot release notes and Message center for a feature-specific setting or a licensing statement for this feature, and update the guidance when one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, this one included, are available in Word on Windows</strong><br><small>User</small><br><small class="controls__note">Turns off all connected experiences that analyze content, including Copilot in Excel, OneNote, Outlook, PowerPoint and Word; not specific to Read Aloud. Also settable through Cloud Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled = 2 (Disabled) under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether documents with a given sensitivity label are excluded from Copilot in Office apps</strong><br><small class="controls__note">Security &amp; Compliance PowerShell. Microsoft says labelled content stays available to Microsoft 365 Copilot in Teams and Copilot Chat.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A switch for voice Q&amp;A during Read Aloud in Word alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting in Copilot settings, Cloud Policy or the Graph Copilot admin settings at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no setting that switches off voice Q&A in Read Aloud alone at the time of writing (November 2026). The two controls in the table are broader: the connected-experiences policy removes Copilot features from Word, Excel, OneNote, Outlook and PowerPoint, not only this feature, and the label setting removes labelled content from Copilot in Office apps while, Microsoft notes, it stays available to Microsoft 365 Copilot in Teams and Copilot Chat. The connected-experiences policy can also be set through Cloud Policy, which needs the Office Apps admin role. The label setting is not in the Microsoft Purview portal and is set in Security & Compliance PowerShell.

## Open questions

- Which licence tier, Microsoft 365 Copilot (Basic) or Premium, includes voice Q&A during Read Aloud? Watch the Copilot release notes and the Copilot overview.
- Is audio from a Read Aloud question stored, and are the transcripts retained and discoverable like other Copilot conversations, as Microsoft states for voice chats in Microsoft Copilot?
- Will Microsoft add a Cloud Policy or admin centre setting for voice in Word, separate from turning off Copilot? Watch Message center.
- Will the feature reach Word on Mac or the web? The release notes list Windows only.

<!-- rationale
risk: Low. It adds a spoken way to ask Copilot in Word about the document the user is already reading; the existing connected-experiences policy and label settings that govern Copilot in Word still apply.
cost: Low. The only cost the sources show is admin and help-desk time; which Copilot licence tier includes voice Q&A in Read Aloud is not yet published, and no meter is documented for it.
impact: Medium. Word users on Windows who use Read Aloud and have Copilot in Word will notice; others see no change.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Change & support / absence: No feature-specific switch exists to withhold the feature from a group. | Found: Searched: Word Read Aloud Copilot voice admin disable Cloud Policy Microsoft Graph setting. Opened configure-copilot-admin-center, manage-privacy-controls and copilotadminsetting; their silence establishes no documented switch, not that no switch exists. | Fix: Replace 'No feature-specific switch exists to withhold it from a group' with 'Microsoft has not documented a feature-specific switch to withhold it from a group as of November 2026'.
- [unsupported, blocker] Why it matters: second paragraph / applicability: The connected-experiences policy and sensitivity label settings are the only controls an organisation can use to withhold the feature. | Found: Searched: Word Read Aloud Copilot voice admin disable Cloud Policy Microsoft Graph setting. Opened configure-copilot-admin-center, microsoft-365-copilot-privacy and sensitivity-labels-office-apps; they document controls but not an exhaustive two-control list. | Fix: Replace the sentence beginning 'An organisation that wants to withhold it today has only the broader controls' with 'Broader documented controls include the policy that turns off Copilot in Word along with other content-analysis features, and sensitivity label settings that keep labelled documents away from Copilot in Office apps.'
- [contradicted, blocker] Open questions: second bullet; Risk assessment: Data exposure / absence: Whether Word Read Aloud Q&A interaction text is retained and discoverable like other Copilot conversations is undocumented. | Found: When a user interacts with Microsoft Copilot (using apps such as Word, PowerPoint, Excel, OneNote, Loop, or Whiteboard), we store data about these interactions. The stored data includes the user's prompt and Copilot's response | Fix: Replace the Data exposure sentence 'Microsoft Learn does not say whether Read Aloud Q&A in Word handles voice the same way' with 'Microsoft documents storage of Copilot prompts and responses in Word and their management through Content search or Microsoft Purview, including retention policies; audio storage specific to Read Aloud Q&A is not yet documented.' Replace the second Open questions bullet with 'Is audio from a Read Aloud question stored? Microsoft Learn does not specifically document audio storage for this feature.' Cite https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy#data-stored-about-user-interactions-with-microsoft-copilot. | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: Licensing is classified as unknown despite the published product-level entitlements for Copilot in Word. | Found: **Microsoft 365 Copilot (Basic)** refers to users without the Copilot add-on license, but who have access to Copilot capabilities inside apps (for example, Word or Excel). | Fix: Set licensing.model to 'included' for a new option inside the licensed product. Retain the Basic/Premium distinction in licensing.notes and the narrower statement 'Microsoft has not published which of these tiers includes voice Q&A during Read Aloud.' Do not claim that Basic includes this particular feature. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
