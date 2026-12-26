---
title: "Microsoft Viva: Viva Insights and Copilot Analytics in GCC High"
slug: "microsoft-viva-viva-insights-and-copilot-analytics-in-gcc-high"
roadmapId: 570428
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans Viva Insights and Copilot Analytics for GCC High tenants. They report Copilot adoption and collaboration behaviour; Learn lists a G5 plus Copilot licence. No admin action is required yet, but plan the access and privacy settings."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "Learn's environments page says Copilot Analytics in GCC-H needs a Microsoft 365 G5 licence plus a Microsoft 365 Copilot licence. Microsoft Copilot is an add-on for eligible US Government plans. A GCC High price is not published."
audiences: ["m365-admin","compliance","finops","change-adoption"]
tags: ["viva-insights","analytics","adoption","m365-copilot","privacy","viva-feature-access-management","licensing","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 570428"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570428"
    kind: "roadmap"
  - title: "Supported Microsoft 365 environments for Viva Insights features"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Environment requirements for Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    kind: "learn"
  - title: "Copilot Analytics introduction"
    url: "https://learn.microsoft.com/viva/insights/copilot-analytics-introduction"
    kind: "learn"
  - title: "Introduction to Microsoft Copilot in Microsoft Viva"
    url: "https://learn.microsoft.com/viva/copilot/viva-copilot-overview"
    kind: "learn"
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Microsoft Viva service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description"
    kind: "learn"
videos: []
related: ["microsoft-viva-insights-and-copilot-analytics-in-gcc-and-gcc-high","viva-feature-access-management","microsoft-teams-advanced-collaboration-analytics-for-gcc","usage-reports"]
controls:
  - governs: "Which users and groups can open the Viva Insights web app, which hosts the Copilot Dashboard"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Settings page: AI Administrator; VFAM feature table: Global admin. Off disables the whole app. Microsoft documents VFAM access controls as unavailable in GCC-High and DoD; these are general-product controls, not confirmed GCC High controls."
  - governs: "Minimum group size for group-level Copilot Dashboard metrics"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "AI Administrator or Viva Insights Administrator. Default is 10 and the value must be at least five. Tenants with a Viva Insights licence use the Viva Insights privacy settings instead."
confidence: "medium"
created: "2026-11-23"
updated: "2026-12-02"
roadmapModified: "2026-09-01T22:59:38"
changes:
  - date: "2026-11-23"
    note: "First briefing for this item: GCC-H feature support, the G5 plus Copilot licence requirement, and the access and minimum group size controls."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Corrected after verification: VFAM access controls are documented as unavailable in GCC-High and DoD, removed the claim that the roadmap supersedes Learn, and added the Viva service description licence threshold."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 79 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected after verification: Learn's GCC-H table now lists Copilot Chat metrics as supported, and the after-rollout review step is narrowed to web app access."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 86 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 88 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-25"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 82
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "314b69d1d17aef1f8b26f95a23c2db4b"
---

## What's changing

The roadmap item states that Microsoft Viva Insights and Copilot Analytics are coming to Microsoft 365 Government Community Cloud High (GCC High). It describes privacy-protected, role-based analytics on Microsoft 365 Copilot adoption, usage and impact, and behavioural insights on how employees collaborate. The record lists the release phase as General Availability, the platform as Web, the status as In development and the target as September CY2026. That month has passed at the time of writing (23 November 2026) and the status is still In development.

Microsoft Learn already has a feature table for GCC High, which it abbreviates GCC-H. It lists the Copilot Dashboard Adoption, Impact and Learning pages as available, with partial support for some adoption metrics; Copilot Chat metrics are listed as supported. It lists the Agent Dashboard, the Consumption Dashboard and metric exports as not supported in GCC-H. The advanced analysis features (Create analysis, Reports page, Data hub) are listed as supported, and Publish reports as partial. The page says it reflects availability known at the time of publication.

Two Microsoft pages disagree. The Learn overview of Copilot in Viva says the Microsoft Copilot Dashboard is currently not available for Microsoft's U.S. Government clouds, while the environments table lists its Adoption and Impact pages as available in GCC-H. This briefing reports both; the roadmap item is still In development, so check your tenant before telling leaders the dashboards are live.

## Why it matters

For a GCC High service owner this adds a way to measure Copilot adoption and to analyse collaboration behaviour, which means employee-level activity data starts feeding aggregated reports. Learn says all employees with a Microsoft Copilot licence are automatically assigned a Viva Insights service plan and become part of the measured population, so licensing a user for Copilot also decides who is measured.

Learn says the Viva Insights web app is on by default; it does not specify the arrival mechanics of this GCC High roadmap item. Settle the privacy settings and who may open the web app before the dashboards appear, and confirm the licence position, because Learn gives a G5 requirement that is due to change in mid-November to early December 2026.

## Risk assessment

**Data exposure**
- Viva Insights reports on collaboration behaviour, and Copilot-licensed employees are in the measured population automatically. Group-level metrics appear only for groups at or above the minimum group size, which is 10 employees by default and can be set no lower than five. Use the minimum group size control to decide how small a group can be before it is reported.
- Without an exclusion list, all employees with a Copilot licence, a Viva Insights licence or a manual cohort upload are included in dashboard insights. The exclusion list must have its policy turned on to take effect.

**Security & identity**
- Access to the Viva Insights web app, which hosts the Copilot Dashboard, is set per user or group through Entra ID groups and changes take effect in 24 hours. The AI Administrator does not get automatic access to the web app and must add themselves.
- Organisational data uploads that feed group filters are made by the Viva Insights Administrator or a Microsoft 365 Global Administrator, so those roles can shape what leaders see.

**Autonomy & actions**
- The roadmap description covers reporting and insights only. It describes no agent or automated action.

**Change & support**
- GCC-H support is partial in Learn's table, and the roadmap target month has passed with the item still In development. Expect questions from leaders about missing pages such as the Agent Dashboard.
- Learn's G5 requirement changes from mid-November to early December 2026, so licence advice given now can date quickly.

## Cost and licensing

Learn's environments page says that to access Copilot Analytics features in GCC-H, a tenant needs a Microsoft 365 G5 licence in addition to a Microsoft 365 Copilot licence. It adds that after mid-November through early December 2026 the tenant will not need a G5 licence and will need only standalone Copilot functionality. Microsoft's Copilot licence options page says Microsoft Copilot is available as an add-on for eligible commercial, US Government and education subscription plans.

The Viva Insights environment requirements page says at least 50 assigned Viva Insights licences are required to access advanced analysis and the Microsoft Copilot Dashboard, and that Microsoft Copilot plans include a Viva Insights service plan for each employee with a Copilot licence. The Copilot Dashboard page, in contrast, says a minimum of 50 assigned Viva Insights licences, or one assigned Copilot licence, is required for data processing to start. The Microsoft Viva service description says the Microsoft Copilot Dashboard and Advanced Copilot Reporting comes with Microsoft 365 Copilot or 10 Insights licences. Check these against your licence counts.

The environment requirements page gives no price and says to contact your Microsoft account team for pricing. No meter or Copilot Credit charge for these dashboards appears on the pages read. Indirect costs are admin time for access and privacy settings and the Global Administrator or Viva Insights Administrator work of uploading organisational data.

## Scope

The roadmap record lists the cloud as GCC High and the platform as Web. The Viva Insights environment requirements page says Viva Insights requires the applicable Viva Insights licensing and a Microsoft 365 or Office 365 tenant with Exchange Online Plan 1 or Plan 2.

What is available differs by feature: see the GCC-H column of Learn's supported environments table. The AI Administrator manages web app access and the Agent Dashboard control; the AI Administrator and Viva Insights Administrator set the minimum group size; Global Administrators can manage all of these settings. Microsoft has not stated a rollout mechanism for GCC High; the roadmap gives only the target month.

## Governance guidance

### Before rollout
- Check your tenant's licences against Learn's GCC-H requirement (Microsoft 365 G5 plus a Microsoft 365 Copilot licence) and the conflicting published licence thresholds, and ask your Microsoft account team for pricing. Finance owns this.
- Decide who should open the Viva Insights web app and plan the user and group policy (first controls row).
- Agree a minimum group size above the default of 10 if your organisation has small teams (second controls row).
- Confirm with Microsoft how users can be excluded in GCC High.

### At rollout
- Confirm in the Microsoft 365 admin center whether the Viva Insights web app is available to your users, and check the supported environments table for the features you intend to promise.
- Confirm with Microsoft which web app access controls are available in GCC High before announcing the dashboards.
- Tell leaders which pages Learn lists as not supported in GCC-H, such as the Agent Dashboard.

### After rollout
- Review who holds access to the web app.
- Re-read the supported environments page and Message center after each change, because Microsoft says recently released capabilities might not yet be reflected there.
- Reconfirm licences once Microsoft's G5 requirement lapses in mid-November to early December 2026.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and groups can open the Viva Insights web app, which hosts the Copilot Dashboard</strong><br><small>Tenant</small><br><small class="controls__note">Settings page: AI Administrator; VFAM feature table: Global admin. Off disables the whole app. Microsoft documents VFAM access controls as unavailable in GCC-High and DoD; these are general-product controls, not confirmed GCC High controls.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for group-level Copilot Dashboard metrics</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator or Viva Insights Administrator. Default is 10 and the value must be at least five. Tenants with a Viva Insights licence use the Viva Insights privacy settings instead.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Turning the Viva Insights web app off disables the entire app, including the Microsoft Copilot Dashboard, Copilot Analytics reports and advanced analysis. Learn says the earlier Copilot Dashboard control and PowerShell access control are no longer available, so any policy set on them now applies to the whole web app.

The settings page also describes a unified exclusion list managed with VFAM or PowerShell, which hides chosen users from aggregates; its path is not given there, so it has no row here. Microsoft documents VFAM access controls as unavailable in GCC-High and DoD; these are general-product controls, not confirmed GCC High controls.

## Open questions

- Is the Viva Insights web app on or off for GCC High tenants when the capability arrives? Watch Message center and the Viva Insights settings page.
- Which Copilot Dashboard pages will move from Partial or No to Yes in GCC-H, and when? Watch the supported environments page.
- Will the Learn pages that say the Copilot Dashboard is unavailable in U.S. Government clouds be updated to match the environments table?
- Which supported controls replace VFAM access policies in GCC High?
- What will Copilot Analytics cost a GCC High tenant once the G5 requirement lapses? Contact your account team.

<!-- rationale
risk: Medium. The dashboards analyse employee collaboration and Copilot usage data, but VFAM access and exclusion-list policies are documented as unavailable in GCC High; Microsoft has not stated how the features arrive in GCC High.
cost: Medium. Learn says GCC High tenants need a Microsoft 365 G5 licence plus a Microsoft 365 Copilot licence for Copilot Analytics, with the G5 requirement due to end mid-November to early December 2026; no price is published on the pages read.
impact: Medium. Leaders, analysts and admins use the dashboards, while Copilot-licensed employees become part of the measured population; most other users do not see a change.
-->

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary; licensing.notes; Cost and licensing; Governance guidance: Before rollout; rationale: cost / licensing: Administrators should currently plan for a Microsoft 365 G5 license in addition to Microsoft 365 Copilot to access Copilot Analytics in GCC-H. | Found: After mid-November through early December 2026, your tenant won't need a G5 license and will only need standalone Copilot functionality. | Fix: Replace the current-tense G5 requirement in the summary, licensing notes, Cost and licensing, the Before rollout license check and cost rationale with: 'Learn says the additional G5 requirement ends during mid-November through early December 2026, after which GCC-H tenants need only standalone Copilot functionality. That published window has passed; confirm your tenant's post-transition licensing with Microsoft.' Preserve the add-on model and the separately attributed conflicting license thresholds. | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: Two Microsoft pages disagree / availability: Microsoft's published dashboard availability statements disagree with the environments table. | Found: | Feature | Commercial/Worldwide | GCC | GCCH | DoD | | Copilot Analytics in Viva Insights | Yes | Yes | Not currently available | Not currently available | | Fix: Add this sentence to the existing documentation-disagreement paragraph: 'The Microsoft Copilot service description also lists Copilot Analytics in Viva Insights as not currently available in GCCH.' Cite https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot#feature-availability and add that URL to sources. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot#feature-availability
- [supported, minor] Why it matters; Risk assessment: Change & support; Governance guidance: After rollout; Open questions / date: Learn gives mid-November through early December 2026 as the window for removing the G5 requirement, which the briefing describes as still ahead. | Found: After mid-November through early December 2026, your tenant won't need a G5 license and will only need standalone Copilot functionality. | Fix: Replace 'due to change', 'changes', 'once ... lapses' and equivalent future-tense wording about the G5 transition with: 'Microsoft's published mid-November through early December 2026 transition window has passed; reconfirm your tenant's post-transition licensing with Microsoft.' In Open questions, replace the cost question with 'What does Copilot Analytics cost our GCC High tenant under post-transition licensing? Contact your account team.' | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks readers to check user exclusion, but the controls table has no exclusion-list row. | Found: Confirm with Microsoft how users can be excluded in GCC High. its path is not given there, so it has no row here. | Fix: Remove the Before rollout bullet 'Confirm with Microsoft how users can be excluded in GCC High.' Keep the existing exclusion-list discussion and Open questions; do not add a controls row.
-->
