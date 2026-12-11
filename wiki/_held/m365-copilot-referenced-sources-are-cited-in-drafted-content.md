---
title: "Word on Windows desktop: Copilot cites referenced sources in the content it drafts"
slug: "m365-copilot-referenced-sources-are-cited-in-drafted-content"
roadmapId: 380842
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Copilot in Word on Windows desktop adds citations when it drafts from files, emails or meetings the user referenced. Launched; no citation-specific admin switch is documented, so the main task is telling users to check citations."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "mixed"
  notes: "Copilot in Word is available to Microsoft 365 Copilot (Basic) users without the add-on, and in its full experience to holders of the Microsoft 365 Copilot add-on licence. Which level includes citations from referenced sources is not yet published."
audiences: ["m365-admin","compliance","change-adoption","end-user"]
tags: ["m365-copilot","word","dlp","sensitivity-labels","group-policy","microsoft-365-apps"]
sources:
  - title: "Microsoft 365 Roadmap item 380842"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=380842"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-licensing"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Craft content with Copilot in Microsoft Word"
    url: "https://learn.microsoft.com/training/modules/draft-impactful-documents-using-ai/2-get-started-word-copilot"
    kind: "learn"
  - title: "Which sensitivity-labelled files and emails Copilot may process (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-deep-citations-in-copilot","microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-emails-and-mee","sensitivity-labels","group-policy"]
controls:
  - governs: "Which sensitivity-labelled files and emails Copilot may process"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Content contains > Sensitivity labels condition. Covers supported file items and emails sent on or after January 1, 2025; not calendar invites or files uploaded into prompts. Excluded items still appear in citations."
  - governs: "Whether Copilot features, citations included, are available in Word on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry setting UserContentDisabled = 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Also settable through Cloud Policy. Turning it off removes all Copilot features in Excel, OneNote, Outlook, PowerPoint and Word, not citations alone."
  - governs: "Separate switch for citations in Copilot-drafted Word content"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-07-28T22:43:45"
changes:
  - date: "2026-12-03"
    note: "New briefing for the Windows desktop roadmap item: citations in Copilot-drafted Word content, licence tiers, and the DLP and connected-experiences controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: qualified the DLP sensitivity-label rule's coverage (emails from 1 January 2025, no calendar invites or uploaded files) and restated what Basic users can do with organisational content; cited the Word Copilot training unit."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "e95997ca192ab668115106649e15161b"
---

## What's changing

When a user asks Copilot in Word to draft content based on sources they have referenced, Copilot now puts citations into the text it generates, showing which parts came from which source. This roadmap item covers the Windows desktop version of Word.

Microsoft's 2025 Microsoft 365 Copilot release notes list the change for Word on Windows under 23 December 2025 and describe it this way: "Copilot in Word now automatically generates citations when incorporating external information into your drafts." The same notes describe the referencing it builds on: users type a forward slash (/) to pick files, meetings or emails for Copilot to cite, starting with up to ten references and expanding to twenty. Microsoft Learn also describes the referencing workflow and automatic inline citations in [Craft content with Copilot in Microsoft Word](https://learn.microsoft.com/training/modules/draft-impactful-documents-using-ai/2-get-started-word-copilot).

The roadmap item is Launched, General Availability, with a target of August CY2025, for Worldwide (Standard Multi-Tenant) and the Desktop platform. Microsoft lists the same feature under two other roadmap ids: 380841 for Mac and 380848 for Web, both shown as Rolling out.

## Why it matters

This changes what Copilot-drafted Word documents look like, not what Copilot can reach. Users who draft from referenced sources on Windows now get text with citations by default, and readers of those documents will take the citations as attribution. Generated citations can still be wrong or incomplete: Microsoft's own release notes suggest reviewing them for completeness and accuracy and comparing the citation style with the formatting a user needs.

The administrator's interest is in what a citation can reveal. A Purview DLP rule that keeps sensitivity-labelled items out of Copilot processing stops Copilot using their content, but Microsoft says such items still appear in the citations of the response. Coverage includes supported file items and emails sent on or after January 1, 2025. Calendar invites are not supported, and DLP does not scan files uploaded directly into prompts. Plan on that when deciding which labels to exclude.

## Risk assessment

**Data exposure**
- Citations point to the files, emails and meetings the user referenced; Microsoft describes no new data source for this feature.
- Purview's DLP page states that items excluded by a sensitivity-label rule "still appear in the citations of the response" while Copilot does not use their content. Coverage includes supported file items and emails sent on or after January 1, 2025. Calendar invites are not supported, and DLP does not scan files uploaded directly into prompts. A citation can therefore name an item whose content is blocked; confirm how this shows in a drafted Word document before relying on the rule to hide an item's existence.

**Security & identity**
- No change: Microsoft describes no new permission, role or identity for citations.

**Autonomy & actions**
- No change: citations are added to text the user asked Copilot to draft, and the user decides whether to keep it.

**Change & support**
- Expect questions about citation format and accuracy; Microsoft's release notes ask users to review generated citations and compare the style with their required formatting.

## Cost and licensing

**Licence.** The Microsoft Copilot overview on Microsoft Learn says users without the Microsoft 365 Copilot add-on licence "can use Copilot in Word" (Microsoft 365 Copilot (Basic)), with drafting listed among their in-app features, and that add-on holders get "the full experience of Copilot in Word". The same page says Basic users cannot use organisational data through Microsoft Graph when interacting with Copilot Chat; they can upload content with their prompt, work with open content in Teams and Outlook, or use a pay-as-you-go agent that has access to organisational data. Microsoft has not published which of these levels includes citations from referenced sources. The eligible base plans for the add-on are listed on the License options for Microsoft Copilot page.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to brief users on checking citations, and help-desk time for questions about citation style.

## Scope

- **Users:** Word users on Windows desktop who draft with Copilot from referenced sources. The licence tier that includes citations is not yet published (see Cost and licensing).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Desktop. Mac (380841) and Web (380848) are separate roadmap items.
- **Prerequisites:** Copilot features in Word on Windows depend on the *Allow the use of connected experiences in Office that analyze content* policy; if it is turned off, Copilot features are not available in Word.

## Governance guidance

### Before rollout
- Tell Word users on Windows that Copilot drafts based on referenced sources now carry citations, and that they should check each citation against its source before sharing the document.
- Decide which sensitivity labels, if any, should keep items out of Copilot processing, bearing in mind that excluded items still appear in citations.

### At rollout
- Create the DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location in the Microsoft Purview portal if you decided to exclude labelled items, and run it in simulation mode first.
- Allow up to four hours for a DLP policy change to reach Copilot experiences before testing it in Word.
- Test in Word on Windows how a citation to an excluded item appears in a drafted document.

### After rollout
- Keep the *Allow the use of connected experiences in Office that analyze content* policy enabled unless you mean to remove all Copilot features from Word and the other Office apps it covers.
- Watch the Microsoft 365 Copilot release notes and Message center for a setting specific to citations.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which sensitivity-labelled files and emails Copilot may process</strong><br><small>User</small><br><small class="controls__note">Content contains &gt; Sensitivity labels condition. Covers supported file items and emails sent on or after January 1, 2025; not calendar invites or files uploaded into prompts. Excluded items still appear in citations.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features, citations included, are available in Word on Windows</strong><br><small>User</small><br><small class="controls__note">Also settable through Cloud Policy. Turning it off removes all Copilot features in Excel, OneNote, Outlook, PowerPoint and Word, not citations alone.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry setting UserContentDisabled = 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for citations in Copilot-drafted Word content</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns citations in drafted content on or off at the time of writing (December 2026). The connected-experiences policy removes all Copilot features from Excel, OneNote, Outlook, PowerPoint and Word, not citations alone. The DLP rule governs which labelled items Copilot may process; Microsoft says those items still appear in citations. Coverage includes supported file items and emails sent on or after January 1, 2025. Calendar invites are not supported, and DLP does not scan files uploaded directly into prompts. DLP policy updates can take up to four hours to reach Copilot experiences.

## Open questions

- Does citing referenced sources in Word on Windows need the Microsoft 365 Copilot add-on licence, or do Microsoft 365 Copilot (Basic) users get it too? Watch the Microsoft Copilot overview page.
- How do citations to items excluded by a DLP sensitivity-label rule appear in a drafted Word document, and are they visible to people the document is later shared with?
- Will Microsoft add a setting to turn citations off in drafted content? Watch Message center and the Microsoft 365 Copilot release notes.

<!-- rationale
risk: Low. Citations point to sources the user already chose to reference; Microsoft describes no new data access, and Purview DLP and the connected-experiences policy still govern what Copilot in Word can process.
cost: Low. Microsoft publishes no separate licence or meter for citations; they come with Copilot in Word, and the cost the sources show is user guidance and support time. Which Copilot tier includes them is not yet published.
impact: Medium. Word users on Windows who draft with Copilot from referenced sources see citations in the generated text; other users see no change.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: At rollout; controls[0].note / licensing: Administrators are told to create the DLP policy if they decide to exclude labelled items, without the required E5 tenant-license qualification. | Found: Your tenant must have an E5 license to configure the following DLP controls for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** policy location: - **Content contains** > **Sensitivity labels**, to prevent files and emails with selected sensitivity labels from being processed. | Fix: Add 'Your tenant must have an E5 license to configure the Content contains > Sensitivity labels control for the Microsoft Copilot, Copilot Chat, and Copilot Cowork location.' to controls[0].note and qualify the At rollout instruction with that requirement. Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about#licensing. This qualifies the optional DLP control, not the citation feature's own entitlement. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Microsoft Purview route reaches the Copilot DLP policy location through Custom > Custom policy. | Found: Go to **Data Loss Prevention** > **Policies** and select **+ Create policy**. Select the **Custom** template, then **Custom policy**. On the **Locations** page, set the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location to on. | Fix: Extend the route, which stops before the label condition, to 'Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels'. The cited page documents adding a rule and this condition. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] Cost and licensing: Licence; sources: License options for Microsoft Copilot / licensing: The License options for Microsoft Copilot page lists eligible base plans for the add-on. | Found: The following plans are eligible prerequisite licenses for Microsoft Copilot. ### Commercial | License family | Eligible plans| | Fix: Remove the final sentence of the Licence paragraph about the eligible base-plan list and rename this source 'What you need to use Microsoft Copilot'. The search excerpt still lists plans, but fresh fetches of both licensing URLs show the renamed article without the list and state: 'You can also purchase Microsoft 365 Copilot without a qualifying Microsoft 365 subscription.' | Source: https://learn.microsoft.com/copilot/plan/copilot-license-options#microsoft-copilot-licenses
-->
