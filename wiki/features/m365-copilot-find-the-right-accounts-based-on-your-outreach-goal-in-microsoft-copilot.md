---
title: "Copilot Cowork: Account Context skill proposes outreach account lists from Dynamics 365 data"
slug: "m365-copilot-find-the-right-accounts-based-on-your-outreach-goal-in-microsoft-copilot"
roadmapId: 582569
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Dynamics 365 Customer Insights - Journeys"]
summary: "Microsoft plans a Copilot Cowork skill that turns an outreach goal into a proposed account list from Dynamics 365 Customer Insights, Sales and Customer Service data. Preview is targeted for February CY2027; review Cowork access and credit limits."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2027"
previewDate: "February CY2027"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Cowork plugins need a Microsoft 365 Copilot licence, and Cowork use is billed in Copilot Credits under a spending policy. The Dynamics 365 licence this skill needs is not yet published."
audiences: ["m365-admin","service-owner","finops"]
tags: ["cowork","m365-copilot","customer-insights","customer-service","dynamics-365","copilot-credits","plugins","dataverse-mcp"]
sources:
  - title: "Microsoft 365 Roadmap 582569"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582569"
    kind: "roadmap"
  - title: "Use Dynamics 365 Customer Insights skills in Copilot Cowork"
    url: "https://learn.microsoft.com/dynamics365/customer-insights/journeys/use-customer-insights-copilot-cowork-skills"
    kind: "learn"
  - title: "Use sales skills in Copilot Cowork"
    url: "https://learn.microsoft.com/dynamics365/sales/use-copilot-cowork-sales-skills"
    kind: "learn"
  - title: "Manage plugins for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins"
    kind: "learn"
  - title: "Manage Copilot Cowork for your organization"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Configure the Dataverse MCP server for an environment"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable"
    kind: "learn"
  - title: "Which users can use Cowork, and so this skill (spending policy that selects Cowork) (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
  - title: "Monthly credit limit for a Cowork spending policy and for each user in it (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Whether a Cowork plugin that carries Dynamics 365 skills is blocked for everyone in the tenant (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
videos: []
related: ["dynamics-365-sales-copilot-and-ai-innovation-use-dynamics-365-sales-skills-in-m365-copilot","dynamics-365-customer-service-copilot-and-ai-innovation-use-copilot-cowork-to-orchestrate","work-iq"]
controls:
  - governs: "Which users can use Cowork, and so this skill (spending policy that selects Cowork)"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > + Add spending policy > Select agents and services > Cowork"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "The request body sets serviceId (cowork) and state (enabled or disabled). Applies to all of Cowork, not to this skill alone."
  - governs: "Monthly credit limit for a Cowork spending policy and for each user in it"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > policy > Spending limits"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "The request body sets periodLimit and perUserLimit. Users who hit a limited budget lose access until credits reset on the first of the month."
  - governs: "Whether a Cowork plugin that carries Dynamics 365 skills is blocked for everyone in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > plugin > Users > Block"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Microsoft has not said which plugin will carry Account Context. Tenant administrator or Copilot administrator; the Graph API requires a Microsoft Agent 365 licence."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-12-03"
    note: "New briefing for roadmap item 582569: planned Account Context skill in Copilot Cowork."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 67 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 69 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 70 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 77 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 80 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 84 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 80
  unconfirmed: 2
  contradicted: 2
  attempts: 0
  hash: "15e496d8b92a31cde619511d38b8965b"
---

## What's changing

Microsoft plans an **Account Context** skill for Copilot Cowork (the agentic workspace in Microsoft Copilot that plans and runs multi-step tasks) that turns an outreach goal written in plain language into a proposed list of accounts, drawn from Dynamics 365 Customer Insights, Sales and Customer Service data. Microsoft Learn does not describe this skill yet, so what follows about its behaviour is the roadmap's description.

According to the roadmap item, a user describes the outreach goal and the accounts they want to reach, gets a proposed account list from Dynamics 365 Sales and Customer Service data, and has accounts with an open service case or open opportunity spotted and excluded automatically. The user then confirms the accounts and hands them to a **Target Group** skill to find "the decision markers for each account".

At the time of writing (December 2026), the Learn page for the Dynamics 365 Customer Insights plugin for Cowork lists three skills (Customer brief and value metrics, Customer outreach, Email content advisor), and the page for the Sales plugins lists its own set; neither names Account Context or Target Group. Microsoft has not stated which plugin will carry the new skill, or whether it is available to existing plugin users on arrival.

The roadmap item lists Microsoft Copilot (Microsoft 365) and Dynamics 365 Customer Insights - Journeys as products. Its status is In development, with preview targeted for February CY2027 and general availability for June CY2027, on the web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This skill joins marketing, sales and service records into one answer for whoever runs the prompt, and puts an account list in front of sellers and marketers without a CRM report being built. The records it can reach will matter more than the prompt: for the existing Customer Insights plugin, Microsoft states that Dataverse access runs under the user's delegated identity, so a user with broad Dynamics 365 security roles gets broad lists. Confirm the same holds for Account Context when the preview arrives.

Spend is the second concern. Cowork is billed by usage in Copilot Credits, and tool and skill calls count, so a skill that searches three apps per request adds to credit consumption for every user in a Cowork spending policy. Microsoft has not stated what happens on arrival; no source says existing Cowork behaviour changes, so the decision is whether to let the skill reach sales and marketing users once it appears in a plugin.

## Risk assessment

**Data exposure**
- The skill is planned to read Customer Insights, Sales and Customer Service data, including open service cases and opportunities, into one Cowork response. For the Customer Insights plugin, all Dataverse access flows through the Dataverse MCP server under the user's delegated identity, so Dataverse security roles decide which records appear. Whether Account Context reads the same way is not yet documented.

**Security & identity**
- Microsoft's Cowork plugin page states that the Dynamics 365 Customer Service, Sales and ERP plugins use Microsoft Entra ID authentication and ask the user to select a Dynamics 365 environment. A user who picks a test or wrong environment gets a list built from the wrong data; the Customer Insights plugin asks the user to choose when the environment is unclear.

**Autonomy & actions**
- The roadmap describes a proposed list that the user confirms before handing it on. Microsoft's Sales skills page states that Cowork asks the user to confirm before actions such as updating records, sending emails or creating tasks. In automated tasks, users can pre-authorise actions when they create the task, so outreach steps that follow the list could run without a further prompt.

**Change & support**
- Sellers and marketers will receive lists that leave out accounts with open cases or opportunities. Expect questions when an account is missing; the answer usually lies in case and opportunity status in Dynamics 365, not in Copilot.

## Cost and licensing

**Licence.** Microsoft's Cowork plugin page states that users who use Cowork plugins must have Microsoft 365 Copilot licences assigned. For Dynamics 365 data, the Customer Insights plugin page states that only users licensed for Customer Insights can use it to reach Customer Insights data, and the Sales skills page requires a Sales Enterprise or Sales Premium licence for the Sales plugin. Which Dynamics 365 licences Account Context needs is not yet published.

**Meter.** Cowork uses usage-based billing in Copilot Credits: model responses and tool and skill calls count toward the organisation's consumption, and charges vary with token usage, depending on the prompt, task duration and model (Manage Copilot Cowork for your organization; Use sales skills in Copilot Cowork). A credit rate for this skill is not yet published.

**Limits.** In a spending policy with a limited monthly budget, users who hit the limit lose access to agents and services for the rest of the month, until credits reset on the first of the month (rows 1 and 2 of the table). The policy uses prepaid credits first, through capacity packs or pre-purchase plans, before moving to pay-as-you-go. Microsoft's current guidance is to set the per-user monthly limit at 2,000 credits or more.

**Indirect costs.** Admin time to agree with Dynamics 365 owners which plugins and environments Cowork may reach, and to brief sales and marketing users.

## Scope

- **Users:** Cowork users in a spending policy that selects Cowork, with a Microsoft 365 Copilot licence and access to Dynamics 365 data. The Dynamics 365 licence needed for this skill is not yet published.
- **Roles:** managing Cowork plugins needs a tenant administrator or the Copilot administrator role. Overriding a spending policy's billing method needs a Global administrator or Billing administrator. Dataverse MCP server environment settings need the Power Platform administrator role.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record.
- **Platforms:** Web.
- **Rollout:** preview targeted for February CY2027, general availability for June CY2027.

## Governance guidance

### Before rollout
- List the spending policies that select Cowork under Copilot > Cost Management > Configuration, because users outside every such policy can't use Cowork, and so can't use this skill.
- Set per-user and policy monthly limits on the policies that cover sales and marketing groups before the February CY2027 preview.
- Agree with the Dynamics 365 Customer Insights, Sales and Customer Service owners whether their Cowork plugins stay available under Agents > Tools while the skill is assessed.

### At rollout
- Check under Agents > Tools which plugin carries Account Context once Microsoft names it, and block that plugin if the skill is not approved.
- Tell sellers and marketers that the list leaves out accounts with an open service case or open opportunity, and to check which Dynamics 365 environment Cowork is connected to.

### After rollout
- Review Cowork activity in Microsoft Purview audit under Copilot activities for use against Dynamics 365 data.
- Compare credit consumption in Cost Management with the limits set on Cowork policies, and adjust the per-user limit for heavy users.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use Cowork, and so this skill (spending policy that selects Cowork)</strong><br><small>Group</small><br><small class="controls__note">The request body sets serviceId (cowork) and state (enabled or disabled). Applies to all of Cowork, not to this skill alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › + Add spending policy › Select agents and services › Cowork <a href="https://learn.microsoft.com/copilot/cowork/cowork-admin-governance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly credit limit for a Cowork spending policy and for each user in it</strong><br><small>Group</small><br><small class="controls__note">The request body sets periodLimit and perUserLimit. Users who hit a limited budget lose access until credits reset on the first of the month.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › policy › Spending limits <a href="https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Cowork plugin that carries Dynamics 365 skills is blocked for everyone in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft has not said which plugin will carry Account Context. Tenant administrator or Copilot administrator; the Graph API requires a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › plugin › Users › Block <a href="https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Access comes from spending policies.** A spending policy that selects Cowork is an access control as well as a budget: a low credit limit doesn't block access, and removing a user means removing them from every policy that includes Cowork.
- **Plugin controls act on the whole plugin.** The Cowork plugin page documents availability and blocking per plugin and names no setting for a single skill inside a plugin at the time of writing (December 2026). Blocking takes effect for new conversations; conversations already in progress continue until they end. Users can also disable any plugin for their own conversations from the **Sources & Skills** panel.
- **Roles and licences.** Plugin management needs a tenant administrator or the Copilot administrator role. The Graph block call needs the CopilotPackages.ReadWrite.All delegated permission, and the Package Management API requires a Microsoft Agent 365 licence.
- **Dynamics 365 side.** The Customer Insights and Sales plugins need the [Dataverse MCP server](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable) enabled for the environment (**Allow MCP clients to interact with Dataverse MCP server**); disabling it stops all tools and agents that rely on it, not only Cowork. Microsoft's plugin page also states that the Dynamics 365 Customer Service and Sales integrations are enabled by default and can be disabled in the Microsoft 365 admin center.
- **Audit.** Cowork and plugin activity appears under **Copilot activities** in Microsoft Purview audit; Audit Standard provides these logs at no extra cost.

## Open questions

- Which Cowork plugin will carry the Account Context and Target Group skills: Customer Insights, Sales, Customer Service or a new one? Watch the Customer Insights Cowork skills page on Learn.
- Which Dynamics 365 licences does a user need for the skill to read Sales and Customer Service data alongside Customer Insights data?
- Will the skill be available to existing users of its plugin at preview, or will an administrator have to enable it? Watch Message center for a post on this item.
- Does the skill read Dynamics 365 records through the Dataverse MCP server under the user's delegated identity, as the Customer Insights plugin does?
- Will Microsoft add a setting to turn off one skill inside a plugin without blocking the whole plugin?

<!-- rationale
risk: Medium. The skill is planned to read Customer Insights, Sales and Customer Service records into Cowork answers, and existing Cowork spending policies and plugin blocking cover who can use it.
cost: Variable. Cowork is billed in Copilot Credits by usage, and skill calls count; no rate for this skill is published, and users also need a Microsoft 365 Copilot licence.
impact: Medium. Sellers and marketers who use Cowork with Dynamics 365 data are the people who would notice it.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: Spend is the second concern / behaviour: Account Context searches three apps per request. | Found: Searched: '"Account Context" "Cowork"' and '"Account Context" "Cowork" Target Group skill plugin default license credits'; read roadmap and Customer Insights/Sales skills. Sources name data sources, not a per-request search pattern. | Fix: Replace 'so a skill that searches three apps per request adds to credit consumption for every user in a Cowork spending policy' with 'so plan to monitor consumption when users try Account Context'.
- [unsupported, major] Why it matters / behaviour: Account Context produces its account list without a CRM report being built. | Found: Searched: '"Account Context" "Cowork"'; read roadmap and Customer Insights/Sales skills pages. The roadmap describes prompt-to-list use but does not state whether a CRM report is built. | Fix: Remove 'without a CRM report being built' from the first paragraph of Why it matters.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Dataverse security roles determine the Customer Insights records the user can access. | Found: If different access is needed, such as access to all profiles regardless of business unit, create a custom security role and assign it. | Fix: Add https://learn.microsoft.com/dynamics365/customer-insights/data/access-business-units-dataverse to sources for the security-role and record-access statement. | Source: https://learn.microsoft.com/dynamics365/customer-insights/data/access-business-units-dataverse
- [supported, minor] controls[1].note; Cost and licensing: Limits; Governance controls: second row / cost: Users who hit a limited monthly budget lose access to agents and services for the rest of the month. | Found: When users hit the limit, they lose access to agents and services for the rest of the month until credits reset on the first of the month. | Fix: Append 'Enforcement is asynchronous; these limits are not a real-time stop.' to the Limits paragraph and controls[1].note, including the rendered note. Cite https://learn.microsoft.com/copilot/cowork/guidance/pilot-decide-operate, which states this qualification. | Source: https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-manage-copilot-credits
- [supported, minor] Risk assessment: Security & identity / behaviour: Dynamics 365 plugins ask users to select an environment. | Found: If only one environment is available, Cowork selects it automatically. If multiple environments are available, Cowork prompts the user to choose one. | Fix: Replace 'ask the user to select a Dynamics 365 environment' with 'select the environment automatically when only one is available, and prompt the user to choose when several are available'. | Source: https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins
- [supported, minor] controls[0].ui; Governance controls: first row / admin-path: Cowork spending-policy access is configured at Microsoft 365 admin center > Copilot > Cost Management > Configuration > + Add spending policy > Select agents and services > Cowork. | Found: On the Scope user and group step, choose Specific groups and select the security group. ... On the Select agents and services step, select Cowork. | Fix: Set controls[0].ui.path and its rendered path to 'Copilot > Cost Management > Configuration > + Add spending policy > Scope user and group > Specific groups > Select agents and services > Cowork'. The omitted step chooses the users the policy applies to. | Source: https://learn.microsoft.com/copilot/cowork/cowork-admin-governance
- [supported, minor] controls[0].api; Governance controls: first row / command: POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings adds a service setting to an existing policy. | Found: Create a new spendingPolicyServiceSetting object to add a service to an existing spending policy. ... POST https://graph.microsoft.com/beta/copilot/costManagement/spendingPolicies/3f9e2c1a-0000-0000-0000-00000000c21b/serviceSettings | Fix: Append to controls[0].note and its rendered note: 'This Microsoft Graph API is beta, subject to change and not supported for production applications.' | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create
- [supported, minor] controls[1].api; Governance controls: second row / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id} updates policy spending limits. | Found: PATCH /copilot/costManagement/spendingPolicies/{id} ... The following properties can be updated: displayName, periodLimit, perUserLimit, and billingMethods. | Fix: Append to controls[1].note and its rendered note: 'This Microsoft Graph API is beta, subject to change and not supported for production applications.' | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update
- [supported, minor] controls[2].api; Governance controls: third row / command: POST /beta/copilot/admin/catalog/packages/{id}/block prevents usage of the selected package. | Found: Block a Copilot package to prevent its usage. ... POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block | Fix: Append to controls[2].note and its rendered note: 'This Microsoft Graph API is beta, subject to change and not supported for production applications.' | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block
- [supported, minor] Governance guidance: After rollout / applicability: Cost Management reports credit consumption that administrators can compare with spending-policy limits. | Found: Credits used: The number of Copilot Credits consumed against the policy during the selected reporting period. ... Spending limit: The policy's current configured spending limit. | Fix: If retaining this reporting instruction, add https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-copilot-credits-monitor-spending to sources. Replacing it with 'Adjust the per-user monthly limit on Cowork spending policies for heavy users.' also removes the citation gap. | Source: https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-copilot-credits-monitor-spending
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist instruction to review Purview audit has no corresponding control row. | Found: Review Cowork activity in Microsoft Purview audit under Copilot activities ... The table contains Cowork access, monthly credit limits and plugin blocking, but no audit control. | Fix: Remove the audit-review bullet from Governance guidance: After rollout; retain the supported Audit note.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist instruction to compare consumption in Cost Management has no corresponding reporting control row. | Found: Compare credit consumption in Cost Management with the limits set on Cowork policies ... The controls table documents configuring limits, not consumption reporting. | Fix: Replace the final checklist bullet with 'Adjust the per-user monthly limit on Cowork spending policies for heavy users.'
-->
