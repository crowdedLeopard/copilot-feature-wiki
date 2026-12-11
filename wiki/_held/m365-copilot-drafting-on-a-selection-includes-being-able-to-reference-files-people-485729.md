---
title: "Word for Mac: reference files, people, emails and meetings when drafting on a selection with Copilot"
slug: "m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-people-485729"
roadmapId: 485729
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Microsoft plans to let Copilot in Word for Mac use referenced files, people, emails and meetings as context when drafting from selected text. No dedicated admin switch is documented; Copilot licences, Purview DLP and Mac privacy preferences reach it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's Copilot overview says Microsoft 365 Copilot (Basic) users can use Copilot in Word without the add-on, and that the Microsoft 365 Copilot (Premium) add-on grounds responses in emails, files and meetings. Which tier this option needs is not yet published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["m365-copilot","word","macos","dlp","sensitivity-labels","purview","licensing","oversharing","cloud-policy"]
sources:
  - title: "Microsoft 365 Roadmap item 485729"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485729"
    kind: "roadmap"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that brings grounding in emails, files and meetings (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that brings grounding in emails, files and meetings (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot processes files and emails carrying chosen sensitivity labels (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Whether Copilot processes files and emails carrying chosen sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
  - title: "Whether Copilot features are available in Word on Mac devices (connected experiences that analyse content) (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
videos: []
related: ["m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-emails-and-mee","sensitivity-labels","oversharing","licensing","m365-copilot-update-document-sections-from-new-sources"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot licence that brings grounding in emails, files and meetings"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least the License or User Administrator role. Which Copilot tier this option needs is not yet published."
  - governs: "Whether Copilot processes files and emails carrying chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Rule uses Content contains > Sensitivity labels. Microsoft lists Copilot in Word among the experiences covered; calendar invites aren't supported."
  - governs: "Whether Copilot features are available in Word on Mac devices (connected experiences that analyse content)"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api:
      kind: "other"
      call: "com.microsoft.office OfficeExperiencesAnalyzingContentPreference = FALSE (Boolean preference)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "FALSE makes Copilot features unavailable in Word, Excel, OneNote, Outlook and PowerPoint, not only this option. Cloud Policy recommends the Office Apps Administrator role."
  - governs: "Separate switch for referencing files, people, emails and meetings when drafting on a selection"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026); the licence, DLP and privacy preference rows reach it."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-04-05T00:30:52"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned referencing of files, people, emails and meetings when drafting on a selection in Word for Mac, with licence, DLP and Mac privacy-preference controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 57 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 56
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "8e7a0c1032a07c57959e9400a8454a88"
---

## What's changing

Microsoft plans to let users of Copilot in Word for Mac reference files, people, emails and meetings when they ask Copilot to draft from text they have selected. The roadmap item says this works "just like" drafting on a blank line, where users can already reference resources as context alongside their prompt.

Microsoft Learn does not describe referencing on a selection yet, so what follows about its behaviour is the roadmap's description. The neighbouring pieces are documented. Microsoft's 2025 release notes (June 10, 2025) list, for Mac and Windows, typing a forward slash (/) to pick as many as ten files, meetings or emails for Copilot to cite while drafting, "expanding to support up to 20", and, for Mac, prompting on a single sentence or item of a selection rather than the whole paragraph, table or list.

The roadmap record lists the item as **In development**, with a target of **July CY2025**, for General Availability on Mac in the Worldwide (Standard Multi-Tenant) cloud. That target has passed, and the record has not been modified since it was created on 5 April 2025. Microsoft lists the same feature for Desktop under roadmap item 485730 (target August CY2025); this page covers the Mac item. No Message center post for this item was supplied.

## Why it matters

The change makes it quicker to pull mail threads and meeting content into a document a user is rewriting. The result lands in a Word file whose sharing may be wider than the original mailbox. Microsoft's privacy page says Copilot only surfaces organisational data to which the user has at least view permissions, so expect the exposure to be content the user could already copy by hand, moved faster.

Microsoft has not stated what happens on arrival, and no source says existing behaviour changes for users who do not use the option. The decisions that matter are the ones already in place for Copilot in Word on Mac: who holds which Copilot licence, whether Purview DLP keeps labelled content out of Copilot, and whether the Mac privacy preference for connected experiences that analyse content leaves Copilot available at all.

## Risk assessment

**Data exposure**
- Referenced emails and meetings can be summarised into a Word document shared more widely than the source. A Purview DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with the **Content contains > Sensitivity labels** condition stops Copilot using labelled files and emails sent on or after January 1, 2025; Microsoft's page states that calendar invites aren't supported, and that labelled items still appear in citations.
- When a file open in Word carries a label that such a policy blocks, Microsoft's page says the Copilot skills in the app are disabled.

**Security & identity**
- No change documented: Microsoft's privacy page says Copilot only surfaces organisational data to which individual users have at least view permissions. Referencing **people** is in the roadmap text, but Microsoft has not described what Copilot reads about a referenced person.

**Autonomy & actions**
- No change described: the roadmap item describes drafting content in the open document, not actions taken elsewhere.

**Change & support**
- The roadmap lists Mac here and Desktop under item 485730, each with its own target. Expect questions where users on different platforms see the option at different times.

## Cost and licensing

**Licence.** Microsoft's Learn page *Microsoft Copilot overview* says Microsoft 365 Copilot (Basic) users don't have the add-on licence but can use Copilot in Word, and that Microsoft 365 Copilot (Premium), the add-on licence, includes grounding responses in organisational data such as emails, files and meetings. Which tier referencing on a selection needs is not yet published.

**Meter.** The same page ties usage-based billing to Copilot Cowork, Copilot Code and Autopilot; it documents no meter for Copilot in Word drafting at the time of writing (December 2026).

**Indirect costs.** Admin time for licence review, privacy-preference decisions for Mac devices and user guidance. For the licence that the Copilot DLP rule needs, Microsoft's DLP page points to the Microsoft 365 Enterprise plans and service descriptions.

## Scope

- **Users:** people who use Copilot in Word for Mac, under the licence terms above.
- **Platform and cloud:** Mac, Worldwide (Standard Multi-Tenant), as the roadmap record lists them. Desktop is a separate roadmap item (485730). No US Government cloud is listed on this item.
- **Roles:** licence assignment needs at least the License or User Administrator role; the Copilot DLP location can be edited by roles including Microsoft Entra AI Admin, Purview Data Security AI Admin and Purview Compliance Administrator; Cloud Policy recommends the Office Apps Administrator role.
- **Rollout:** In development, target July CY2025. Microsoft has not published rollout mechanics or a minimum Word for Mac version for this item.

## Governance guidance

### Before rollout
- Check which users hold the Microsoft 365 Copilot licence in the Microsoft 365 admin center, since the Premium tier is the one Microsoft documents as grounding in emails, files and meetings.
- Confirm that a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes your most sensitive labels, and note that calendar invites are outside it.
- Decide whether any Mac users should have Copilot in Word turned off through the OfficeExperiencesAnalyzingContentPreference preference or the matching Cloud Policy setting, knowing it also removes Copilot from Excel, OneNote, Outlook and PowerPoint.

### At rollout
- Tell Word for Mac users that content drawn from a referenced email or meeting takes on the sharing of the document it lands in, not of the original mailbox.
- Confirm on a test Mac that a file carrying a DLP-blocked label disables Copilot skills when opened in Word.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for the licence tier and any admin setting specific to this option.
- Review DLP alerts for the Copilot location to see whether labelled content is being referenced.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that brings grounding in emails, files and meetings</strong><br><small>User</small><br><small class="controls__note">Needs at least the License or User Administrator role. Which Copilot tier this option needs is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot processes files and emails carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Rule uses Content contains &gt; Sensitivity labels. Microsoft lists Copilot in Word among the experiences covered; calendar invites aren't supported.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features are available in Word on Mac devices (connected experiences that analyse content)</strong><br><small>User</small><br><small class="controls__note">FALSE makes Copilot features unavailable in Word, Excel, OneNote, Outlook and PowerPoint, not only this option. Cloud Policy recommends the Office Apps Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>com.microsoft.office OfficeExperiencesAnalyzingContentPreference = FALSE (Boolean preference)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for referencing files, people, emails and meetings when drafting on a selection</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026); the licence, DLP and privacy preference rows reach it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns referencing on a selection on or off by itself at the time of writing (December 2026); the rows above reach it only because they govern Copilot in Word as a whole. The Mac preference is CFPreferences-compatible and can be set with the defaults command, a configuration profile or an MDM server; when enforced, users can't change it. If it is not set, connected experiences that analyse content are available. Cloud Policy settings take precedence over preference settings and apply when the Office app is restarted. Licence assignment needs at least the License or User Administrator role.

## Open questions

- Which Copilot licence tier does referencing files, people, emails and meetings on a selection need in Word for Mac: does it work for Microsoft 365 Copilot (Basic) users? Watch the Microsoft 365 Copilot release notes.
- What does Copilot read about a referenced **person**, and is that covered by the Copilot DLP location? Watch the Learn DLP page and Message center.
- When will the Mac item ship, now that its July CY2025 target has passed and the record still reads In development? Watch the roadmap item and Message center.
- Will meeting references draw on calendar invites, which Microsoft's DLP page says the label rule does not support?

<!-- rationale
risk: Low. Microsoft says Copilot only surfaces organisational data the user can already view, and a Purview DLP rule can keep files and emails with chosen sensitivity labels out of Copilot in Word.
cost: Low. No meter is documented for Copilot in Word; the known cost is admin time and user guidance. Which Copilot licence tier this option needs is not yet published.
impact: Medium. People who draft with Copilot in Word for Mac get a new way to add context to a rewrite; nobody else sees a change.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].note; Risk assessment: Data exposure; Cost and licensing; Governance guidance: Before rollout / applicability: Administrators can configure the recommended sensitivity-label DLP exclusion for Copilot in Word, without the briefing stating an E5 prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: | Fix: Add to controls[1].note and the first DLP recommendation: "The tenant must have an E5 license to configure Content contains > Sensitivity labels for this location." Replace the last sentence of Indirect costs with: "Microsoft states that the tenant must have an E5 license to configure this sensitivity-label DLP control." Keep the existing DLP source link. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure; Governance guidance: At rollout / behaviour: Opening a file with a DLP-blocked sensitivity label in Word disables Copilot skills. | Found: the skills in these apps are disabled. Certain experiences that don't reference file content or that aren't using any large language models aren't currently blocked | Fix: After the disabled-skills sentence add: "Certain experiences that do not reference file content or use large language models are not currently blocked." Keep the At rollout test focused on drafting from the open file. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] Cost and licensing: Meter; rationale: cost / absence: No meter is documented for Copilot in Word drafting. | Found: Searched: Copilot Word drafting usage based billing meter references selection; Copilot Word models usage based billing drafting Copilot Credits. Read Copilot and billing overviews; no selection-drafting meter found, but billing lists metered Office models. | Fix: Narrow the Meter paragraph to: "The overview ties usage-based billing to Cowork, Code and Autopilot. Microsoft's billing overview also lists models with usage-based billing in Copilot Chat and Office; no meter specific to this selection-referencing option is published." Cite https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits. Change the rationale's first sentence to: "Low. No meter specific to this selection-referencing option is published; the known cost is admin time and user guidance."
- [supported, minor] controls[1].ui; Governance controls / admin-path: The printed Purview route reaches the Copilot DLP location, but stops before its sensitivity-label condition and processing restriction. | Found: Select the Custom template, then Custom policy. 4. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Use the complete route: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content". Retain the existing docs link. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] controls[2].ui; Governance controls / admin-path: The Cloud Policy route reaches the Mac connected-experiences setting, with the Policy configurations heading omitted. | Found: Under Customization, select Policy Management. 2. On the Policy configurations page, select Create. | Fix: Use "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content". Keep the existing Mac privacy docs link, which supplies the setting itself; the Cloud Policy overview is already cited. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] Governance controls / behaviour: Cloud Policy settings apply when the Office app is restarted. | Found: Policies from Cloud Policy are applied only when the Office app is restarted. | Fix: Add the qualification from the same paragraph: "Some policies related to privacy controls apply without restarting Office apps." | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
