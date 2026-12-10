---
title: "Word: Copilot summarises very long documents, up to about 1,500,000 words"
slug: "m365-copilot-support-for-summarization-of-very-long-documents"
roadmapId: 478645
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Copilot in Word on desktop can summarise documents of up to about 1,500,000 words or 3,000 pages, with the summary at the top of the document. No new data access; tell users of long documents and check your DLP label exclusions."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Microsoft's Copilot overview says users without the Microsoft 365 Copilot add-on licence can use Copilot in Word (Basic) and add-on holders get the full experience (Premium). Which tier gets the 1,500,000-word limit is not yet published."
audiences: ["m365-admin","compliance","change-adoption","end-user"]
tags: ["word","m365-copilot","dlp","sensitivity-labels","group-policy","cloud-policy","microsoft-365-apps"]
sources:
  - title: "Microsoft 365 Roadmap item 478645"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=478645"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes-archive"
    kind: "learn"
  - title: "Whether files with chosen sensitivity labels are excluded from processing by Copilot, including Copilot in Word (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-surfaces-key-statistics-in-the-top-of-a-document-487850","m365-copilot-catch-up-on-a-summary-of-document-comments-in-the-top-of-your-document","sensitivity-labels","cloud-policy","group-policy"]
controls:
  - governs: "Whether Copilot features, including summaries, are available in Word on the device"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy, usercontentdisabled = 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Turns off all Copilot features in Word, Excel, OneNote, Outlook and PowerPoint, not only long-document summaries. Also settable through Cloud Policy."
  - governs: "Whether files with chosen sensitivity labels are excluded from processing by Copilot, including Copilot in Word"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "The rule uses Content contains > Sensitivity labels with Prevent Copilot and Cowork from processing content. Evaluated at file open in Word."
  - governs: "Separate switch for long-document summaries or the summary at the top of the document"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no such setting at the time of writing (December 2026); use rows 1 and 2."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2025-06-05T23:00:34"
changes:
  - date: "2026-12-06"
    note: "New briefing: Copilot in Word desktop summarises documents up to about 1,500,000 words; covers licensing tiers, DLP label exclusion and the connected experiences policy."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 50
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "9f43c72f9a034b373900036a8cb6e17e"
---

## What's changing

Copilot in Word is getting a much higher length limit for summaries. The roadmap item states that Copilot in Word can summarise documents of up to about 1,500,000 words or 3,000 pages, and that the summary will be available at the top of the document. Microsoft Learn does not describe this specific capability yet, so what follows about its behaviour is the roadmap's description.

For context, Microsoft's release notes for July 2024 recorded an earlier increase: Copilot in Word could then summarise longer documents in chat, "approx. 80k words". The July 8, 2025 release notes separately describe an automatic summary that Copilot generates in the Word window when a user opens a document, which the user can hide. Microsoft has not said how the long-document limit relates to that automatic summary.

The roadmap item lists the change for Word on Desktop, in the Worldwide (Standard Multi-Tenant) cloud, as General Availability. Its status is Rolling out, with a target of May CY2025; the record was last modified in June 2025 and still shows Rolling out. Microsoft has not stated whether the feature is on by default when it reaches a tenant.

## Why it matters

This raises a length limit rather than adding a new kind of access. Users can expect Copilot to summarise documents of up to about 3,000 pages, such as contract bundles, standards documents and long reports, so plan for more reliance on AI summaries of documents that few people read end to end.

The governance question is the same as for any Copilot in Word use, at a larger scale: long documents are often the ones that carry the most sensitive content. Microsoft has not stated what happens on arrival, but no source says existing Copilot controls stop applying. Tenants that already exclude labelled files from Copilot processing keep that protection; tenants that have not should decide whether their most sensitive long documents should be summarised at all.

## Risk assessment

**Data exposure**
- Copilot summarises the open document. Microsoft documents that Copilot only surfaces organisational data that individual users have at least view permission to, and honours the usage rights of content encrypted by Microsoft Purview Information Protection.
- A DLP policy in the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with a sensitivity label condition disables Copilot skills in Word for files with that label; it is evaluated when the file is opened (controls table, row 2).
- Microsoft has not said whether the summary at the top of the document is saved in the file or shown to other people who open it.

**Security & identity**
- No change: the roadmap describes no new identity, connection or permission.

**Autonomy & actions**
- The roadmap describes a summary only; it does not describe Copilot changing the document.

**Change & support**
- Summaries of thousands of pages compress a great deal; users may rely on them in place of reading. Plan guidance on checking summaries of contracts and regulated documents against the source.
- Microsoft documents no setting specific to this summary (row 3); the available switches turn off Copilot in Word more broadly.

## Cost and licensing

- **Licence.** Microsoft's [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Microsoft 365 Copilot (Basic) users "don't have the Microsoft 365 Copilot add-on license but can use Copilot in Word", and lists "Word: Draft, rewrite, and summarize documents" among their in-app features. Microsoft 365 Copilot (Premium) users have the add-on licence and "the full experience of Copilot in Word". Both are "subject to fair use limits". Which of these tiers gets the 1,500,000-word limit is not yet published.
- **Meter.** No meter or separate charge for long-document summaries is published for this feature at the time of writing (December 2026).
- **Indirect costs.** Communication to teams that handle long documents, and review of DLP label exclusions if you want some documents kept out of Copilot.

## Scope

- **Users:** people who can use Copilot in Word; see Cost and licensing for the Basic and Premium tiers.
- **Platforms:** Desktop, as the roadmap record lists it. The record lists no web or mobile platform for this item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Release phase:** General Availability; status Rolling out, target May CY2025.
- **Roles:** creating or editing a DLP policy for the Copilot location needs one of the roles the Purview page lists, such as **Purview Data Security AI Admin** or **Purview Compliance Administrator**. Creating Cloud Policy settings for Microsoft 365 apps requires the **Office Apps admin** role.

## Governance guidance

### Before rollout
- Identify which sensitivity labels mark documents that must not be summarised by Copilot, and confirm a DLP policy in the Microsoft Copilot, Copilot Chat, and Copilot Cowork location covers them (row 2).
- Decide whether any user groups should have Copilot features in Word turned off altogether through the connected experiences that analyse content policy (row 1), knowing it removes every Copilot feature in Word for those users, not only this one.
- Brief legal, policy and engineering teams that Copilot can now summarise documents of up to about 3,000 pages, and how they should check a summary against the source.

### At rollout
- Open a long labelled test document in Word desktop and confirm that Copilot skills are disabled where your DLP policy says they should be.
- Confirm with a pilot user whether the summary appears at the top of the document, and whether colleagues who open the same file see it.

### After rollout
- Review DLP alerts and Activity explorer for Copilot-location policy matches on long documents.
- Record support questions about summary accuracy and feed them into user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, including summaries, are available in Word on the device</strong><br><small>User</small><br><small class="controls__note">Turns off all Copilot features in Word, Excel, OneNote, Outlook and PowerPoint, not only long-document summaries. Also settable through Cloud Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy, usercontentdisabled = 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether files with chosen sensitivity labels are excluded from processing by Copilot, including Copilot in Word</strong><br><small>Tenant</small><br><small class="controls__note">The rule uses Content contains &gt; Sensitivity labels with Prevent Copilot and Cowork from processing content. Evaluated at file open in Word.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for long-document summaries or the summary at the top of the document</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no such setting at the time of writing (December 2026); use rows 1 and 2.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no setting that governs long-document summaries on their own at the time of writing (December 2026). The two documented controls act on Copilot in Word as a whole or on labelled content:

- The **Allow the use of connected experiences in Office that analyze content** policy can also be set through Cloud Policy, the page says. When it is turned off, Microsoft Copilot features are not available in Word, Excel, OneNote, Outlook and PowerPoint on Windows, Mac, iOS and Android. If the policy is not configured, these connected experiences are available.
- The DLP label exclusion applies to the users the policy is scoped to, based on the user who submits the prompt, not the owner of the file. It is evaluated when the file is opened, so a label applied mid-session is enforced the next time the file is opened. Identified items can still appear in citations.

## Open questions

- Is the long-document summary on by default for every Copilot in Word user, and can users or administrators turn off the summary at the top of the document without turning off Copilot in Word? Watch Message center and the Copilot release notes.
- Does the 1,500,000-word limit apply to Microsoft 365 Copilot (Basic) users as well as Premium add-on holders, and do fair use limits restrict it?
- Is the summary at the top of the document stored in the file, and is it shown to other people who open it?
- Will the capability reach Word for the web and Mac, given that the roadmap record lists Desktop only?

<!-- rationale
risk: Low. Copilot summarises a document the user already has open, and Microsoft documents that Copilot only surfaces data the user can access and that DLP label exclusions disable Copilot in Word for labelled files.
cost: Low. Copilot in Word is listed for Microsoft 365 Copilot (Basic) and (Premium) users; no separate charge or meter for longer summaries is published, so the known cost is communication and admin time.
impact: Medium. People who work with very long documents in Word desktop, such as legal, policy and engineering teams, notice; other users see no difference.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: Before rollout; controls[1].note; Cost and licensing / licensing: The recommended Copilot-location sensitivity-label DLP configuration is presented without a licensing prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: ... Content contains > Sensitivity labels | Fix: Add to controls[1].note and the Cost and licensing section: 'Configuring the sensitivity-label DLP exclusion in the Microsoft Copilot, Copilot Chat, and Copilot Cowork location requires the tenant to have an E5 licence.' Qualify the Before rollout DLP instruction with 'If your tenant has the required E5 licence'. Use the already cited Purview page as the source; do not imply this is the licence for the summary feature itself. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; Why it matters; Governance guidance: Before rollout / record: Copilot in Word can summarise documents up to about 1,500,000 words. | Found: Copilot in Word can summarize documents up to about 1,500,000 words or 3,000 pages. | Fix: Attribute the capability to the roadmap wherever it is presented as already available: use 'The roadmap plans Word desktop summaries of up to about 1,500,000 words or 3,000 pages, shown at the top of the document' in the summary, and replace 'Copilot can now summarise documents of up to about 3,000 pages' in Before rollout with 'the roadmap plans summaries of documents up to about 3,000 pages'.
- [supported, minor] What's changing / behaviour: The July 8, 2025 release notes describe an automatic summary generated in the Word window on document open. | Found: Automatic summary of documents on file-open in Word ... When users open a document, Copilot generates a summary in the Word window. | Fix: After this historical statement add: 'The current support page says automatic summaries only show as open with a Microsoft Copilot (work) licence and a document saved in OneDrive or SharePoint; for documents saved elsewhere, users see an option to open and generate a summary.' Cite https://support.microsoft.com/office/create-a-summary-of-your-document-with-copilot-in-word-79bb7a0a-3bf7-41fe-8c09-56f855b669bf. | Source: https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes
- [supported, minor] controls[0].note; Risk assessment; Governance guidance; Governance controls / applicability: Turning off content-analysis connected experiences removes Copilot features in Word, Excel, OneNote, Outlook and PowerPoint on Windows, Mac, iOS and Android. | Found: If you turn off connected experiences that analyze your content ... Microsoft Copilot features won't be available ... This applies to when you're running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: Add 'when running the most current version of those apps' to the Governance controls sentence listing Windows, Mac, iOS and Android. | Source: https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-privacy
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The listed Purview route through Data Loss Prevention, Policies, Create policy, Custom and Custom policy reaches the Microsoft Copilot, Copilot Chat, and Copilot Cowork location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Extend the route to 'Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content'. Retain the note that the condition and action are configured in a rule. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] controls[1].note; Why it matters; Risk assessment; Governance guidance; rationale: risk / applicability: Copilot-location DLP sensitivity-label exclusions disable Word skills for labelled open files and prevent their contents from being used in summaries. | Found: When a file is open in Word, Excel, or PowerPoint and has a sensitivity label for which DLP policy is configured to prevent processing by Microsoft 365 Copilot and Copilot Chat, the skills in these apps are disabled. | Fix: Qualify the statement that Word skills are disabled with: 'Certain experiences that do not reference file content or do not use large language models are not currently blocked in the user experience.' Retain the documented block on using labelled content in response summaries. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist instructs readers to review DLP alerts and Activity explorer, but the controls table has no corresponding monitoring row. | Found: Review DLP alerts and Activity explorer for Copilot-location policy matches on long documents. ... The controls table lists connected experiences, DLP label exclusion and a separate-summary switch, but no monitoring control. | Fix: Remove the After rollout bullet 'Review DLP alerts and Activity explorer for Copilot-location policy matches on long documents.' Do not add a control row.
-->
