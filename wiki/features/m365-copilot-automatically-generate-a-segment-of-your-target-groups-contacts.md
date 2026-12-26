---
title: "Copilot Cowork: Customer Insights - Journeys skill builds static segments from contacts you confirm"
slug: "m365-copilot-automatically-generate-a-segment-of-your-target-groups-contacts"
roadmapId: 582571
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Dynamics 365 Customer Insights - Journeys"]
summary: "A planned Cowork skill will add the contacts a marketer confirms to a static Customer Insights - Journeys segment. Preview is targeted for February 2027. Check who has Cowork and the Customer Insights plugin before it arrives."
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
  notes: "Microsoft's Customer Insights plugin page requires, for the existing plugin, a Microsoft 365 Copilot licence and the appropriate Customer Insights licence; Cowork itself uses usage-based billing through spending policies. Nothing specific to the segmentation skill is published."
audiences: ["m365-admin","power-platform-admin","service-owner","finops"]
tags: ["cowork","customer-insights","m365-copilot","skills","dataverse-mcp","spending-policies","copilot-credits","plugins"]
sources:
  - title: "Microsoft 365 Roadmap 582571"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582571"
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
  - title: "Determine access controls for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-access"
    kind: "learn"
  - title: "Manage plugins for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Segmentation overview"
    url: "https://learn.microsoft.com/dynamics365/customer-insights/journeys/real-time-marketing-segments"
    kind: "learn"
  - title: "Manage feature settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features"
    kind: "learn"
  - title: "Pilot, decide, and operate a Copilot Cowork workflow"
    url: "https://learn.microsoft.com/copilot/cowork/guidance/pilot-decide-operate"
    kind: "learn"
  - title: "Which users can use Copilot Cowork at all (spending policy that selects Cowork) (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
  - title: "Which users or groups can see and acquire the Dynamics 365 Customer Insights plugin (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    kind: "learn"
  - title: "Blocking the Dynamics 365 Customer Insights plugin for everyone in the tenant (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Whether MCP clients can reach Dataverse in an environment, which the plugin requires (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable"
    kind: "learn"
videos: []
related: ["dynamics-365-customer-insights-journeys-create-journeys-in-minutes-with-journey-creation-a","dynamics-365-sales-copilot-and-ai-innovation-use-dynamics-365-sales-skills-in-m365-copilot","spending-policies","copilot-credits"]
controls:
  - governs: "Which users can use Copilot Cowork at all (spending policy that selects Cowork)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > + Add spending policy > Select agents and services > Cowork"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "The request body sets serviceId (cowork) and state. Any policy selecting Cowork grants access, whatever its credit limit. Beta API."
  - governs: "Which users or groups can see and acquire the Dynamics 365 Customer Insights plugin"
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
  - governs: "Whether MCP clients can reach Dataverse in an environment, which the plugin requires"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Allow MCP clients to interact with Dataverse MCP server"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable"
    api: null
    note: "Default On. Turning it off stops all tools and agents in the environment that rely on the Dataverse MCP server. Power Platform administrator role."
  - governs: "Switch for the segmentation skill on its own, separate from the plugin"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this skill at the time of writing (December 2026); the rows above govern the existing plugin; its delivery of this skill is not yet documented."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned Cowork skill that creates static Customer Insights - Journeys segments, with Cowork access, plugin and Dataverse MCP controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: the planned skill is no longer presented as part of the existing Customer Insights plugin or as using its Dataverse MCP connection; plugin prerequisites and controls are labelled as existing-plugin background."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 63 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 81 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 76 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 68 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 67
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "4aa201c3e1a8fd7ea0eadd3cd620f2cc"
---

## What's changing

Microsoft plans a segmentation skill in Copilot Cowork that turns a list of key contacts at target accounts into a static Customer Insights - Journeys segment. According to the roadmap item, Cowork adds only the contacts the user has confirmed, names the segment as defined in the user's outreach brief, and leaves the segment ready to use in a journey from Cowork or from Customer Insights - Journeys.

Microsoft documents an existing Dynamics 365 Customer Insights plugin for Cowork, which it listed as generally available in its October 2026 Customer Insights - Journeys update, but has not identified the plugin that will deliver the planned segmentation skill. Microsoft Learn documents three skills in that plugin today (Customer brief and value metrics, Customer outreach, and Email content advisor). The Customer outreach skill resolves existing segments, but the page does not describe creating segments, so what follows about the new skill's behaviour is the roadmap's description. The plugin page says write operations are gated: "the plugin asks for explicit confirmation before it creates or changes a record".

The roadmap item is **In development**, with preview targeted for **February CY2027** and general availability for **June CY2027**, on the web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This moves segment creation, normally done in the Customer Insights - Journeys segment builder, into a chat surface. Any marketer with access to the skill could create audience records in a production environment from a conversation, and those segments can then feed journeys that send email. The existing Customer Insights plugin uses Dataverse MCP under the user's delegated identity; Microsoft has not yet documented the planned segmentation skill's connection mechanism.

Microsoft has not stated whether the skill will be switched on automatically. No source says existing behaviour changes for anyone who does not use Cowork, so the practical decision is who should hold Cowork access when the preview starts.

## Risk assessment

**Data exposure**
- The existing plugin reads and writes journey, segment, email and consent records in Dataverse through the Dataverse MCP server, using the user's delegated identity; Cowork "sees exactly the records you can see". Users whose security roles are broader than their job will see that breadth reflected in what the plugin returns.

**Security & identity**
- No new identity is described for the existing plugin: its access flows through the user's own Dataverse permissions. Review Customer Insights - Journeys security roles for who can create segments before widening plugin access.

**Autonomy & actions**
- The roadmap says only confirmed contacts are added, and the plugin page says it asks for confirmation before creating or changing a record. A confirmed static segment can still be used in a live journey, so a wrong contact list becomes a wrong send. Customer outreach checks consent before planning a send.

**Change & support**
- Marketers may build segments outside the segment builder; expect questions on where Cowork-created segments appear and who owns them. Environment selection matters: the plugin connects to the environment each user picks in its settings.

## Cost and licensing

**Licences.** The Customer Insights plugin page lists, for the existing plugin, a Microsoft 365 Copilot licence ("which gives you access to Cowork") and "the appropriate Dynamics 365 Customer Insights license" as prerequisites; only users licensed for Customer Insights can use the plugin to reach Customer Insights data.

**Meter.** Microsoft's Cowork administration page says admins must enable usage-based billing for users to access Cowork, and that model responses, tool and skill calls count toward the organisation's consumption. It links the Copilot Credits guide for rates. Usage appears in the Microsoft 365 admin center, where per-user or per-group limits can be set (see the spending policy row). Those limits are a spending safeguard, not an access gate: Microsoft says enforcement is asynchronous, so a user may start tasks after reaching a limit.

**Not yet published.** A credit rate or licence specific to the segmentation skill. See [/concepts/copilot-credits/](/concepts/copilot-credits/) and [/concepts/spending-policies/](/concepts/spending-policies/).

## Scope

- **Users:** Cowork users, per the roadmap item. The existing Customer Insights plugin requires a Microsoft 365 Copilot licence, a Customer Insights licence and access to a Customer Insights environment; Microsoft has not identified the plugin that will deliver the planned skill.
- **Prerequisite of the existing plugin:** the Dataverse MCP server enabled for the environment.
- **Admin roles:** managing Cowork plugins needs a tenant administrator or the Copilot administrator role; the Dataverse MCP setting needs the Power Platform administrator role.
- **Cloud and platform (roadmap):** Worldwide (Standard Multi-Tenant); Web.
- **Rollout:** preview targeted February CY2027, general availability June CY2027.

## Governance guidance

### Before rollout
- Check which spending policies select Cowork under Copilot > Cost Management > Configuration, since any policy that selects Cowork grants access to its users.
- Decide whether the Dynamics 365 Customer Insights plugin should be available to all users or to a marketing security group under Agents > Tools.
- Confirm that the Dataverse MCP server setting is on only in the environments where marketers should use Cowork.

### At rollout
- Pilot the skill with a small group in a non-production environment and check how Cowork-created segments appear under Audience > Segments.

### After rollout
- Track Cowork credit consumption for the marketing group against its spending policy limit.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use Copilot Cowork at all (spending policy that selects Cowork)</strong><br><small>User</small><br><small class="controls__note">The request body sets serviceId (cowork) and state. Any policy selecting Cowork grants access, whatever its credit limit. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › + Add spending policy › Select agents and services › Cowork <a href="https://learn.microsoft.com/copilot/cowork/cowork-admin-governance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can see and acquire the Dynamics 365 Customer Insights plugin</strong><br><small>Group</small><br><small class="controls__note">The request body sets availableTo and allowedUsersAndGroups. Package Management API needs a Microsoft Agent 365 licence. Tenant administrator or Copilot administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › plugin › Users › Available to specific users or groups <a href="https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Blocking the Dynamics 365 Customer Insights plugin for everyone in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Takes effect for new conversations. Package Management API needs a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › plugin › Users › Block <a href="https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether MCP clients can reach Dataverse in an environment, which the plugin requires</strong><br><small>Environment</small><br><small class="controls__note">Default On. Turning it off stops all tools and agents in the environment that rely on the Dataverse MCP server. Power Platform administrator role.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Dataverse Model Context Protocol › Allow MCP clients to interact with Dataverse MCP server <a href="https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch for the segmentation skill on its own, separate from the plugin</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this skill at the time of writing (December 2026); the rows above govern the existing plugin; its delivery of this skill is not yet documented.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Cowork access is granted by any spending policy that selects Cowork, whatever its credit limit; removing a user means removing them from every such policy. Blocking the plugin takes effect for new conversations; conversations in progress continue. Users can also switch the plugin off for themselves from the Sources & Skills panel. The Graph package calls require a Microsoft Agent 365 licence and are beta. Turning off the Dataverse MCP server stops every tool and agent in that environment that relies on it, not only Cowork. Plugin and Cowork activity appears in Microsoft Purview audit logs under Copilot activities, which Audit Standard provides at no extra cost.

## Open questions

- Will the segmentation skill be on by default for users who already have the Customer Insights plugin, or switchable separately? Watch the plugin's Learn page.
- Will Cowork-created static segments be marked or attributed so marketing owners can tell them apart in Audience > Segments?
- Do the segment builder's static-member limits apply to segments the skill creates?
- Does Cowork need its own entry among the Dataverse MCP server's allowed clients, or is the environment-level setting enough?
- Will the preview carry a separate credit rate or licence condition? Watch Message center and the Copilot Credits guide.

<!-- rationale
risk: Medium. The roadmap plans creation of reusable contact segments; an incorrectly confirmed contact list could become the audience for a journey. The new skill's connection mechanism is not yet documented.
cost: Variable. Cowork is billed through usage-based billing (Copilot Credits), on top of a Microsoft 365 Copilot licence, and the existing Customer Insights plugin also needs a Customer Insights licence; no rate specific to this skill is published.
impact: Low. The roadmap describes a Cowork skill for marketers who build segments of key contacts at target accounts, and adds only the contacts the user confirms.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Any marketer with access to the planned skill could create audience records in a production environment from a conversation. | Found: Searched: 'Cowork static segment production permissions' and 'Cowork segmentation skill default enable license credits static segment production'. Read roadmap, Customer Insights Cowork skills and agent production-readiness excerpts; none establishes this skill's production eligibility. | Fix: Replace 'Any marketer with access to the skill could create audience records in a production environment from a conversation, and those segments can then feed journeys that send email.' with 'The roadmap says the resulting segment can be used in a journey.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Microsoft Learn documents three skills in the plugin today: Customer brief and value metrics, Customer outreach and Email content advisor. | Found: The Customer Insights plugin contributes three skills, each with a deliberate boundary so that a request lands in one workflow rather than being answered twice in different ways. | Fix: Replace the sentence with 'The plugin's skills page documents Customer brief and value metrics, Customer outreach, and Email content advisor.' Avoid an exhaustive current count: https://learn.microsoft.com/dynamics365/customer-insights/journeys/whats-new-marketing also announces Journey Review as generally available in December 2026. | Source: https://learn.microsoft.com/dynamics365/customer-insights/journeys/use-customer-insights-copilot-cowork-skills
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Cowork selection is at Microsoft 365 admin center > Copilot > Cost Management > Configuration > + Add spending policy > Select agents and services > Cowork. | Found: On the Scope user and group step, choose Specific groups and select the security group. On the Select agents and services step, select Cowork. | Fix: Set controls[0].ui.path and its rendered table path to 'Copilot > Cost Management > Configuration > + Add spending policy > Scope user and group > Specific groups > group > Select agents and services > Cowork'. This completes the documented scoping route. | Source: https://learn.microsoft.com/copilot/cowork/cowork-admin-governance
- [supported, minor] controls[0].note; Governance guidance: Before rollout; Governance controls prose / applicability: Any spending policy selecting Cowork grants access to users in its scope regardless of its credit limit. | Found: Any user in the scope of a spending policy that selects Cowork can use Cowork, regardless of how small the credit limit is. A policy with a limit of one credit still grants access. | Fix: Qualify the access rule as 'Any enabled spending policy that selects Cowork grants access to users in its scope, regardless of its credit limit.' The already-cited service-setting reference says: 'A service setting has no effect while the parent policy is disabled or provisioning.' Preserve that qualification wherever the rule appears. | Source: https://learn.microsoft.com/copilot/cowork/cowork-access
-->
