---
title: "Copilot Cowork: Customer Insights - Journeys skill suggests the decision makers to target in each account"
slug: "m365-copilot-identify-the-group-of-decision-makers-to-engage-in-each-account"
roadmapId: 582570
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Dynamics 365 Customer Insights - Journeys"]
summary: "A planned Target Group skill in Cowork will suggest which contacts at each account to engage for an outreach goal, before a segment is created. Preview is targeted for February 2027. Check who has Cowork and the Customer Insights plugin."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2027"
previewDate: "February CY2027"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Customer Insights plugin page requires a Microsoft 365 Copilot licence and the appropriate Dynamics 365 Customer Insights licence; Cowork uses usage-based billing granted through spending policies. Nothing specific to the Target Group skill is published."
audiences: ["m365-admin","power-platform-admin","service-owner","finops"]
tags: ["cowork","customer-insights","m365-copilot","skills","plugins","dataverse-mcp","spending-policies","copilot-credits"]
sources:
  - title: "Microsoft 365 Roadmap 582570"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582570"
    kind: "roadmap"
  - title: "Use Dynamics 365 Customer Insights skills in Copilot Cowork"
    url: "https://learn.microsoft.com/dynamics365/customer-insights/journeys/use-customer-insights-copilot-cowork-skills"
    kind: "learn"
  - title: "What's new in Dynamics 365 Customer Insights - Journeys"
    url: "https://learn.microsoft.com/dynamics365/customer-insights/journeys/whats-new-marketing"
    kind: "learn"
  - title: "Manage Copilot Cowork for your organization"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    kind: "learn"
  - title: "Manage plugins for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Configure the Dataverse MCP server for an environment"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable"
    kind: "learn"
  - title: "Understand your Copilot Credit usage across usage-based billing features"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-cost"
    kind: "learn"
  - title: "Manage user accounts, user licenses, and security roles"
    url: "https://learn.microsoft.com/dynamics365/customer-insights/journeys/admin-users-licenses-roles"
    kind: "learn"
  - title: "Which users can use Copilot Cowork at all (spending policy that selects Cowork) (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
  - title: "Which users or groups can see the Dynamics 365 Customer Insights plugin (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    kind: "learn"
  - title: "Blocking the Dynamics 365 Customer Insights plugin for everyone in the tenant (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
videos: []
related: ["dynamics-365-sales-copilot-and-ai-innovation-use-dynamics-365-sales-skills-in-m365-copilot","dynamics-365-customer-insights-journeys-create-journeys-in-minutes-with-journey-creation-a","spending-policies","copilot-credits","security-roles"]
controls:
  - governs: "Which users can use Copilot Cowork at all (spending policy that selects Cowork)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > + Add spending policy > Scope user and group > Specific groups > group > Select agents and services > Cowork"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "Body sets serviceId (cowork) and state. An enabled policy with its Cowork service setting enabled grants access to users in its scope; the setting has no effect while the parent policy is disabled or provisioning."
  - governs: "Which users or groups can see the Dynamics 365 Customer Insights plugin"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > plugin > Users > Available to specific users or groups"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "The request body sets availableTo and allowedUsersAndGroups. Package Management API needs a Microsoft Agent 365 licence. Tenant administrator or Copilot administrator."
  - governs: "Which users or groups have the plugin installed for them automatically"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > plugin > Installed for"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "The request body sets deployedTo and acquireUsersAndGroups. Admin-deployed plugins can't be removed by target users, who can still turn them off per conversation."
  - governs: "Blocking the Dynamics 365 Customer Insights plugin for everyone in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > plugin > Users > Block"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Takes effect for new conversations. Package Management API needs a Microsoft Agent 365 licence."
  - governs: "Switch for the Target Group skill on its own, separate from the plugin"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this skill at the time of writing (December 2026); the plugin-level controls above apply."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-05"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned Cowork Target Group skill for Customer Insights - Journeys, with Cowork access and plugin controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the Cowork access statements: an enabled spending policy with its Cowork service setting enabled grants access, and has no effect while the policy is disabled or provisioning; completed the spending policy path."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 81
  unconfirmed: 0
  contradicted: 3
  attempts: 0
  hash: "1b4c6f977a81e3ca1fa956dccb8ff4ef"
---

## What's changing

Microsoft plans a Target Group skill in Copilot Cowork that takes a marketer's outreach goal and account list and suggests, for each account, the contacts to engage and their roles in the buying decision. According to the roadmap item, the suggestions are based on each contact's role and previous interactions; the user can review the contacts that were excluded (inactive contacts, for example), correct a role, and validate the target group before the segment is created.

The skill is listed against Dynamics 365 Customer Insights - Journeys, whose plugin for Cowork Microsoft announced as generally available in its October 2026 Customer Insights - Journeys update. Microsoft Learn documents three skills in that plugin today (Customer brief and value metrics, Customer outreach, and Email content advisor) and does not describe a Target Group skill yet, so what follows about the skill's behaviour is the roadmap's description. The plugin page says that write operations are gated: "the plugin asks for explicit confirmation before it creates or changes a record".

The roadmap item is **In development**, with preview targeted for **February CY2027** and general availability for **June CY2027**, on the web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

The skill moves audience selection for account-based outreach into a chat surface, and it decides on a first pass which people at a customer are worth contacting and which are left out. A wrong role or a contact wrongly excluded becomes a wrong segment, and segments feed journeys that send email. The plugin reads Dataverse through the Dataverse MCP server under the user's delegated identity, so Customer Insights - Journeys security roles remain the boundary on which contacts and interactions the skill can draw on.

Microsoft has not stated whether the skill will be switched on inside the plugin automatically for users who already have it. No source says existing behaviour changes for anyone without Cowork and the Customer Insights plugin, so the practical decision is who should hold Cowork access and the plugin when the preview starts.

## Risk assessment

**Data exposure**
- The roadmap says suggestions use each contact's role and previous interactions. The plugin page says all Dataverse access flows through the Dataverse MCP server with the user's delegated identity, so "Cowork sees exactly the records you can see"; a marketer with broader Customer Insights access than their job needs will get suggestions drawn from that breadth.

**Security & identity**
- No new identity is described for the plugin: it works under the user's own Dataverse permissions. Review which Customer Insights - Journeys security roles marketing users hold before widening plugin access.

**Autonomy & actions**
- The roadmap places a validation step before the segment is created, and the plugin page says it asks for confirmation before creating or changing a record. How the confirmed target group becomes a segment is described only on the roadmap.

**Change & support**
- Marketers may choose audiences outside the segment builder; expect questions about why a contact was excluded or given a role. The plugin connects to the environment each user picks in its settings, so a wrong choice targets the wrong environment's contacts.

## Cost and licensing

**Licences.** The [Customer Insights plugin page](https://learn.microsoft.com/dynamics365/customer-insights/journeys/use-customer-insights-copilot-cowork-skills) lists a Microsoft 365 Copilot licence ("which gives you access to Cowork") and "the appropriate Dynamics 365 Customer Insights license" as prerequisites; only users licensed for Customer Insights can use the plugin to reach Customer Insights data.

**Meter.** Microsoft's [Cowork administration page](https://learn.microsoft.com/copilot/cowork/cowork-admin-governance) says admins must enable usage-based billing for users to access Cowork, and that model responses and tool and skill calls count toward the organisation's consumption. It points to the Copilot Credits guide for rates. Admins see usage in the Microsoft 365 admin center and can set per-user or per-group limits through spending policies (first row of the controls table); the page notes that a low credit limit doesn't block access.

**Not yet published.** A credit rate or licence condition specific to the Target Group skill. See [/concepts/copilot-credits/](/concepts/copilot-credits/) and [/concepts/spending-policies/](/concepts/spending-policies/).

## Scope

- **Users:** Cowork users with a Microsoft 365 Copilot licence, a Customer Insights licence, the Dynamics 365 Customer Insights plugin turned on, and access to a Customer Insights environment.
- **Prerequisite:** the [Dataverse MCP server](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable) enabled for that environment, because the plugin reads and writes segment and other records in Dataverse.
- **Admin roles:** managing Cowork plugins needs a tenant administrator or the Copilot administrator role.
- **Cloud and platform (roadmap):** Worldwide (Standard Multi-Tenant); Web.
- **Rollout:** preview targeted February CY2027, general availability June CY2027.

## Governance guidance

### Before rollout
- Check which spending policies select Cowork under Copilot > Cost Management > Configuration, since an enabled spending policy with its Cowork service setting enabled grants access to users in its scope; the service setting has no effect while the parent policy is disabled or provisioning.
- Decide whether the Dynamics 365 Customer Insights plugin is available to all users or to a marketing security group under Agents > Tools.
- Confirm with the Customer Insights - Journeys owner which security roles marketers hold over contacts and interaction data in production environments.

### At rollout
- Pilot the skill with a small group in a non-production environment and compare its suggested and excluded contacts with what the account owners expect.
- Tell marketers to check the environment selected in the plugin's settings and to review excluded contacts and roles before validating a target group.

### After rollout
- Search the Microsoft Purview audit log under Copilot activities for Cowork and plugin use by the pilot group.
- Track Cowork credit consumption for the marketing group against its spending policy limits.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use Copilot Cowork at all (spending policy that selects Cowork)</strong><br><small>User</small><br><small class="controls__note">Body sets serviceId (cowork) and state. An enabled policy with its Cowork service setting enabled grants access to users in its scope; the setting has no effect while the parent policy is disabled or provisioning.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › + Add spending policy › Scope user and group › Specific groups › group › Select agents and services › Cowork <a href="https://learn.microsoft.com/copilot/cowork/cowork-admin-governance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can see the Dynamics 365 Customer Insights plugin</strong><br><small>Group</small><br><small class="controls__note">The request body sets availableTo and allowedUsersAndGroups. Package Management API needs a Microsoft Agent 365 licence. Tenant administrator or Copilot administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › plugin › Users › Available to specific users or groups <a href="https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups have the plugin installed for them automatically</strong><br><small>Group</small><br><small class="controls__note">The request body sets deployedTo and acquireUsersAndGroups. Admin-deployed plugins can't be removed by target users, who can still turn them off per conversation.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › plugin › Installed for <a href="https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Blocking the Dynamics 365 Customer Insights plugin for everyone in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Takes effect for new conversations. Package Management API needs a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › plugin › Users › Block <a href="https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for the Target Group skill on its own, separate from the plugin</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this skill at the time of writing (December 2026); the plugin-level controls above apply.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

An enabled spending policy with its Cowork service setting enabled grants access to users in its scope; the service setting has no effect while the parent policy is disabled or provisioning. A low credit limit doesn't block access, and removing a user means removing them from every spending policy that includes Cowork. The plugin controls act on the whole Dynamics 365 Customer Insights plugin, not on one skill. Blocking the plugin takes effect for new conversations; conversations in progress continue. Users can also turn a plugin off for their own conversations from the **Sources & Skills** panel. The Graph package calls are beta and require a Microsoft Agent 365 licence. Turning off the Dataverse MCP server in an environment (Power Platform admin center, Power Platform administrator role) stops every tool and agent that relies on it, not only Cowork. Plugin activity appears in Microsoft Purview audit logs under Copilot activities, which Audit Standard provides at no extra cost.

## Open questions

- Will the Target Group skill be on by default for users who already have the Customer Insights plugin, or switchable on its own? Watch the plugin's Learn page and Message center.
- Which interaction records does the skill read to judge a contact's role and activity, and can administrators limit them?
- Is the segment created from a validated target group static, and how is it marked so marketing owners can tell it apart in the segment list?
- Will the preview carry a separate credit rate or licence condition? Watch the Copilot Credits guide.

<!-- rationale
risk: Medium. The skill reads contact roles and past interactions from Customer Insights under the marketer's own permissions to build target groups; plugin availability, Cowork spending policies and Dataverse permissions already bound who can use it.
cost: Variable. Cowork is billed through usage-based billing (Copilot Credits), on top of a Microsoft 365 Copilot licence and a Customer Insights licence; no rate specific to this skill is published.
impact: Low. Only marketers who have Cowork access, a Customer Insights licence and the Dynamics 365 Customer Insights plugin will see it.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Microsoft Learn documents three plugin skills: Customer brief and value metrics, Customer outreach, and Email content advisor. | Found: The Customer Insights plugin contributes three skills, each with a deliberate boundary so that a request lands in one workflow rather than being answered twice in different ways. | Fix: Replace the skill-list sentence with: 'The plugin skills page lists Customer brief and value metrics, Customer outreach, and Email content advisor; the December 2026 release notes also announce Journey Review as generally available.' Both pages are already cited, including https://learn.microsoft.com/dynamics365/customer-insights/journeys/whats-new-marketing. Retain the separate statement that Target Group is not described. | Source: https://learn.microsoft.com/dynamics365/customer-insights/journeys/use-customer-insights-copilot-cowork-skills
- [supported, minor] licensing.notes; Cost and licensing; Scope; rationale: cost / licensing: The plugin requires the appropriate Dynamics 365 Customer Insights licence. | Found: The appropriate Dynamics 365 Customer Insights license. | Fix: After quoting the plugin prerequisite, add: 'The general Journeys licensing page separately says Customer Insights - Journeys is tenant-level, capacity-based licensing and does not require explicit seat assignment.' Cite the already-listed https://learn.microsoft.com/dynamics365/customer-insights/journeys/admin-users-licenses-roles. Do not imply a separately purchased Customer Insights seat for each marketer. | Source: https://learn.microsoft.com/dynamics365/customer-insights/journeys/use-customer-insights-copilot-cowork-skills
- [supported, minor] Cost and licensing; rationale: cost / cost: Copilot Credits measure usage-based billing consumption. | Found: Microsoft's usage-based billing model charges customers based on actual usage, measured in Copilot Credits. | Fix: Add https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits to sources for the statement that consumption is measured in Copilot Credits. | Source: https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The stated Microsoft 365 admin center route through Copilot, Cost Management, Configuration and the group-scoped wizard reaches Cowork selection. | Found: go to Copilot > Cost Management > Configuration and select + Add spending policy. ... On the Scope user and group step, choose Specific groups ... On the Select agents and services step, select Cowork. | Fix: Retain the route documented by the Cowork administration page, but add: 'The general spending-policy guide instead describes choosing Identity as the scope before selecting Specific groups.' Cite https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-manage-copilot-credits. | Source: https://learn.microsoft.com/copilot/cowork/cowork-admin-governance
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Microsoft 365 admin center > Agents > Tools > plugin > Installed for reaches the deployment control. | Found: Select Agents along with either All agents or Tools. ... Select the plugin to open its details. ... Select Installed for, and select All users or Specific users/groups. | Fix: Set controls[2].ui.path and its rendered table path to 'Agents > Tools > plugin > Installed for > Specific users/groups', completing the scoped deployment route at https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins. | Source: https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist asks readers to review Customer Insights security roles without a corresponding control row. | Found: Confirm with the Customer Insights - Journeys owner which security roles marketers hold over contacts and interaction data in production environments. The table lists access, availability, deployment, blocking and a skill-switch gap, but no security-role control. | Fix: Remove the Before rollout bullet 'Confirm with the Customer Insights - Journeys owner which security roles marketers hold over contacts and interaction data in production environments.' Retain the existing security-role advice in Risk assessment; do not add a row.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist asks readers to search the Purview audit log without a corresponding control row. | Found: Search the Microsoft Purview audit log under Copilot activities for Cowork and plugin use by the pilot group. The table has no audit-log control row. | Fix: Remove the After rollout bullet 'Search the Microsoft Purview audit log under Copilot activities for Cowork and plugin use by the pilot group.' Retain the existing audit coverage in Governance controls prose; do not add a row.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist asks readers to monitor credit consumption without a corresponding monitoring control row. | Found: Track Cowork credit consumption for the marketing group against its spending policy limits. The spending-policy row governs access; no table row documents consumption monitoring. | Fix: Remove the After rollout bullet 'Track Cowork credit consumption for the marketing group against its spending policy limits.' Retain the existing usage and limits information in Cost and licensing; do not add a row.
-->
