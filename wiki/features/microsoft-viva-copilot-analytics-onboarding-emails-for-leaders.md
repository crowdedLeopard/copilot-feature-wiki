---
title: "Viva Insights: automated onboarding emails introduce leaders to the Copilot Dashboard"
slug: "microsoft-viva-copilot-analytics-onboarding-emails-for-leaders"
roadmapId: 511801
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft has launched automated, role-targeted emails that point leaders to the Copilot Dashboard in Viva Insights. Learn documents no setting for these emails, so plan to tell leaders and the help desk to expect them."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn states the Copilot Dashboard is available to customers with a Microsoft 365 or Office 365 business or enterprise subscription and an active Exchange Online account. Nothing specific to the onboarding emails is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-insights","copilot-analytics","onboarding","adoption","viva-feature-access-management","m365-copilot"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Viva: Copilot Analytics - Onboarding emails for Leaders"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=511801"
    kind: "roadmap"
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "View and customize your general settings"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/general-settings"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
videos: []
related: ["microsoft-viva-access-management-for-copilot-analytics","viva-feature-access-management","m365-admin-center-new-feature-access-management-ui-in-admin-center"]
controls:
  - governs: "Whether leader onboarding emails for the Copilot Dashboard are sent"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting or Viva feature access management feature for these emails is documented."
  - governs: "Whether the Viva Insights web app, including the Copilot Dashboard, is on for the tenant, groups or users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "On by default. Turning it off disables the entire app, including the Copilot Dashboard. Governs access, not the emails."
  - governs: "Whether senior leaders are given Copilot Dashboard access automatically"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AutoCxoIdentification -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Listed as Copilot Dashboard Auto Enablement. Enabled by default; tenant-level policies only. Governs access, not the emails."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-11"
    note: "New briefing: automated leader onboarding emails for the Copilot Dashboard, with the dashboard access controls that decide what leaders can open."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 55
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "3075f25cc2f7a699f77ace7e3c9623da"
---

## What's changing

The roadmap item describes automated, role-targeted onboarding emails for leaders, intended to drive discovery of the Copilot Dashboard in Viva Insights (the dashboard of Copilot readiness, adoption, impact and sentiment metrics in the Viva Insights web app). Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item does not say which leaders receive the emails, how often they are sent, what they contain, or whether they are on by default. Microsoft has not stated what happens on arrival. The Viva Insights general settings page documents three other notification emails (analyst, admin and delegate notifications) and does not mention leader onboarding emails at the time of writing (December 2026).

The roadmap item lists the feature as **Launched**, General Availability, with a target of May CY2026, for Worldwide (Standard Multi-Tenant) on the web.

## Why it matters

These emails are Microsoft's own adoption campaign aimed at the people who decide on Copilot investment. A leader who has not heard of the Copilot Dashboard may receive one before the Copilot or Viva service owner has briefed them, and may ask why they can or cannot open it, or forward it to IT as suspected phishing. Expect questions to reach the help desk rather than the Viva Insights administrator.

No source describes the emails granting access. Which leaders can open the dashboard is still decided by the Viva Insights web app setting and by automatic access for senior leaders, which Microsoft documents as enabled by default. Reviewing those two controls now tells you who will land on a working dashboard after clicking through.

## Risk assessment

**Data exposure**
- No new data access is described: the roadmap item describes emails that drive discovery of the existing dashboard. What a leader sees there is governed by the dashboard's existing rules, such as the minimum group size for group-level metrics, which by default is 10 employees.

**Security & identity**
- Unexpected automated emails that link to an analytics portal look like a common phishing pattern. Brief the security operations team so reported copies are recognised.

**Autonomy & actions**
- No change described: the roadmap item describes emails only, and no source describes them acting in the tenant.

**Change & support**
- Leaders may click through to a dashboard they cannot open, or that shows little data if organisational data (manager hierarchy) has not been uploaded. Microsoft Learn documents no setting that turns these emails off at the time of writing (December 2026), so communication is the main lever.

## Cost and licensing

The Copilot Dashboard in Viva Insights is available to customers with a Microsoft 365 or Office 365 business or enterprise subscription and an active Exchange Online account, according to the [Copilot Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard). The same page says users don't need a paid Viva Insights licence or a Microsoft Copilot licence for dashboard access. Microsoft has published nothing specific to the onboarding emails. The indirect cost is the time to brief leaders, the help desk and security operations.

## Scope

- **Recipients:** leaders, as the roadmap item puts it. Microsoft has not said how leaders are identified for these emails.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platform:** Web.
- **Related access rule:** in tenants with at least 2,500 users with an Entra ID where most users sit in a single reporting line, users in the top three levels with a significant portion of the organisation in their reporting line get dashboard access automatically.
- **Roles:** the dashboard settings page names the AI Administrator for the web app and auto-enablement controls, and notes that Microsoft 365 Global Administrators can manage all of its settings.

## Governance guidance

### Before rollout
- Tell senior leaders and their assistants that Microsoft may email them about the Copilot Dashboard, and who internally owns it.
- Brief the help desk and security operations so reported copies of the email are recognised and not escalated as phishing.
- Check whether automatic dashboard access for senior leaders is still enabled in your tenant, and decide whether to keep it.

### At rollout
- Confirm that the leaders you expect to use the dashboard can open the Viva Insights web app, and grant access where needed.
- Check that organisational data with manager hierarchy is uploaded, so leaders who click through see group-level data.

### After rollout
- Review the Viva Feature Access Management change logs in Microsoft Purview after changing any access policy.
- Watch Message center and the Viva Insights general settings page for an email preference or opt-out for these onboarding emails.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether leader onboarding emails for the Copilot Dashboard are sent</strong><br><small>Tenant</small><br><small class="controls__note">No setting or Viva feature access management feature for these emails is documented.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Viva Insights web app, including the Copilot Dashboard, is on for the tenant, groups or users</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Turning it off disables the entire app, including the Copilot Dashboard. Governs access, not the emails.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether senior leaders are given Copilot Dashboard access automatically</strong><br><small>Tenant</small><br><small class="controls__note">Listed as Copilot Dashboard Auto Enablement. Enabled by default; tenant-level policies only. Governs access, not the emails.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AutoCxoIdentification -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or user setting for the leader onboarding emails at the time of writing (December 2026). The two dashboard access controls govern what a leader can open after clicking the email, not whether the email is sent. Automatic access supports tenant-level policies only; user- and group-level policies for it don't take effect. Viva feature access policy changes take effect within 24 hours, and the most restrictive policy assigned to a user applies.

## Open questions

- Which leaders receive the onboarding emails: those given automatic dashboard access, those with any dashboard access, or another group? Watch the Copilot Dashboard page on Microsoft Learn.
- Are the emails on by default, and is there a tenant setting or a Viva Feature Access Management feature to turn them off? Watch Message center and the feature access management feature table.
- Can a recipient unsubscribe, as with the delegate and admin notification emails in Viva Insights general settings?
- Are the emails sent to leaders who cannot open the dashboard, for example where the Viva Insights web app is turned off for them?

<!-- rationale
risk: Low. The roadmap item describes emails that drive discovery of an existing dashboard; who can open it stays under the existing Viva Insights web app and automatic access controls.
cost: Low. The Copilot Dashboard comes with a Microsoft 365 or Office 365 business or enterprise subscription; the only cost the sources show is the time to brief leaders and the help desk.
impact: Medium. The roadmap item targets leaders, a specific group; most employees will not notice, but leaders receiving unexpected Microsoft emails will.
-->

<!-- verifier-findings (2026-12-11, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: The dashboard is available to customers with a Microsoft 365 or Office 365 business or enterprise subscription. | Found: The Microsoft Copilot Dashboard in Viva Insights is available to customers with a Microsoft 365 or Office 365 business or enterprise subscription and an active Exchange Online account | Fix: After the dashboard entitlement statement, add: 'Microsoft's environment requirements page separately states that at least 50 assigned Viva Insights licenses are required for dashboard access, whereas the dashboard page describes broader access and a one-Copilot-license data-processing threshold.' Cite https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements, whose Manager, leader, and advanced analysis section says: 'At least 50 assigned Viva Insights licenses are required to access advanced analysis and the Microsoft Copilot Dashboard.' | Source: https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard
- [supported, minor] controls[1].api / command: Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId "Viva Insights web app" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone creates a tenant-wide policy disabling the web app. | Found: Example: Turn off the Viva Insights web app for all users in your tenant ModuleId : VivaInsights FeatureId : Viva Insights web app Name : DisableFeatureForAll IsFeatureEnabled : false Everyone | Fix: Add https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy to sources. The existing settings page supplies the feature ID and values; the cmdlet reference supplies the verified parameter syntax, including -Everyone and -IsFeatureEnabled. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] controls[2].api / command: Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AutoCxoIdentification -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone disables automatic dashboard access for the tenant. | Found: you can manage access for your tenant using the Add-VivaModuleFeaturePolicy cmdlet ... ModuleId : VivaInsights FeatureId : AutoCxoIdentification Name : DisableFeatureForAll IsFeatureEnabled : false Everyone | Fix: Add https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy to sources to cite the parameter syntax used by this call; retain the settings page for the AutoCxoIdentification feature ID and tenant-level example. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] Scope: Roles / role: The dashboard settings page names AI Administrator as the role for the web app control. | Found: Enable or disable the Viva Insights web app Applies to: AI Administrator | Fix: After the Roles bullet, add: 'The feature access management table instead lists Global admin for the Viva Insights web app and Copilot Dashboard Auto Enablement controls.' Cite https://learn.microsoft.com/viva/feature-access-management alongside the existing dashboard settings page. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] Scope: Roles / role: The dashboard settings page names AI Administrator as the role for the auto-enablement control. | Found: Turn off Viva Insights web app auto-enablement with PowerShell Applies to: AI Administrator | Fix: Use the same single qualification requested for the web app role: 'The feature access management table instead lists Global admin for the Viva Insights web app and Copilot Dashboard Auto Enablement controls.' The conflicting table is at https://learn.microsoft.com/viva/feature-access-management. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist tells administrators to check an organizational-data upload, but the controls table has no corresponding entry. | Found: Check that organisational data with manager hierarchy is uploaded, so leaders who click through see group-level data. / The controls table lists only email delivery, web app access and automatic dashboard access. | Fix: Remove the At rollout bullet 'Check that organisational data with manager hierarchy is uploaded, so leaders who click through see group-level data.' It has no matching controls-table entry; no additional control row is requested.
-->
