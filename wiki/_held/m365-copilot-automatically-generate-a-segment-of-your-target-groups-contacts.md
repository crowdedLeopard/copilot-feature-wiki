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
  notes: "Microsoft's Customer Insights plugin page requires a Microsoft 365 Copilot licence and the appropriate Customer Insights licence; Cowork itself uses usage-based billing through spending policies. Nothing specific to the segmentation skill is published."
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
    note: "Microsoft Learn documents no setting specific to this skill at the time of writing (December 2026); the plugin-level controls above apply."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned Cowork skill that creates static Customer Insights - Journeys segments, with Cowork access, plugin and Dataverse MCP controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 57
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "605a1a71cab2bb177ca62cb2a1e46483"
---

## What's changing

Microsoft plans a segmentation skill in Copilot Cowork that turns a list of key contacts at target accounts into a static Customer Insights - Journeys segment. According to the roadmap item, Cowork adds only the contacts the user has confirmed, names the segment as defined in the user's outreach brief, and leaves the segment ready to use in a journey from Cowork or from Customer Insights - Journeys.

The skill extends the existing Dynamics 365 Customer Insights plugin for Cowork, which Microsoft listed as generally available in its October 2026 Customer Insights - Journeys update. Microsoft Learn documents three skills in that plugin today (Customer brief and value metrics, Customer outreach, and Email content advisor). The Customer outreach skill resolves existing segments, but the page does not describe creating segments, so what follows about the new skill's behaviour is the roadmap's description. The plugin page says write operations are gated: "the plugin asks for explicit confirmation before it creates or changes a record".

The roadmap item is **In development**, with preview targeted for **February CY2027** and general availability for **June CY2027**, on the web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This moves segment creation, normally done in the Customer Insights - Journeys segment builder, into a chat surface. Any marketer with Cowork and the plugin could create audience records in a production environment from a conversation, and those segments can then feed journeys that send email. The records are written through the Dataverse MCP server under the user's delegated identity, so Dataverse security roles remain the boundary on what each person can create.

Microsoft has not stated whether the skill will be switched on inside the plugin automatically. No source says existing behaviour changes for anyone who does not use Cowork with the Customer Insights plugin, so the practical decision is who should hold Cowork access and the plugin when the preview starts.

## Risk assessment

**Data exposure**
- The plugin reads and writes journey, segment, email and consent records in Dataverse through the Dataverse MCP server, using the user's delegated identity; Cowork "sees exactly the records you can see". Users whose security roles are broader than their job will see that breadth reflected in the contacts Cowork proposes.

**Security & identity**
- No new identity is described: access flows through the user's own Dataverse permissions. Review Customer Insights - Journeys security roles for who can create segments before widening plugin access.

**Autonomy & actions**
- The roadmap says only confirmed contacts are added, and the plugin page says it asks for confirmation before creating or changing a record. A confirmed static segment can still be used in a live journey, so a wrong contact list becomes a wrong send. Customer outreach checks consent before planning a send.

**Change & support**
- Marketers may build segments outside the segment builder; expect questions on where Cowork-created segments appear and who owns them. Environment selection matters: the plugin connects to the environment each user picks in its settings.

## Cost and licensing

**Licences.** The Customer Insights plugin page lists a Microsoft 365 Copilot licence ("which gives you access to Cowork") and "the appropriate Dynamics 365 Customer Insights license" as prerequisites; only users licensed for Customer Insights can use the plugin to reach Customer Insights data.

**Meter.** Microsoft's Cowork administration page says admins must enable usage-based billing for users to access Cowork, and that model responses, tool and skill calls count toward the organisation's consumption. It links the Copilot Credits guide for rates. Usage appears in the Microsoft 365 admin center, where per-user or per-group limits can be set (see the spending policy row). Those limits are a spending safeguard, not an access gate: Microsoft says enforcement is asynchronous, so a user may start tasks after reaching a limit.

**Not yet published.** A credit rate or licence specific to the segmentation skill. See [/concepts/copilot-credits/](/concepts/copilot-credits/) and [/concepts/spending-policies/](/concepts/spending-policies/).

## Scope

- **Users:** Cowork users with a Microsoft 365 Copilot licence, a Customer Insights licence, the Dynamics 365 Customer Insights plugin turned on, and access to a Customer Insights environment.
- **Prerequisite:** the Dataverse MCP server enabled for that environment, because segment records are read from and written to Dataverse.
- **Admin roles:** managing Cowork plugins needs a tenant administrator or the Copilot administrator role; the Dataverse MCP setting needs the Power Platform administrator role.
- **Cloud and platform (roadmap):** Worldwide (Standard Multi-Tenant); Web.
- **Rollout:** preview targeted February CY2027, general availability June CY2027.

## Governance guidance

### Before rollout
- Check which spending policies select Cowork under Copilot > Cost Management > Configuration, since any policy that selects Cowork grants access to its users.
- Decide whether the Dynamics 365 Customer Insights plugin should be available to all users or to a marketing security group under Agents > Tools.
- Confirm with the Customer Insights - Journeys owner which security roles may create segments in production environments.
- Confirm that the Dataverse MCP server setting is on only in the environments where marketers should use Cowork.

### At rollout
- Pilot the skill with a small group in a non-production environment and check how Cowork-created segments appear under Audience > Segments.
- Tell marketers to check the environment selected in the plugin's settings before asking Cowork to create a segment.

### After rollout
- Review Cowork activity in Microsoft Purview audit under Copilot activities for unexpected segment creation.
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
<tr><td data-label="Control"><strong>Switch for the segmentation skill on its own, separate from the plugin</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this skill at the time of writing (December 2026); the plugin-level controls above apply.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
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
risk: Medium. The skill writes segment records in Dataverse under the marketer's own identity; Dataverse permissions, the plugin's availability setting and Cowork spending policies already bound who can do this and what they can reach.
cost: Variable. Cowork is billed through usage-based billing (Copilot Credits), on top of a Microsoft 365 Copilot licence and a Customer Insights licence; no rate specific to this skill is published.
impact: Low. Only marketers who have Cowork access, the Customer Insights plugin and a Customer Insights licence will see it, and only when they ask Cowork to build a segment.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing; Why it matters; Scope; controls[4].note; rationale: impact / applicability: The planned segmentation skill extends the existing Customer Insights plugin and therefore requires that plugin and is governed by its plugin-level controls. | Found: Searched: '"Cowork" "segmentation skill"', '"Cowork" "static segment" "plugin"', '"segmentation" "Cowork" "skills" "disable"'; read the Customer Insights Cowork skills page and roadmap. Neither places this planned skill in the existing plugin. | Fix: Replace 'The skill extends the existing Dynamics 365 Customer Insights plugin for Cowork' with 'Microsoft documents an existing Dynamics 365 Customer Insights plugin for Cowork, but has not identified the plugin that will deliver the planned segmentation skill.' Describe the plugin's prerequisites and controls as existing-plugin background, not confirmed prerequisites or controls for the new skill. In controls[4].note replace 'the plugin-level controls above apply' with 'the rows above govern the existing plugin; its delivery of this skill is not yet documented'. Remove the definite plugin prerequisite from Scope and rationale: impact.
- [unsupported, blocker] Why it matters; Scope: Prerequisite; rationale: risk / applicability: The planned segmentation skill writes through Dataverse MCP under the marketer's delegated identity, with Dataverse permissions already bounding its writes. | Found: Searched: '"Cowork" "segmentation skill"', '"Cowork" "static segment" "plugin"', '"Customer Insights" "Cowork" "segmentation" license default enable'; read roadmap and Customer Insights plugin page. Delegated MCP access is documented for the existing plugin, not this planned skill. | Fix: Replace the planned skill's definite MCP mechanism in Why it matters with 'The existing Customer Insights plugin uses Dataverse MCP under the user's delegated identity; Microsoft has not yet documented the planned segmentation skill's connection mechanism.' Label the MCP prerequisite in Scope as a prerequisite of the existing plugin. Replace the risk rationale with 'Medium. The roadmap plans creation of reusable contact segments; an incorrectly confirmed contact list could become the audience for a journey. The new skill's connection mechanism is not yet documented.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: cost; rationale: cost; Governance guidance: After rollout / cost: Cowork usage consumes Copilot Credits, supporting the variable cost rating. | Found: Cowork usage consumes Copilot Credits. Estimate consumption from expected users, case volume, and task complexity. | Fix: Add https://learn.microsoft.com/copilot/cowork/guidance/pilot-decide-operate to sources for the explicit statement that Cowork usage consumes Copilot Credits. | Source: https://learn.microsoft.com/copilot/cowork/guidance/pilot-decide-operate#scope-and-verify-access
- [contradicted, minor] Governance guidance; controls / consistency: Every control the governance checklist asks readers to review has a corresponding controls-table row. | Found: Confirm with the Customer Insights - Journeys owner which security roles may create segments ... Review Cowork activity in Microsoft Purview audit ... Tell marketers to check the environment selected in the plugin's settings [These controls have no table rows.] | Fix: The security-role review, Purview audit review and plugin environment-selection check have no controls-table rows. Remove those three checklist bullets; retain the existing documented discussion of permissions, audit and environment selection in the body.
-->
