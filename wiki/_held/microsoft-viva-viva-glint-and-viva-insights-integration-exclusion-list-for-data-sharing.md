---
title: "Viva Glint and Viva Insights: exclude people and groups from Insights data shared with Glint"
slug: "microsoft-viva-viva-glint-and-viva-insights-integration-exclusion-list-for-data-sharing"
roadmapId: 559266
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "A Viva Feature Access Management policy, 'Allow data sharing from Viva Insights', keeps chosen people and groups out of the Viva Insights metrics sent to Viva Glint. Tenants that use the integration should decide who to exclude."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Glint setup page says the integration needs a Viva Insights tenant and Premium Viva Insights licences, and Glint receives metrics only for employees with a paid Viva Insights licence. No licence or charge specific to the exclusion list is published."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["viva-glint","viva-insights","viva-feature-access-management","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 559266"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559266"
    kind: "roadmap"
  - title: "Export Viva Insights data to Viva Glint"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/export-insights-data-glint"
    kind: "learn"
  - title: "Send Viva Insights data into Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/insights-to-glint"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Microsoft Viva Feature access management"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Which people and groups are excluded from Viva Insights data shared with Viva Glint (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
videos: []
related: ["viva-feature-access-management","auditing"]
controls:
  - governs: "Which people and groups are excluded from Viva Insights data shared with Viva Glint"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <ModuleId> -FeatureId <featureId> -Name <policyName> -IsFeatureEnabled $false -GroupIds <groups> -UserIds <users>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Choose the feature 'Allow data sharing from Viva Insights', set Access setting to Off and apply to Specific people and groups. Get the module and feature ID with Get-VivaModuleFeature."
  - governs: "Whether Viva Insights data is shared with Viva Glint at all"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > Manage data sharing with Glint > I authorize sharing data with Glint"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/export-insights-data-glint"
    api: null
    note: "Only the Microsoft 365 Global admin can enable sharing. Global Reader, Exchange admin and Insights admin can view the setting."
  - governs: "Which Viva Insights attributes and survey programmes Viva Glint imports, and deletion of imported attributes"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Microsoft Viva Integrations > Viva Insights > Import Viva Insights data > Manage Integration"
      docs: "https://learn.microsoft.com/viva/glint/setup/insights-to-glint"
    api: null
    note: "Viva Glint admin. Deleting an attribute deletes all of its previously imported data."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-15T23:00:45"
changes:
  - date: "2026-11-30"
    note: "New briefing: the VFAM 'Allow data sharing from Viva Insights' exclusion policy, the Global admin consent and the Glint import controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 66
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "99349fc71f1a384de224ed11d0a1d17c"
---

## What's changing

Administrators can keep chosen people and groups out of the Viva Insights data that is shared with Viva Glint. The roadmap item describes this as an exclusion list in Viva Feature Access Management (VFAM, the Microsoft 365 admin centre's per-feature access policies for Viva) that Viva Glint admins manage.

Microsoft Learn documents the control on the [Export Viva Insights data to Viva Glint](https://learn.microsoft.com/viva/insights/advanced/admin/export-insights-data-glint) page. To exclude users or groups, an administrator uses the VFAM feature setting 'Allow data sharing from Viva Insights', sets the **Access setting** to 'Off' and applies it to **Specific people and groups**. The shared data is a fixed list of individual work-pattern metrics, such as after-hours collaboration hours, meeting hours with manager 1:1 and internal network size. Viva Glint adds these as attributes beside survey results. Microsoft has not stated what default access setting the feature has before an admin creates a policy.

The roadmap item is **Rolling out**, with a target of May CY2026, for Worldwide (Standard Multi-Tenant) on the Web, release phase General Availability. The Glint setup page says that data sharing from Viva Insights to Viva Glint is 'governed by the Microsoft Viva Preview Agreement'. The roadmap labels the exclusion list General Availability, so the two sources describe the sharing differently.

## Why it matters

The integration copies individual behavioural metrics into an HR survey platform, and Viva Glint keeps its own copy. The tenant consent is a single checkbox that a Global admin ticks or clears. With the exclusion policy, an organisation can keep sharing on while leaving out groups whose data should not reach Glint, such as people covered by a works council agreement or a legal hold.

Microsoft has not stated what happens on arrival. No source says existing sharing changes. A tenant that already shares Insights data with Glint should plan on sharing continuing as it does today until an exclusion policy exists.

## Risk assessment

**Data exposure**
- The policy narrows who is included in a flow that already exists. Glint stores a copy of the shared metrics, and the page says that copy 'can be deleted from Viva Glint at any time'. Microsoft does not say whether a new exclusion removes data already imported for those people.
- Glint applies the higher of the Viva Insights and Viva Glint confidentiality thresholds, but only for User Roles that have access to Viva Insights attributes.

**Security & identity**
- The policy targets users and Microsoft Entra ID or Microsoft 365 groups. Changes to group membership can take up to 24 hours to affect feature access, so a new joiner in an excluded group is not covered at once.
- Which admin role manages this VFAM feature is not yet documented. The roadmap item says Viva Glint admins.

**Autonomy & actions**
- No change: the exclusion policy starts no action of its own. Glint imports Insights data for the attributes and programmes a Glint admin selects.

**Change & support**
- VFAM allows a maximum of 10 policies per feature for users and groups, and each policy can cover at most 20 users or groups. A long exclusion list therefore needs to be built from groups.
- The 'Unified exclusion list' VFAM feature for the Copilot Dashboard is a different control. Its page lists the Copilot Dashboard, Agent Dashboard, Consumption Dashboard and Viva Insights collaboration behaviour reports, not Viva Glint, so admins should not assume it covers this sharing.

## Cost and licensing

- **Licence:** the [Send Viva Insights data into Viva Glint](https://learn.microsoft.com/viva/glint/setup/insights-to-glint) page says the integration needs a Viva Insights tenant and Premium Viva Insights licences. The export page says Glint receives metric data only for employees with a paid Viva Insights licence. VFAM policy creation requires a supported version of Microsoft 365 or a Viva Suite licence ([Viva feature access management](https://learn.microsoft.com/viva/feature-access-management)).
- **Meter:** Microsoft publishes no meter or charge for the exclusion policy.
- **Indirect cost:** admin time to agree who is excluded with HR and privacy owners, and to keep the groups the policy targets up to date.
- **Not yet published:** any licence or price specific to the exclusion list.

## Scope

- **Who is affected:** employees with a paid Viva Insights licence, in tenants where a Global admin has authorised sharing Viva Insights data with Viva Glint.
- **Who configures it:** the roadmap item names Viva Glint admins. The VFAM feature table does not list this feature, and the cmdlet reference requires the Global Administrators role or the role assigned at feature level. Only the Global admin can turn on sharing itself.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). The Glint setup page says the Glint and Insights integration is not available in GCC yet. The VFAM page says its access controls are not available in GCC-High or DoD.
- **Platform:** Web, through the Microsoft 365 admin center or Exchange Online PowerShell.
- **Timing:** VFAM policy changes take effect within 24 hours unless a feature's page says otherwise. The export page gives no different time for this feature.

## Governance guidance

### Before rollout
- Check whether sharing is authorised under Settings > Viva > Viva Insights > Add-on Plan > Manage data sharing with Glint in the Microsoft 365 admin center. If it is off, nothing is shared and there is no exclusion to set yet.
- Agree with HR, privacy and works council owners which people or groups must not have their Insights metrics in Glint.
- Build Microsoft Entra ID or Microsoft 365 groups for those people. Policies for each feature are limited to 10, each covering at most 20 users or groups.
- Confirm with Microsoft or in the admin centre which admin role can create the 'Allow data sharing from Viva Insights' policy in your tenant.

### At rollout
- Create a VFAM policy for 'Allow data sharing from Viva Insights' with the Access setting Off, applied to Specific people and groups.
- Run Get-VivaModuleFeature to find the feature's module and feature ID before you script the same policy with Add-VivaModuleFeaturePolicy.
- Wait at least 24 hours before the Glint admin imports Insights data for a new programme.

### After rollout
- Review the VFAM change logs in Microsoft Purview to see who created, changed or deleted the exclusion policy.
- Check the excluded groups' membership on a fixed schedule, because the policy follows the groups.
- Decide with the Glint admin whether data already imported must go. Deleting an attribute under Manage Integration deletes all of its previously imported data, for everyone.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which people and groups are excluded from Viva Insights data shared with Viva Glint</strong><br><small>Group</small><br><small class="controls__note">Choose the feature 'Allow data sharing from Viva Insights', set Access setting to Off and apply to Specific people and groups. Get the module and feature ID with Get-VivaModuleFeature.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;ModuleId&gt; -FeatureId &lt;featureId&gt; -Name &lt;policyName&gt; -IsFeatureEnabled $false -GroupIds &lt;groups&gt; -UserIds &lt;users&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Viva Insights data is shared with Viva Glint at all</strong><br><small>Tenant</small><br><small class="controls__note">Only the Microsoft 365 Global admin can enable sharing. Global Reader, Exchange admin and Insights admin can view the setting.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Manage data sharing with Glint › I authorize sharing data with Glint <a href="https://learn.microsoft.com/viva/insights/advanced/admin/export-insights-data-glint" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Viva Insights attributes and survey programmes Viva Glint imports, and deletion of imported attributes</strong><br><small>Tenant</small><br><small class="controls__note">Viva Glint admin. Deleting an attribute deletes all of its previously imported data.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Microsoft Viva Integrations › Viva Insights › Import Viva Insights data › Manage Integration <a href="https://learn.microsoft.com/viva/glint/setup/insights-to-glint" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The exclusion policy and the tenant consent work at different levels. Withdrawing consent stops all sharing, and the page says a request in progress then fails. The VFAM policy removes named people and groups while sharing continues for everyone else.
- Under VFAM precedence, a user or group policy outranks the tenant policy, and the most restrictive policy wins.
- Microsoft Learn documents no PowerShell or Microsoft Graph operation for the Glint consent checkbox or for Glint's Manage Integration page at the time of writing (November 2026).
- The feature ID for 'Allow data sharing from Viva Insights' is not yet documented. Get-VivaModuleFeature returns the IDs of each module's features.

## Open questions

- Does excluding a person remove Insights metrics Glint has already imported for them, or does it affect only future imports? Watch the [export page](https://learn.microsoft.com/viva/insights/advanced/admin/export-insights-data-glint).
- What is the default access setting of 'Allow data sharing from Viva Insights' before any policy exists?
- Which admin role manages this VFAM feature: Viva Glint admin, as the roadmap says, or another role? Watch the VFAM feature table.
- Which module ID and feature ID does the policy use in PowerShell?
- Does the exclusion list take effect within the usual 24 hours, before the next Glint import?

<!-- rationale
risk: Low. This is a new privacy control. Insights data reaches Glint only after a Global admin authorises sharing and a Glint admin sets up the integration, and no source says the control changes existing behaviour.
cost: Low. The control sits inside the Glint and Insights integration, which needs Premium Viva Insights licences. No separate licence or charge is published for the exclusion list, so the known cost is admin time.
impact: Low. Viva Glint and Viva Insights administrators notice the change. Excluded employees' work-pattern metrics stop appearing as attributes in Glint reports, but nobody's day-to-day experience changes.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Governance guidance: At rollout; Governance controls table / command: Get-VivaModuleFeature finds the module ID as well as the feature ID for the exclusion policy. | Found: Get-VivaModuleFeature -ModuleId <String> ... The ModuleId parameter specifies the Viva module of the features that you want to view. ... Mandatory: True | Fix: Replace the module-discovery instruction in the row note, rendered table and At rollout bullet with: 'Once the module ID is confirmed, use Get-VivaModuleFeature -ModuleId <ModuleId> to find the feature ID before creating the policy.' The module is an input, not something this cmdlet discovers; see https://learn.microsoft.com/powershell/module/exchangepowershell/get-vivamodulefeature. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/get-vivamodulefeature
- [contradicted, blocker] Risk assessment: Security & identity; Scope; Governance guidance; Open questions / absence: Which admin role manages this VFAM feature is not yet documented. | Found: Currently, you need to be a member of the Global Administrators role or the roles that have been assigned at the feature level to run this cmdlet. | Fix: Narrow the absence throughout to: 'The feature-specific delegated role is not yet documented in the VFAM feature table. The PowerShell cmdlet permits Global Administrators or roles assigned at feature level; the roadmap names Viva Glint admins.' Ask only which delegated role and module apply, rather than implying that no authorized role is documented. Source: https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Configuration > Microsoft Viva Integrations > Viva Insights > Import Viva Insights data > Manage Integration reaches Glint's import management control. | Found: select the Configuration symbol and then Viva Insights from the Microsoft Viva Integrations section. ... After closing the confirmation window, the Set up integration button now reads Manage Integration. | Fix: Keep the path to Manage Integration, but clarify controls[2].note and its rendered note: 'For an existing integration, Manage Integration opens the Import Viva Insights data page. Use + Add attributes or an attribute's ellipses to edit or delete; use Enabled Programs to manage survey programs. Deleting an attribute deletes all its previously imported data.' These remaining steps are documented at https://learn.microsoft.com/viva/glint/setup/insights-to-glint. | Source: https://learn.microsoft.com/viva/glint/setup/insights-to-glint
- [supported, minor] Risk assessment: Security & identity / behaviour: Group membership updates can take up to 24 hours, so exclusion coverage may be delayed for a new group member. | Found: When you add users to or remove them from a Microsoft Entra ID or Microsoft 365 group, it can take up to 24 hours before changes to their feature access take effect. | Fix: Change 'so a new joiner in an excluded group is not covered at once' to 'so a new joiner in an excluded group may not be covered immediately'. Microsoft documents a possible delay, not a delay in every case. | Source: https://learn.microsoft.com/viva/control-access-admin-center
- [unsupported, minor] rationale: impact / behaviour: Excluded employees' work-pattern metrics stop appearing as attributes in Glint reports. | Found: Searched: Viva Glint Insights exclusion existing imported data remove metrics reports. Opened export-insights-data-glint and insights-to-glint; they document exclusion from shared data, not removal from existing reports, and the briefing itself leaves existing-data removal open. | Fix: Replace 'Excluded employees' work-pattern metrics stop appearing as attributes in Glint reports, but nobody's day-to-day experience changes' with 'The control excludes selected people and groups from data shared with Glint; whether it removes previously imported data is not stated.'
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist asks administrators to review VFAM change logs in Microsoft Purview, but the controls table has no audit row. | Found: Review the VFAM change logs in Microsoft Purview to see who created, changed or deleted the exclusion policy. The controls table contains only exclusion policies, tenant sharing consent and Glint import management. | Fix: Remove the After rollout bullet directing readers to review VFAM change logs, because this checklist control has no corresponding table row. Do not add a new control row in this correction.
-->
