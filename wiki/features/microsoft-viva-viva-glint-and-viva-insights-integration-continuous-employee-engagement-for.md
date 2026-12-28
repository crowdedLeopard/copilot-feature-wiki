---
title: "Viva Glint: continuous Viva Insights workplace metrics for leaders and managers between surveys"
slug: "microsoft-viva-viva-glint-and-viva-insights-integration-continuous-employee-engagement-for"
roadmapId: 518289
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to show Viva Insights work-life balance and collaboration metrics beside Viva Glint survey results, between survey cycles, for leaders and managers. The default is not stated; check the Insights-to-Glint consent, exclusions and role access."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Viva Glint needs a Viva Suite or Viva Glint subscription. The Insights-to-Glint integration needs a Viva Insights tenant and Premium Viva Insights licences, and Glint receives metrics only for employees with a paid Viva Insights licence. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["viva-glint","viva-insights","viva-feature-access-management","privacy","analytics"]
sources:
  - title: "Microsoft 365 Roadmap 518289"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518289"
    kind: "roadmap"
  - title: "Send Viva Insights data into Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/insights-to-glint"
    kind: "learn"
  - title: "Export Viva Insights data to Viva Glint"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/export-insights-data-glint"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-glint-and-viva-insights-integration-exclusion-list-for-data-sharing","viva-feature-access-management"]
controls:
  - governs: "Whether Viva Insights data is shared with Viva Glint at all"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > Manage data sharing with Glint > I authorize sharing data with Glint"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/export-insights-data-glint"
    api: null
    note: "Only the Microsoft 365 Global admin can enable sharing; Global Reader, Exchange admin and Insights admin can view it. Covers the existing integration."
  - governs: "Which people and groups are excluded from Viva Insights data shared with Viva Glint"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <ModuleId> -FeatureId <FeatureId from Get-VivaModuleFeature> -Name <policyName> -IsFeatureEnabled $false -GroupIds <groups>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Feature 'Allow data sharing from Viva Insights', Access setting Off, applied to Specific people and groups. Global Administrators or roles assigned at feature level."
  - governs: "Which Viva Insights attributes Viva Glint imports and which Glint user roles can see them"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Microsoft Viva Integrations > Viva Insights > Import Viva Insights data > Manage Integration"
      docs: "https://learn.microsoft.com/viva/glint/setup/insights-to-glint"
    api: null
    note: "Viva Glint admin. Each attribute's roles get access in report filters, report sections or comment filters. Deleting an attribute deletes its imported data."
  - governs: "Switch for the continuous workplace metrics in Viva Glint specifically"
    scope: "tenant"
    ui: null
    api: null
    note: "The VFAM feature table lists no feature for these metrics at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-12T23:01:05"
changes:
  - date: "2026-12-05"
    note: "New briefing: planned continuous Viva Insights metrics in Viva Glint, with the integration's consent, exclusion and role-access controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 65
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "8b5a4bbd23d96a4d70dcba576941c84f"
---

## What's changing

Microsoft plans to show Viva Insights workplace metrics beside survey results in Viva Glint, so that leaders and managers can follow how their team works between survey cycles. The roadmap item describes the metrics as continuous and real-time, meant to help managers judge whether the actions they take after a survey are improving engagement. At first they cover work-life balance and collaboration, with more areas planned.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Learn documents the existing Viva Glint and Viva Insights integration that this item extends. A Global admin consents to share Viva Insights data with Viva Glint, and a Viva Glint admin chooses which Insights metrics to import as employee attributes and which Glint user roles can see each one ([Send Viva Insights data into Viva Glint](https://learn.microsoft.com/viva/glint/setup/insights-to-glint)). That import works per survey cycle: each cycle pulls 12 weeks of Insights data, if available, and data for a new cycle takes 24 to 48 hours to arrive after the cycle ends. Microsoft has not stated whether the new metrics appear on arrival for tenants that already run the integration, or how they reach Glint.

The roadmap item is **In development**, targeted for December CY2026, release phase General Availability, for Worldwide (Standard Multi-Tenant) on the Web. The Glint setup page describes data sharing from Viva Insights to Viva Glint as governed by the Microsoft Viva Preview Agreement, while the roadmap labels this item General Availability.

## Why it matters

Today Glint holds work-pattern data tied to each survey cycle. The roadmap describes an ongoing view for leaders and managers, which makes collaboration data from Viva Insights a running management signal inside an HR survey tool. HR, privacy officers and works councils will want to know which managers see it, for which teams and how often it changes before managers start using it to judge their teams.

Microsoft has not stated what happens on arrival. No source says the existing integration changes, so treat today's consent, exclusion policy and per-role attribute access as the documented controls, and check how they are set before the December CY2026 target.

## Risk assessment

**Data exposure**
- The Glint setup page says Viva Glint stores a copy of the shared Insights data, which can be deleted from Viva Glint at any time. Microsoft has not said whether the continuous metrics are copied into Glint the same way.
- Both products default to a confidentiality threshold of five, and Glint enforces the higher of the two. Higher Viva Insights thresholds are enforced in Glint only for user roles granted access to Viva Insights attributes, so role access decides which threshold a manager meets.

**Security & identity**
- Only the Microsoft 365 Global admin can enable sharing of Viva Insights data with Glint; Global Reader, Exchange admin and Insights admin can view the setting. Clearing the consent makes an in-progress request to send data fail.

**Autonomy & actions**
- No change: the roadmap describes metrics that leaders and managers read, and no automated action.

**Change & support**
- Managers may read the metrics as live. In the integration today, Viva Insights runs reports from Sunday to Sunday, and Glint receives metric data only for employees who have a paid Viva Insights licence, so a team's figures can leave out unlicensed members. Plan manager guidance on what the numbers cover.

## Cost and licensing

- **Licence:** the [Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams) page says a Viva Suite or Viva Glint subscription plan is required to use Viva Glint. The [Send Viva Insights data into Viva Glint](https://learn.microsoft.com/viva/glint/setup/insights-to-glint) page says the integration needs a Viva Insights tenant and Premium Viva Insights licences. The [Export Viva Insights data to Viva Glint](https://learn.microsoft.com/viva/insights/advanced/admin/export-insights-data-glint) page says Glint receives metric data only for employees with a paid Viva Insights licence.
- **Meter:** Microsoft publishes no meter or separate price for this feature at the time of writing (December 2026).
- **Indirect cost:** HR and privacy time to agree who sees the metrics and who is excluded, and manager communications.
- **Not yet published:** any licence or price specific to the continuous metrics.

## Scope

- **Users:** leaders and managers in Viva Glint, according to the roadmap. In the integration today, metric data exists only for employees with a paid Viva Insights licence.
- **Roles:** the Global admin gives the tenant consent; the Viva Glint admin sets up the integration and role access to each attribute; a VFAM (Viva Feature Access Management) policy needs a Global Administrator or a role assigned at feature level.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The Glint setup page says the Glint and Insights integration is currently not available in GCC.
- **Platform:** Web.
- **Prerequisites (existing integration):** the Global admin's consent to share Viva Insights data, then the Glint admin's integration setup.

## Governance guidance

### Before rollout
- Check whether a Global admin has authorised sharing under Settings > Viva > Viva Insights > Add-on Plan > Manage data sharing with Glint in the Microsoft 365 admin center.
- Review, in the Viva Glint admin dashboard under Configuration > Microsoft Viva Integrations > Viva Insights, which Glint user roles can see each Insights attribute in report filters, report sections and comment filters.
- Agree with HR, privacy and works council representatives which people or groups to exclude, and create a VFAM policy for 'Allow data sharing from Viva Insights' with the Access setting Off for them.
- Ask Microsoft whether the continuous metrics use the same consent, exclusions and confidentiality thresholds as the integration.

### At rollout
- Watch Message center and the Glint integration pages for how the metrics are switched on and which roles see them.
- Brief leaders and managers on what the metrics measure and which employees they leave out.

### After rollout
- Recheck the membership of excluded groups on a schedule, because group changes can take up to 24 hours to affect feature access.
- Revisit role access to Insights attributes when Microsoft adds metric areas beyond work-life balance and collaboration.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Viva Insights data is shared with Viva Glint at all</strong><br><small>Tenant</small><br><small class="controls__note">Only the Microsoft 365 Global admin can enable sharing; Global Reader, Exchange admin and Insights admin can view it. Covers the existing integration.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Manage data sharing with Glint › I authorize sharing data with Glint <a href="https://learn.microsoft.com/viva/insights/advanced/admin/export-insights-data-glint" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which people and groups are excluded from Viva Insights data shared with Viva Glint</strong><br><small>Group</small><br><small class="controls__note">Feature 'Allow data sharing from Viva Insights', Access setting Off, applied to Specific people and groups. Global Administrators or roles assigned at feature level.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;ModuleId&gt; -FeatureId &lt;FeatureId from Get-VivaModuleFeature&gt; -Name &lt;policyName&gt; -IsFeatureEnabled $false -GroupIds &lt;groups&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Viva Insights attributes Viva Glint imports and which Glint user roles can see them</strong><br><small>Tenant</small><br><small class="controls__note">Viva Glint admin. Each attribute's roles get access in report filters, report sections or comment filters. Deleting an attribute deletes its imported data.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Microsoft Viva Integrations › Viva Insights › Import Viva Insights data › Manage Integration <a href="https://learn.microsoft.com/viva/glint/setup/insights-to-glint" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch for the continuous workplace metrics in Viva Glint specifically</strong><br><small>Tenant</small><br><small class="controls__note">The VFAM feature table lists no feature for these metrics at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The controls in the table govern the existing Viva Insights to Viva Glint data sharing. Microsoft has not described how the continuous metrics reach Glint, so whether these controls apply to them is not yet documented at the time of writing (December 2026).

- The consent is tenant-wide and set only by the Global admin. The VFAM exclusion narrows who is shared within it.
- VFAM allows a maximum of 10 policies per feature for users and groups, each assigned to at most 20 users or groups, and changes take effect within 24 hours. Where several policies apply, the most restrictive one assigned to the user or group wins.
- Role access is set per Insights attribute in Glint, and that setting also decides where the higher Viva Insights confidentiality threshold is enforced.

## Open questions

- Are the continuous metrics on for tenants that already share Insights data with Glint, or does a Glint admin turn them on? Watch Message center.
- Do they pass through the same Global admin consent and 'Allow data sharing from Viva Insights' exclusions, and do per-attribute role settings and confidentiality thresholds apply to manager views?
- How often do the metrics refresh, given that Viva Insights runs reports from Sunday to Sunday?
- Which leader and manager roles see them, and for which part of the organisation?
- Does General Availability take Insights-to-Glint data sharing out of the Microsoft Viva Preview Agreement? Watch the Send Viva Insights data into Viva Glint page.

<!-- rationale
risk: Medium. Managers get an ongoing view of their team's work-pattern data from Viva Insights. The consent, exclusion policy and per-role attribute access documented for the existing integration are the controls in place, but Microsoft has not said they govern the new metrics.
cost: Low. The integration already needs a Viva Suite or Viva Glint subscription and Premium Viva Insights licences; no licence, price or meter specific to this feature is published, so the known cost is admin and HR time.
impact: Medium. Leaders and managers who read Viva Glint survey results are the people who see the metrics; the roadmap describes no change for other employees.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; rendered controls table; Governance guidance: Before rollout / admin-path: Configuration > Microsoft Viva Integrations > Viva Insights > Import Viva Insights data > Manage Integration reaches the existing integration's imported-attributes page. | Found: Select Manage Integration. The Import Viva Insights data page opens. ... Use the ellipses next to each behavior to open a dropdown menu, providing options for you to edit, customize, or delete. | Fix: Extend controls[2].ui and the rendered route to 'Configuration > Microsoft Viva Integrations > Viva Insights > Import Viva Insights data > Manage Integration > attribute > Edit'. Use that same full route in the checklist for reviewing existing attribute roles. The cited page says to check or uncheck roles or filters there. | Source: https://learn.microsoft.com/viva/glint/setup/insights-to-glint
-->
