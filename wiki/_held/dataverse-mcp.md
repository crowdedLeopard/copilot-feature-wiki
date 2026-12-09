---
kind: "concept"
title: "Dataverse MCP server: which agents and coding tools can reach your Dataverse data?"
slug: "dataverse-mcp"
summary: "Dataverse's built-in MCP server lets agents and coding tools search, read and change an environment's tables and records. Administrators decide per environment whether it is on, which clients may connect and whether preview tools are exposed."
created: "2026-12-03"
updated: "2026-12-03"
version: 1
tags: ["dataverse-mcp","dataverse","mcp","mcp-server","coding-agents","copilot-credits","managed-environments","power-platform-admin-center","write-actions","agent-governance"]
covers: []
sources:
  - title: "Connect to Dataverse with Model Context Protocol"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp"
    kind: "learn"
  - title: "Configure the Dataverse MCP server for an environment"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable"
    kind: "learn"
  - title: "Connect to Dataverse with model context protocol FAQ"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-faq"
    kind: "learn"
  - title: "Use preview tools and upcoming features in Dataverse MCP server"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-preview-tools"
    kind: "learn"
  - title: "Connect to Dataverse with model context protocol in non-Microsoft clients"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-other-clients"
    kind: "learn"
  - title: "Manage feature settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features"
    kind: "learn"
  - title: "allowedmcpclient EntityType"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient"
    kind: "learn"
  - title: "Advanced connector policies"
    url: "https://learn.microsoft.com/power-platform/admin/advanced-connector-policies"
    kind: "learn"
  - title: "Tutorial: Manage advanced connector policies programmatically"
    url: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-advanced-connector-policies"
    kind: "learn"
related: ["mcp","security-roles","row-level-security","copilot-credits","managed-environments","business-skills","m365-copilot-use-dataverse-business-skills-in-sales-agent","microsoft-dataverse-enable-ai-powered-business-workflows-in-work-iq-with-dataverse-build-d"]
controls:
  - governs: "Whether MCP clients can use the Dataverse MCP server (generally available endpoint) in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Allow MCP clients to interact with Dataverse MCP server"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable"
    api: null
    note: "Default On. Clearing it stops all tools and agents that rely on the server. Power Platform administrator role."
  - governs: "Which listed MCP clients, beyond Copilot Studio, may connect to the server"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Advanced Settings > client > Is Enabled"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable"
    api:
      kind: "rest"
      call: "PATCH [organization URI]/api/data/v9.2/allowedmcpclients(<allowedmcpclientid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient"
    note: "The request body sets isenabled. Applies only to the /api/mcp entrypoint. The Copilot Studio client is enabled by default for all environments."
  - governs: "Which custom Microsoft Entra app may connect to the remote endpoint"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Advanced Settings > new client entry > Is Enabled"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-other-clients"
    api:
      kind: "rest"
      call: "POST [organization URI]/api/data/v9.2/allowedmcpclients"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient"
    note: "The request body sets applicationid and isenabled."
  - governs: "Whether preview tools on the /api/mcp_preview endpoint are available in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Dataverse Model Context Protocol > Allow MCP clients to interact with Dataverse MCP server (Preview version)"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-preview-tools"
    api: null
    note: "Once on, all users and copilots in the environment gain the preview tools. Preview tools aren't covered by Microsoft support agreements."
  - governs: "Whether the Microsoft Dataverse MCP Server connector is allowed across an environment group"
    scope: "environment-group"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environment groups > group > Rules > Advanced connector policies > connector > Remove connector"
      docs: "https://learn.microsoft.com/power-platform/admin/advanced-connector-policies"
    api:
      kind: "power-platform-api"
      call: "PATCH /governance/ruleBasedPolicies/<policyId>?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-advanced-connector-policies"
    note: "Host api.powerplatform.com. The request body sets ruleSets (ConnectorManagement). Blocks the whole MCP server; individual tools cannot be selected. Publish rules to apply."
  - governs: "Whether the Microsoft Dataverse MCP Server connector is allowed in a single environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Data and privacy > Advanced connector policies"
      docs: "https://learn.microsoft.com/power-platform/admin/advanced-connector-policies"
    api:
      kind: "power-platform-api"
      call: "POST /governance/ruleBasedPolicies/<policyId>/environments/<environmentId>/assignments?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-advanced-connector-policies"
    note: "The policy uses the same connector allow and block controls as the group experience. Each environment has at most one effective advanced connector policy."
confidence: "high"
dependents: 6
changes:
  - date: "2026-12-03"
    note: "New concept page: what the Dataverse MCP server exposes, how its tools are charged, and the environment, client and connector-policy controls that govern it."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 88 statements contradicted, 4 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 84
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "1882e925ad5d1d7e92f4048ba0e5b604"
---

## What it is

The Dataverse MCP server is Dataverse acting as a Model Context Protocol (MCP) server: each environment publishes a set of tools that AI agents and coding tools can call to search, read and change its tables and records. Microsoft names Copilot Studio agents, GitHub Copilot in Visual Studio Code, GitHub Copilot CLI, Claude desktop and Claude Code among the clients. For the protocol itself, see [MCP](/concepts/mcp/).

### How it works

Each environment has its own endpoint, in the form `https://{dataverseOrgName}.crm.dynamics.com/api/mcp`, and its own configuration. Three things decide what gets through:

- **The environment switch.** **Allow MCP clients to interact with Dataverse MCP server**, on the environment's **Features** page, turns the server on or off for that environment.
- **The allowed-clients list.** Under **Advanced Settings**, each client is a record (the Allowed MCP Client table) carrying a Microsoft Entra application ID and an **Is Enabled** flag. The Copilot Studio client is enabled by default. Other clients, such as the **Dataverse CLI** client used by the `@microsoft/dataverse` local proxy, or a custom Entra app pointed at the remote endpoint, must be enabled first.
- **The user's own Dataverse permissions.** The server respects Dataverse [security roles](/concepts/security-roles/) and [row-level security](/concepts/row-level-security/): users reach only the tables and records their role permits.

### Tools

The generally available tools on `/api/mcp` cover reading (`search_data`, `search`, `read_query`, `describe`), rows (`create_record`, `update_record`, `delete_record`), schema (`create_table`, `update_table`, `delete_table`), [business skills](/concepts/business-skills/) (`upsert_skill`, `delete_skill`), file upload and download, and `invoke_api`, which calls a Dataverse custom API. Microsoft describes `delete_record` and `delete_table` as acting only after explicit user approval. `search_data` appears only where Dataverse search is enabled. A second endpoint, `/api/mcp_preview`, adds preview tools once an administrator turns on a separate preview setting.

## Why it matters

The server turns each Dataverse environment into a set of tools an agent can call within the user's security role, including tools that change schema and delete data. Microsoft's feature settings page gives **On** as the default for the environment switch, and the Copilot Studio client is enabled for all environments by default, so Copilot Studio agents can reach the server wherever nobody has changed these settings. Clients that aren't in Copilot Studio are restricted until an administrator enables them.

Microsoft states that no MCP-specific access controls are needed beyond standard Dataverse security, so what a coding agent can do is what the person who connected it can do. A developer holding a broad role such as System Administrator hands that reach to the tool. Switching the server off is equally broad: Microsoft warns that it stops all tools and agents that rely on it.

## Cost and licensing

Microsoft's FAQ states that, starting 15 December 2025, Dataverse MCP tools are charged when accessed by AI agents created outside Microsoft Copilot Studio, and that customers with qualifying Dynamics 365 Premium licences or a Microsoft 365 Copilot User Subscription Licence (USL) are not charged for accessing Dynamics 365 data.

The charge is in [Copilot Credits](/concepts/copilot-credits/). The server's tool list says `search_data` uses usage-based Copilot Credit billing, attributed to the calling service and calculated by that service's usage-based rate card. Every other tool, including the metadata `search` tool, follows the text and generative AI tools (basic) Copilot Credit rate per 10 responses, which Copilot Studio's billing rates page publishes. The two pages differ: the FAQ limits the charge to agents created outside Copilot Studio, while the tool list gives the rates without that qualification.

## Risks and limits

- **The client allow list covers one entrypoint.** MCP allow listing applies only to `/api/mcp`. MCP-named custom APIs are regular Dataverse APIs and are not restricted by it, so disabling a client does not close those APIs.
- **Turning the server off stops everything that uses it.** Disabling stops all tools and agents that rely on it and interrupts ongoing development or AI integration testing. Expect Copilot Studio agents built on it to fail.
- **Advanced connector policies block the whole server, not single tools.** Granular control over individual MCP tools is not available in advanced connector policies. Tool-by-tool choices sit in the client: Claude desktop, for example, lets the user enable and disable individual tools.
- **Tool names have changed.** `describe_table`, `list_tables` and `fetch` were removed in favour of `describe`, and the old data `search` tool is now `search_data`. Client allow or deny lists written against the old names may let through or block the wrong tools.
- **Microsoft's sample instructions remove the delete confirmation.** The sample agent instructions on the configuration page tell the agent not to ask for confirmation for delete table or delete record operations. Copied unchanged, they undercut the user approval those tools are described as needing.
- **Preview tools reach everyone in the environment and carry no support.** Once the preview setting is on, all users and copilots in the environment gain the new tools, and preview tools aren't covered by Microsoft support agreements.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether MCP clients can use the Dataverse MCP server (generally available endpoint) in an environment</strong><br><small>Environment</small><br><small class="controls__note">Default On. Clearing it stops all tools and agents that rely on the server. Power Platform administrator role.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Dataverse Model Context Protocol › Allow MCP clients to interact with Dataverse MCP server <a href="https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which listed MCP clients, beyond Copilot Studio, may connect to the server</strong><br><small>Environment</small><br><small class="controls__note">The request body sets isenabled. Applies only to the /api/mcp entrypoint. The Copilot Studio client is enabled by default for all environments.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Dataverse Model Context Protocol › Advanced Settings › client › Is Enabled <a href="https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-disable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [organization URI]/api/data/v9.2/allowedmcpclients(&lt;allowedmcpclientid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which custom Microsoft Entra app may connect to the remote endpoint</strong><br><small>Environment</small><br><small class="controls__note">The request body sets applicationid and isenabled.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Dataverse Model Context Protocol › Advanced Settings › new client entry › Is Enabled <a href="https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-other-clients" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST [organization URI]/api/data/v9.2/allowedmcpclients</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/allowedmcpclient" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether preview tools on the /api/mcp_preview endpoint are available in an environment</strong><br><small>Environment</small><br><small class="controls__note">Once on, all users and copilots in the environment gain the preview tools. Preview tools aren't covered by Microsoft support agreements.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Dataverse Model Context Protocol › Allow MCP clients to interact with Dataverse MCP server (Preview version) <a href="https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-preview-tools" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Microsoft Dataverse MCP Server connector is allowed across an environment group</strong><br><small>Environment group</small><br><small class="controls__note">Host api.powerplatform.com. The request body sets ruleSets (ConnectorManagement). Blocks the whole MCP server; individual tools cannot be selected. Publish rules to apply.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environment groups › group › Rules › Advanced connector policies › connector › Remove connector <a href="https://learn.microsoft.com/power-platform/admin/advanced-connector-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PATCH /governance/ruleBasedPolicies/&lt;policyId&gt;?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-advanced-connector-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Microsoft Dataverse MCP Server connector is allowed in a single environment</strong><br><small>Environment</small><br><small class="controls__note">The policy uses the same connector allow and block controls as the group experience. Each environment has at most one effective advanced connector policy.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Data and privacy › Advanced connector policies <a href="https://learn.microsoft.com/power-platform/admin/advanced-connector-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>POST /governance/ruleBasedPolicies/&lt;policyId&gt;/environments/&lt;environmentId&gt;/assignments?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-advanced-connector-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Microsoft's Dataverse MCP configuration page requires the Power Platform administrator role to open the Dataverse MCP server environment settings, enable allowed MCP clients and change connector policies. The feature settings page asks for the System Administrator security role or equivalent permissions to update settings on the **Features** page. The local proxy also needs a tenant administrator to grant admin consent, once per tenant, for the Dataverse CLI app (app ID `0c412cc3-0dd6-449b-987f-05b053db9457`); a custom remote client needs an app registered in Microsoft Entra ID.

**How they interact.** The environment switch gates `/api/mcp`; the preview switch gates `/api/mcp_preview` separately. The allowed-clients list then decides which applications may use the endpoint, and the user's security role decides what each call can read or change. Advanced connector policies list MCP servers alongside other connectors and can block an entire one, such as the **Microsoft Dataverse MCP Server** connector. Microsoft's configuration page requires a Managed Environment to manage the server through advanced connector policies, while the advanced connector policies page says single-environment policies also work on non-managed environments (see [Managed Environments](/concepts/managed-environments/)).

## What to check

- Open each environment's **Features** page and confirm whether **Allow MCP clients to interact with Dataverse MCP server** is on where you want agents reaching data, and off where you do not.
- Review **Advanced Settings** in each environment and set **Is Enabled** to **No** for clients nobody uses; note any custom application IDs and who registered them.
- Check whether **Allow MCP clients to interact with Dataverse MCP server (Preview version)** is on in production environments.
- Decide whether an advanced connector policy should block the Microsoft Dataverse MCP Server connector in environments where agents should not use it.
- Search agent instructions for lines copied from Microsoft's sample that waive confirmation before deleting tables or records.

## Open questions

- Do Copilot Studio agents that call the Dataverse MCP server consume Copilot Credits at the tool rates, given that the FAQ limits the charge to agents created outside Copilot Studio?
- Which Dynamics 365 Premium licences qualify for the exemption, and does it cover custom tables as well as Dynamics 365 data?
- Does Dataverse auditing or Microsoft Purview record which MCP client made a change through the server?
- Is there an API or CLI equivalent for the environment switch and the preview switch?

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Cost and licensing > first paragraph / date: Microsoft's FAQ states that Dataverse MCP charging starts on 15 December 2025. | Found: Searched: Dataverse MCP December 15 2025 billing; Dataverse MCP December billing 2025. Read the current MCP FAQ, tool list and usage-based billing overview. The FAQ no longer gives a billing start date, and no supporting date was found. | Fix: Remove 'starting 15 December 2025' from Cost and licensing. The current FAQ at https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-faq gives no charging start date.
- [unsupported, blocker] Cost and licensing > both paragraphs; Open questions > first bullet / cost: The FAQ limits Dataverse MCP tool charging to agents created outside Microsoft Copilot Studio. | Found: Searched: Dataverse MCP Copilot Studio billing exemption; Dataverse MCP server Copilot Studio charges licensing. Read the current FAQ, tool list and billing overview; none states the claimed outside-Copilot-Studio-only restriction. | Fix: Replace the outside-Copilot-Studio charging statement with: 'Microsoft's FAQ says billable use is measured in Copilot Credits and whether usage is billed depends on how the server is accessed and what the licence covers.' Remove the sentence claiming the two pages differ on this restriction, and remove 'given that the FAQ limits the charge to agents created outside Copilot Studio' from the first Open questions bullet. Source: https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-faq.
- [unsupported, blocker] Cost and licensing > first paragraph; Open questions > second bullet / licensing: The FAQ states that customers with qualifying Dynamics 365 Premium licences are not charged for accessing Dynamics 365 data through Dataverse MCP. | Found: Searched: Dataverse MCP Premium license; Dataverse MCP qualifying; Dataverse MCP custom tables license. Read the FAQ and tool list; the FAQ no longer states this exemption. Search results about Sales or ERP MCP do not establish it for Dataverse MCP. | Fix: Remove the Dynamics 365 Premium exemption clause from Cost and licensing. Replace the second Open questions bullet with 'Which licensing exemptions, if any, apply to Dataverse MCP usage?' The current FAQ at https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-faq does not state the former exemption.
- [unsupported, blocker] Cost and licensing > first paragraph / licensing: The FAQ states that customers with a Microsoft 365 Copilot USL are not charged for accessing Dynamics 365 data through Dataverse MCP. | Found: Searched: Dataverse MCP Microsoft 365 Copilot charged; Dataverse MCP billing December 15 2025 Dynamics 365 Premium USL exemption. Read the FAQ, tool list and Copilot Studio billing excerpts; no current passage states this Dataverse MCP exemption as written. | Fix: Remove the Microsoft 365 Copilot USL exemption clause. Keep the current FAQ's narrower statement that whether usage is billed depends on how the server is accessed and what the licence covers: https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-faq.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters > System Administrator; sources / role: System Administrator is a broad Dataverse role whose access a connected tool can inherit under the user's permissions. | Found: Has full permission to customize the system and manage the environment. ... Can view all data in the system. | Fix: Add the two missing supporting sources: https://learn.microsoft.com/power-apps/maker/model-driven-apps/privileges-required-customization for the role's broad access, and https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management for the billing-rate publication mentioned in Cost and licensing. | Source: https://learn.microsoft.com/power-apps/maker/model-driven-apps/privileges-required-customization
- [supported, minor] Risks and limits > Tool names have changed / behaviour: The former describe_table tool was removed in favour of describe. | Found: The previous describe_table, list_tables, and fetch tools are removed and their functionality is provided by other tools: ... describe_table | describe | Fix: After the tool-renaming sentence add: 'Copilot Studio's Dataverse MCP Server reference (preview) still lists describe_table, list_tables, fetch and the older data search description.' Cite https://learn.microsoft.com/microsoft-copilot-studio/mcp-dataverse alongside the FAQ so the differing Microsoft references are explicit. | Source: https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp-faq
- [supported, minor] controls[5].ui / admin-path: The single-environment advanced connector policy control is reached through Power Platform admin center > Security > Data and privacy > Advanced connector policies. | Found: In the navigation pane, select Security. ... In the Security pane, select Data and privacy. ... Select Advanced connector policies. ... Define the policy by using the same connector allow and block controls as the environment group experience. | Fix: Complete controls[5].ui.path and its rendered table path as 'Security > Data and privacy > Advanced connector policies > connector > Remove connector'. The cited page refers to the same allow and block controls as the environment-group experience. | Source: https://learn.microsoft.com/power-platform/admin/advanced-connector-policies
-->
