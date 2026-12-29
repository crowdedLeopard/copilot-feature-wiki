---
title: "Excel on iPhone: Edit with Copilot changes workbooks through chat and keeps working when users leave the app"
slug: "excel-edit-with-copilot-in-excel-on-iphone"
roadmapId: 577177
topic: "modern-work"
products: ["Excel"]
summary: "Edit with Copilot, which changes Excel workbooks from natural-language requests, is launched for Excel on iPhone. Microsoft's service description ties Edit with Copilot to a Microsoft 365 Copilot licence. Check who holds it and how iOS Copilot policy is set."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "Microsoft's Copilot service description lists Edit with Copilot in Word, Excel, PowerPoint, and OneNote as a Microsoft 365 Copilot (Premium) feature that needs a Microsoft 365 Copilot licence, an add-on plan with licensing prerequisites. Nothing specific to iPhone is published."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["excel","m365-copilot","ios","mobile","licensing","cloud-policy","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 577177"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577177"
    kind: "roadmap"
  - title: "Microsoft Copilot - Service Descriptions"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office on iOS devices"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft Copilot reporting options for admins"
    url: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence the service description ties Edit with Copilot to (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence the service description ties Edit with Copilot to (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Searching audit records of Copilot interactions (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["m365-copilot-agent-mode-in-excel-for-desktop-apps","m365-copilot-agent-mode-in-excel","m365-copilot-copilot-chat-agent-mode-in-excel","cloud-policy","auditing"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot licence the service description ties Edit with Copilot to"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Removing the licence removes all Microsoft 365 Copilot (Premium) features, not Edit with Copilot alone."
  - governs: "Whether Copilot features are available in Office apps on iOS, Excel included (connected experiences)"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences"
    api:
      kind: "other"
      call: "MDM app configuration key OfficeExperiencesAnalyzingContentPreference set to FALSE"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences"
    note: "Existing control. Turning it off removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word on iOS. For Outlook on iOS, configure privacy settings through Cloud Policy only; the MDM preference is not an alternative."
  - governs: "Searching audit records of Copilot interactions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Audit > Search > Workloads > Copilot"
      docs: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Audit Reader is one role that can search audit logs. CopilotInteraction is the operation for user interactions with Copilot."
  - governs: "Setting that turns Edit with Copilot in Excel on iPhone on or off on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this feature is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-22"
roadmapModified: "2026-11-26T00:16:54"
changes:
  - date: "2026-12-04"
    note: "New briefing: Edit with Copilot launched for Excel on iPhone; covers the Microsoft 365 Copilot licence, the iOS connected-experiences policy and Copilot audit search."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 46 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: Cloud Policy path now cites the iOS privacy preferences page; noted Outlook on iOS is configured through Cloud Policy only; reworded licence removal to Premium entitlement; removed 'multi-step'; action set to review."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: rollout now cites the Copilot release notes' safe deployment model; Data exposure narrowed to the roadmap's wording; audit sentence qualified to tenants with auditing enabled; removed the version-history checklist item."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 54 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-22"
    note: "Corrected: removed the open questions on whether Purview label controls apply and on which models and the Anthropic subprocessor setting affect Edit with Copilot, which Microsoft documents for Copilot in Excel."
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 45
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "5ad79b739736f25ca096a119ccc4b6b3"
---

## What's changing

Excel on iPhone gets **Edit with Copilot**: users describe a change in natural language and Copilot edits and transforms the workbook on the phone. The roadmap item says Copilot can continue working on a task when the user moves away from the app, so the user can come back when the work is ready. Chat mode remains available for questions and insights that do not change the workbook.

Microsoft Learn does not describe Edit with Copilot in Excel on iPhone at the time of writing (December 2026), so what follows about its behaviour on the phone is the roadmap's description. For other platforms, the Microsoft 365 Copilot release notes describe Edit with Copilot in Excel (formerly Agent Mode) on Windows, Web and Mac as a new option in Copilot in Excel that enables you to edit your workbook through chat.

The roadmap record lists the item as Launched, General Availability, targeted for October CY2026, on iOS, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This puts Copilot-made workbook changes on phones, where users review results on a small screen and, per the roadmap, may not be watching while Copilot works. Expect Copilot-authored edits in shared workbooks from people who would not have rebuilt a sheet on a phone before, and plan for owners of finance and reporting workbooks to check them.

Microsoft has not stated whether Edit with Copilot is on for licensed iPhone users on arrival. No source says existing Excel behaviour changes for users without the licence. The decisions that matter are who holds the Microsoft 365 Copilot licence and whether Copilot features in Office apps on iOS should be available at all, which is set by the connected-experiences policy for iOS.

## Risk assessment

**Data exposure**
- The roadmap says Copilot edits and transforms Excel workbooks on the phone using natural language. Microsoft documents that if you turn off connected experiences that analyse content, Copilot features are not available in Excel on iOS (controls table); that switch removes Copilot from Word, PowerPoint, Outlook and OneNote too.

**Security & identity**
- No change to sign-in or permissions is documented for this item.

**Autonomy & actions**
- The roadmap says Copilot can keep working on a task after the user moves away from the app. Microsoft has not described where that work runs or how changes are saved while the user is away; treat edits made this way as unreviewed until the owner checks them.

**Change & support**
- Expect questions from users who see Edit with Copilot on iPhone and colleagues who do not: the service description ties Edit with Copilot to the Microsoft 365 Copilot licence.
- When tenant auditing is enabled, Copilot interactions are recorded in Microsoft Purview Audit under the CopilotInteraction operation (controls table), which helps when a workbook change needs explaining.

## Cost and licensing

- **Licence.** Microsoft's [Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot) lists **Edit with Copilot in Word, Excel, PowerPoint, and OneNote** as a Microsoft 365 Copilot (Premium) feature: "A Microsoft 365 Copilot license is required to access this feature." The same page describes Microsoft 365 Copilot as an add-on plan with specific licensing prerequisites. The service description does not name platforms for this row.
- **Meter.** The service description publishes no separate charge or meter for Edit with Copilot at the time of writing (December 2026).
- **Indirect costs.** Admin time to review licence assignment and iOS Copilot policy, and workbook owners' time to check Copilot's edits.

## Scope

- **Users:** Excel users on iPhone; the service description ties Edit with Copilot to the Microsoft 365 Copilot licence.
- **Platforms:** the record lists iOS. Microsoft's privacy controls page lists Excel among the iOS apps with its most recent privacy controls.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant). The service description shows Edit with Copilot in Word, Excel, PowerPoint, and OneNote as not currently available in GCC, GCCH and DoD.
- **Rollout:** the record lists Launched, General Availability, October CY2026. Microsoft's Copilot release notes describe a safe deployment model that gradually rolls Copilot features out to a subset of users within a tenant before expanding across the organisation.
- **Audit search role:** Microsoft's Copilot reporting page names Audit Reader as a role that can search audit logs.

## Governance guidance

### Before rollout
- Review which users hold Microsoft 365 Copilot licences in the Microsoft 365 admin center, since the service description ties Edit with Copilot to that licence.
- Check whether a Cloud Policy configuration or MDM app configuration already sets Allow the use of connected experiences in Office that analyze content for iOS users, and decide whether any group should have Copilot in Office apps on iPhone turned off.

### At rollout
- Tell licensed iPhone users that Copilot can change their workbooks directly and may finish a task after they leave the app, and that they own the result.

### After rollout
- Search Microsoft Purview Audit for CopilotInteraction records when a workbook change needs explaining.
- Watch Message center and the Microsoft 365 Copilot release notes for an iPhone entry that states the default and licensing.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence the service description ties Edit with Copilot to</strong><br><small>User</small><br><small class="controls__note">Removing the licence removes all Microsoft 365 Copilot (Premium) features, not Edit with Copilot alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features are available in Office apps on iOS, Excel included (connected experiences)</strong><br><small>User</small><br><small class="controls__note">Existing control. Turning it off removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word on iOS. For Outlook on iOS, configure privacy settings through Cloud Policy only; the MDM preference is not an alternative.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>MDM app configuration key OfficeExperiencesAnalyzingContentPreference set to FALSE</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/ios-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of Copilot interactions</strong><br><small>Tenant</small><br><small class="controls__note">Audit Reader is one role that can search audit logs. CopilotInteraction is the operation for user interactions with Copilot.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Audit › Search › Workloads › Copilot <a href="https://learn.microsoft.com/copilot/manage/copilot-admin-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting that turns Edit with Copilot in Excel on iPhone on or off on its own</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this feature is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No setting specific to Edit with Copilot on iPhone is documented, so the available levers are broad. The connected-experiences policy removes all Copilot features from Excel, Word, PowerPoint, Outlook and OneNote on iOS, not Edit with Copilot alone; Microsoft says that if the preference is not set, connected experiences that analyse content are available, and work or school users cannot turn them off themselves. The iOS preference can be sent by an MDM server when the Office app is installed, or set through Cloud Policy, which can target all users or specific groups. For Outlook on iOS, configure privacy settings through Cloud Policy only; the MDM preference is not an alternative for Outlook. Licence removal takes away entitlement to Edit with Copilot along with the other Microsoft 365 Copilot (Premium) features.

## Open questions

- Is Edit with Copilot available to licensed iPhone users as soon as their Excel app updates, or does it need an admin step? Watch the Microsoft 365 Copilot release notes.
- Does Edit with Copilot on iPhone follow the service description's Microsoft 365 Copilot licence requirement, or does it also reach Copilot Chat users without the add-on?
- When Copilot keeps working after the user leaves the app, where does the work run and when are changes saved to the file in OneDrive or SharePoint?

<!-- rationale
risk: Medium. Copilot changes workbook content on a phone and, per the roadmap, keeps working after the user leaves the app; the licence and the iOS connected-experiences policy cover it, but no switch for this feature alone is documented.
cost: Medium. Microsoft's Copilot service description lists Edit with Copilot in Excel as a Premium feature that requires the Microsoft 365 Copilot add-on licence; no separate meter is published.
impact: Medium. Excel users on iPhone who hold a Microsoft 365 Copilot licence notice it, along with the owners of workbooks they edit with Copilot.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; summary; Cost and licensing; Scope; Open questions; rationale: cost / licensing: The service description lists Edit with Copilot in Word, Excel, PowerPoint and OneNote as a Premium feature requiring a Microsoft 365 Copilot licence. | Found: Microsoft 365 Copilot (Premium) features:** A Microsoft 365 Copilot license is required to access this feature. | Fix: Keep the service-description attribution, but append in Cost and licensing: "Microsoft's Excel Support FAQ gives a broader account: M365 Copilot (Basic) users without the add-on have standard access to Copilot in Excel. The FAQ lists iPhone in its platform scope but does not give a separate edit-mode licensing table." Cite https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel. Replace the licensing Open questions bullet with "How should administrators reconcile the service description's Premium-only Edit with Copilot row with the Excel Support FAQ's statement that Basic users have standard access to Copilot in Excel?" | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: Microsoft's service description calls Microsoft 365 Copilot an add-on plan with licensing prerequisites. | Found: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. | Fix: Keep the attributed add-on description and model. Append in Cost and licensing: "The Copilot overview also says Copilot is available as a standalone SKU without an existing qualifying Microsoft 365 subscription; available experiences still depend on the user's Microsoft 365 app and service licences." Cite https://learn.microsoft.com/copilot/plan/copilot-overview#copilot-features-in-microsoft-365-apps. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The Microsoft 365 Apps admin center route through Customization > Policy Management > Policy configurations > Create > Configure Settings reaches the named content-analysis connected-experiences policy. | Found: Under **Customization**, select **Policy Management**. ... On the **Policy configurations** page, select **Create**. ... On the **Configure Settings** page, select the policies | Fix: Complete the path in controls[1].ui and the rendered table as "Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content". The already-cited Cloud Policy overview documents the wizard; the cited iOS privacy page documents the final policy. The omitted pages concern fields and targeting, not a different wizard branch. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
