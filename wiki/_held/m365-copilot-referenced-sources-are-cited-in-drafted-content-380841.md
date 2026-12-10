---
title: "Word for Mac: Copilot cites referenced sources in the content it drafts"
slug: "m365-copilot-referenced-sources-are-cited-in-drafted-content-380841"
roadmapId: 380841
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Copilot in Word for Mac adds citations when it drafts from files, emails or meetings the user referenced. Rolling out; no citation-specific admin switch is documented, so the main task is telling Mac users to check citations."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Copilot in Word is available to Microsoft 365 Copilot (Basic) users without the add-on and, as the full experience, to holders of the Microsoft 365 Copilot add-on licence. Which level includes citations from referenced sources is not yet published."
audiences: ["m365-admin","compliance","change-adoption","end-user"]
tags: ["m365-copilot","word","macos","dlp","sensitivity-labels","cloud-policy","microsoft-365-apps"]
sources:
  - title: "Microsoft 365 Roadmap 380841"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=380841"
    kind: "roadmap"
  - title: "Craft content with Copilot in Microsoft Word"
    url: "https://learn.microsoft.com/training/modules/draft-impactful-documents-using-ai/2-get-started-word-copilot"
    kind: "learn"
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
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Which sensitivity-labelled files and emails Copilot may process (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
  - title: "Application card: Microsoft Copilot (for organizations)"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-application-card"
    kind: "learn"
videos: []
related: ["m365-copilot-referenced-sources-are-cited-in-drafted-content","m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-people-485729","microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","sensitivity-labels","cloud-policy"]
controls:
  - governs: "Which sensitivity-labelled files and emails Copilot may process"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Covers stored and open file items and emails sent on or after January 1, 2025; not calendar invites or files uploaded into prompts. Excluded items still appear in citations."
  - governs: "Whether Copilot features, citations included, are available in Word on Mac"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api:
      kind: "other"
      call: "Preference OfficeExperiencesAnalyzingContentPreference = FALSE (domain com.microsoft.office)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Turning it off removes all Copilot features in Excel, OneNote, Outlook, PowerPoint and Word, not citations alone. Office Apps Administrator is the recommended role for Cloud Policy."
  - governs: "Separate switch for citations in Copilot-drafted Word content"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2025-08-15T22:15:48"
changes:
  - date: "2026-12-06"
    note: "New briefing for the Mac roadmap item: citations in Copilot-drafted Word content, licence levels, and the DLP and Mac connected-experiences controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 63 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the Cloud Policy path for the connected-experiences control and its docs link, completed the Purview DLP path to its action, and removed the claim that citations reached Windows and the web before Mac."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-10"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "9c2c3e9de21f476bb2d7bd101891d478"
---

## What's changing

When a user of Word for Mac asks Copilot to draft content from sources they have referenced, Copilot puts citations into the text it generates, showing which information came from which source. This roadmap item covers the Mac platform. Microsoft lists the same feature under 380842 for Windows desktop and 380848 for the web.

Microsoft Learn describes the behaviour for Word in general rather than for Mac. Its training unit [Craft content with Copilot in Microsoft Word](https://learn.microsoft.com/training/modules/draft-impactful-documents-using-ai/2-get-started-word-copilot) says that when you draft using referenced content, Copilot automatically adds citations that indicate which sources informed the text, and that citations appear inline and link back to the original source. Users reference a source by typing / followed by the name of a file, email or meeting. The unit allows up to 20 items in a prompt, with Word, PowerPoint, PDF and TXT files stored in OneDrive or SharePoint that the user has permission to access. Microsoft's 2025 release notes list referencing chosen files, meetings or emails for Copilot to cite in Word for Mac and Windows (10 June 2025).

The roadmap item is Rolling out, General Availability, with a target of August CY2025, for Worldwide (Standard Multi-Tenant) on Mac. Microsoft's 2025 Microsoft 365 Copilot release notes record citations in drafted content for Word on the web (22 July 2025) and on Windows (23 December 2025); at the time of writing (December 2026) neither they nor the current release notes carry an entry for Mac.

## Why it matters

This changes what Copilot-drafted Word documents look like on Mac, not what Copilot can reach. Once the rollout reaches them, users who draft from referenced sources get text with citations without any admin action, and readers of those documents will take the citations as attribution. Generated citations can still be wrong or incomplete: Microsoft's release-note entry for the Windows version suggests reviewing them for completeness and accuracy and comparing the citation style with the formatting a user needs.

The administrator's interest is in what a citation can reveal. A Purview DLP rule that keeps sensitivity-labelled items out of Copilot processing stops Copilot using their content, but Microsoft says such items still appear in the citations of the response. Plan on that when deciding which labels to exclude.

## Risk assessment

**Data exposure**
- Citations point to the files, emails and meetings the user referenced; the training unit says referenced files must be in OneDrive or SharePoint and the user must have permission to access them.
- Purview's DLP page states that items excluded by a sensitivity-label rule still appear in the citations of the response while Copilot does not use their content. The rule covers stored and open file items and emails sent on or after January 1, 2025; calendar invites are not supported, and DLP can't scan files uploaded directly into prompts. A citation can therefore name an item whose content is blocked.
- Microsoft stores each Copilot interaction in apps such as Word, including the citations in the response, as the user's Copilot activity history.

**Security & identity**
- No change: Microsoft describes no new permission, role or identity for citations.

**Autonomy & actions**
- No change: citations are added to text the user asked Copilot to draft, and the user decides whether to keep it.

**Change & support**
- Expect questions from Mac users about citation format and accuracy as the rollout continues.

## Cost and licensing

**Licence.** The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says users without the Microsoft 365 Copilot add-on licence can use Copilot in Word (Microsoft 365 Copilot (Basic)), listing "Draft, rewrite, and summarize documents" among their Word features, and that add-on holders get the full experience of Copilot in Word. The same page says Basic users can't use organisational data through Microsoft Graph when interacting with Copilot Chat. Which of these levels includes citations from referenced sources is not yet published.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to brief Mac users on checking citations, and help-desk time for questions about citation style.

## Scope

- **Users:** Word for Mac users who draft with Copilot from referenced sources. The licence level that includes citations is not yet published (see Cost and licensing).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Mac. Windows desktop (380842) and web (380848) are separate roadmap items.
- **Prerequisites:** referenced files stored in OneDrive or SharePoint, with access for the user. Copilot features in Word on Mac depend on connected experiences that analyse content; if the OfficeExperiencesAnalyzingContentPreference preference is set to FALSE, Copilot features are not available.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy in the Microsoft 365 Apps admin center.

## Governance guidance

### Before rollout
- Tell Word for Mac users that Copilot drafts based on referenced sources now carry citations, and that they should check each citation against its source before sharing the document.
- Decide which sensitivity labels, if any, should keep items out of Copilot processing, bearing in mind that excluded items still appear in citations.
- Check whether your Mac configuration profiles or Cloud Policy set connected experiences that analyse content to off, which removes Copilot features from Word on Mac altogether.

### At rollout
- Create the DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location in the Microsoft Purview portal if you decided to exclude labelled items.
- Allow up to four hours for a DLP policy change to reach Copilot experiences before testing it in Word for Mac.
- Test in Word for Mac how a citation to an excluded item appears in a drafted document.

### After rollout
- Watch the Microsoft 365 Copilot release notes for the Mac entry and Message center for a setting specific to citations.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which sensitivity-labelled files and emails Copilot may process</strong><br><small>User</small><br><small class="controls__note">Covers stored and open file items and emails sent on or after January 1, 2025; not calendar invites or files uploaded into prompts. Excluded items still appear in citations.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork › rule › Content contains › Sensitivity labels › Prevent Copilot and Cowork from processing content <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features, citations included, are available in Word on Mac</strong><br><small>User</small><br><small class="controls__note">Turning it off removes all Copilot features in Excel, OneNote, Outlook, PowerPoint and Word, not citations alone. Office Apps Administrator is the recommended role for Cloud Policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference OfficeExperiencesAnalyzingContentPreference = FALSE (domain com.microsoft.office)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for citations in Copilot-drafted Word content</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns citations in drafted content on or off at the time of writing (December 2026). The connected-experiences preference removes all Copilot features from Excel, OneNote, Outlook, PowerPoint and Word, not citations alone. On Mac it can be enforced through a configuration profile or MDM server, after which users can't change it; Cloud Policy settings take precedence over preference settings. The DLP rule governs which labelled items Copilot may process, and Microsoft says those items still appear in citations; DLP policy updates can take up to four hours to reach Copilot experiences.

## Open questions

- Does citing referenced sources in Word for Mac need the Microsoft 365 Copilot add-on licence, or do Microsoft 365 Copilot (Basic) users get it too? Watch the Microsoft Copilot overview page.
- When will the Mac rollout complete? The release notes list the web and Windows versions but not Mac; watch the Microsoft 365 Copilot release notes.
- How do citations to items excluded by a DLP sensitivity-label rule appear in a drafted Word document, and are they visible to people the document is later shared with?
- Will Microsoft add a setting to turn citations off in drafted content? Watch Message center.

<!-- rationale
risk: Low. Citations point to sources the user chose to reference and already has permission to open; Microsoft describes no new data access, and Purview DLP and the connected-experiences preference still govern Copilot in Word.
cost: Low. Citations come with Copilot in Word, and Microsoft documents no separate licence or meter for them; the known cost is user guidance and support time. Which Copilot level includes them is not yet published.
impact: Medium. Word for Mac users who draft with Copilot from referenced sources see citations in the generated text; other users see no change.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: At rollout; controls[0].note; Cost and licensing / licensing: The page instructs administrators to create the sensitivity-label DLP policy if they decide to exclude labelled items, without qualifying that instruction by the required E5 license. | Found: Your tenant must have an E5 license to configure the following DLP controls ... **Content contains** > **Sensitivity labels**, to prevent files and emails with selected sensitivity labels from being processed. | Fix: Qualify the At rollout instruction as: "If your tenant has an E5 license, create the DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location in the Microsoft Purview portal if you decided to exclude labelled items." Add to controls[0].note and its rendered note: "Your tenant must have an E5 license to configure this sensitivity-label DLP control." The existing cited DLP page states this prerequisite. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; What's changing; Why it matters; Governance guidance / default: Citations are added automatically when drafting from referenced content, without a citation-specific administrator action. | Found: When you draft using referenced content, Copilot automatically adds citations that indicate which sources informed the text. | Fix: After the training-unit description, add: "Microsoft's 'Draft and add content with Copilot in Word' guidance describes asking Copilot to generate content with citations to referenced sources." Cite https://support.microsoft.com/office/draft-and-add-content-with-copilot-in-word-069c91f0-9e42-4c9a-bbce-fddf5d581541, whose Add citations bullet gives that wording. | Source: https://learn.microsoft.com/training/modules/draft-impactful-documents-using-ai/2-get-started-word-copilot
- [supported, minor] controls[1].ui; rendered controls table / admin-path: The Microsoft 365 Apps admin center Cloud Policy route reaches Allow the use of connected experiences in Office that analyze content. | Found: Under **Customization**, select **Policy Management**. ... On the **Policy configurations** page, select **Create**. ... On the **Choose the scope** page ... On the **Configure Settings** page, select the policies | Fix: In controls[1].ui.path and the rendered row, use: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content". The existing Mac privacy docs URL documents the final policy and links to the already-cited Cloud Policy overview that supplies the navigation. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
