---
title: "Word for the web: Copilot cites referenced sources in the content it drafts"
slug: "m365-copilot-referenced-sources-are-cited-in-drafted-content-380848"
roadmapId: 380848
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Copilot in Word for the web adds citations when it drafts from files, emails or meetings a user referenced. Microsoft documents no citation-specific admin switch; tell users to check citations before sharing drafts."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included in the full Copilot in Word experience with Microsoft 365 Copilot (Premium), according to the Microsoft Copilot overview. Microsoft has not explicitly stated whether Basic users receive citations from referenced sources."
audiences: ["m365-admin","compliance","change-adoption","end-user"]
tags: ["m365-copilot","word","dlp","sensitivity-labels","purview","knowledge-grounding"]
sources:
  - title: "Microsoft 365 Roadmap item 380848"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=380848"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Craft content with Copilot in Microsoft Word"
    url: "https://learn.microsoft.com/training/modules/draft-impactful-documents-using-ai/2-get-started-word-copilot"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office for the web applications"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls"
    kind: "learn"
  - title: "Which sensitivity-labelled files and emails Copilot may process (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-referenced-sources-are-cited-in-drafted-content","m365-copilot-deep-citations-in-copilot","microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-emails-and-mee","sensitivity-labels"]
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
    note: "Covers file items and emails sent on or after January 1, 2025; not calendar invites or files uploaded into prompts. Excluded items still appear in citations."
  - governs: "Separate switch for citations in Copilot-drafted Word content"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2025-07-24T23:15:15"
changes:
  - date: "2026-12-06"
    note: "New briefing for the Web roadmap item: citations in Copilot-drafted Word content, licence tiers, the Purview DLP control and the web privacy-control position."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected licensing: the full Copilot in Word experience is included with Microsoft 365 Copilot (Premium), and whether Basic users get citations is unstated; action set to prepare, DLP path completed and external-email condition marked preview."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-10"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "c4ff98068242b7a54c4920e6ce9c98df"
---

## What's changing

When a user asks Copilot in Word to draft content from sources they have referenced, Copilot puts citations into the text it generates, showing which parts came from which source. This roadmap item covers Word for the web.

Microsoft's [2025 Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes) list **Include citations in drafted content** for Web among the updates released between July 8, 2025, and July 22, 2025, describing Copilot's ability "to automatically include citations when drafting content from referenced sources". Microsoft's Word training unit, [Craft content with Copilot in Microsoft Word](https://learn.microsoft.com/training/modules/draft-impactful-documents-using-ai/2-get-started-word-copilot), says that when users draft from referenced content, Copilot automatically adds citations that appear inline and link back to the original source. Users reference files, emails or meetings by typing **/** in the prompt, up to 20 items; files must be in OneDrive or SharePoint and the user must have permission to open them.

The roadmap item is Rolling out, General Availability, with a target of July CY2025, for Worldwide (Standard Multi-Tenant) and the Web platform. The release notes list the Web feature as released in July 2025, so the record and Learn differ on status. Microsoft lists the same feature under two other roadmap ids: 380841 for Mac (Rolling out) and 380842 for Windows desktop (Launched).

## Why it matters

This changes what Copilot-drafted documents look like, not what Copilot can reach. Users who draft from referenced sources in Word for the web get text with inline citations automatically, and people who read those documents will take the citations as attribution. Generated text can still be wrong: Microsoft's release notes for the desktop version suggest reviewing generated citations for completeness and accuracy, and the Copilot privacy page says AI responses aren't guaranteed to be 100% factual.

The administrator's interest is in what a citation can reveal. A Purview DLP rule that keeps sensitivity-labelled items out of Copilot processing stops Copilot using their content, but Microsoft says those items still appear in the citations of the response. Plan for that when deciding which labels to exclude, and test how such a citation looks in a drafted Word document.

## Risk assessment

**Data exposure**
- Citations point to the files, emails and meetings the user referenced, which must be items the user already has permission to open; Microsoft describes no new data source for this feature.
- Purview's DLP page states that items excluded by a sensitivity-label rule "still appear in the citations of the response" while Copilot does not use their content. Coverage is file items and emails sent on or after January 1, 2025; calendar invites aren't supported, and DLP can't scan files uploaded directly into prompts.
- A separate DLP condition, **Email is received from > External users** (preview), excludes external emails from grounding, summarisation and citation.

**Security & identity**
- No change: Microsoft describes no new permission, role or identity for citations.

**Autonomy & actions**
- No change: citations are added to text the user asked Copilot to draft, and the user decides whether to keep it.

**Change & support**
- Expect questions about citation format and accuracy, and about why a cited item's content was not used where a DLP rule excludes it.

## Cost and licensing

**Licence.** The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says users without the Microsoft 365 Copilot add-on licence "can use Copilot in Word" (Microsoft 365 Copilot (Basic)), with "Draft, rewrite, and summarize documents" listed for Word, and that add-on holders get "the full experience of Copilot in Word". Grounding responses in organisational data such as emails, files and meetings is listed under the add-on (Premium) experience. The full Copilot in Word experience is included with Microsoft 365 Copilot (Premium). Microsoft has not explicitly stated whether Microsoft 365 Copilot (Basic) includes citations from referenced sources.

**Meter.** The overview notes that some Copilot features are subject to fair use limits. No meter is published for drafting with citations in Word at the time of writing (December 2026).

**Indirect costs.** Admin time to brief users on checking citations, and help-desk time for questions about citation style.

## Scope

- **Users:** Word for the web users who draft with Copilot from referenced sources. Microsoft has not explicitly stated whether Microsoft 365 Copilot (Basic) users get citations (see Cost and licensing).
- **Sources:** files (Word, PowerPoint, PDF and TXT in OneDrive or SharePoint), emails and meetings, up to 20 per prompt, per Microsoft's Word training unit.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Web. Mac (380841) and Windows desktop (380842) are separate roadmap items.
- **Rollout:** Microsoft's release notes say Copilot features roll out gradually to a subset of users within a tenant before expanding across the organisation.

## Governance guidance

### Before rollout
- Tell Word for the web users that Copilot drafts based on referenced sources carry inline citations, and that they should check each citation against its source before sharing the document.
- Decide which sensitivity labels, if any, should keep items out of Copilot processing, bearing in mind that excluded items still appear in citations.

### At rollout
- Create the DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location in the Microsoft Purview portal if you decided to exclude labelled items.
- Allow up to four hours for a DLP policy change to reach Copilot experiences before testing it in Word for the web.
- Test in Word for the web how a citation to an excluded item appears in a drafted document.

### After rollout
- Watch the Microsoft 365 Copilot release notes and Message center for a setting specific to citations.
- Revisit the DLP rule's labels when users report cited items whose content Copilot did not use.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which sensitivity-labelled files and emails Copilot may process</strong><br><small>User</small><br><small class="controls__note">Covers file items and emails sent on or after January 1, 2025; not calendar invites or files uploaded into prompts. Excluded items still appear in citations.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork › rule › Content contains › Sensitivity labels › Prevent Copilot and Cowork from processing content <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for citations in Copilot-drafted Word content</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns citations in drafted content on or off at the time of writing (December 2026). The DLP rule governs which labelled items Copilot may process; Microsoft says those items still appear in citations. DLP scoping is based on the user who submits the prompt, not the owner of the cited file or email, and policy updates can take up to four hours to reach Copilot experiences.

The privacy control that removes Copilot features from Word when connected experiences that analyse content are turned off is documented for Windows, Mac, iOS and Android. For Office apps in web browsers, Microsoft lists only the *Allow the use of additional optional connected experiences in Office* privacy control, set through Cloud Policy.

## Open questions

- Do Microsoft 365 Copilot (Basic) users get citations from referenced sources in Word for the web? Watch the Microsoft Copilot overview page.
- How do citations to items excluded by a DLP sensitivity-label rule appear in a drafted Word document, and are they visible to people the document is later shared with?
- Does the optional connected experiences policy for Office for the web affect drafting with citations in Word for the web?
- Will Microsoft add a setting to turn citations off in drafted content? Watch Message center and the Microsoft 365 Copilot release notes.

<!-- rationale
risk: Low. Citations point to sources the user chose to reference; Microsoft describes no new data access, and Purview DLP still decides which labelled items Copilot may use, though such items can still appear in citations.
cost: Low. Microsoft publishes no separate licence or meter for citations; they come with Copilot in Word, and the known cost is user guidance and support time. Microsoft has not explicitly stated whether Microsoft 365 Copilot (Basic) includes them.
impact: Medium. Word for the web users who draft with Copilot from referenced sources see citations in the generated text; other users see no change.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: At rollout; controls[0].note; Cost and licensing / licensing: Administrators are told to create the sensitivity-label Copilot DLP policy if they choose to exclude labelled items, without stating its E5 tenant-licence prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: Content contains > Sensitivity labels | Fix: Qualify the At rollout instruction with 'Your tenant must have an E5 licence to configure the Content contains > Sensitivity labels DLP control.' Add that same prerequisite to controls[0].note and its rendered note, and to Cost and licensing. Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about#licensing. Keep the citation feature's own included licensing model unchanged. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
