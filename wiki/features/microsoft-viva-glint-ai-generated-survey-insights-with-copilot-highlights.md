---
title: "Viva Glint: Copilot Highlights summarises survey results in Team Summary and Executive Summary reports"
slug: "microsoft-viva-glint-ai-generated-survey-insights-with-copilot-highlights"
roadmapId: 558111
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "An AI summary card now sits at the top of Viva Glint Team Summary and Executive Summary reports, in each user's dashboard language. It is on wherever Copilot in Viva Glint is on, which is the default; admins decide who keeps it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "none"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Included with a Viva Glint, Microsoft Viva Suite or Microsoft Viva Workplace Analytics and Employee Feedback licence. Microsoft states that a Microsoft Copilot licence is not required."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["viva-glint","viva-feature-access-management","survey-results-access","ai","data-residency","eu-data-boundary","benchmarks"]
sources:
  - title: "Copilot Highlights in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/copilot/copilot-highlights"
    kind: "learn"
  - title: "Introduction to Microsoft Copilot in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/copilot/copilot-admin-intro"
    kind: "learn"
  - title: "Manage Viva Glint Copilot access in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    kind: "learn"
  - title: "Data, privacy, and security for Microsoft Copilot in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/copilot-privacy"
    kind: "learn"
  - title: "Set up Viva Glint User Roles"
    url: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Manager Guide - Microsoft Copilot in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/copilot-manager-quick-guide"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 558111"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558111"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-enhanced-ai-governance-for-glint-copilot","viva-feature-access-management","survey-results-access","microsoft-viva-copilot-enhanced-topic-assignment","data-residency"]
controls:
  - governs: "Whether Copilot in Viva Glint, including Copilot Highlights, is on for the whole tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage"
      docs: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaGlint -FeatureId <featureId from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Choose On or Off. On is the default configuration. Global, Viva Glint Tenant or AI Administrator. Changes can take up to 24 hours."
  - governs: "Which people or groups have Copilot in Viva Glint turned on or off, overriding the org-wide setting"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Custom policies for people or groups > Create policy"
      docs: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaGlint -FeatureId <featureId from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -GroupIds <group email addresses>"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Choose On for specific people or Off for specific people and add users or groups. Off policies take highest precedence."
  - governs: "Which Glint users can view dashboards and reports, and so see the Highlights card"
    scope: "group"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Employees > User Roles > role > Permissions > Reporting"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "The View Dashboard and Reports permission. Viva Glint Service Admins manage user roles. Access across roles is cumulative."
  - governs: "Separate switch for Copilot Highlights apart from the rest of Copilot in Viva Glint"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states there is no separate toggle: Highlights follows the Copilot in Viva Glint setting."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-22T23:30:25"
changes:
  - date: "2026-12-11"
    note: "New briefing: Copilot Highlights in Viva Glint reports, on by default with Copilot in Viva Glint, with its VFAM controls and Glint user role gate."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 77 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 85 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 92 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 92
  confirmed: 91
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "530e98cf9e11da6bb430411f82ba9ec4"
---

## What's changing

Copilot Highlights adds an AI-generated summary card to the top of the **Team Summary** and **Executive Summary** reports in Viva Glint, so managers, HR leaders and organisational leaders get a written digest of their survey results without typing a prompt. The collapsible card has up to three sections: **Overview and key outcomes** (response rate, key outcome score, top strengths), **Team scores** (largest increases and decreases, highest and lowest scoring teams) and **Your top opportunities** (up to three items with scores, benchmark comparisons and a pattern classification). Sections are hidden where the data is not there; frontline managers without subteams do not see Team scores.

The roadmap item says general availability adds multilingual summaries. Microsoft Learn states that summaries are generated in the language configured for the user's Viva Glint dashboard experience, and that all Viva Glint supported languages are supported.

It arrives switched on. Microsoft documents Copilot in Viva Glint as enabled by default, and Copilot Highlights as automatically available whenever Copilot in Viva Glint is turned on, with no separate toggle. It works on Recurring and Ad hoc programs for the latest two survey cycles, so results already published get a summary too. It does not appear on custom report templates (including templates migrated from LinkedIn Glint), in View As, on reports that are empty because of insufficient data or suppression, or for Microsoft Entra cross-tenant guest users.

The roadmap item is **Launched**, with a target of April CY2026, as General Availability for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

An AI-written reading of engagement results now sits above the numbers that every manager with dashboard access opens. Highlights reads nothing new: Microsoft states it summarises only the data in the loaded report and respects the same confidentiality thresholds as dashboards. The exposure is therefore in how the summary is read: which score changes it calls notable, which teams it names as lowest scoring, and whether managers treat it as the result. The interpretation rules are applied automatically and cannot be customised.

If nobody acts, every user whose Glint user role lets them view dashboards sees the card, because Copilot in Viva Glint is on by default. Organisations that need HR, legal or works council sign-off before AI is used on employee feedback should check now that the org-wide setting and any group policies match that decision. Microsoft's own example of a reason to exclude a group is European users pending works council approval.

## Risk assessment

**Data exposure**
- Highlights uses only data visible in the loaded report, with no external data or cross-survey aggregation, and respects Glint's confidentiality thresholds and suppression. Glint's default minimums are 5 responses for rating questions and 10 for comments, configurable per survey program. The control is the Glint user role's data access, not a Copilot setting.
- Glint user roles are cumulative: a user in several roles sees the union of their access. Highlights summarises whatever that union reveals, so an over-broad combination now arrives as a ready-made summary.
- Processing location: for EU customers LLM processing stays within the EU Data Boundary; for non-EU customers calls go to the closest available data centres and, during high utilisation, may be routed to other regions where capacity is available.
- Microsoft states that raw survey responses, prompts and respondent user attributes processed by Copilot in Viva Glint are not used to train foundation LLMs, and that Highlights does not share data with Microsoft Copilot.

**Security & identity**
- Two independent gates decide who sees the card: the Viva Feature Access Management (VFAM) policy for Copilot in Viva Glint, and a Glint user role that can view dashboards. VFAM does not change Glint user role permissions or data access.
- Microsoft Entra cross-tenant guest users never see Copilot in Viva Glint, whatever the VFAM policy says.

**Autonomy & actions**
- The card is generated from a system-generated prompt and built-in interpretation rules rather than a user prompt, and regenerates when filters, benchmarks or settings change. Microsoft warns that summaries may occasionally contain inaccuracies; users report issues with the thumbs up/down controls on the card.

**Change & support**
- Expect questions about why some leaders see the card and others do not: custom report templates, View As, empty or suppressed reports and guests all go without it.
- Copilot access policy changes in the Microsoft 365 admin center can take up to 24 hours to reach users, and Microsoft advises against further changes to the same policy within 24 hours.

## Cost and licensing

**Licence.** A licence for Viva Glint, Microsoft Viva Suite, or Microsoft Viva Workplace Analytics and Employee Feedback is required to access Copilot in Viva Glint, and a licence for Microsoft Copilot is not required (Manage Viva Glint Copilot access in Microsoft 365 admin center; Data, privacy, and security for Microsoft Copilot in Viva Glint). Copilot Highlights is part of Copilot in Viva Glint and is available whenever that is turned on.

**Meter.** The licence requirements on those pages name no Copilot Credits charge, meter or add-on for Copilot in Viva Glint.

**Indirect costs.** Admin time to set VFAM policies and review Glint user roles, manager briefings, and any consultation your organisation requires before AI is used on employee feedback.

## Scope

- **Who sees it:** users with Copilot in Viva Glint enabled and a Glint user role with dashboard access. The Highlights page lists permission to view dashboards and view comments; the access page says users with Dashboard and Reports access can use Copilot Highlights.
- **Who configures it:** Global Administrators, Viva Glint Tenant Administrators and AI Administrators, through VFAM in the Microsoft 365 admin center (see the notes under the controls table).
- **Programs and reports:** Recurring and Ad hoc programs, latest two survey cycles; Team Summary and Executive Summary reports only, whether on the dashboard or opened directly. Not custom report templates.
- **Languages:** the user's Viva Glint dashboard language; all Viva Glint supported languages.
- **Excluded:** Microsoft Entra cross-tenant guest users.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), Web, as the roadmap record lists them.

## Governance guidance

### Before rollout
- Decide with HR and, where required, employee representatives whether Copilot in Viva Glint stays on for everyone, then set the **Org-wide setting** in Microsoft 365 admin center > Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint.
- Create an **Off for specific people** custom policy, scoped to a Microsoft Entra group, for any population that has not approved AI summaries of survey results; Off policies take precedence over On policies and the org-wide setting.
- Review which Glint user roles hold the **View Dashboard and Reports** permission, and audit users who hold several roles, since their combined access is what Highlights summarises.
- Check whether your managers use default Team Summary and Executive Summary reports or custom templates, which get no Highlights card.

### At rollout
- Allow up to 24 hours for a policy change to take effect, and do not edit the same policy again within that time.
- Share Microsoft's manager guide and tell managers that the card covers only the report they have loaded, may hide sections, may contain inaccuracies and appears in their dashboard language.
- Point managers to the thumbs up/down controls on the card for reporting wrong summaries.

### After rollout
- Spot-check that the right people are in or out with Get-VivaModuleFeatureEnablement -ModuleId VivaGlint for named users.
- Revisit Off policies as consultations conclude, rather than leaving pilot exclusions in place indefinitely.
- Collect manager feedback on the summaries after the next survey cycle closes and feed recurring errors back through the card's feedback controls.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in Viva Glint, including Copilot Highlights, is on for the whole tenant</strong><br><small>Tenant</small><br><small class="controls__note">Choose On or Off. On is the default configuration. Global, Viva Glint Tenant or AI Administrator. Changes can take up to 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Manage settings for Microsoft Copilot in Viva Glint › Org-wide setting › Manage <a href="https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaGlint -FeatureId &lt;featureId from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which people or groups have Copilot in Viva Glint turned on or off, overriding the org-wide setting</strong><br><small>Group</small><br><small class="controls__note">Choose On for specific people or Off for specific people and add users or groups. Off policies take highest precedence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Manage settings for Microsoft Copilot in Viva Glint › Custom policies for people or groups › Create policy <a href="https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaGlint -FeatureId &lt;featureId from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -GroupIds &lt;group email addresses&gt;</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Glint users can view dashboards and reports, and so see the Highlights card</strong><br><small>Group</small><br><small class="controls__note">The View Dashboard and Reports permission. Viva Glint Service Admins manage user roles. Access across roles is cumulative.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Employees › User Roles › role › Permissions › Reporting <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Copilot Highlights apart from the rest of Copilot in Viva Glint</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states there is no separate toggle: Highlights follows the Copilot in Viva Glint setting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Two settings decide whether a user sees Copilot Highlights, and both must allow it: the VFAM policy for Copilot in Viva Glint (enablement) and the user's Glint user role (permissions and data access). Microsoft states that VFAM policies do not replace or modify Glint user role permissions.

The VFAM switch covers Copilot in Viva Glint as a whole, so turning it off for a group removes Copilot Highlights and comment summarisation together. Policy precedence: custom Off policies first, then custom On policies, then the org-wide setting for everyone not covered by a custom policy.

Roles: the Glint access page names Global Administrators, Viva Glint Tenant Administrators and AI Administrators; the general VFAM feature table lists Global admin for Copilot in Viva Glint. The PowerShell route needs Exchange Online PowerShell 3.2.0 or later; get the FeatureId with Get-VivaModuleFeature -ModuleId VivaGlint. PowerShell allows up to 10 policies per feature, each assigned to up to 20 users or groups, plus one tenant-wide policy set with -Everyone.

Glint user roles are managed by Viva Glint Service Admins inside the Glint app, not in the Microsoft 365 admin center. Microsoft Learn documents no API for Glint user role permissions at the time of writing (December 2026); the page documents CSV import and export of role members.

## Open questions

- Will Microsoft add a switch for Copilot Highlights separate from comment summarisation, so an organisation can keep one without the other? Watch Message center and the Copilot Highlights in Viva Glint page.
- Will Copilot Highlights extend to custom report templates, including those migrated from LinkedIn Glint, which it does not cover today?
- For non-EU tenants, which regions can LLM calls be routed to during high utilisation? Watch the Data, privacy, and security for Microsoft Copilot in Viva Glint page.
- Will the interpretation thresholds that decide which score changes and benchmark gaps are called notable become configurable?

<!-- rationale
risk: Medium. It is on by default and puts an AI interpretation of employee feedback in front of every manager with dashboard access, but it reads only the report the user can already see and respects Glint's confidentiality thresholds.
cost: None. Microsoft states that a Viva Glint, Viva Suite or Viva Workplace Analytics and Employee Feedback licence is required for Copilot in Viva Glint and that a Microsoft Copilot licence is not.
impact: Medium. Managers, organisational leaders and HR users who open Team Summary or Executive Summary reports see the new card; survey takers see no change.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The tenant switch is at Microsoft 365 admin center > Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage. | Found: Select Settings > Viva. ... Select Viva Glint and choose Manage settings for Microsoft Copilot in Viva Glint. ... select Manage in the Org-wide setting section. ... Choose On. | Fix: Set controls[0].ui.path and the displayed route to 'Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage > On or Off'. The existing route reaches the correct pane but stops before its setting. | Source: https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Custom policies are at Microsoft 365 admin center > Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Custom policies for people or groups > Create policy. | Found: In the same Manage Microsoft Copilot in Viva Glint pane, select Create policy in the Custom policies for people or groups section. ... Select Off for specific people. | Fix: Set controls[1].ui.path and the displayed route to 'Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Custom policies for people or groups > Create policy > On for specific people or Off for specific people'. The existing route stops on the correct policy page. | Source: https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Reporting permissions are at Viva Glint admin dashboard > Configuration > Employees > User Roles > role > Permissions > Reporting. | Found: Select the Configuration symbol. ... In the Employees section, select User Roles. ... Select Permissions. ... Reporting ... View Dashboard and Reports permission. | Fix: Set controls[2].ui.path and the displayed route to 'Configuration > Employees > User Roles > role > Permissions > Reporting > View Dashboard and Reports'. The existing route reaches the correct permissions section but stops before the named control. | Source: https://learn.microsoft.com/viva/glint/setup/set-up-user-roles
- [supported, minor] title; summary; What's changing; rationale: impact / behaviour: Copilot Highlights generates an AI summary of quantitative survey results at the top of Team Summary and Executive Summary reports. | Found: Copilot Highlights automatically summarizes your quantitative survey results, including scores, trends, team differences, and top opportunities, in a card at the top of supported reports. | Fix: Add: 'The Copilot FAQ says Copilot in Viva Glint does not take quantitative survey results into consideration, which conflicts with the dedicated Highlights documentation.' Cite https://learn.microsoft.com/viva/glint/setup/copilot-faqs alongside the existing Highlights sources. | Source: https://learn.microsoft.com/viva/glint/copilot/copilot-admin-intro
- [unsupported, minor] rationale: impact / behaviour: Survey takers see no change. | Found: Searched: "Copilot Highlights" "survey takers". Read the Highlights page, Copilot introduction, manager guide and user roles page. They describe report access and survey-taker roles but do not state that survey takers see no change. | Fix: Remove '; survey takers see no change' from the impact rationale. Retain the statement about managers, organisational leaders and HR users opening Team Summary or Executive Summary reports.
-->
