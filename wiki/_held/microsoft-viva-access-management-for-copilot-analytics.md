---
title: "Viva Insights: Access Management for Copilot Analytics roles and permissions"
slug: "microsoft-viva-access-management-for-copilot-analytics"
roadmapId: 578862
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Copilot Analytics plans one in-product page for access policies (permission set plus partition), replacing VFAM and Manager settings for this. Users move automatically; record current access before January CY2027."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "act-now"
licensing:
  model: "included"
  notes: "The Copilot Analytics introduction says the Copilot Dashboard is available in the Viva Insights web app with a Microsoft 365 or Office 365 business or enterprise subscription and an active Exchange Online account; its features and metrics depend on assigned Copilot and Viva Insights licences. Nothing specific to Access Management is published."
audiences: ["m365-admin","service-owner","security","compliance"]
tags: ["viva-insights","viva-feature-access-management","analytics","privacy","least-privilege","admin-controls","entra-id","gcc"]
sources:
  - title: "Microsoft 365 Roadmap item 578862"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578862"
    kind: "roadmap"
  - title: "Manage access in Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/manage/access"
    kind: "learn"
  - title: "Copilot Analytics introduction"
    url: "https://learn.microsoft.com/viva/insights/copilot-analytics-introduction"
    kind: "learn"
  - title: "Roles in Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/user-roles"
    kind: "learn"
  - title: "Identification in Copilot Analytics"
    url: "https://learn.microsoft.com/viva/insights/identification-copilot-analytics"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Configure manager settings"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/manager-settings"
    kind: "learn"
  - title: "Partitions in Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/partitions"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Assign roles"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    kind: "learn"
  - title: "Assign Microsoft Entra roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["viva-feature-access-management","microsoft-viva-copilot-analytics-identifiable-export-metrics-in-the-copilot-dashboard","microsoft-viva-interactive-insights-in-the-a365-business-analytics-app","microsoft-viva-copilot-analytics-agent-dashboard"]
controls:
  - governs: "Whether the Viva Insights web app that hosts Copilot Analytics is available"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. On by default; settable at tenant, group or user level. Turning it off disables the whole app, admin tools included."
  - governs: "Who holds the Insights Administrator and Insights Analyst roles"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > role > Add users"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Admin center steps are performed by a Global Administrator. The request body sets roleDefinitionId and principalId."
  - governs: "Which Viva Insights features each user or group can use (VFAM policies)"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <featureID> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "The app, feature and access setting are chosen in the Create a policy pane. Get-VivaModuleFeature -ModuleId VivaInsights lists feature IDs."
  - governs: "Which managers get team-scoped insights (Manager settings)"
    scope: "group"
    ui:
      surface: "Viva Insights Admin portal"
      path: "Settings > Manager Settings > Use AAD groups > Add group"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/manager-settings"
    api: null
    note: "Viva Insights Administrator or AI admin. The roadmap says Access Management replaces managing access here."
  - governs: "Which employees, attributes and datasets analysts can query (partitions)"
    scope: "other"
    ui:
      surface: "Viva Insights web app"
      path: "Settings > Partitions > Create new partition > Partition setup"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/partitions"
    api: null
    note: "Admin experience of the Viva Insights web app; the Insights Administrator configures partitions. In the form, filter employee data, add attributes, assign analysts and select the dataset."
  - governs: "Copilot Analytics access policies, permission sets and partitions in the new Access Management experience"
    scope: "tenant"
    ui: null
    api: null
    note: "Planned for January CY2027. Learn documents an equivalent page for Agent 365 Business Analytics (Frontier preview), not for Copilot Analytics."
confidence: "medium"
created: "2026-11-26"
updated: "2026-11-26"
roadmapModified: "2026-11-26T00:16:54"
changes:
  - date: "2026-11-26"
    note: "New briefing: planned Access Management for Copilot Analytics, with today's role, VFAM, Manager settings and partition controls."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 75 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected: default state now Not stated; licensing narrowed to the Copilot Dashboard entitlement; role inventory step uses the documented Add-on Plan route; risk wording and two control paths tightened; removed the unsupported change-log step."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-15"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 83
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "a067a228b15c0e5fcfb08112ac43004e"
---

## What's changing

Microsoft plans to add an **Access Management** experience inside Viva Insights - Copilot Analytics, where Global administrators, AI administrators and Viva Insights administrators assign roles and permissions in one place. The roadmap item states that this replaces managing access across Viva Feature Access Management (VFAM, the Microsoft 365 admin center policies that switch Viva features on or off for people and groups) and the in-product Manager Settings. Microsoft Learn does not describe this feature for Copilot Analytics yet, so what follows about its behaviour is the roadmap's description.

Admins will create **access policies**, each combining a **permission set** (what users can do) with a **partition** (the population and datasets users can see). Policies can be assigned to individual users, Microsoft Entra security groups or, for group managers, organisational attributes. Microsoft has not stated the new control's default enforcement state; the roadmap separately says existing role assignments continue to work and users are moved automatically to system-defined access policies.

Microsoft Learn already documents an Access management page built from the same three parts in [Agent 365 Business Analytics](https://learn.microsoft.com/a365-business-analytics/manage/access), a Frontier preview app. There, every tenant starts with system-defined Chief Officer, Group Manager and Analyst permission sets and access policies paired with a read-only Global partition, and a user's effective access is the combination of all their assignments. That page describes a different app in preview, so read it as a likely pattern, not as how Copilot Analytics will behave.

The roadmap status is In development, targeted for general availability in January CY2027, for Worldwide (Standard Multi-Tenant) and GCC, on the web. No Message center post was supplied for the item at the time of writing (November 2026).

## Why it matters

Who can see Copilot Analytics data today is decided in four places: the Insights Administrator and Insights Analyst roles, VFAM policies such as the Viva Insights web app control, Manager settings, and partitions. Folding these into one policy model is easier to audit, but the move happens to your tenant rather than when you choose it: the roadmap says users are moved automatically to system-defined policies. If nobody acts, the roadmap says existing assignments keep working; what you lose is the chance to record today's access before it is re-expressed in a new model.

The bigger question is delegation. The roadmap names Viva Insights administrators alongside Global and AI administrators as managers of access, and in the Agent 365 Business Analytics version a permission set can carry capabilities such as identification and export. Today Microsoft documents identification policies in Copilot Analytics as managed by a Global Administrator or an AI Administrator. Plan on confirming which role can grant what once the Copilot Analytics pages are published.

## Risk assessment

**Data exposure**
- A policy pairs a permission set with a partition, so review both what users can do and which population and datasets they can see. Partitions today are a row- and column-level control over which employees and attributes analysts can query.
- Policies can be assigned to Entra security groups, so whoever can change a group's membership changes who sees analytics data. Check ownership of any group you assign.

**Security & identity**
- Three admin roles are named as access managers. Global Administrators already inherit Insights Administrator privileges in Viva Insights, and the AI Administrator manages the Viva Insights web app control. Microsoft has not published whether Viva Insights administrators will be able to grant identification or export in Copilot Analytics.

**Autonomy & actions**
- No change: this is an admin console. The automatic move of users to system-defined policies is an automatic migration described by the roadmap, not an agent acting on data.

**Change & support**
- Runbooks that use Manager settings or VFAM policies for Viva Insights features may stop being where access is decided. Microsoft has not said how existing VFAM policies map to access policies, so expect access questions from leaders, managers and analysts after the move.

## Cost and licensing

Access Management is a screen inside Copilot Analytics. The [Copilot Analytics introduction](https://learn.microsoft.com/viva/insights/copilot-analytics-introduction) says the Copilot Dashboard is available in the Viva Insights web app with a Microsoft 365 or Office 365 business or enterprise subscription and an active Exchange Online account; its features and metrics depend on assigned Copilot and Viva Insights licences. Nothing specific to Access Management is published: Microsoft documents no separate licence, price or meter for it at the time of writing (November 2026).

The cost you can see is admin time: taking stock of current roles, VFAM policies, Manager settings and partitions before January, and checking the migrated policies afterwards.

## Scope

- **Who manages it:** Global administrators, AI administrators and Viva Insights administrators, per the roadmap item.
- **Who is affected:** users who hold Copilot Analytics access today, whom the roadmap says are moved automatically to system-defined access policies.
- **Assignment targets:** individual users, Microsoft Entra security groups, and organisational attributes for group managers.
- **Clouds and platform:** Worldwide (Standard Multi-Tenant) and GCC, web, as the roadmap lists them.
- **Timing:** In development; general availability targeted for January CY2027.
- **Prerequisites:** not yet published.

## Governance guidance

### Before rollout
- Record the current Insights Administrator and Insights Analyst assignments from Microsoft 365 admin center > Settings > Viva > Viva Insights > Add-on Plan > role so you can compare them with the migrated policies.
- Record every Viva Insights VFAM policy, including the Viva Insights web app control, with Get-VivaModuleFeaturePolicy or the Manage feature access page.
- Capture Manager settings (which managers are enabled and through which groups) and the list of partitions with their assigned analysts.
- Decide which of your Global, AI and Viva Insights administrators should manage Copilot Analytics access, and remove standing role assignments you do not need.

### At rollout
- Check that each person in your inventory appears under the system-defined access policy you expect, and that nobody gained identification or export they did not have.
- Confirm who owns and can change each security group you assign to an access policy.
- Tell leaders, managers and analysts where access is now managed and who to ask.

### After rollout
- Re-check the Copilot Analytics pages on Microsoft Learn for documented permission sets, roles and automation, and update runbooks that still point at Manager settings.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Viva Insights web app that hosts Copilot Analytics is available</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator. On by default; settable at tenant, group or user level. Turning it off disables the whole app, admin tools included.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who holds the Insights Administrator and Insights Analyst roles</strong><br><small>User</small><br><small class="controls__note">Admin center steps are performed by a Global Administrator. The request body sets roleDefinitionId and principalId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › role › Add users <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Viva Insights features each user or group can use (VFAM policies)</strong><br><small>Group</small><br><small class="controls__note">The app, feature and access setting are chosen in the Create a policy pane. Get-VivaModuleFeature -ModuleId VivaInsights lists feature IDs.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;featureID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which managers get team-scoped insights (Manager settings)</strong><br><small>Group</small><br><small class="controls__note">Viva Insights Administrator or AI admin. The roadmap says Access Management replaces managing access here.</small></td><td data-label="Admin UI"><strong>Viva Insights Admin portal</strong><br>Settings › Manager Settings › Use AAD groups › Add group <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/manager-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which employees, attributes and datasets analysts can query (partitions)</strong><br><small class="controls__note">Admin experience of the Viva Insights web app; the Insights Administrator configures partitions. In the form, filter employee data, add attributes, assign analysts and select the dataset.</small></td><td data-label="Admin UI"><strong>Viva Insights web app</strong><br>Settings › Partitions › Create new partition › Partition setup <a href="https://learn.microsoft.com/viva/insights/advanced/admin/partitions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Copilot Analytics access policies, permission sets and partitions in the new Access Management experience</strong><br><small>Tenant</small><br><small class="controls__note">Planned for January CY2027. Learn documents an equivalent page for Agent 365 Business Analytics (Frontier preview), not for Copilot Analytics.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The rows describe today's controls, which the roadmap says Access Management brings into one place; none is documented as a control over the new experience itself. The Viva Insights web app is on by default; turning its VFAM control off disables the whole app, including the Copilot Dashboard, Copilot Analytics reports and the advanced analysis and admin tools. The AI Administrator does not have automatic access to the web app and must add themselves. VFAM allows up to 10 policies per feature for users and groups, each with up to 20 users or groups, plus one tenant-wide policy, and changes take effect for users within 24 hours. Manager settings changes apply after one hour. Role assignments in the admin center are made by a Global Administrator; organisations using Privileged Identity Management can assign the Insights roles there instead.

## Open questions

- Which capabilities will Copilot Analytics permission sets contain, and will they replace the VFAM identification and export policies? Watch the Viva Insights admin pages on Microsoft Learn.
- Do existing VFAM policies for Viva Insights features keep applying after the move, and which wins when a VFAM policy and an access policy disagree?
- Will Viva Insights administrators be able to grant identifiable data access, which Microsoft documents today as managed by Global and AI Administrators?
- Will access policies, permission sets and partitions be scriptable through PowerShell or Microsoft Graph?
- Which organisational attributes can drive group manager assignment, and does the minimum team size in Manager settings still apply?

<!-- rationale
risk: Medium. Access to employee-level Copilot data is re-expressed automatically in a new policy model that three admin roles can change; existing roles, VFAM and partitions cover today's access but need checking after the move.
cost: Low. It sits inside Copilot Analytics; the introduction publishes a subscription entitlement for the Copilot Dashboard, not the entire analytics suite; no separate licence or meter is published, so the cost is admin time to inventory and check access.
impact: Medium. Admins, plus the leaders, managers and analysts who use Copilot Analytics and whose access the roadmap says moves to system-defined policies.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: Agent 365 Business Analytics comparison / behaviour: The default manager permission set in Business Analytics is named Group Manager. | Found: Three permission sets are created for you, one for each default access policy: Chief Officer, Manager, and Analyst. | Fix: In the Business Analytics comparison paragraph, replace 'Chief Officer, Group Manager and Analyst permission sets' with 'Chief Officer, Manager and Analyst permission sets'. Keep the distinction between the Frontier preview and the planned Copilot Analytics experience. | Source: https://learn.microsoft.com/a365-business-analytics/manage/access
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: The introduction's product-level subscription entitlement supports included licensing for a new screen, rather than a separately published Access Management licence. | Found: The Copilot Dashboard is available in the Viva Insights web app for any customer with a Microsoft 365 or Office 365 subscription for business or enterprise, who has an active Exchange Online account. | Fix: Keep the model and the entitlement's attribution to the introduction. Add: 'The environment requirements page separately says at least 50 assigned Viva Insights licences are required to access advanced analysis and the Copilot Dashboard; a combination of Copilot and Viva Insights licences can meet that threshold.' Cite https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements to acknowledge the conflicting guidance. | Source: https://learn.microsoft.com/viva/insights/copilot-analytics-introduction
- [supported, minor] controls[0].api; rendered controls table / command: The printed Add-VivaModuleFeaturePolicy call creates a tenant-wide policy disabling the Viva Insights web app. | Found: Example: Turn off the Viva Insights web app for all users in your tenant | Fix: Add https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy to sources. Its syntax supports ModuleId, FeatureId, Name, IsFeatureEnabled and Everyone, and its parameter descriptions support both printed calls in controls[0].api and controls[2].api. Keep the calls unchanged. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] controls[0].note; Risk assessment: Security & identity / role: An AI Administrator can manage the Viva Insights web app control. | Found: The AI admin can turn the Viva Insights web app on or off at the tenant, group, or user level | Fix: Keep the AI Administrator attribution to the feature-specific page. Add: 'The general VFAM feature table separately lists Global admin for the Viva Insights web app control.' Cite https://learn.microsoft.com/viva/feature-access-management#viva-features-management to acknowledge the conflicting role guidance. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] controls[4].ui; rendered controls table / admin-path: Viva Insights web app > Settings > Partitions > Create new partition > Partition setup reaches the partition setup form. | Found: In the Viva Insights web app's admin experience, select Partitions under Settings. | Fix: Extend controls[4].ui.path and its rendered equivalent to 'Settings > Partitions > Create new partition > Partition setup > Add condition'. The printed route reaches the correct form but stops before its employee-filter control; keep the surface and note unchanged. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/partitions
- [supported, minor] Governance guidance: Before rollout / command: Get-VivaModuleFeaturePolicy can be used to inventory existing Viva Insights feature policies. | Found: Use the Get-VivaModuleFeaturePolicy cmdlet to view the access policies for a specified feature in a Viva module in Viva. | Fix: Add https://learn.microsoft.com/powershell/module/exchange/get-vivamodulefeaturepolicy to sources for the existing policy-inventory advice. Keep the advice unchanged. | Source: https://learn.microsoft.com/powershell/module/exchange/get-vivamodulefeaturepolicy
-->
