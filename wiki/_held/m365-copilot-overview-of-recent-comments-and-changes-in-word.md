---
title: "Word: Copilot summarises recent comments and changes in the chat pane"
slug: "m365-copilot-overview-of-recent-comments-and-changes-in-word"
roadmapId: 489825
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in Word can summarise the latest comments and changes made to a Word file, from the Copilot chat pane. Launched on desktop, Mac and web. No setting specific to it is documented; existing Copilot-in-Word controls apply."
status: "launched"
releasePhase: ["Current Channel","General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Copilot in Word comes with Microsoft 365 Copilot (Basic) for users without the add-on, and in full with the Microsoft 365 Copilot add-on licence (Premium). Which tier includes this summary is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["word","m365-copilot","copilot-chat","comments","sensitivity-labels","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap item 489825"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489825"
    kind: "roadmap"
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
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
videos: []
related: ["m365-copilot-access-copilot-chat-in-your-m365-apps","m365-copilot-copilot-can-edit-your-document-by-default-in-word","sensitivity-labels","enterprise-data-protection","group-policy"]
controls:
  - governs: "Whether Copilot features, this summary included, are available in Word on Windows"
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
  - governs: "Whether content with a given sensitivity label is excluded from Copilot in Word"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings @{BlockContentAnalysisServices=\"True\"}"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    note: "Security & Compliance PowerShell. Also stops other content-analysis services for the label, such as automatic and recommended labelling."
  - governs: "Switch for the comments-and-changes summary on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Use row 1 or row 2, which remove Copilot features in Word more broadly."
confidence: "low"
created: "2026-11-29"
updated: "2026-11-30"
roadmapModified: "2026-10-07T23:01:35"
changes:
  - date: "2026-11-29"
    note: "New briefing: Copilot in Word summarises recent comments and changes from the chat pane; launched on desktop, Mac and web."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: default state is now Not stated, as Microsoft has not said what happens on arrival; removed claims that the summary appears only on request and reaches existing Copilot in Word users without admin action."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-13"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 50
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "ff391c5b6142aea261a7d5b4bec13813"
---

## What's changing

Copilot in Word can now give a user a summary of the latest comments and changes made to a Word file, in the Copilot chat pane. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description: "Use Copilot to see a summary of the latest comments and changes made to your Word files using the Copilot chat pane."

The roadmap item does not say how far back "latest" reaches, whether changes means tracked changes or edits in version history, or whether the summary appears unprompted or only when a user asks. Microsoft has not stated what happens on arrival.

The roadmap item 489825 is **Launched**, with a target of September CY2026, for Current Channel and General Availability, on Desktop, Mac and Web, in the Worldwide (Standard Multi-Tenant) cloud. No Message center post was supplied for it.

## Why it matters

For a service owner this is a catch-up aid inside a familiar surface, and the roadmap describes it as working on the comments and changes of the user's Word files. The practical effect is on expectations. Reviewers who leave blunt comments in a shared draft should expect them to be condensed by Copilot in a summary, and readers of the summary should treat it as a starting point rather than a record of who said what.

Microsoft has not stated what happens on arrival or which licence tier includes this summary. The settings that already remove Copilot features from Word, the connected-experiences policy and the label setting that excludes content from Copilot in Office apps, are where an administrator decides who does not get it.

## Risk assessment

**Data exposure**
- The summary draws on comments and changes in the user's Word file, per the roadmap. Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) are covered by Enterprise Data Protection when users sign in with Microsoft Entra accounts.
- A sensitivity label with the advanced setting BlockContentAnalysisServices excludes labelled content from Microsoft 365 Copilot in Word, Excel, PowerPoint and Outlook (row 2 of the table).

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or identity.

**Autonomy & actions**
- No change: the roadmap describes a summary shown in the chat pane, not an action on the document.

**Change & support**
- Microsoft's privacy page says generative AI responses "aren't guaranteed to be 100% factual". A summary that misattributes a comment or misses a change is the likely support case.
- The overview page says chat experiences in Word vary with licence and tenant configuration, so expect "I don't see it" tickets from users without the add-on until Microsoft says which tier includes it.

## Cost and licensing

**Licence.** Microsoft publishes no licence specific to this summary. Copilot in Word as a whole is entitled two ways on the [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview): users who do not have the Microsoft 365 Copilot add-on licence "can use Copilot in Word, Excel, PowerPoint, and OneNote" (Microsoft 365 Copilot (Basic)), and add-on holders get "the full experience of Copilot in Word" (Premium). Users with only Copilot Chat (Basic) do not have Copilot in Word. The same page says chat experiences in Microsoft 365 apps "vary depending on your tenant configuration and license", and some features are subject to fair use limits. Which tier includes this summary is not yet published.

**Base subscription.** The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page lists an eligible Microsoft 365 subscription or base licence as required for both Microsoft Copilot and Microsoft Copilot Chat.

**Meter.** No meter is documented for this feature at the time of writing (November 2026).

**Indirect cost.** A short note to document authors and reviewers, and help desk guidance.

## Scope

- **Users:** the licence tier that includes this summary is not yet published.
- **Platforms:** Desktop, Mac and Web, per the roadmap item.
- **Release phase:** Current Channel and General Availability.
- **Clouds:** Worldwide (Standard Multi-Tenant) only on the roadmap item; US Government clouds are not listed.
- **Configuration roles:** the controls in the table are set by whoever manages Office policy (Group Policy or Cloud Policy) and sensitivity labels in Microsoft Purview.

## Governance guidance

### Before rollout
- Check whether the Allow the use of connected experiences in Office that analyze content policy is disabled for any users in Group Policy or Cloud Policy (row 1); Microsoft documents that Copilot features are then not available to them in Word on Windows, Mac, iOS or Android.
- Identify which sensitivity labels carry BlockContentAnalysisServices (row 2), so you know which labelled Word files are excluded from Copilot in Word.
- Tell document owners and reviewers that Copilot in Word can now summarise the comments and changes in a Word file from the chat pane.

### At rollout
- Test with one user per licence tier (Microsoft 365 Copilot (Basic) and the add-on) on desktop, Mac and web, and record which tiers see the summary.
- Brief the help desk that the summary is AI-generated and that users should check it against the comments and changes themselves.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for a Learn page on this feature that states its licence tier and any setting of its own.
- Revisit row 2 for labels on review-heavy documents, such as legal or HR drafts, if owners do not want Copilot to process their content in Word.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, this summary included, are available in Word on Windows</strong><br><small>User</small><br><small class="controls__note">Also settable through Cloud Policy. If not configured, these connected experiences are available. Turns off every connected experience that analyses content, not this summary alone.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy UserContentDisabled = 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether content with a given sensitivity label is excluded from Copilot in Word</strong><br><small class="controls__note">Security &amp; Compliance PowerShell. Also stops other content-analysis services for the label, such as automatic and recommended labelling.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings @{BlockContentAnalysisServices=&quot;True&quot;}</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-office-apps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the comments-and-changes summary on its own</strong><br><small>Tenant</small><br><small class="controls__note">Use row 1 or row 2, which remove Copilot features in Word more broadly.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting that turns off this summary on its own at the time of writing (November 2026); the controls in the table remove Copilot features in Word more broadly.
- The connected-experiences policy can also be set through Cloud Policy. Microsoft's privacy page applies it to the most current versions of the apps on Windows, Mac, iOS or Android devices; it does not mention Word on the web.
- For Word for Mac, the matching preference is OfficeExperiencesAnalyzingContentPreference in the com.microsoft.office domain, set to FALSE.
- Disabling the broader Allow the use of connected experiences in Office policy also turns off connected experiences that analyse content, and with them Copilot features in those apps.
- The label setting has no Microsoft Purview portal option; it is set with Set-Label or New-Label. Content with the label remains available to Microsoft 365 Copilot in other scenarios, such as Teams and Copilot Chat.

## Open questions

- Does the summary need the Microsoft 365 Copilot add-on, or is it available to Microsoft 365 Copilot (Basic) users? Watch the Microsoft 365 Copilot release notes and the Copilot overview page.
- How far back does "latest" reach, and does "changes" mean tracked changes, version history or both?
- Does the connected-experiences policy also remove the summary in Word on the web, which the privacy page does not list?
- Will Microsoft add a setting for this summary alone? Watch Message center.

<!-- rationale
risk: Low. The roadmap describes a summary of comments and changes in a user's Word files, shown in the Copilot chat pane, and the existing controls over Copilot features in Word apply to it.
cost: Low. It is part of Copilot in Word, which Microsoft entitles through Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on; no licence or meter specific to this summary is published. The known cost is user communication.
impact: Medium. Noticed by people who co-author and review Word documents.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Base subscription / licensing: The Microsoft Copilot requirements page requires an eligible Microsoft 365 subscription or base licence for Microsoft Copilot. | Found: Fetched page: 'You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription.' Indexed excerpt: 'Users need a Microsoft Copilot license and a qualifying prerequisite license.' | Fix: Replace the Base subscription paragraph with: 'The current Microsoft Copilot requirements page says Copilot can be purchased without a qualifying Microsoft 365 subscription, but users need licences for the apps and services where they use it. Indexed Learn excerpts still list a qualifying prerequisite licence; confirm the applicable purchase terms before budgeting.' Cite https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].governs; Risk assessment: Data exposure; Governance guidance; rationale: risk / applicability: BlockContentAnalysisServices excludes labelled content from Microsoft 365 Copilot in Word, Excel, PowerPoint and Outlook. | Found: Although content with the configured sensitivity label will be excluded from Microsoft 365 Copilot in the named Office apps ... Support for this setting differs for clients and apps. | Fix: Add to row 2's note: 'Support differs by client and app; check the minimum supported versions in Microsoft's sensitivity-label capabilities tables.' The cited page links these at https://learn.microsoft.com/purview/sensitivity-labels-versions. | Source: https://learn.microsoft.com/purview/sensitivity-labels-office-apps
-->
