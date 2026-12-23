---
title: "Copilot Dashboard: satisfaction rate from users' thumbs up and thumbs down on Microsoft 365 Copilot"
slug: "microsoft-viva-satisfaction-rate-metric-for-m365-copilot-in-copilot-dashboard"
roadmapId: 496655
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "The Copilot Dashboard in Viva Insights shows a Satisfaction rate card built from users' thumbs up and thumbs down reactions to Copilot. Dashboard viewers see it; admins should check who has dashboard access and the minimum group size."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with the Copilot Dashboard, which Microsoft Learn says is available to any customer with a Microsoft 365 or Office 365 business or enterprise subscription and Exchange Online. Data processing needs at least one Copilot licence (with the Viva Insights service plan) or 50 Viva Insights licences."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-insights","copilot-analytics","m365-copilot","adoption","analytics","viva-feature-access-management","privacy"]
sources:
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Manage Microsoft feedback for your organization"
    url: "https://learn.microsoft.com/privacy/microsoft-365/feedback/feedback-manage"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 496655"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496655"
    kind: "roadmap"
videos: []
related: ["viva-feature-access-management","microsoft-viva-copilot-dashboard-trendline-additions","microsoft-viva-insights-new-copilot-metrics-available","microsoft-viva-copilot-dashboard-targeted-audience-surveys","usage-reports"]
controls:
  - governs: "Who can open the Copilot Dashboard, and with it the Satisfaction rate card"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. The PowerShell policy turns the whole Viva Insights web app on or off, at tenant, group or user level; changes take effect in 24 hours."
  - governs: "Minimum group size for group-level Copilot Dashboard metrics, including satisfaction rate"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "AI Administrator or Viva Insights Administrator. Default 10 employees; must be at least five. For tenants without a Viva Insights licence."
  - governs: "Separate switch to hide the Satisfaction rate card"
    scope: "tenant"
    ui: null
    api: null
    note: "Not in the Viva feature access management feature list at the time of writing (December 2026); dashboard access is the nearest control."
confidence: "high"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-03-27T22:15:31"
changes:
  - date: "2026-12-04"
    note: "New briefing: Satisfaction rate card in the Copilot Dashboard, with its display threshold, licensing and access controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 59 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 68 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 67 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-23"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 64
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "8632362ca8a680f885d2aa1596d71c34"
---

## What's changing

The Microsoft Copilot Dashboard in Viva Insights now reports a **Satisfaction rate** for Microsoft 365 Copilot: the percentage and count of thumbs up reactions out of all thumbs up and thumbs down reactions users gave to Copilot responses across Microsoft 365 apps. Microsoft Learn says it is calculated over a rolling 28-day period.

The card sits at the top of the dashboard's Impact page beside **Copilot actions taken** and **Copilot assisted hours**, with a trend over the previous six months. Viewers can select **Satisfaction rate** under **Metric** and use **View by** to break it down by groups, organisation, job function or licence type. The rate only shows when there are at least 30 feedback responses from at least five unique users in the 28-day window; otherwise the card says there is not enough feedback.

Microsoft Learn documents the card as part of the dashboard with no separate setting to enable it, and dashboard access is on by default: the Viva Insights web app is on by default and eligible users are enabled for the dashboard automatically. The roadmap item is **Launched** (General Availability), with a target of March CY2026, for Worldwide (Standard Multi-Tenant) on Teams and Surface Devices and Web.

## Why it matters

The card gives leaders a sentiment figure drawn from reactions users already give, so expect it to be quoted in licence renewal and adoption discussions. Microsoft Learn suggests reading it alongside usage: a group with high usage and low satisfaction may be struggling and need targeted enablement.

If nobody acts, the card appears for everyone who already has dashboard access. The decisions are who should see group-level sentiment, and whether the minimum group size is high enough for your works council or privacy commitments. Expect the figure to be thin in small tenants, because it needs 30 reactions from five people before it shows anything.

## Risk assessment

**Data exposure**
- The card shows aggregated counts and percentages of thumbs up and thumbs down reactions. Group breakdowns are hidden for groups smaller than the minimum group size (default 10, settable down to five), which is the control for re-identification risk.

**Security & identity**
- No change to identity or permissions. Who sees the card is decided by Copilot Dashboard access, which is granted automatically to eligible leaders and can be changed by an admin.

**Autonomy & actions**
- No change: the feature is a report and takes no action.

**Change & support**
- Leaders may read a low rate as a product failure. The rate depends on how many users press thumbs up or down at all, so a small, self-selected sample can swing it; expect questions to the Copilot service owner.

## Cost and licensing

- **Licence:** the [Copilot Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard) states the dashboard is available to any customer with a Microsoft 365 or Office 365 subscription for business or enterprise and an active Exchange Online account, and that users don't need a paid Viva Insights licence or a Microsoft Copilot licence to view it.
- **Data processing:** a minimum of 50 assigned Viva Insights licences, or one assigned Copilot licence (including the Viva Insights service plan), is required for data processing to start, which takes up to seven days.
- **Feature tiers:** tenants with 1 to 49 Copilot licences get the Adoption and Impact page but not week-level and month-level trendlines; tenants with 50 or more Copilot licences, or at least 50 Viva Insights licences, get all features.
- **Indirect cost:** admin time to review dashboard access and minimum group size, and time to brief dashboard viewers.

## Scope

- **Who is measured:** the analysed population is all employees with an assigned Copilot licence; reactions are those given to Copilot responses across Microsoft 365 apps.
- **Who sees it:** users with Copilot Dashboard access in the Viva Insights web app, granted automatically from organisational data and changeable by an admin.
- **Roles:** the settings page names the AI Administrator for dashboard access and the AI Administrator and Viva Insights Administrator for minimum group size; Microsoft 365 Global Administrators can manage all settings.
- **Data timing:** the dashboard refreshes daily and shows the previous 28 days, with a delay of up to six days.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant); Teams and Surface Devices, and Web, as the roadmap record lists them.

## Governance guidance

### Before rollout
- Review who holds Copilot Dashboard access under Manage access settings for Microsoft Copilot Dashboard, since every viewer now sees satisfaction by group.
- Confirm the minimum group size for the Copilot Dashboard meets your privacy commitments before leaders start breaking the rate down by team.
- Brief the privacy or works council lead that thumbs up and thumbs down reactions are now reported in aggregate to dashboard viewers.

### At rollout
- Tell dashboard viewers that the rate needs 30 responses from five users in 28 days and is a self-selected sample, so it is read beside usage.
- Check the Impact page shows the card; where it reports not enough feedback, note it rather than raising a support case.

### After rollout
- Compare satisfaction with usage by group monthly and target enablement at groups with high usage and low satisfaction, as Microsoft Learn suggests.
- Re-check dashboard access after organisational changes, because default-on enablement is refreshed weekly.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open the Copilot Dashboard, and with it the Satisfaction rate card</strong><br><small>User</small><br><small class="controls__note">AI Administrator. The PowerShell policy turns the whole Viva Insights web app on or off, at tenant, group or user level; changes take effect in 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for group-level Copilot Dashboard metrics, including satisfaction rate</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator or Viva Insights Administrator. Default 10 employees; must be at least five. For tenants without a Viva Insights licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch to hide the Satisfaction rate card</strong><br><small>Tenant</small><br><small class="controls__note">Not in the Viva feature access management feature list at the time of writing (December 2026); dashboard access is the nearest control.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting that hides only the Satisfaction rate card at the time of writing (December 2026); the Viva feature access management list has separate entries for Copilot Assisted Value and the Viva Insights web app, but none for this card. Removing access to the card means removing access to the dashboard, which turns off the whole Viva Insights web app for those users when done through the web app policy.
- Automatic access for eligible leaders can be switched off for the tenant with the Copilot Dashboard auto-enablement policy (`FeatureId AutoCxoIdentification`), set in PowerShell; see [Manage settings for the Copilot Dashboard](https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard).
- A unified exclusion list can hide named users from the dashboard's aggregates; it must be turned on as a policy, and takes up to three days to apply.
- The minimum group size path in the table is for tenants without a Viva Insights licence; tenants with one set it through the Viva Insights privacy settings as a Viva Insights Administrator.

## Open questions

- Which Copilot experiences' reactions are counted: does the rate include Copilot Chat, agents and Copilot in Teams meetings, or only the Microsoft 365 apps the Learn page names? Watch the Copilot Dashboard page on Microsoft Learn.
- If an administrator restricts feedback with the **Allow users to submit feedback to Microsoft** policy, does the card stop receiving reactions for those users, and does the dashboard say so? Watch [Manage Microsoft feedback for your organization](https://learn.microsoft.com/privacy/microsoft-365/feedback/feedback-manage).
- Will Microsoft add a feature access management policy to hide the Satisfaction rate card on its own, as it has for Copilot Assisted Value? Watch the Viva feature access management feature list and Message center.
- Does the satisfaction rate appear in the dashboard's metric exports? Watch the Copilot metrics export page.

<!-- rationale
risk: Low. The card shows an aggregated percentage and count of thumbs up reactions, hidden below 30 responses from five users and for groups under the minimum group size.
cost: None. Microsoft Learn states the Copilot Dashboard is available with a Microsoft 365 or Office 365 business or enterprise subscription, and viewers need no paid Viva Insights or Copilot licence.
impact: Low. Only people with Copilot Dashboard access, such as leaders enabled automatically and those an admin adds, see the new card.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The card shows aggregated counts and percentages of both thumbs-up and thumbs-down reactions. | Found: Searched: '"Satisfaction rate" "Copilot" "thumbs down" count percentage identity permissions actions'; read the dashboard Impact definition and interpretation guidance. They specify the positive-reaction count and percentage, not separate negative-reaction figures. | Fix: Replace the first Data exposure sentence with: 'The card shows the aggregated percentage and count of positive reactions (thumbs up) out of all reactions (thumbs up and thumbs down).' See https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard#impact.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The feature makes no change to identity or permissions. | Found: Searched: '"Copilot Dashboard" "satisfaction rate" "permissions"'; read the dashboard Impact section, automatic-access documentation and settings page. They describe dashboard access but do not state that this feature changes no identity or permissions. | Fix: Remove 'No change to identity or permissions.' Keep the following sentence about Copilot Dashboard access, which the cited documentation supports.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action and introduces no change in actions. | Found: Searched: '"Copilot Dashboard" "satisfaction rate" "actions"'; read the dashboard Impact description and settings page. They describe a reporting card, but do not give the categorical no-action or unchanged-behavior assurance. | Fix: Replace the bullet with: 'Microsoft documents the feature as a Satisfaction rate card reporting user reactions to Copilot responses.' See https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard#impact.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls table / command: Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId "Viva Insights web app" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone disables the web app tenant-wide. | Found: The Everyone switch specifies that the policy applies to all users in the organization. You don't need to specify a value with this switch. | Fix: Add https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy to sources. The existing settings page supplies the feature identifier and policy values; this reference confirms the cmdlet and parameters. Keep the command unchanged. | Source: https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy
- [supported, minor] controls[0].note; Scope: Roles; Governance controls table / role: The dashboard settings page assigns access management to the AI Administrator. | Found: ## Enable or disable the Viva Insights web app *Applies to: AI Administrator* | Fix: Append to controls[0].note: 'The settings page names AI Administrator; the feature-access table lists Global admin for the Viva Insights web app.' The differing table is at https://learn.microsoft.com/viva/feature-access-management#viva-features-management. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
-->
