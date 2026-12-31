---
title: "Excel on the web: Copilot Agent Mode (Edit with Copilot) builds and edits workbooks through chat"
slug: "m365-copilot-agent-mode-in-excel"
roadmapId: 527835
topic: "m365-copilot"
products: ["Excel","Microsoft Copilot (Microsoft 365)"]
summary: "Users with a Microsoft 365 Copilot licence can have Copilot build and change Excel workbooks through chat. It is already available to them. Review who holds the licence, who may use Claude models, and which labelled files Copilot must not process."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "add-on"
  notes: "Microsoft's Copilot service description lists Edit with Copilot in Word, Excel, PowerPoint, and OneNote as a Microsoft 365 Copilot (Premium) feature: a Microsoft 365 Copilot licence is required. Microsoft 365 Copilot is an add-on plan with licensing prerequisites."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["excel","m365-copilot","anthropic","dlp","licensing","data-residency","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap 527835"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=527835"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot - Service Descriptions"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Claude models from Anthropic in Microsoft Online Services"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor"
    kind: "learn"
  - title: "The \"All users for Microsoft 365 apps only\" option for Claude models is now retired."
    url: "https://learn.microsoft.com/copilot/implement/copilot-anthropic-apps"
    kind: "learn"
  - title: "Microsoft Purview DLP for Microsoft 365 Copilot and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "View and edit in Excel from Business Central"
    url: "https://learn.microsoft.com/dynamics365/business-central/across-work-with-excel"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that Edit with Copilot in Excel requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that Edit with Copilot in Excel requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which users may use Anthropic (Claude) models, including in Edit with Copilot (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models"
    kind: "learn"
  - title: "Whether Copilot may process workbooks carrying chosen sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-local-file-support-for-agent-mode-in-excel","m365-copilot-agent-mode-in-word-for-enhanced-document-editing","sensitivity-labels","m365-copilot-excel-agent"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot licence that Edit with Copilot in Excel requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The service description lists Edit with Copilot in Excel as a Microsoft 365 Copilot (Premium) feature."
  - governs: "Which users may use Anthropic (Claude) models, including in Edit with Copilot"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > AI providers operating as Microsoft subprocessors > Available subprocessors for your organization > Anthropic > Choose which users can access Anthropic models"
      docs: "https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models"
    api: null
    note: "AI Administrator or Global Administrator. Applied at provider level across Microsoft Copilot and Copilot Studio experiences."
  - governs: "Whether Copilot may process workbooks carrying chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "The tenant must have an E5 licence to configure Content contains > Sensitivity labels with Prevent Copilot and Cowork from processing content. Covers Copilot in Word, Excel and PowerPoint; evaluated at file open."
  - governs: "Setting that turns Edit with Copilot in Excel on or off on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this feature is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-26"
updated: "2026-12-13"
roadmapModified: "2026-02-13T23:15:55"
changes:
  - date: "2026-11-26"
    note: "New briefing: Agent Mode in Excel on the web is launched as Edit with Copilot; covers the Microsoft 365 Copilot licence, Claude model access and DLP for labelled workbooks."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 57 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected Why it matters: removed the claim that Copilot previously only suggested changes; it now describes Edit with Copilot as multi-step workbook updates through chat, per the March 10, 2026 release notes."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-13"
    note: "Corrected the Anthropic admin path, the EU Data Boundary coverage of Claude models (Opus 5.5 and Sonnet 5.5 since December 9, 2026), the Claude default after the December 9 change, and added the E5 requirement for label-based Copilot DLP."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 60
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "c70627e4506267a73491ae58aa30295e"
---

## What's changing

Copilot in Excel can now build and change a workbook for the user: the user describes a task in the Copilot pane and Copilot carries it out, using tables, charts, PivotTables and formulas. The roadmap item calls this Agent Mode and lists it for Excel on the web.

Microsoft now calls the capability **Edit with Copilot**. The Microsoft 365 Copilot release notes for March 10, 2026 list "Edit with Copilot in Excel to enhance your productivity (formerly Agent Mode)" for Windows, Web and Mac, against roadmap IDs 542182 and 527835. They describe it as a new option in Copilot in Excel for editing the workbook through chat. Users open Copilot chat in Excel and see a "Let's edit together" welcome message; if it does not appear, they select **Edit with Copilot** from the tools menu. A Microsoft Learn page for Business Central adds that the workbook-editing capabilities previously called Agent Mode are now part of the regular Copilot in Excel experience, where Copilot can edit directly in edit mode, propose a plan first in plan mode, or answer questions in chat mode.

Microsoft's Anthropic page says that in capabilities such as Edit with Copilot in Microsoft 365 apps, users can select **Claude**.

The roadmap record lists the item as Launched, General Availability, targeted for December CY2025, on Web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Licensed users already have this: Microsoft presents it as an option inside Copilot in Excel, with no admin step in the release notes. Edit with Copilot lets users request multi-step workbook updates through chat. Expect more Copilot-authored formulas, PivotTables and models in budgets and reports, and plan for owners to check them before results are relied on.

The decisions that matter are who holds the licence, whether Claude models may process workbook content, and whether labelled workbooks should be kept away from Copilot. For EU, EFTA and UK tenants, Microsoft says important changes to the Anthropic setting took effect on December 9, 2026, so that setting needs a look now.

## Risk assessment

**Data exposure**
- Copilot works on the workbook the user has open. A Purview DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location can stop Copilot processing files with chosen sensitivity labels; Microsoft says that when such a file is open in Excel, the Copilot skills in the app are disabled (controls table). Certain experiences that do not reference file content or do not use large language models are not currently blocked in the user experience. The policy is evaluated at file open, so a label applied mid-session takes effect the next time the file is opened.
- Where a user picks a Claude model: as of December 9, 2026, eligible EU Data Boundary customers can use Claude Opus 5.5 and Sonnet 5.5 with processing within the EU Data Boundary. Other Claude models are not yet covered. To keep processing within the boundary, select **Models hosted within the EU** and disable flex routing. Microsoft also states that Claude models are excluded from in-country processing commitments when applicable. Who may use Anthropic models is set in the Microsoft 365 admin center (controls table).

**Security & identity**
- No change to sign-in or permissions is documented for this item. Changing the Anthropic setting needs the AI Administrator or Global Administrator role.

**Autonomy & actions**
- Copilot makes multi-step changes to the workbook on the user's request. Plan for the workbook owner to review those changes before results are relied on.

**Change & support**
- Expect questions about why some users see Edit with Copilot and others do not: the Microsoft 365 Copilot licence decides that.
- EU, EFTA and UK tenants faced a Microsoft-set change to the Anthropic setting on December 9, 2026.

## Cost and licensing

- **Licence.** The Microsoft Copilot service description lists **Edit with Copilot in Word, Excel, PowerPoint, and OneNote** with footnote 2, Microsoft 365 Copilot (Premium) features: "A Microsoft 365 Copilot license is required to access this feature." The same page describes Microsoft 365 Copilot as an add-on plan with specific licensing prerequisites.
- **Meter.** The service description publishes no separate charge or meter for Edit with Copilot at the time of writing (November 2026).
- **Indirect costs.** The service description's footnote for Microsoft Purview controls for Copilot says they require a licence for Microsoft Purview. The Purview DLP page adds that the tenant must have an E5 licence to configure Content contains > Sensitivity labels for the Microsoft Copilot, Copilot Chat, and Copilot Cowork location. Add admin time to review the Anthropic setting and DLP coverage, and owners' time to check Copilot's edits.

## Scope

- **Users:** holders of a Microsoft 365 Copilot licence, per the service description.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The service description shows Edit with Copilot as not currently available in GCC, GCCH and DoD, and notes that Copilot's ability to analyse structured Excel data is affected there until Edit with Copilot in Excel is released.
- **Platforms:** the record lists Web; the release notes list Windows, Web and Mac for Edit with Copilot in Excel.
- **Claude models:** on by default for most customers in commercial cloud. On December 9, 2026, eligible tenants with no previous selection or with All users for Microsoft 365 apps only were changed to All users. Other selections, including No users, were unchanged. Check the tenant's current Anthropic setting. Microsoft says Claude models are not available for federal GCC customers or in GCC High and DoD.
- **Admin roles:** AI Administrator or Global Administrator for the Anthropic setting.

## Governance guidance

### Before rollout
- Review which users hold Microsoft 365 Copilot licences in the Microsoft 365 admin center, since the licence decides who gets Edit with Copilot.
- Check the Anthropic setting under Copilot > Settings > View all > AI providers operating as Microsoft subprocessors, and decide which users or groups may use Claude models.
- Confirm, for EU, EFTA and UK tenants, what the December 9, 2026 change did to your Anthropic setting, using Microsoft's page on Claude models in Microsoft 365 apps.

### At rollout
- Create or extend a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location for sensitivity labels whose workbooks Copilot must not process. The tenant must have an E5 licence to configure Content contains > Sensitivity labels for this location.
- Tell Excel users that Copilot can now change workbooks directly and that they own the result.

### After rollout
- Ask owners of finance and reporting workbooks to review Copilot's edits before results are used.
- Recheck the Anthropic user scope after December 9, 2026 and after any Message center notice on Claude models.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that Edit with Copilot in Excel requires</strong><br><small>User</small><br><small class="controls__note">The service description lists Edit with Copilot in Excel as a Microsoft 365 Copilot (Premium) feature.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users may use Anthropic (Claude) models, including in Edit with Copilot</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator or Global Administrator. Applied at provider level across Microsoft Copilot and Copilot Studio experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › AI providers operating as Microsoft subprocessors › Available subprocessors for your organization › Anthropic › Choose which users can access Anthropic models <a href="https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor#enable-the-use-claude-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot may process workbooks carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">The tenant must have an E5 licence to configure Content contains &gt; Sensitivity labels with Prevent Copilot and Cowork from processing content. Covers Copilot in Word, Excel and PowerPoint; evaluated at file open.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting that turns Edit with Copilot in Excel on or off on its own</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this feature is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting that turns Edit with Copilot in Excel on or off on its own at the time of writing (November 2026). Today the licence is the availability control.
- The Anthropic setting applies at provider level: Microsoft says the assignments are enforced across Microsoft Copilot and Copilot Studio experiences, so narrowing it for Excel narrows it everywhere. It needs the AI Administrator or Global Administrator role.
- The DLP location applies to Microsoft 365 Copilot, Copilot Chat, Cowork and Copilot in Word, Excel and PowerPoint, not only to this feature. See [/concepts/sensitivity-labels/](/concepts/sensitivity-labels/).

## Open questions

- Will Microsoft add a tenant or group setting for Edit with Copilot separate from the Copilot licence? Watch the Microsoft 365 Copilot release notes and Message center.
- Does the Cloud Policy setting **Block Copilot Access to Open Content**, listed in the Graph copilotPolicySetting reference, stop Edit with Copilot from working on an open workbook?
- Which audit events record the changes Edit with Copilot makes to a workbook, as distinct from the user's own edits?
- When will Edit with Copilot in Excel reach GCC, GCC High and DoD? Watch the Copilot service description.

<!-- rationale
risk: Medium. Copilot makes multi-step changes inside workbooks users can already open, and users can choose Claude models; as of December 9, 2026 only Claude Opus 5.5 and Sonnet 5.5 are covered by the EU Data Boundary processing commitment. Existing licence, Anthropic and DLP controls cover this but need checking.
cost: Medium. Microsoft's Copilot service description lists Edit with Copilot as a Microsoft 365 Copilot (Premium) feature that requires a Microsoft 365 Copilot licence, an add-on plan.
impact: Medium. Licensed Excel users, typically finance and analyst roles, see a new way of working in the Copilot pane; unlicensed users are not in scope.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; summary; Why it matters / default: The capability is on for its eligible users rather than waiting for a feature-specific admin enablement step. | Found: Copilot in Excel offers three modes: edit, plan, or chat. By default, Copilot in Excel opens in edit mode. | Fix: Retain defaultState: on. Add https://support.microsoft.com/en-us/office/agent-mode-in-excel-a2fd6fe4-97ac-416b-b89a-22f4d1357c7a to sources; it explicitly documents that Copilot in Excel opens in edit mode by default. | Source: https://support.microsoft.com/en-us/office/agent-mode-in-excel-a2fd6fe4-97ac-416b-b89a-22f4d1357c7a
- [supported, minor] licensing.notes; summary; Scope; controls[0].note; Governance controls; rationale: impact / licensing: The service description makes Edit with Copilot a Premium feature requiring the Microsoft 365 Copilot licence, which the briefing treats as the availability gate. | Found: Edit with Copilot in Word, Excel, PowerPoint, and OneNote ... Microsoft 365 Copilot (Premium) features: A Microsoft 365 Copilot license is required to access this feature. | Fix: Report both Microsoft pages: 'The service description lists Edit with Copilot as a Premium feature requiring Microsoft 365 Copilot. However, the current Excel FAQ says users without that add-on can have standard access through an eligible Microsoft 365 or Office 365 business or enterprise subscription; Premium adds priority access.' Cite https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-excel-7a13758f-d61e-4a56-8440-f2c9a07802ec, whose wording is 'M365 Copilot (Basic) indicates that a user does not have the Microsoft Copilot add-on license but does have standard access to Copilot in Excel.' Remove the unqualified statements that unlicensed users are out of scope and that the licence alone decides availability. Rename controls[0].governs, including the rendered row, to 'Which users hold the Microsoft 365 Copilot add-on licence'; retain its path and command. Replace 'Today the licence is the availability control' with 'The Excel FAQ says Copilot in Excel cannot be turned off independently and that all Microsoft Copilot Chat access settings apply.' | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The Purview route through Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations reaches the Copilot location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Retain the printed route. Append to controls[2].note and the rendered row note: 'After selecting the location, configure a rule with Content contains > Sensitivity labels and the Prevent Copilot and Cowork from processing content action.' These condition and action labels are documented at https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
