---
title: "Word desktop: reference files, people, emails and meetings when drafting on a selection with Copilot"
slug: "m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-people-emails"
roadmapId: 485730
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Microsoft plans to let Copilot in Word on desktop use referenced files, people, emails and meetings as context when drafting from selected text. No dedicated admin switch is documented; Copilot licences, Purview DLP and Office privacy policy reach it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's support page says Copilot in Word needs an eligible Microsoft 365 subscription and/or a Microsoft 365 Copilot licence. The Copilot overview places grounding in emails, files and meetings with the Microsoft 365 Copilot (Premium) add-on. Which tier this option needs is not yet published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["m365-copilot","word","dlp","sensitivity-labels","purview","licensing","oversharing","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap 485730"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485730"
    kind: "roadmap"
  - title: "Draft and add content with Copilot in Word"
    url: "https://support.microsoft.com/office/draft-and-add-content-with-copilot-in-word-069c91f0-9e42-4c9a-bbce-fddf5d581541"
    kind: "docs"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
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
  - title: "Whether Copilot features are available in Word on devices (Group Policy Management)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
videos: []
related: ["m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-emails-and-mee","sensitivity-labels","oversharing","licensing","group-policy"]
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
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Rule uses Content contains > Sensitivity labels. Available for Copilot in Word; calendar invites aren't supported."
  - governs: "Whether Copilot features are available in Word on devices"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy \"usercontentdisabled\"=dword:00000002"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Disabling it makes Microsoft Copilot features unavailable in Word, Excel, OneNote, Outlook and PowerPoint, not only this option. Registry values: 1=Enabled, 2=Disabled."
  - governs: "Separate switch for referencing files, people, emails and meetings when drafting on a selection"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026); the licence, DLP and privacy policy rows reach it."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-04-05T00:30:52"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned referencing of files, people, emails and meetings when drafting on a selection in Word on desktop, with licence, DLP and privacy-policy controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the meter statement: no meter specific to referencing on a selection is documented, and Microsoft lists models with usage-based billing in Copilot Chat and Office among services billed in Copilot Credits."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 62 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 60
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "ce648e577b0adef8141686df924a3f02"
---

## What's changing

Microsoft plans to let users of Copilot in Word on desktop reference files, people, emails and meetings when they ask Copilot to draft from text they have selected. The roadmap item says this works "just like" drafting on a blank line, where users can already add resources as context alongside their prompt.

Microsoft Learn does not describe referencing on a selection yet, so what follows about its behaviour is the roadmap's description. The existing pieces are documented. Microsoft's support page for drafting in Word says that to use a specific source the user types **/** and chooses the file, and that Copilot may use context such as files, emails and meetings based on the prompt and the user's permissions. Microsoft's 2025 release notes list, for Mac and Windows, picking as many as ten files, meetings or emails with a forward slash while drafting, and, for Windows, drafting based only on the sentence or list item the user highlights.

The roadmap record lists the item as **In development**, with a target of **August CY2025**, for General Availability on the Desktop platform in the Worldwide (Standard Multi-Tenant) cloud. That target has passed, and the record has not been modified since it was created on 5 April 2025. Microsoft lists the same feature for Mac under roadmap item 485729 (target July CY2025); this page covers the Desktop item. No Message center post for this item was supplied.

## Why it matters

The change makes it quicker to pull mail threads and meeting content into a document. A user rewriting a selected paragraph can draw on an email or meeting, and the result lands in a Word file whose sharing may be far wider than the original mailbox. Microsoft's privacy page says Copilot only surfaces organisational data to which the user has at least view permissions, so expect the exposure to be content the user could already copy by hand, moved faster and with less thought.

Microsoft has not stated what happens on arrival, and no source says existing behaviour changes for users who do not use the option. The decisions that matter are those already in place for Copilot in Word on desktop: who holds which Copilot licence, whether Purview DLP keeps labelled content out of Copilot, and whether Office privacy policy leaves Copilot available at all.

## Risk assessment

**Data exposure**
- Referenced emails and meetings can be summarised into a Word document shared more widely than the source. A Purview DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location can exclude files and emails (sent on or after January 1, 2025) carrying chosen sensitivity labels; Microsoft's page states that calendar invites aren't supported.
- When a file open in Word carries a label that such a policy blocks, Microsoft's page says the Copilot skills in the app are disabled.

**Security & identity**
- No change documented: Microsoft's privacy page says Copilot only surfaces organisational data to which individual users have at least view permissions. Referencing **people** is in the roadmap text, but Microsoft has not described what Copilot reads about a referenced person.

**Autonomy & actions**
- No change: Copilot drafts content, and Microsoft's support page says the user decides whether to keep, revise or remove it.

**Change & support**
- The roadmap lists Desktop here and Mac under item 485729, each with its own target. Expect questions where users on different platforms see the option at different times.

## Cost and licensing

**Licence.** Microsoft's support page *Draft and add content with Copilot in Word* says users need an eligible Microsoft 365 subscription and/or a Microsoft 365 Copilot licence. The Learn page *Microsoft Copilot overview* says Microsoft 365 Copilot (Basic) users don't have the add-on licence but can use Copilot in Word, and that Microsoft 365 Copilot (Premium), the add-on licence, grounds responses in organisational data such as emails, files and meetings. Which tier referencing on a selection needs is not yet published.

**Meter.** The Copilot overview ties usage-based billing to Copilot Cowork, Copilot Code and Autopilot. No meter specific to referencing on a selection is documented at the time of writing (December 2026); Microsoft does [list models with usage-based billing in Copilot Chat and Office](https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits) among the services billed in Copilot Credits.

**Indirect costs.** Admin time for licence review and user guidance. For the licence that the Copilot DLP rule needs, Microsoft's DLP page points to the Microsoft 365 service descriptions.

## Scope

- **Users:** people who use Copilot in Word on desktop, under the licence terms above.
- **Platform and cloud:** Desktop, Worldwide (Standard Multi-Tenant), as the roadmap record lists them. Mac is a separate roadmap item (485729). No US Government cloud is listed on this item.
- **Roles:** licence assignment needs at least the License or User Administrator role; the Copilot DLP location can be edited by roles including Microsoft Entra AI Admin, Purview Data Security AI Admin and Purview Compliance Administrator.
- **Rollout:** In development, target August CY2025. Microsoft has not published rollout mechanics or a release channel for this item.

## Governance guidance

### Before rollout
- Check which users hold the Microsoft 365 Copilot licence in the Microsoft 365 admin center, since the Premium tier is the one Microsoft documents as grounding in emails, files and meetings.
- Confirm that a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes your most sensitive labels, and note that calendar invites are outside it.
- Decide whether any user groups should have Copilot in desktop Word turned off through the Allow the use of connected experiences in Office that analyze content policy.

### At rollout
- Tell Word users that content drawn from a referenced email or meeting keeps the reach of the document it is pasted into, not of the original mailbox.
- Confirm on a test device that a file carrying a DLP-blocked label disables Copilot skills when opened in Word.

### After rollout
- Watch Message center and the Word support page for the licence tier and any admin setting specific to this option.
- Review DLP alerts for the Copilot location to see whether labelled content is being referenced.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that brings grounding in emails, files and meetings</strong><br><small>User</small><br><small class="controls__note">Needs at least the License or User Administrator role. Which Copilot tier this option needs is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot processes files and emails carrying chosen sensitivity labels</strong><br><small>User</small><br><small class="controls__note">Rule uses Content contains &gt; Sensitivity labels. Available for Copilot in Word; calendar invites aren't supported.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features are available in Word on devices</strong><br><small>User</small><br><small class="controls__note">Disabling it makes Microsoft Copilot features unavailable in Word, Excel, OneNote, Outlook and PowerPoint, not only this option. Registry values: 1=Enabled, 2=Disabled.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy &quot;usercontentdisabled&quot;=dword:00000002</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for referencing files, people, emails and meetings when drafting on a selection</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026); the licence, DLP and privacy policy rows reach it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns referencing on a selection on or off by itself at the time of writing (December 2026); the rows above reach it only because they govern Copilot in Word as a whole. The Group Policy setting switches off Copilot features in Word, not just this option, and Microsoft's page says the same settings can be applied with Cloud Policy. The DLP rule is evaluated when a file is opened, so a label applied mid-session takes effect at the next open. Licence assignment needs at least the License or User Administrator role.

## Open questions

- Which Copilot licence tier does referencing files, people, emails and meetings on a selection need: does it work for Microsoft 365 Copilot (Basic) users? Watch the Word support page.
- What does Copilot read about a referenced **person**, and is that covered by the Copilot DLP location? Watch the Learn DLP page and Message center.
- When will the Desktop item ship, now that its August CY2025 target has passed and the record still reads In development? Watch the roadmap item and Message center.
- Will meeting references draw on calendar invites, which Microsoft's DLP page says the label rule does not support?

<!-- rationale
risk: Low. Copilot only surfaces organisational data the user can already view, and a Purview DLP rule can keep labelled files and emails out of Copilot processing in Word.
cost: Low. No meter specific to referencing on a selection is documented; the cost is admin time and user guidance. Which Copilot licence tier this option needs is not yet published.
impact: Medium. Users who draft with Copilot in Word on desktop notice a new way to add context; nobody else sees a change.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Indirect costs; controls[1].note; Governance guidance: Before rollout / licensing: The recommended sensitivity-label DLP control is presented with its licensing left to a service-descriptions pointer, omitting a tenant E5 prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: - Content contains > Sensitivity labels | Fix: Replace 'For the licence that the Copilot DLP rule needs, Microsoft's DLP page points to the Microsoft 365 service descriptions.' with 'Microsoft states that the tenant must have an E5 licence to configure Content contains > Sensitivity labels for the Microsoft Copilot, Copilot Chat, and Copilot Cowork DLP location.' Append 'Requires an E5 licence in the tenant.' to controls[1].note and its rendered counterpart. Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about#licensing. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Change & support; Scope / record: The same feature has a separate Mac roadmap item, 485729. | Found: "id": 485729; "title": "Microsoft Copilot (Microsoft 365): Drafting on a selection includes being able to reference files, people, emails, and meetings"; "platforms": ["Mac"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=485729 to sources for the existing statements about the Mac item. Its local roadmap record was read independently in this run.
- [supported, minor] What's changing / behaviour: The 2025 release notes list choosing as many as ten files, meetings or emails with / on Mac and Windows. | Found: Draft content from up to 10 chosen references [Mac, Windows] Type a forward slash (/) to pick as many as ten files, meetings, or emails for Copilot to cite while drafting your document. The release started with 10 chosen references but is expanding to support up to 20. | Fix: Append to the release-notes sentence: 'Those notes also say the release is expanding to support up to 20 references.' | Source: https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes
- [supported, minor] Risk assessment: Data exposure; Governance guidance: At rollout / behaviour: Opening a file in Word with a DLP-blocked sensitivity label disables Copilot skills. | Found: the skills in these apps are disabled. Certain experiences that don't reference file content or that aren't using any large language models aren't currently blocked on the user experience. | Fix: Append to the Risk assessment statement: 'Certain experiences that do not reference file content or do not use large language models are not currently blocked in the user experience.' Retain the focused test of drafting skills. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Purview route through Data Loss Prevention, Policies and the Custom policy wizard reaches the Copilot location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The route stops at the location rather than the label restriction. Retain the documented route and append to the row note: 'After selecting the location, add a rule with Content contains > Sensitivity labels and the Prevent Copilot and Cowork from processing content action.' Make the same change to the rendered row. Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: Every governance-checklist control has a corresponding controls-table row. | Found: Review DLP alerts for the Copilot location to see whether labelled content is being referenced. The controls table covers licence assignment, DLP configuration, Office privacy policy and the absent dedicated switch, not reviewing alerts. | Fix: Remove the checklist bullet 'Review DLP alerts for the Copilot location to see whether labelled content is being referenced.' It has no matching alert-review control row; do not add a row as part of this correction.
-->
