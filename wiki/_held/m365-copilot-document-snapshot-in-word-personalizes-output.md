---
title: "Word on the web: Copilot's document snapshot personalised to each reader"
slug: "m365-copilot-document-snapshot-in-word-personalizes-output"
roadmapId: 497297
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to make the Copilot document snapshot in Word on the web highlight what matters to each user, based on their personal context. No admin switch for it is documented; prepare user communications."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Per the Microsoft Copilot overview, users without the add-on can use Copilot in Word (Microsoft 365 Copilot (Basic)), and add-on holders get the full experience (Premium). Which tier includes the personalised snapshot is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["word","m365-copilot","personalisation","dlp","sensitivity-labels","oversharing","licensing"]
sources:
  - title: "Microsoft 365 Roadmap item 497297"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497297"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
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
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office for the web applications"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls"
    kind: "learn"
  - title: "Enhanced personalization control overview"
    url: "https://learn.microsoft.com/graph/control-enhanced-personalization-privacy"
    kind: "learn"
  - title: "Whether Copilot processes files carrying chosen sensitivity labels, Copilot in Word included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot add-on licence (full Copilot in Word) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot add-on licence (full Copilot in Word) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-see-a-summary-from-copilot-of-the-latest-changes-and-comments-in-the-word-exc","m365-copilot-overview-of-recent-comments-and-changes-in-word","microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","m365-copilot-the-more-you-use-copilot-in-office-the-better-it-gets","licensing"]
controls:
  - governs: "Whether Copilot processes files carrying chosen sensitivity labels, Copilot in Word included"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Then add a rule: Content contains > Sensitivity labels, action Prevent Copilot and Cowork from processing content. Evaluated at file open in Word. Security & Compliance PowerShell."
  - governs: "Which users hold the Microsoft 365 Copilot add-on licence (full Copilot in Word)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Decides Premium versus Basic Copilot in Word. Which tier the personalised snapshot needs is not yet published."
  - governs: "Switch for the document snapshot or its personalisation on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026). Rows 1 and 2 act on Copilot in Word more broadly."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-06-30T23:00:15"
changes:
  - date: "2026-12-02"
    note: "New briefing: personalised Copilot document snapshot in Word on the web; in development, September CY2025 target now past."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 55 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 52
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "997bac6b4b4d5297aa8216a67eff6bab"
---

## What's changing

Microsoft plans to personalise the document snapshot that Copilot shows in Word on the web. The roadmap item states that the snapshot will surface the most important information for each user "based on their personal context", so two people opening the same document could see different highlights.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The surrounding feature is documented: Microsoft's July 8, 2025 release notes say that when users open a document, Copilot generates a summary in the Word window, which users can hide or follow up in the Copilot chat pane (Windows, Mac and Web). The May 13, 2025 notes add a choice of brief, standard or detailed summaries, and key statistics in an **Understanding** tab on the web. Microsoft has not said what "personal context" covers, or whether the snapshot can be switched back to an unpersonalised view.

Roadmap item 497297 is **In development**, with a target of September CY2025, now past, for General Availability on the Web in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Today the snapshot summarises the document. The roadmap describes a snapshot that also reflects who is reading it, which turns a document summary into a per-user view. Expect questions such as "why does my summary differ from yours?", and expect reviewers to rely on a summary tuned to them rather than on the whole document.

Microsoft has not stated whether personalisation is on by default when it arrives, and no source says how existing snapshots change. Microsoft's privacy page says Copilot combines content with the user's working context, such as recent emails, chats and meetings, and only surfaces organisational data the user can at least view. If the snapshot draws on that context, oversharing in SharePoint and OneDrive feeds it like any other Copilot feature.

## Risk assessment

**Data exposure**
- The roadmap does not say which data makes up "personal context". Microsoft's privacy page says Copilot only surfaces organisational data to which the user has at least view permissions, so the exposure is to content the reader can already open; tidy site permissions before relying on that.
- A Purview data loss prevention (DLP) policy for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location can stop Copilot processing files with chosen sensitivity labels (row 1). Microsoft's page says that when such a file is open in Word, the Copilot skills in the app are disabled, and the policy is evaluated at file open.

**Security & identity**
- No change described: the roadmap names no new sign-in, permission or identity. Microsoft says all Microsoft 365 Copilot prompts run in the security context of the user who initiates them.

**Autonomy & actions**
- No change: the roadmap describes information shown to the user, not edits to the document.

**Change & support**
- Per-user snapshots make it harder for help desks to reproduce a reported summary. Plan for that in support scripts.
- Microsoft Learn documents no admin setting for the snapshot or its personalisation at the time of writing (December 2026) (row 3), so communication is the main lever.

## Cost and licensing

**Licence.** The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says users who don't have the Microsoft 365 Copilot add-on licence can use Copilot in Word, Excel, PowerPoint and OneNote (Microsoft 365 Copilot (Basic)), and that add-on holders have the full experience of Copilot in those apps (Microsoft 365 Copilot (Premium)). Users with only Copilot Chat (Basic) don't have access to Copilot in Word. The same page says Microsoft 365 Copilot (Premium) uses organisational data via Microsoft Graph, which the Basic experiences can't use in Copilot Chat. Which tier includes the personalised snapshot is not yet published.

**Meter.** No meter is documented for this feature at the time of writing (December 2026). The overview says some features are subject to fair use limits.

**Indirect cost.** Admin time for a note to users and help desk guidance.

## Scope

- **Users:** users with Copilot in Word; the licence tier that includes personalisation is not yet published.
- **Platform:** Web, per the roadmap item.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap item.
- **Release phase:** General Availability; status In development, target September CY2025.
- **Prerequisites:** Not yet published beyond the Copilot licence tiers above.

## Governance guidance

### Before rollout
- Check which users hold the Microsoft 365 Copilot add-on licence (row 2), so the help desk knows who sees the Premium experience in Word.
- Review whether a Purview DLP policy for the Microsoft Copilot, Copilot Chat, and Copilot Cowork location covers the sensitivity labels on your most sensitive documents (row 1).
- Draft a short note for document owners and reviewers explaining that the Copilot snapshot may differ between readers.

### At rollout
- Watch Message center and the Microsoft 365 Copilot release notes for the item's default state and licence tier.
- Open a test document in Word on the web as two different users and compare the snapshots before briefing the help desk.

### After rollout
- Confirm that labelled files covered by the DLP policy show no Copilot snapshot when opened in Word on the web.
- Track help desk tickets about differing summaries and update the user note.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot processes files carrying chosen sensitivity labels, Copilot in Word included</strong><br><small>User</small><br><small class="controls__note">Then add a rule: Content contains &gt; Sensitivity labels, action Prevent Copilot and Cowork from processing content. Evaluated at file open in Word. Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot add-on licence (full Copilot in Word)</strong><br><small>User</small><br><small class="controls__note">Decides Premium versus Basic Copilot in Word. Which tier the personalised snapshot needs is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the document snapshot or its personalisation on its own</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026). Rows 1 and 2 act on Copilot in Word more broadly.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No control is documented for the document snapshot or its personalisation on its own (row 3); rows 1 and 2 act on Copilot in Word more broadly.

- **DLP (row 1)** can be created or edited by roles that include Purview Data Security AI Admin, Purview Compliance Administrator and Microsoft Entra AI Admin. Microsoft notes that items can still appear in citations, and that a label applied mid-session is enforced the next time the file is opened.
- **Office for the web privacy policy.** For Word in web browsers, Microsoft lists one privacy control, *Allow the use of additional optional connected experiences in Office*, set through Cloud Policy. The *connected experiences that analyze content* setting used for Word on Windows is not in the list for Office for the web.
- **Enhanced personalisation.** Microsoft's [enhanced personalization control](https://learn.microsoft.com/graph/control-enhanced-personalization-privacy) lists Copilot memory and personalised recommendations as the features it controls; Word's document snapshot is not among them.

## Open questions

- What does "personal context" draw on for the snapshot: the reader's mail, chats and meetings, their role, or Copilot memory? Watch the Microsoft 365 Copilot release notes.
- Is personalisation on by default when it arrives, and can users or admins turn it off?
- Does the personalised snapshot need the Microsoft 365 Copilot add-on licence, or does it reach Microsoft 365 Copilot (Basic) users too?
- Will the enhanced personalisation control come to cover the snapshot? Watch its Learn page.
- With the September CY2025 target past, when will Microsoft publish a new date or a Message center post?

<!-- rationale
risk: Low. The snapshot is shown only to the user who opens the document, and Microsoft Copilot surfaces only organisational data that user can already view; what 'personal context' draws on is not yet described.
cost: Low. Copilot in Word comes with Microsoft 365 Copilot (Basic) and, in full, with the Microsoft 365 Copilot add-on; no meter is documented for this feature. Which tier gets the personalised snapshot is not yet published.
impact: Medium. Copilot users who open documents in Word on the web would see a different snapshot from their colleagues for the same file, which changes how reviewers compare notes.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; controls[0].note; Governance guidance: Before rollout / applicability: The briefing presents sensitivity-label DLP protection for Copilot in Word without its tenant licensing qualification. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: Content contains > Sensitivity labels | Fix: Add 'Your tenant must have an E5 licence to configure this sensitivity-label DLP control.' to controls[0].note, its rendered table note and the DLP bullet under Governance controls, citing https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, blocker] Scope: Prerequisites / absence: Prerequisites have not been published beyond the Copilot licence tiers. | Found: For Copilot to work in Word for the web, Excel for the web, and PowerPoint for the web, third-party cookies must be enabled. | Fix: Replace the Scope bullet with 'Prerequisites specific to snapshot personalisation: Not yet published.' The existing broad absence incorrectly includes published product requirements; narrow it rather than implying those requirements are unknown. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: Copilot skills in Word are disabled when a file open in the app has a sensitivity label covered by a policy preventing processing. | Found: the skills in these apps are disabled. Certain experiences that don't reference file content or that aren't using any large language models aren't currently blocked on the user experience. | Fix: Append 'Certain experiences that do not reference file content or do not use large language models are not currently blocked.' to the sentence describing disabled skills, preserving the qualification on the cited DLP page. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] controls[0].ui / admin-path: The Purview route through Data Loss Prevention, Policies, Create policy, Custom, Custom policy and Locations reaches the Copilot policy location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The printed route is correct but stops at the location rather than the label-processing rule. Extend controls[0].ui.path and the rendered route to 'Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content', using 'rule' as the rule placeholder. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [unsupported, minor] rationale: risk / behaviour: The snapshot is shown only to the user who opens the document. | Found: Searched: Word Copilot summary visible only user opens document sharing personalized snapshot. Read roadmap, 2025 release notes, Word summary support and Copilot privacy. They describe a summary and source-access permissions, not an exclusive-visibility guarantee for this snapshot. | Fix: Replace the risk rationale with 'Low. Microsoft Copilot surfaces only organisational data the user can already view; what personal context draws on for this snapshot is not yet described.'
-->
