---
title: "Viva Glint: Copilot enablement moves to Viva Feature Access Management in the Microsoft 365 admin center"
slug: "microsoft-viva-enhanced-ai-governance-for-glint-copilot"
roadmapId: 551197
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "The Copilot toggles in the Viva Glint admin UI are removed; Copilot in Viva Glint is now switched on or off through Viva Feature Access Management (VFAM) policies, which default to on. Admins should check the policy matches their intent."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft states that a licence for Viva Glint, Microsoft Viva Suite or Microsoft Viva Workplace Analytics and Employee Feedback is required, and that a Microsoft Copilot licence is not required, to access Copilot in Viva Glint."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["viva-glint","viva-feature-access-management","m365-admin-center","admin-controls","powershell","privacy"]
sources:
  - title: "Microsoft Viva: Enhanced AI governance for Glint Copilot"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=551197"
    kind: "roadmap"
  - title: "Manage Viva Glint Copilot access in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    kind: "learn"
  - title: "Data, privacy, and security for Microsoft Copilot in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/copilot-privacy"
    kind: "learn"
  - title: "Copilot Comments Summary in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/copilot/admin-enable"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Manage General Settings in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/manage-general-settings"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Copilot in Glint Survey Taking - Rewrite Comments with Copilot"
    url: "https://learn.microsoft.com/viva/glint/setup/rewrite-comments-copilot-viva-glint"
    kind: "learn"
videos: []
related: ["viva-feature-access-management","m365-admin-center-new-feature-access-management-ui-in-admin-center","microsoft-viva-viva-glint-copilot-assisted-commenting-in-glint-survey-taking","microsoft-viva-viva-glint-copilot-admin-configuration-assistance"]
controls:
  - governs: "Whether Copilot in Viva Glint is on for the whole tenant (org-wide setting)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage"
      docs: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaGlint -FeatureId <featureID from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Default configuration is on for all Viva Glint users. Global Administrator, Viva Glint Tenant Administrator or AI Administrator per the access page. Changes can take up to 24 hours."
  - governs: "Whether Copilot in Viva Glint is on or off for named users or groups (custom policies)"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Custom policies for people or groups > Create policy"
      docs: "https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaGlint -FeatureId <featureID from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -GroupIds <groups> -UserIds <users>"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "In the pane, choose On for specific people or Off for specific people. Off policies take precedence over On policies and the org-wide setting."
  - governs: "Whether the Viva Glint Service Admin role can use Copilot"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > General Settings > Features > Copilot for Service Admin User Role"
      docs: "https://learn.microsoft.com/viva/glint/setup/manage-general-settings"
    api: null
    note: "Works only after Copilot in Viva Glint is enabled through VFAM in the Microsoft 365 admin center."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-05-04T23:00:45"
changes:
  - date: "2026-11-30"
    note: "New briefing: Copilot in Viva Glint is now enabled through VFAM policies; the default, roles, admin paths and PowerShell are documented."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 57
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "d6ebded175172e497832a1fb8c096ebc"
---

## What's changing

Copilot in Viva Glint is no longer switched on or off inside the Viva Glint admin UI. The roadmap item states that the change removes the existing Copilot toggles in the Viva Glint admin UI, making Viva Feature Access Management (VFAM) the single control plane for Copilot enablement. VFAM is the Microsoft 365 service that holds per-feature access policies for Viva apps, set in the Microsoft 365 admin center or through Exchange Online PowerShell.

Microsoft's page [Manage Viva Glint Copilot access in Microsoft 365 admin center](https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access) describes the new model. An **Org-wide setting** turns Copilot on or off for the whole tenant, and custom policies turn it on or off for named users or for Microsoft Entra security groups, Microsoft 365 groups or distribution groups. The page lists enabling Copilot for all Viva Glint users as the **default configuration**. VFAM decides only whether Copilot is enabled: Viva Glint user roles still decide what each person can see, so comment summarisation needs the View Comments permission and Copilot Highlights needs Dashboard and Reports access. Copilot in Viva Glint is not available to Microsoft Entra cross-tenant guest users, whatever the policy says.

One Copilot setting remains inside Glint: the Viva Glint General Settings page still lists **Copilot for Service Admin User Role**, which enables Copilot for the Service Admin role and works only after Copilot in Viva Glint has been enabled in the Microsoft 365 admin center through VFAM.

The roadmap item is **Launched**, General Availability, with a target of March CY2026, for Worldwide (Standard Multi-Tenant) on the web. The Microsoft 365 Copilot release notes for May 19, 2026 report the change as made, stating that existing Copilot toggles in the Viva Glint admin UI are removed. No Message Center post was supplied with this item.

## Why it matters

This moves a decision about AI processing of employee feedback from the Glint team to whoever holds the Microsoft 365 admin roles that manage VFAM. Copilot in Viva Glint reads raw survey responses, comments and ratings that the signed-in user is allowed to see, and summarises them for HR users, leaders and managers. Because the documented VFAM default is on for all Viva Glint users, a tenant that never creates a policy has Copilot available to everyone whose Glint role permits it.

Microsoft does not state whether an earlier choice to keep Copilot off in the Glint admin UI was carried into a VFAM policy when the toggles were removed. Organisations that held Copilot back, for example pending works council review, should treat the current VFAM state as unverified until someone checks it. There is a gain as well: Copilot access can now follow dynamic Entra groups, so phased or regional rollouts no longer need hand-maintained lists.

## Risk assessment

**Data exposure**
- Copilot summarises survey comments and ratings, but Microsoft states it processes only survey results the signed-in user has permission to view in Viva Glint and that summaries respect the same confidentiality thresholds as Viva Glint reports. The exposure is wider use of what roles already show. The controls are Glint user roles plus the VFAM policy.
- Microsoft states that raw survey responses, prompts and respondent user attributes are not shared with Microsoft Copilot and are not used to train foundation models.

**Security & identity**
- Access follows Entra group membership when the policy is evaluated, so a change to a dynamic group's rule or to HR attributes changes who has Copilot without anyone editing the policy. Treat ownership of those groups as part of the control.
- With the Log In As permission, the impersonating user keeps their own Copilot setting, so an admin with Copilot on still sees Copilot while viewing as a user for whom it is off.

**Autonomy & actions**
- No change: Copilot in Viva Glint summarises on request, and Microsoft states summaries are only preserved within a user session.

**Change & support**
- Glint administrators who used the in-product toggles now depend on a Global Administrator, Viva Glint Tenant Administrator or AI Administrator to change access.
- Policy changes can take up to 24 hours to apply, and Microsoft advises against changing the same policy again within 24 hours, so a hurried reversal may not take effect as expected.

## Cost and licensing

**Licence.** Microsoft's [Data, privacy, and security for Microsoft Copilot in Viva Glint](https://learn.microsoft.com/viva/glint/setup/copilot-privacy) page states that a licence for Viva Glint, Microsoft Viva Suite or Microsoft Viva Workplace Analytics and Employee Feedback is required to access Copilot in Viva Glint, and that a Microsoft Copilot licence is not required. The feature's access page states the same.

**Meter.** Microsoft's licensing statement for Copilot in Viva Glint names no meter or per-use charge at the time of writing (November 2026).

**Indirect costs.** Admin time to review or create VFAM policies, and possibly to create Entra groups for cohorts that need different access. Creating policies in PowerShell needs Exchange Online PowerShell version 3.2.0 or later.

## Scope

- **Users:** Viva Glint users who meet the Glint user role prerequisites; cross-tenant guest users do not get Copilot regardless of policy.
- **Programmes:** Microsoft states access applies only to Recurring or Ad hoc survey programmes; comment summarisation is not available for Always-On or Employee Lifecycle programmes.
- **Who configures it:** the access page names Microsoft 365 Global Administrators, Viva Glint Tenant Administrators and AI Administrators. The VFAM feature table lists Global admin under Who can manage access for Copilot in Viva Glint. The two Microsoft pages differ.
- **Policy targets:** all users, individual users, Microsoft Entra security groups, Microsoft 365 groups or distribution groups, including dynamic groups.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). The VFAM page states its access controls are not available in GCC High or DoD.
- **Platform:** Web.

## Governance guidance

### Before rollout
- Confirm the current **Org-wide setting** for Copilot in Viva Glint in the Microsoft 365 admin center, since the documented default configuration enables it for all Viva Glint users.
- Compare it with any decision your organisation took in the old Glint admin UI or with works councils, and record which groups must stay off.
- Decide which role owns the policy: Global Administrator, Viva Glint Tenant Administrator or AI Administrator.
- Create or identify Entra groups, dynamic where possible, for cohorts that need different access from the org-wide setting.

### At rollout
- Create **Off for specific people** or **On for specific people** policies for those groups in the **Manage Microsoft Copilot in Viva Glint** pane.
- Set **Copilot for Service Admin User Role** in Glint General Settings to match whether Service Admins should use Copilot.
- Tell Glint administrators that Copilot access changes now go to Microsoft 365 admins, and allow 24 hours for changes to apply.

### After rollout
- Check a sample user's effective state with Get-VivaModuleFeatureEnablement before telling a works council or HR team that Copilot is off for them.
- Review the VFAM change logs in Microsoft Purview for policy creation, updates and deletions.
- Revisit the rules of dynamic groups used in policies when HR attributes change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in Viva Glint is on for the whole tenant (org-wide setting)</strong><br><small>Tenant</small><br><small class="controls__note">Default configuration is on for all Viva Glint users. Global Administrator, Viva Glint Tenant Administrator or AI Administrator per the access page. Changes can take up to 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Manage settings for Microsoft Copilot in Viva Glint › Org-wide setting › Manage <a href="https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaGlint -FeatureId &lt;featureID from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in Viva Glint is on or off for named users or groups (custom policies)</strong><br><small>Group</small><br><small class="controls__note">In the pane, choose On for specific people or Off for specific people. Off policies take precedence over On policies and the org-wide setting.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Manage settings for Microsoft Copilot in Viva Glint › Custom policies for people or groups › Create policy <a href="https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaGlint -FeatureId &lt;featureID from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -GroupIds &lt;groups&gt; -UserIds &lt;users&gt;</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Viva Glint Service Admin role can use Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Works only after Copilot in Viva Glint is enabled through VFAM in the Microsoft 365 admin center.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › General Settings › Features › Copilot for Service Admin User Role <a href="https://learn.microsoft.com/viva/glint/setup/manage-general-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Policies combine by precedence: a custom Off policy wins over a custom On policy, and the org-wide setting applies only to users no custom policy covers. In PowerShell, up to 10 policies per feature can be assigned to users and groups, each to at most 20 users or groups, plus one tenant-wide policy set with -Everyone. The FeatureId for Copilot in Viva Glint is returned by Get-VivaModuleFeature with -ModuleId VivaGlint; Microsoft's pages do not print it. VFAM policies change only Copilot enablement and do not change Glint user role permissions, which still decide what data each user can summarise. The VFAM page also says Copilot policies can be managed through Copilot settings in the Microsoft 365 admin center and stay in sync with the policies on the Viva admin page. A history of policy changes is in the VFAM change logs in Microsoft Purview.

## Open questions

- Were tenants that had switched Copilot off in the old Glint admin UI given a matching VFAM policy when the toggles were removed? Watch Message center and the [access page](https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access).
- Which roles can manage the Copilot in Viva Glint policy: the three named on the access page, or Global admin only, as the VFAM feature table lists?
- What is the FeatureId for Copilot in Viva Glint, so scripts can be prepared before running Get-VivaModuleFeature in each tenant?
- Does the Copilot in Viva Glint policy also govern Copilot in Viva Glint Survey Taking, which has its own setting and is off by default?

<!-- rationale
risk: Medium. Copilot in Viva Glint summarises employee survey comments, and Microsoft documents the VFAM default as on for all Viva Glint users, so any earlier choice made in the Glint admin UI needs checking in VFAM.
cost: Low. Microsoft states that a Viva Glint, Viva Suite or Viva Workplace Analytics and Employee Feedback licence covers Copilot in Viva Glint and no Microsoft Copilot licence is needed; the cost is admin time to set VFAM policies.
impact: Medium. Glint administrators lose their in-product toggles, and HR users, leaders and managers whose Glint roles allow comments or dashboards see Copilot unless a VFAM policy turns it off for them.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Autonomy & actions / behaviour: Copilot in Viva Glint summarises on request. | Found: Copilot Highlights automatically summarizes your quantitative survey results, including scores, trends, team differences, and top opportunities, in a card at the top of supported reports. | Fix: Narrow the bullet to the experience actually described by the cited Comments Summary page: 'Comment summarisation operates on request, and Microsoft states that comment summaries are only preserved within a user session.' Remove 'No change' and the product-wide on-request assertion. | Source: https://learn.microsoft.com/viva/glint/copilot/copilot-admin-intro
- [contradicted, blocker] Cost and licensing: Indirect costs / command: Exchange Online PowerShell version 3.2.0 or later is the prerequisite given for creating these policies. | Found: Access to Exchange Online PowerShell Version 3.2.0 or later. If you need to use non-mail-enabled groups you must have access to Exchange PowerShell version 3.5.1 or later. | Fix: Replace the prerequisite sentence with: 'Creating policies in PowerShell needs Exchange Online PowerShell version 3.2.0 or later; policies targeting non-mail-enabled groups require version 3.5.1 or later.' The briefing explicitly recommends Entra security groups, so this qualification affects the version readers need. | Source: https://learn.microsoft.com/viva/manage-access-policies
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The org-wide control is reached through Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage. | Found: Select Settings > Viva. Select Viva Glint and choose Manage settings for Microsoft Copilot in Viva Glint. In the Manage Microsoft Copilot in Viva Glint pane, select Manage in the Org-wide setting section. Choose On. | Fix: The path stops on the right settings pane. Extend controls[0].ui.path and its table cell to 'Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Org-wide setting > Manage > On' and state in the note that choosing Off disables access. | Source: https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Custom policies are reached through Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Custom policies for people or groups > Create policy. | Found: In the same Manage Microsoft Copilot in Viva Glint pane, select Create policy in the Custom policies for people or groups section. Enter a descriptive name in the Policy name field (e.g., "Disable Copilot for European Users"). Select Off for specific people. | Fix: The path stops in the correct creation pane. Extend controls[1].ui.path and its table cell to 'Settings > Viva > Viva Glint > Manage settings for Microsoft Copilot in Viva Glint > Custom policies for people or groups > Create policy > Off for specific people'; retain the note explaining the On for specific people alternative. | Source: https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access
- [supported, minor] What's changing; rationale: impact / role: Users with Dashboard and Reports access can use Copilot Highlights. | Found: Users with Dashboard and Reports access can use Copilot Highlights. | Fix: Add after this sentence: 'The Copilot Highlights prerequisites page additionally lists permission to view comments.' Cite https://learn.microsoft.com/viva/glint/copilot/copilot-highlights, whose prerequisites say 'permission to view dashboards and view comments'; the cited access page gives the broader wording. | Source: https://learn.microsoft.com/viva/glint/copilot/mac-copilot-access
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: Every monitoring control the checklist tells readers to check has a controls-table row. | Found: Review the VFAM change logs in Microsoft Purview for policy creation, updates and deletions. The controls table contains only org-wide access, custom access policies and the Service Admin role setting. | Fix: Remove the After rollout checklist bullet 'Review the VFAM change logs in Microsoft Purview for policy creation, updates and deletions.' It has no matching controls-table row; retain the independently supported informational sentence about those logs below the table.
-->
