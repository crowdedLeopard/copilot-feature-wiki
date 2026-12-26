---
kind: "concept"
title: "Viva Feature Access Management (VFAM): who gets which Viva feature?"
slug: "viva-feature-access-management"
summary: "VFAM is the policy system that switches individual Viva and Microsoft 365 features, or types of data processing, on or off for the whole tenant, for groups or for named users. Administrators use it to decide who reaches Insights, Pulse, Skills and Copilot features in Viva."
created: "2026-11-21"
updated: "2026-12-17"
version: 5
tags: ["viva-feature-access-management","admin-controls","m365-admin-center","powershell","policy","governance","analytics","viva-insights","viva-pulse"]
covers: []
sources:
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Control access to Microsoft Copilot in Viva"
    url: "https://learn.microsoft.com/viva/copilot/copilot-access-management"
    kind: "learn"
  - title: "Microsoft Copilot in Viva Goals"
    url: "https://learn.microsoft.com/viva/goals/copilot-intro"
    kind: "learn"
  - title: "Set up roles and access in Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/microsoft-agent-365/business-analytics/manage/access"
    kind: "learn"
related: ["microsoft-viva-new-overview-experience-in-agent-dashboard","m365-copilot-export-copilot-metrics-in-the-copilot-dashboard","auditing","frontier-program"]
controls:
  - governs: "Whether a feature is on or off for everyone (the tenant-wide policy)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > Access setting > Apply access settings to > Everyone"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <module ID> -FeatureId <feature ID> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "One tenant-wide policy per feature. Role: Global Administrator or the feature-level role."
  - governs: "Which people and groups a policy applies to"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > Apply access settings to > Specific people and groups"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <module ID> -FeatureId <feature ID> -Name <policy name> -IsFeatureEnabled $false -GroupIds <groups> -UserIds <UPNs>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Up to 20 users or groups per policy, 10 such policies per feature. Do not combine with -Everyone."
  - governs: "Whether users can opt out of a feature"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <module ID> -FeatureId <feature ID> -Name <policy name> -IsFeatureEnabled $true -IsUserControlEnabled $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Only features that support user controls."
  - governs: "Whether users start opted out but can opt in (soft disable)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <module ID> -FeatureId <feature ID> -Name <policy name> -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Needs module 3.8.0-Preview2 or later; IsUserOptedInByDefault can be set only when IsUserControlEnabled is $true."
  - governs: "Changing an existing policy's setting or audience"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > More actions > Edit policy"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Update-VivaModuleFeaturePolicy -ModuleId <module ID> -FeatureId <feature ID> -PolicyId <policy ID> -GroupIds <groups>"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Values for -UserIds, -GroupIds or -Everyone overwrite existing members."
  - governs: "Removing a policy"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > policy > Delete policy"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Remove-VivaModuleFeaturePolicy -ModuleId <module ID> -FeatureId <feature ID> -PolicyId <policy ID>"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Get the policy ID with Get-VivaModuleFeaturePolicy."
  - governs: "Org-wide default for Copilot features in a Viva app"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > app > Org-wide setting > Manage > On or Off"
      docs: "https://learn.microsoft.com/viva/copilot/copilot-access-management"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <module ID> -FeatureId <feature ID> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Stays in sync with VFAM policies; custom policies for people or groups can override it."
  - governs: "Whether the Agent Dashboard is available (an example of a feature-specific VFAM path)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Access Management > Turn Advanced Insights on or off > Feature access management > Agent Dashboard > Add policy"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AgentDashboard -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    note: "Public preview. The AI admin can set it at tenant, group or user level; the Viva Insights web app control must also be on."
confidence: "high"
dependents: 62
changes:
  - date: "2026-11-21"
    note: "First concept page on Viva Feature Access Management: policy types, precedence, limits, cost and the admin centre and PowerShell controls."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 76 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected the opt-out control (the admin centre documents opt-out, not soft disable), aligned admin centre paths to Learn, replaced the licensing sentence with advice, and added the nested-group and PowerShell version details."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 85 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 91 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected the roles statement: Add-VivaModuleFeaturePolicy needs Global Administrators or a feature-level role, while Get-VivaModuleFeatureEnablement needs Global Administrators."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 94 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 96 statements confirmed"
  - date: "2026-12-16"
    note: "Rewritten after re-checking Microsoft Learn: adds the two-layer precedence order, a soft-disable row, the Copilot settings org-wide control, the 256-character name limit and the conflicting People Skills admin center guidance."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 95 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-17"
    note: "Corrected the Copilot org-wide row: the tenant-wide setting can also be scripted with Add-VivaModuleFeaturePolicy -Everyone, as Microsoft documents for Copilot in Viva Goals."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 100 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 104 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-26"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 104
  confirmed: 103
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "93e32b91c3ec8b815651af6dfe52db69"
---

## What it is

Viva Feature Access Management (VFAM) is the policy system that turns individual Microsoft 365 and Viva features on or off for a tenant, for groups or for named users. Microsoft describes policies as the way to "enable or disable specific features or types of data processing for users and groups in your tenant".

**How it works**

- A policy names a module (`ModuleId`: `VivaEngage`, `VivaGlint`, `VivaInsights`, `VivaPulse` or `PeopleSkills`), one feature in it (`FeatureId`), an on or off setting, and who it applies to: everyone, groups or users.
- Microsoft lists four policy kinds, subject to feature support: enable for everyone in scope, disable for everyone in scope, enable with a user opt-out, and opt everyone out by default while letting users opt in (soft disable).
- The Microsoft 365 admin center and Exchange Online PowerShell manage the same policies. Copilot policies for Viva apps can also be managed in Copilot settings in the admin center, and stay in sync.
- Microsoft's feature table gives each feature's module, the admin role that manages it and whether users can opt out. Some features accept only tenant-wide policies; `Get-VivaModuleFeature` shows each feature's supported scopes.
- The settings also apply to Agent 365 Business Analytics (Frontier preview) where applicable; see [Frontier program](/concepts/frontier-program/).

**Which policy wins**

A user has one effective policy per feature, evaluated in two layers. Scope comes first: a user or group policy (including one reaching the user through a nested group) outranks the tenant policy, which outranks the feature's default. Within one scope level the most restrictive setting wins, in the order HardDisable, SoftDisable, SoftEnable, HardEnable.

## Why it matters

VFAM is where an administrator decides who reaches Viva features that analyse people's activity, such as the Viva Insights web app and the Agent Dashboard (see [Agent Dashboard overview](/features/microsoft-viva-new-overview-experience-in-agent-dashboard/) and [Copilot Dashboard export](/features/m365-copilot-export-copilot-metrics-in-the-copilot-dashboard/)). Because custom policies take precedence over the org-wide setting, a feature can be off for the organisation and still on for named groups.

Defaults belong to each feature, not to VFAM. The feature table lists opt-out support, the managing role and the module, but not a default state, so read the feature's own page. The Viva Insights web app and the Agent Dashboard are documented as on by default, so a tenant that creates no policy for them keeps them on.

## Cost and licensing

Policy creation requires a supported version of Microsoft 365 or a Viva Suite licence; Microsoft links its Viva pricing page from the requirements. A separate price or meter for VFAM policies: Not yet published. A policy cannot grant a feature the tenant does not otherwise have: Microsoft's example is an EDU tenant. The Copilot settings page notes that the options shown vary with the tenant's licences, so check the controlled feature's own licensing before enabling it.

## Risks and limits

- **A narrower policy can undo a tenant-wide one.** Scope is evaluated before restrictiveness, so a user or group policy can allow a feature that is off for the whole organisation. Review group policies whenever you audit a tenant-wide switch.
- **Updates overwrite the audience.** Values for `-UserIds`, `-GroupIds` or `-Everyone` overwrite existing users or groups; an update that omits current members removes them.
- **Small limits.** Each feature takes up to 10 user and group policies, each covering at most 20 users or groups, plus one tenant-wide policy. Policy names must be unique, up to 256 characters.
- **Opt-out needs setting explicitly.** If `IsUserControlEnabled` is left out on a feature that supports opt-out, the policy uses the feature's default state for user controls.
- **Changes are not immediate.** Access changes take effect within 24 hours unless a feature says otherwise (up to 48 hours for Copilot in Viva Engage), and group membership changes can take up to 24 hours.
- **Opt-out choices reset.** Changing an opt-out policy to plain on or off resets users' preferences; several changes within 24 hours may not reset them.
- **Deleted identities lose policies.** Users and groups deleted in Microsoft Entra ID drop out of stored policies; if restored during the soft-deleted period, policies must be reassigned.
- **One switch can cover an app.** Turning off the Viva Insights web app disables the whole app, including the Microsoft Copilot Dashboard, and earlier Copilot Dashboard policies now apply to the entire app.
- **Cloud coverage.** These access controls are not available in GCC High or DoD; for GCC, check each app's documentation.
- **People Skills in the admin center is documented inconsistently.** The admin center page says People Skills policies can only be created in PowerShell; the PowerShell page says either surface works.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a feature is on or off for everyone (the tenant-wide policy)</strong><br><small>Tenant</small><br><small class="controls__note">One tenant-wide policy per feature. Role: Global Administrator or the feature-level role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › Access setting › Apply access settings to › Everyone <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;module ID&gt; -FeatureId &lt;feature ID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which people and groups a policy applies to</strong><br><small>Group</small><br><small class="controls__note">Up to 20 users or groups per policy, 10 such policies per feature. Do not combine with -Everyone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › Apply access settings to › Specific people and groups <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;module ID&gt; -FeatureId &lt;feature ID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -GroupIds &lt;groups&gt; -UserIds &lt;UPNs&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can opt out of a feature</strong><br><small>User</small><br><small class="controls__note">Only features that support user controls.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;module ID&gt; -FeatureId &lt;feature ID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $true -IsUserControlEnabled $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users start opted out but can opt in (soft disable)</strong><br><small>User</small><br><small class="controls__note">Needs module 3.8.0-Preview2 or later; IsUserOptedInByDefault can be set only when IsUserControlEnabled is $true.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;module ID&gt; -FeatureId &lt;feature ID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Changing an existing policy's setting or audience</strong><br><small>Tenant</small><br><small class="controls__note">Values for -UserIds, -GroupIds or -Everyone overwrite existing members.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › More actions › Edit policy <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-VivaModuleFeaturePolicy -ModuleId &lt;module ID&gt; -FeatureId &lt;feature ID&gt; -PolicyId &lt;policy ID&gt; -GroupIds &lt;groups&gt;</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removing a policy</strong><br><small>Tenant</small><br><small class="controls__note">Get the policy ID with Get-VivaModuleFeaturePolicy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › policy › Delete policy <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-VivaModuleFeaturePolicy -ModuleId &lt;module ID&gt; -FeatureId &lt;feature ID&gt; -PolicyId &lt;policy ID&gt;</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Org-wide default for Copilot features in a Viva app</strong><br><small>Tenant</small><br><small class="controls__note">Stays in sync with VFAM policies; custom policies for people or groups can override it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › app › Org-wide setting › Manage › On or Off <a href="https://learn.microsoft.com/viva/copilot/copilot-access-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;module ID&gt; -FeatureId &lt;feature ID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Agent Dashboard is available (an example of a feature-specific VFAM path)</strong><br><small>Tenant</small><br><small class="controls__note">Public preview. The AI admin can set it at tenant, group or user level; the Viva Insights web app control must also be on.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Access Management › Turn Advanced Insights on or off › Feature access management › Agent Dashboard › Add policy <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AgentDashboard -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Add-VivaModuleFeaturePolicy requires the Global Administrators role or a role assigned at feature level. The feature table names that role per feature: for example Global admin or AI admin for the Agent Dashboard, Viva Pulse admin for Pulse features, Knowledge admin for People Skills. Microsoft advocates least privilege rather than Global Administrator.

**Read-only checks.** `Get-VivaModuleFeature` lists a module's features and IDs, `Get-VivaModuleFeaturePolicy` returns policy IDs, and `Get-VivaModuleFeatureEnablement` returns a user's or group's enablement status. If a cmdlet returns "Requester was not authorized to complete the request", check for a Conditional Access policy blocking your IP address.

**Monitoring.** Microsoft points to the VFAM change logs in Microsoft Purview for policy creation, updates and deletions; see [Microsoft Purview Audit](/concepts/auditing/).

**API.** No Microsoft Graph or REST API for VFAM policies is documented; automation is through Exchange Online PowerShell.

## What to check

- Run `Get-VivaModuleFeature` for each module you use to see which features accept policies, their IDs and supported scopes.
- List policies with `Get-VivaModuleFeaturePolicy` and confirm no user or group policy re-enables a feature you switched off tenant-wide.
- Confirm your Exchange Online PowerShell version: 3.2.0 or later, 3.5.1 for non-mail-enabled groups, 3.8.0 for soft disable.
- Confirm the people who manage each feature hold the role the feature table names, not Global Administrator.
- Check the Viva Insights web app and Agent Dashboard policies, since both are on by default.
- Wait 24 hours between changes to a feature's enablement.

## Open questions

- What default state applies to each feature? The feature table does not list it.
- Which operation names do VFAM policy changes record in the Microsoft Purview audit log? The VFAM pages point to the change logs without naming events.
- Can the admin center set soft disable, and can it create People Skills policies? The two Microsoft pages disagree on People Skills, and soft disable is documented only through PowerShell (`IsUserOptedInByDefault`).

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].ui; Governance controls: gap explanation; Open questions: soft disable / absence: Microsoft has not documented an admin-center control for soft disable and documents it only through PowerShell. | Found: People Skills controls are configurable as features within Feature access management either directly in the Microsoft 365 admin center or in PowerShell. Off, allow users to opt in | When AI inferencing is soft disabled | Fix: Set controls[3].ui to a documented People Skills example: surface 'Microsoft 365 admin center', path 'Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > People Skills > Feature > Skills AI Inferencing > Access setting > Off, allow users to opt in', docs 'https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls'. Add 'UI example is for People Skills; available settings depend on the selected feature' to its note. Remove the assertion that soft disable is documented only through PowerShell from Open questions. The source's Skills AI inferencing access-setting table explicitly defines 'Off, allow users to opt in' as soft disable. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: People Skills; Open questions / behaviour: The admin-center page says People Skills policies require PowerShell, while the PowerShell page says either surface works. | Found: Policies for People Skills can only be created via PowerShell at this time. | Fix: Retain the documented disagreement, but add: 'The People Skills control page also documents creation in the admin center, including soft-disable access settings.' Cite https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls; the PowerShell page states 'You can create and manage People Skills feature access policies in the Microsoft 365 admin center or by using PowerShell.' | Source: https://learn.microsoft.com/viva/control-access-admin-center
- [supported, minor] controls[0].ui / admin-path: The tenant-wide policy can be created at Settings > Viva > Settings > Manage feature access > Create a policy > Access setting > Apply access settings to > Everyone. | Found: Name the policy and select the app and feature for which you'd like to set the policy. Select the Access setting option and choose On or Off to enable or disable the feature. | Fix: Complete the target-selection and access-value steps: 'Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting > On or Off > Apply access settings to > Everyone'. All printed steps are documented; the omitted app and feature select what the policy applies to. | Source: https://learn.microsoft.com/viva/control-access-admin-center
- [supported, minor] controls[1].ui / admin-path: The policy audience can be selected at Settings > Viva > Settings > Manage feature access > Create a policy > Apply access settings to > Specific people and groups. | Found: Select Everyone or Specific people and groups under Apply access settings to. If you didn't select Everyone, add the specific people and groups you want to apply the policy to. | Fix: Include the app and feature target selection: 'Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Apply access settings to > Specific people and groups'. The Access setting field configures a different property on the same form and need not become a navigation step for this audience control. | Source: https://learn.microsoft.com/viva/control-access-admin-center
- [supported, minor] controls[2].ui / admin-path: The user opt-out setting is reached at Settings > Viva > Settings > Manage feature access > Create a policy > Access setting. | Found: Select the Access setting option and choose On or Off to enable or disable the feature. Some features also allow the option for users to opt out. | Fix: Include the app and feature target selection: 'Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting'. The path ends on the documented field holding the opt-out option; retain the note that only supported features offer user controls. | Source: https://learn.microsoft.com/viva/control-access-admin-center
-->
