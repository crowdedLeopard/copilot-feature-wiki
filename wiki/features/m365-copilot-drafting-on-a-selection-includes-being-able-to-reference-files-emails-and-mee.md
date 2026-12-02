---
title: "Word for the web: reference files, emails and meetings when drafting on a selection with Copilot"
slug: "m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-emails-and-mee"
roadmapId: 483949
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Copilot in Word for the web is planned to let users add files, emails and meetings as context when drafting from selected text. No dedicated admin switch is documented; licence assignment and Purview DLP govern it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's support page says Copilot in Word needs an eligible Microsoft 365 subscription and/or a Microsoft 365 Copilot licence. The Copilot overview lists grounding in emails, files and meetings under Microsoft 365 Copilot (Premium). Which tier this option needs is not yet published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["m365-copilot","word","dlp","sensitivity-labels","purview","licensing","oversharing"]
sources:
  - title: "Microsoft 365 Roadmap item 483949"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=483949"
    kind: "roadmap"
  - title: "Draft and add content with Copilot in Word"
    url: "https://support.microsoft.com/office/draft-and-add-content-with-copilot-in-word-069c91f0-9e42-4c9a-bbce-fddf5d581541"
    kind: "docs"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes-archive"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Step 2: Protect sensitive info in grounding data"
    url: "https://learn.microsoft.com/purview/deploymentmodels/depmod-sc-agents-step2"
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
videos: []
related: ["sensitivity-labels","oversharing","licensing","m365-copilot-auto-update-document-sections-from-new-sources","m365-copilot-access-copilot-chat-in-your-m365-apps"]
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
    note: "Which Copilot tier this option needs is not yet published; the Copilot overview lists email, file and meeting grounding under Premium."
  - governs: "Whether Copilot processes files and emails carrying chosen sensitivity labels"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Rule uses Content contains > Sensitivity labels. Applies to Copilot in Word; calendar invites aren't supported. Included in Microsoft 365 E5/A5, not E3."
  - governs: "Separate switch for referencing files, emails and meetings when drafting on a selection"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026); licence assignment and DLP are the controls that reach it."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-04-18T22:15:14"
changes:
  - date: "2026-12-02"
    note: "New briefing: planned referencing of files, emails and meetings when drafting on a selection in Word for the web, with licence and DLP controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "d525861125077cb50fe942537449085f"
---

## What's changing

Microsoft plans to let users of Copilot in Word for the web add files, emails and meetings as context when they ask Copilot to draft from text they have selected. The roadmap item describes this as working "just like" drafting on a blank line, where users can already reference resources alongside their prompt.

Microsoft Learn does not describe drafting on a selection with references yet, so what follows about its behaviour is the roadmap's description. Microsoft's support page for drafting in Word describes the existing pattern: to use a specific source, the user types **/** and chooses the file, and Copilot uses work context such as files, emails and meetings based on the prompt and the user's permissions. Microsoft's release notes for September 2024 list referencing items such as files, emails and meetings when drafting with Copilot in Word for the web and iOS.

The roadmap record lists the item as **In development**, with a target of **May CY2025**, for General Availability on the Web platform in the Worldwide (Standard Multi-Tenant) cloud. That target has passed and the record has not been modified since it was created on 18 April 2025. No Message center post for this item was supplied.

## Why it matters

The change moves email and meeting content into documents more easily: a user rewriting a selected paragraph can pull in a mail thread or meeting and paste Copilot's result into a file that may be shared far more widely than the original mailbox. Microsoft's support page says Copilot draws on context based on the user's prompt and permissions, so expect the exposure to be content the user could copy by hand, moved faster and less deliberately.

Microsoft has not stated what happens on arrival, and no source says existing behaviour changes for anyone who does not use the option. The decisions that matter are the ones already in place for Copilot in Word: who holds which Copilot licence, and whether Purview DLP excludes labelled files and emails from Copilot processing.

## Risk assessment

**Data exposure**
- Referenced emails and meetings can be summarised into a Word document whose sharing differs from the source. The Purview DLP rule for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location can exclude labelled files and emails sent on or after 1 January 2025 from processing; Microsoft's page states that calendar invites aren't supported, so meeting invitations are outside that rule.
- Microsoft's support page says Copilot in Word respects and applies the proper sensitivity label to the document.

**Security & identity**
- No change documented: the support page says Copilot uses context based on the user's prompt and permissions.

**Autonomy & actions**
- No change: Copilot drafts content and the user decides whether to keep, revise or remove it.

**Change & support**
- Users may expect the same referencing on every platform. The roadmap item covers Web only, so expect questions where behaviour differs on Windows or Mac.

## Cost and licensing

**Licence.** Microsoft's support page *Draft and add content with Copilot in Word* says users need an eligible Microsoft 365 subscription and/or a Microsoft 365 Copilot licence, and that some experiences depend on licence, organisation settings and platform. The *Microsoft Copilot overview* on Learn says Microsoft 365 Copilot (Basic) users can use Copilot in Word but can't use organisational data via Microsoft Graph when interacting with Copilot Chat, while Microsoft 365 Copilot (Premium), the add-on licence, grounds responses in emails, files and meetings. Which of these tiers the selection-based referencing needs is not yet published.

**Meter.** No meter is documented for this option at the time of writing (December 2026).

**Indirect costs.** The DLP rule that excludes labelled files and emails from Copilot processing is listed in the Microsoft Purview service description as included in Microsoft 365 E5/A5 and Office 365 E5/A5 (among others) and not included in Microsoft 365 E3 or Business plans. Admin time goes on licence review and user guidance.

## Scope

- **Users:** people who use Copilot in Word for the web, subject to the licence tier question above.
- **Platforms:** Web, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Release phase:** General Availability, targeted for May CY2025; status In development.
- **Prerequisites:** the Microsoft Copilot requirements page says some Copilot features need the user to have a OneDrive account, and mailbox-grounded experiences need an Exchange Online mailbox.

## Governance guidance

### Before rollout
- Confirm which users hold the Microsoft 365 Copilot licence in the Microsoft 365 admin center, since the Copilot overview ties grounding in emails, files and meetings to that tier.
- Decide with the compliance team which sensitivity labels should be excluded from Copilot processing, and build a DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location in the Microsoft Purview portal.
- Run the DLP policy in simulation mode first to see which files would be restricted.

### At rollout
- Tell Word for the web users that a source added with **/** feeds into the redraft of a selection, and that the result keeps the document's sharing, not the source's.
- Remind users that meeting invitations are not covered by label-based DLP for Copilot, so sensitive meeting content needs care when referenced.

### After rollout
- Check the Microsoft 365 Copilot licence assignments again if users report the option missing in Word for the web.
- Review whether labelled content is being excluded as intended once the DLP policy is turned on, and adjust the label list.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that brings grounding in emails, files and meetings</strong><br><small>User</small><br><small class="controls__note">Which Copilot tier this option needs is not yet published; the Copilot overview lists email, file and meeting grounding under Premium.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot processes files and emails carrying chosen sensitivity labels</strong><br><small>User</small><br><small class="controls__note">Rule uses Content contains &gt; Sensitivity labels. Applies to Copilot in Word; calendar invites aren't supported. Included in Microsoft 365 E5/A5, not E3.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for referencing files, emails and meetings when drafting on a selection</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026); licence assignment and DLP are the controls that reach it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns referencing on or off for drafting on a selection specifically at the time of writing (December 2026); the controls that reach it are broader. The DLP policy is evaluated in Word, Excel and PowerPoint at file open, so a label applied mid-session is enforced the next time the file is opened, and excluded items still appear in citations while their content is not used. Microsoft's privacy page says turning off connected experiences that analyse content makes Copilot features unavailable in Word on Windows, Mac, iOS or Android devices; the roadmap lists this item for Web.

## Open questions

- Does referencing emails and meetings when drafting on a selection need the Microsoft 365 Copilot (Premium) licence, or is it available to Microsoft 365 Copilot (Basic) users? Watch the Copilot overview on Learn.
- Has the feature shipped in Word for the web, given the May CY2025 target has passed and the record still says In development? Watch the roadmap item and the Microsoft 365 Copilot release notes.
- How many references can a user add to a selection-based prompt, and is it the same limit as drafting on a blank line?
- Will Microsoft add DLP coverage for calendar items, so referenced meetings can be excluded by label?

<!-- rationale
risk: Low. The roadmap item extends source referencing that already exists when drafting on a blank line, and Purview DLP rules that exclude labelled files and emails apply to Copilot in Word.
cost: Low. The cost the sources show is admin and user-communication time. A licence tier specific to this option is not yet published; grounding in emails, files and meetings is listed under the Microsoft 365 Copilot (Premium) add-on.
impact: Medium. People who draft with Copilot in Word for the web notice it, and only when they choose to add a source to a selection-based prompt.
-->

<!-- verifier-findings (2026-12-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance guidance: At rollout / behaviour: Typing / to add a source is the documented workflow for feeding references into a redraft of selected text in Word for the web. | Found: Searched: Word selection references / Copilot draft; Copilot Word selection reference files. Read Word drafting support and Learn release-note excerpts. They document / for drafting generally, not its use in this selection-specific workflow. | Fix: Replace 'Tell Word for the web users that a source added with **/** feeds into the redraft of a selection' with 'Tell Word for the web users that the roadmap plans to let references provide context alongside selected text'. Keep the existing slash instructions in What's changing explicitly scoped to the existing drafting pattern.
- [unsupported, major] Governance guidance: At rollout / behaviour: The result keeps the document's sharing, not the source's. | Found: Searched: Copilot Word referenced source content generated document sharing permissions sensitivity label inherit. Opened Word drafting support, Copilot data-protection architecture and Purview ai-m365-copilot. None states this selection-specific sharing behavior. | Fix: Remove 'and that the result keeps the document's sharing, not the source's'. Replace that clause with a separate advice sentence: 'Review the resulting document's sharing and sensitivity label before sharing Copilot-generated content.' The sources describe label inheritance, not this selection-specific sharing guarantee.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The printed Purview path reaches the Copilot policy location through Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The path correctly reaches the policy location but not the label-blocking rule. Keep the path and add to the note: 'This path selects the policy location; configure a rule with Content contains > Sensitivity labels and the Prevent Copilot and Cowork from processing content action.' These condition and action labels are documented at https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
