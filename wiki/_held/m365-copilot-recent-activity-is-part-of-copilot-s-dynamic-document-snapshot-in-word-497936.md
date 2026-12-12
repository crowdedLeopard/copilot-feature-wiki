---
title: "Word for the web: Copilot document summary gains an Activity tab for recent comments and changes"
slug: "m365-copilot-recent-activity-is-part-of-copilot-s-dynamic-document-snapshot-in-word-497936"
roadmapId: 497936
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans an Activity tab in the Copilot summary at the top of Word for the web documents, summarising recent comments and changes over 3 days, 1 week or 2 weeks. Still in development; no admin switch is documented."
status: "in-development"
releasePhase: ["Current Channel","General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's Copilot overview says users without the Microsoft 365 Copilot add-on licence can use Copilot in Word (Microsoft 365 Copilot (Basic)) and add-on holders get the full experience (Premium). Which tier includes the Activity tab is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["word","m365-copilot","comments","dlp","purview","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap item 497936"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497936"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-overview-of-recent-comments-and-changes-in-word","m365-copilot-see-a-summary-from-copilot-of-the-latest-changes-and-comments-in-the-word-exc","microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","sensitivity-labels","enterprise-data-protection"]
controls:
  - governs: "Whether Copilot, Copilot in Word included, may process files carrying chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "The rule uses Content contains > Sensitivity labels with the Prevent Copilot and Cowork from processing content action. Security & Compliance PowerShell. Updates can take up to four hours."
  - governs: "Switch for the Activity tab or the document summary on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Use row 1 to keep labelled content out of Copilot in Word."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-07-08T23:15:08"
changes:
  - date: "2026-12-02"
    note: "New briefing: planned Activity tab in the Copilot summary at the top of Word for the web documents, with the DLP label exclusion as today's control."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "a98ec76b5663fe60b310096d9f1f5e48"
---

## What's changing

Microsoft plans to add an **Activity** tab to the Copilot summary at the top of a Word document on the web. The roadmap item states: "Select the Activity tab within the Copilot summary at the top of a document for a summary of recent comments and changes. Choose a time window of 3 days, 1 week, or 2 weeks." Microsoft Learn does not describe this tab yet, so what follows about its behaviour is the roadmap's description.

The tab sits inside a surface Microsoft has already shipped. The 2025 Microsoft 365 Copilot release notes describe an automatic summary on file-open in Word: "When users open a document, Copilot generates a summary in the Word window. You can hide the summary or open the Copilot chat pane to ask specific questions about the document." The same notes describe a Discussion tab at the top of the document that summarises open comments in Word for the web. The roadmap does not say whether "changes" means tracked changes or version history, or whether resolved comments are included. Microsoft has not stated whether the Activity tab is shown by default.

Roadmap item 497936 covers **Web**, with status **In development** and a target of **August CY2025**, for Current Channel and General Availability, in the Worldwide (Standard Multi-Tenant) cloud. That target has passed while the item is still listed as in development. Microsoft lists the same feature for Mac (497940, target August CY2025) and Desktop (497941, target September CY2025). No Message center post was supplied for this item.

## Why it matters

This is a catch-up aid placed where users already look when a document opens. For a service owner, the effect is on expectations rather than on data or spend: comments and edits that colleagues made in a shared draft are condensed by Copilot into a short account for whoever opens the file, and that account can be wrong. Microsoft's privacy page says generative AI responses "aren't guaranteed to be 100% factual", so readers should treat an activity summary as a pointer back to the comments, not a record of who said what.

Microsoft has not stated what happens on arrival, nor which licence tier includes the tab. No setting specific to it is documented. The control that already governs what Copilot in Word may process is a Microsoft Purview data loss prevention (DLP) policy that excludes files with chosen sensitivity labels.

## Risk assessment

**Data exposure**
- The roadmap describes a summary of comments and changes in the document the user has open. Microsoft's DLP page says all Microsoft 365 Copilot prompts run in the security context of the user who initiates them.
- A DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location can stop Copilot in Word processing files with chosen sensitivity labels (row 1). In Word it is evaluated at file open, so a label applied mid-session takes effect the next time the file is opened.
- Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) are covered by Enterprise Data Protection when users sign in with Microsoft Entra accounts.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or identity.

**Autonomy & actions**
- No change: the roadmap describes a summary the user reads, not an edit to the document.

**Change & support**
- A summary that misattributes a comment or misses a change is the likely support case; Microsoft's privacy page says generative AI output is not guaranteed to be factual.
- Microsoft's overview says chat experiences in Microsoft 365 apps vary with tenant configuration and licence, so expect "I don't see it" tickets until Microsoft says which tier includes the tab.

## Cost and licensing

**Licence.** Microsoft publishes no licence specific to the Activity tab. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) sets out Copilot in Word in tiers: users without the Microsoft 365 Copilot add-on licence "can use Copilot in Word, Excel, PowerPoint, and OneNote" (Microsoft 365 Copilot (Basic)); add-on holders get "the full experience of Copilot in Word" (Premium); users with only Copilot Chat (Basic) do not have access to Copilot in Word. The page notes some features are subject to fair use limits. Which tier includes the Activity tab is not yet published.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Help desk time and a short note to users of Copilot in Word for the web. Configuring row 1 needs a DLP policy author in Microsoft Purview.

## Scope

- **Users:** people using Copilot in Word for the web; which Copilot tier is needed is not yet published.
- **Platform:** Web for this item. Mac is roadmap item 497940 and Desktop is 497941.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Release phase:** Current Channel and General Availability, per the record.
- **Roles:** per Microsoft's DLP page, accounts with roles such as Purview Compliance Administrator or Microsoft Entra AI Admin can create or edit a DLP policy for the Copilot location.
- **Time windows:** 3 days, 1 week or 2 weeks, per the roadmap.

## Governance guidance

### Before rollout
- Decide which sensitivity labels mark documents Copilot in Word should not summarise, and record them for the DLP policy in row 1.
- Brief help desk staff that the Activity tab is planned for Word for the web, with Mac and Desktop on separate roadmap items.
- Prepare a user note saying the activity summary is Copilot-generated and should be checked against the comments and changes themselves.

### At rollout
- Create or update the DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location in the Microsoft Purview portal with a sensitivity-label rule (row 1).
- Test with a labelled document after allowing for policy updates, which Microsoft says can take up to four hours to reach Copilot experiences.

### After rollout
- Watch the roadmap item and the Word release notes for a default state, a licence tier and any admin setting for the tab.
- Track help desk tickets about wrong or missing activity summaries and feed recurring cases back to Microsoft.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot, Copilot in Word included, may process files carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">The rule uses Content contains &gt; Sensitivity labels with the Prevent Copilot and Cowork from processing content action. Security &amp; Compliance PowerShell. Updates can take up to four hours.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the Activity tab or the document summary on its own</strong><br><small>Tenant</small><br><small class="controls__note">Use row 1 to keep labelled content out of Copilot in Word.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting that turns the Activity tab, or the summary at the top of a document, on or off on its own at the time of writing (December 2026). Row 1 works on content, not on the feature: it stops Copilot processing files with the chosen labels across Copilot experiences, Copilot in Word included, and leaves other documents in scope. The **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location is available only in the Custom policy template.

Microsoft's privacy page lists Word among the apps where turning off connected experiences that analyse content removes Copilot features, and says this applies on Windows, Mac, iOS or Android devices. It does not name Word for the web, which is this item's platform, so that control is not listed here.

## Open questions

- Will the Activity tab show by default when the Copilot summary opens, or only when a user selects it? Watch the roadmap item and Message center.
- Does the Activity tab need the Microsoft 365 Copilot add-on licence, or is it part of Microsoft 365 Copilot (Basic)? Watch the Microsoft Copilot overview page.
- Do "changes" mean tracked changes, version history, or both, and are resolved or deleted comments included?
- Will Microsoft add a setting for the document summary or its tabs, separate from DLP and sensitivity labels?
- With the August CY2025 target passed and the status still In development, when will the web release ship?

<!-- rationale
risk: Low. The roadmap describes a summary of comments and changes already in the document the user has open; it adds no new action, connection or identity.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on; which tier includes the Activity tab is not yet published, so the known cost is user communication.
impact: Medium. Users of Copilot in Word for the web who work on shared, commented documents will notice it; admins have nothing new to configure.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].governs/note; Why it matters; Risk assessment; Cost and licensing; Governance guidance / applicability: A sensitivity-label DLP policy on the Copilot location can stop Copilot in Word processing chosen labelled files, without a stated tenant licence prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: Content contains > Sensitivity labels, to prevent files and emails with selected sensitivity labels from being processed. | Fix: Append to controls[0].note and the Cost and licensing indirect-costs paragraph: 'Your tenant must have an E5 licence to configure this sensitivity-label DLP control.' Qualify the rollout instruction with 'If your tenant has an E5 licence'. Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. The control's applicability to Copilot in Word itself is supported. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: first table row; Governance guidance: At rollout / admin-path: The Purview route reaches the Copilot location through Data Loss Prevention, Policies, Create policy, Custom, Custom policy and Locations. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Keep the route. Append to controls[0].note: 'The UI route stops at location selection; configure a rule with Content contains > Sensitivity labels and the Prevent Copilot and Cowork from processing content action to block labelled content.' | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
