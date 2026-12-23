---
title: "Viva Pulse: Copilot readiness, adoption and business value survey templates launched from the Copilot Dashboard"
slug: "microsoft-viva-viva-pulse-measure-copilot-sentiment-to-change-manage-and-scale-copilot-ado"
roadmapId: 557979
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans Viva Pulse templates for Copilot readiness, adoption and business value, started and reported in the Copilot Dashboard, plus CSV upload of pilot users. Viva Pulse admins should check feature access policies and privacy minimums."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "April CY2026"
previewDate: "March CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Viva Pulse licensing page gives all research-backed templates and Copilot Dashboard integration to users licensed for Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint or the Admin-led Trial; Microsoft Copilot licence holders get full Viva Pulse functionality. Nothing specific to these templates is priced."
audiences: ["m365-admin","change-adoption","service-owner"]
tags: ["viva-pulse","copilot-analytics","m365-copilot","adoption","survey-questions","viva-feature-access-management"]
sources:
  - title: "Microsoft 365 Roadmap 557979"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557979"
    kind: "roadmap"
  - title: "Measure Microsoft Copilot impact with Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/viva-integrations/measure-copilot-impact-in-your-organization"
    kind: "learn"
  - title: "Granular access controls for Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/granular-access-controls"
    kind: "learn"
  - title: "Viva Pulse licensing requirements"
    url: "https://learn.microsoft.com/viva/pulse/get-started/licensing-requirements"
    kind: "learn"
  - title: "Set up the in-app Viva Pulse experience"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience"
    kind: "learn"
  - title: "Set up Microsoft Copilot in Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/copilot-in-pulse/configure-copilot-in-pulse"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "User roles in Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/roles-viva-pulse"
    kind: "learn"
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Whether Viva Pulse is available to users with a Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Whether Viva Pulse is available to users with a Microsoft Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
videos: []
related: ["microsoft-viva-copilot-dashboard-targeted-audience-surveys","microsoft-viva-viva-pulse-capture-targeted-copilot-sentiment-from-power-and-novice-users","microsoft-viva-viva-pulse-new-pulse-customization-options","viva-feature-access-management"]
controls:
  - governs: "Whether Viva Pulse is available to users with a Microsoft Copilot licence"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId PulseExpWithM365Copilot -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Default on for tenants with a Microsoft Copilot licence. Turns off Viva Pulse as a whole for those users, not only the Copilot templates. Viva Pulse admin."
  - governs: "Whether authors can add their own questions to stock templates or edit stock questions"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId CustomizationControl -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Default on. Group and user policies are also possible. Controls whether authors can add their own questions to stock templates or edit stock questions."
  - governs: "Whether leaders and delegates can send Pulse surveys to pre-built audiences from the Copilot Dashboard"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId <featureId> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Targeted Audience Surveys, on by default for eligible tenants (Public Preview). The Pulse page gives no feature ID; list it with Get-VivaModuleFeature -ModuleId VivaPulse."
  - governs: "Whether Pulse authors see Copilot-generated report summaries"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId CopilotInVivaPulse -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Documented for report summarisation; Copilot authoring of questions is described as a future capability."
  - governs: "Minimum number of recipients required to send a pulse"
    scope: "tenant"
    ui:
      surface: "Viva Pulse"
      path: "Manage > Privacy > Minimum number of recipients and responses > Minimum recipients"
      docs: "https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience"
    api: null
    note: "Value from 3 to 25; Viva Pulse admin. Changing it does not affect pulses already deployed."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-11"
roadmapModified: "2026-02-26T23:45:10"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned Copilot readiness, adoption and business value templates in Viva Pulse, with the Pulse feature access policies and privacy minimums that govern them."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 86 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 90 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected manager visibility of survey results, added the Copilot Dashboard's 50-licence threshold for survey data, restated the CSV upload as the roadmap gives it, and removed checklist steps with no matching control."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 96 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Removed the open question on whether admins can hide the new templates: Viva Pulse admins can already deactivate Pulse-provided templates."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 94 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 100 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-23"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 100
  confirmed: 98
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "b334b9579b39a97a70d228b79d96679d"
---

## What's changing

Microsoft plans to add Viva Pulse survey templates for Copilot readiness, adoption and business value, with entry points and reporting in the Microsoft Copilot Dashboard. The roadmap item states that all the Copilot templates will be fully customisable in Pulse, with questions added or edited through Copilot authoring and the question library, and that organisations will be able to upload pilot group users into Pulse by CSV to target surveys.

Microsoft Learn already documents one Copilot template, **Microsoft Copilot impact**, which leaders send from the Copilot Dashboard or from Viva Pulse. Its results are automatically shared to the Copilot Dashboard. On that template four core questions can't be deleted, which differs from the roadmap's "fully customizable"; Learn does not yet describe the readiness, adoption and business value templates, the CSV upload or Copilot authoring, so what follows about them is the roadmap's description. The Copilot in Viva Pulse setup page describes Copilot authoring of Pulse questions as a future capability.

Sending from the dashboard to pre-built audiences of Copilot users is documented as a Public Preview. The roadmap record lists the item as **In development**, with a preview target of March CY2026 and a general availability target of April CY2026. Both months have passed and the status has not moved. Microsoft has not stated whether the new templates appear without admin action.

## Why it matters

This puts an employee sentiment survey on Copilot available through dashboard entry points for eligible leaders, and the results flow back into that dashboard beside usage data. Expect more Copilot surveys, sent by more people, to the same pilot users. Viva Pulse's own privacy settings (minimum recipients and minimum responses) and the Copilot Dashboard's minimum group size decide how small a group can be surveyed and reported.

The planned CSV upload of pilot users is the part to watch: the roadmap plans CSV upload of pilot group users into Pulse to target surveys, and Microsoft has not said who can upload or where the list is kept. Microsoft has not stated what happens on arrival. No source says existing Pulse behaviour changes, so the work now is to check the existing Pulse feature access policies and privacy minimums before leaders start using the templates.

## Risk assessment

**Data exposure**
- Copilot impact template results are automatically shared to the Copilot Dashboard. Managers see team-level Pulse results for their own teams and can also view aggregated tenant-level survey results, and question results appear only when answered by at least the organisation's minimum group size.
- The planned CSV upload of pilot users is not yet documented: who can upload, whether the list is retained and whether it is visible to other authors are open.

**Security & identity**
- Pre-built audiences from the dashboard are privacy-protected groups whose member identities are never revealed to the author or in the report, and named responses can't be enabled for them. Whether CSV-uploaded audiences carry the same protection is not stated.

**Autonomy & actions**
- No change: surveys are sent by a person. Copilot authoring will draft questions for the author to send; the existing **Copilot in Viva Pulse** policy is documented for report summarisation only.

**Change & support**
- Several leaders may survey the same Copilot pilot group in a short period, which risks survey fatigue and lower response rates. The minimum recipients setting does not limit how often a group is surveyed.

## Cost and licensing

The [Viva Pulse licensing requirements](https://learn.microsoft.com/viva/pulse/get-started/licensing-requirements) page says the premium experience, including all research-backed templates and integration with the Microsoft Copilot Dashboard, needs a Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint or Viva Pulse Admin-led Trial licence. The [granular access controls](https://learn.microsoft.com/viva/pulse/setup-admin-access/granular-access-controls) page adds that users with a Microsoft Copilot licence have the full functionality of Viva Pulse.

To bring Pulse results into the Copilot Dashboard, the [Measure Microsoft Copilot impact](https://learn.microsoft.com/viva/pulse/viva-integrations/measure-copilot-impact-in-your-organization) page requires Viva Suite, Viva Workplace Analytics and Employee Feedback, Viva Glint or Microsoft Copilot. The [Copilot Dashboard](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard) page additionally requires at least 50 assigned Copilot licences or at least 50 assigned Viva Insights licences in the tenant for survey data. Admins who reach Viva Pulse through a Microsoft Copilot subscription do not get the in-app customisation, notification or delegation administration tabs.

No meter or price specific to the new templates, CSV upload or Copilot authoring is published. Indirect cost is admin time on policies and privacy settings, and change management time coordinating which leader surveys which group.

## Scope

- **Who sends:** leaders and their delegates with leader access to the Copilot Dashboard can use pre-built audiences; other managers can send by adding recipients manually. Viva Pulse in-app settings are managed by the Viva Pulse admin role.
- **Who answers:** employees in the chosen audience. The dashboard offers All licensed Copilot users and All active Copilot users, narrowed by any dashboard filters.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Teams and Surface Devices, and Web.
- **Release:** preview targeted for March CY2026 and general availability for April CY2026; status In development.
- **Prerequisites:** a licence named in Cost and licensing; for survey data in the Copilot Dashboard, at least 50 assigned Copilot licences or at least 50 assigned Viva Insights licences in the tenant; the audience must meet the minimum recipient count set by the Viva Pulse admin.

## Governance guidance

### Before rollout
- Set the Viva Pulse minimum recipients (Viva Pulse > Manage > Privacy) to the smallest group your works council or privacy team accepts for Copilot sentiment.
- Decide whether authors may add or edit questions in stock templates, and set the **Customization** feature access policy (CustomizationControl) to match.
- Decide whether leaders may survey pre-built Copilot user audiences from the dashboard, and set the **Targeted Audience Surveys** policy if not.

### At rollout
- Agree with the Copilot adoption lead which leader surveys which pilot group, and how often, before the dashboard entry points are used.
- Hold off any CSV upload of pilot users until Microsoft documents who can upload and how the list is kept.

### After rollout
- Revisit the **Copilot in Viva Pulse** policy (CopilotInVivaPulse) when Copilot authoring is documented, to see whether it covers authoring.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Viva Pulse is available to users with a Microsoft Copilot licence</strong><br><small>Tenant</small><br><small class="controls__note">Default on for tenants with a Microsoft Copilot licence. Turns off Viva Pulse as a whole for those users, not only the Copilot templates. Viva Pulse admin.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId PulseExpWithM365Copilot -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether authors can add their own questions to stock templates or edit stock questions</strong><br><small>Tenant</small><br><small class="controls__note">Default on. Group and user policies are also possible. Controls whether authors can add their own questions to stock templates or edit stock questions.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId CustomizationControl -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether leaders and delegates can send Pulse surveys to pre-built audiences from the Copilot Dashboard</strong><br><small>Tenant</small><br><small class="controls__note">Targeted Audience Surveys, on by default for eligible tenants (Public Preview). The Pulse page gives no feature ID; list it with Get-VivaModuleFeature -ModuleId VivaPulse.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId &lt;featureId&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Pulse authors see Copilot-generated report summaries</strong><br><small>Tenant</small><br><small class="controls__note">Documented for report summarisation; Copilot authoring of questions is described as a future capability.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId CopilotInVivaPulse -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum number of recipients required to send a pulse</strong><br><small>Tenant</small><br><small class="controls__note">Value from 3 to 25; Viva Pulse admin. Changing it does not affect pulses already deployed.</small></td><td data-label="Admin UI"><strong>Viva Pulse</strong><br>Manage › Privacy › Minimum number of recipients and responses › Minimum recipients <a href="https://learn.microsoft.com/viva/pulse/setup-admin-access/set-up-in-app-pulse-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Feature access policies for Viva Pulse features are managed by the Viva Pulse admin; the Add-VivaModuleFeaturePolicy cmdlet needs Global Administrator or the role assigned at the feature level. Policy changes take effect within 24 hours. A user or group policy overrides the tenant policy, and within one level the most restrictive policy wins.

The Pulse pages give the minimum recipients setting in two places: the in-app setup page puts it under **Manage > Privacy**, and the Copilot impact page under **Admin settings > Confidentiality**. The table uses the setup page's steps. Switching **Pulse experience with Microsoft Copilot** off removes Viva Pulse for Microsoft Copilot licence holders in the policy's scope, not only the Copilot templates. Turning **Targeted Audience Surveys** off leaves the standard survey button, so leaders can still send Copilot surveys to recipients they choose; existing surveys and reports are unaffected.

The Copilot Dashboard's own minimum group size (default 10) also decides which survey results the dashboard shows; see [Manage settings for the Microsoft Copilot Dashboard](https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard).

## Open questions

- Will the new readiness, adoption and business value templates appear for authors automatically? Watch Message center and the Measure Microsoft Copilot impact page.
- Who can upload pilot group users by CSV, where is the list stored, and does a CSV audience get the same identity protection as pre-built audiences?
- Will Copilot authoring of questions be governed by the **Copilot in Viva Pulse** policy, which today covers report summarisation?
- Will results from the new templates be shared to the Copilot Dashboard automatically, as the Copilot impact template's are?

<!-- rationale
risk: Medium. Leaders can survey staff about Copilot and see the results in the Copilot Dashboard; existing Viva Pulse privacy minimums and feature access policies cover most of this, but the planned CSV upload of pilot users is not yet documented.
cost: Low. Premium Viva Pulse comes with Viva Suite, Viva Workplace Analytics and Employee Feedback or Viva Glint, and Microsoft Copilot licence holders get full Viva Pulse functionality; the known cost is admin and communication time. No price for these templates is published.
impact: Medium. Leaders, their delegates and managers send the surveys, and the employees in Copilot pilot or user groups receive them.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft Learn does not yet describe Copilot readiness templates. | Found: Templates for Copilot readiness, adoption and impact ... Use new templates to measure employee sentiment and assess your organization's Copilot adoption-all within your Viva Pulse subscription. | Fix: Replace the sentence beginning 'Learn does not yet describe' with: 'The archived Microsoft 365 Copilot release notes already list templates for Copilot readiness, adoption and impact under December 17, 2024, while the supplied roadmap record still describes this item as In development. The Measure Microsoft Copilot impact page documents the impact template, not the specific business value template or pilot-user CSV upload described in this roadmap item; the Copilot setup page describes question authoring as future work.' Cite https://learn.microsoft.com/copilot/improve/release-notes-archive and do not infer that the older release-note entry confirms this entire roadmap item's launch. | Source: https://learn.microsoft.com/copilot/improve/release-notes-archive
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft Learn does not yet describe Copilot adoption templates. | Found: Templates for Copilot readiness, adoption and impact ... Use new templates to measure employee sentiment and assess your organization's Copilot adoption-all within your Viva Pulse subscription. | Fix: Use the same replacement for the shared sentence: 'The archived Microsoft 365 Copilot release notes already list templates for Copilot readiness, adoption and impact under December 17, 2024, while the supplied roadmap record still describes this item as In development. The Measure Microsoft Copilot impact page documents the impact template, not the specific business value template or pilot-user CSV upload described in this roadmap item; the Copilot setup page describes question authoring as future work.' Cite https://learn.microsoft.com/copilot/improve/release-notes-archive without asserting that the older entry is this roadmap item's release. | Source: https://learn.microsoft.com/copilot/improve/release-notes-archive
-->
