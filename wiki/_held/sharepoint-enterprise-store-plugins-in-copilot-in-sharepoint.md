---
title: "SharePoint: enterprise store plugins in Copilot in SharePoint"
slug: "sharepoint-enterprise-store-plugins-in-copilot-in-sharepoint"
roadmapId: 567669
topic: "modern-work"
products: ["SharePoint"]
summary: "Copilot in SharePoint runs plugins from the enterprise store; the roadmap item is Launched, targeted for December CY2026. Plugins already allowed in the tenant would work there, so review plugin availability in the Microsoft 365 admin center first."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: "August CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Copilot in SharePoint needs a Microsoft 365 Copilot licence: everyday capabilities are included and advanced work consumes Copilot Credits. Microsoft has not published which of the two plugin use falls under. The Graph Package Management API requires a Microsoft Agent 365 licence."
audiences: ["m365-admin","service-owner","security"]
tags: ["copilot-in-sharepoint","sharepoint","plugins","mcp","skills","agent-and-plugin-access","agent-365","m365-admin-center","third-party-apps","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap 567669"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567669"
    kind: "roadmap"
  - title: "Manage plugins, skills, and MCP servers"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    kind: "learn"
  - title: "Agent settings in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    kind: "learn"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Make plugins and agents available and govern access"
    url: "https://learn.microsoft.com/plugins/govern-plugins"
    kind: "learn"
  - title: "Agent 365 Package Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview"
    kind: "learn"
  - title: "Supported Agent resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-agent-resources"
    kind: "learn"
  - title: "Update Copilot package"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Whether Copilot in SharePoint and AI actions appear on a site (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/improve/release-notes#december-15,-2026"
    kind: "learn"
videos: []
related: ["plugins","m365-copilot-copilot-in-sharepoint","mcp","restricted-content-discovery","sharepoint-site-skills-in-copilot-in-sharepoint"]
controls:
  - governs: "Which users can use an individual plugin, in Copilot in SharePoint and other Copilot experiences"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Plugins > plugin > Users"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "Options: All users, No users, Specific users and groups. The request body sets availableTo and allowedUsersAndGroups. API needs a Microsoft Agent 365 licence. Preview API; subject to change and not supported for production applications."
  - governs: "Blocking a plugin package for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Plugins > plugin > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Also blocks the package's included agents; shared MCP servers and connectors can remain available to other plugins. API needs a Microsoft Agent 365 licence. Preview API; subject to change and not supported for production applications."
  - governs: "Whether Copilot in SharePoint and AI actions appear on a site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Restricted Content Discovery; the Copilot in SharePoint page says it applies regardless of other availability settings."
  - governs: "Switch for plugins in Copilot in SharePoint only"
    scope: "tenant"
    ui: null
    api: null
    note: "Plugin availability and blocking apply across Copilot experiences; no SharePoint-specific setting is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-12-16"
roadmapModified: "2026-12-11T00:12:13"
changes:
  - date: "2026-11-29"
    note: "New briefing: plugins from the enterprise store in Copilot in SharePoint, with the plugin availability, block and site restriction controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Status now Launched. Corrected: beta API caveat on both Graph calls, getting-started preview and GA wording, spending policy Access scope step, publisher-category and MCP-blocking qualifications; removed checklist steps without control rows."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 74 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected: Microsoft Learn's December 15, 2026 release notes now describe plugins in Copilot in SharePoint, replacing the statement that Learn did not describe them."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 79 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 90 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-25"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 90
  confirmed: 89
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "fa4980c38058f0bbaa4116bb86d7d071"
---

## What's changing

The roadmap item states that Copilot in SharePoint now supports plugins from the organisation's enterprise store. The roadmap item describes a plugin as a bundle of skills, MCP (Model Context Protocol) servers and other capabilities that extend what Copilot can do. It states that any plugin made available to the organisation, whether installed tenant-wide by an admin or added by a user, works directly in Copilot in SharePoint, governed by the Microsoft 365 admin. Its example is a company-wide accessibility plugin published once and used across agentic products.

Microsoft Learn's [December 15, 2026 release notes](https://learn.microsoft.com/copilot/improve/release-notes#december-15,-2026) also describe plugins in Copilot in SharePoint: users can turn on an installed plugin from the Plugins panel, and plugins remain governed by Microsoft 365 admin controls. Learn does document the plugin controls themselves: administrators install, block and scope plugin packages in the Microsoft 365 admin center under **Agents > Tools**, and choose under **Agents > Settings > Agent and plugin access** which publisher categories users can install from ([Manage plugins, skills, and MCP servers](https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers)).

The roadmap item is **Launched**, with a preview date of August CY2026 and a general availability target of December CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web. The [Copilot in SharePoint getting-started page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) still calls the product public preview, while giving September 30, 2026 as the start of general availability rollout and warning that capabilities can appear later as rollout progresses.

## Why it matters

On the roadmap's description, plugins a tenant has already allowed for Copilot will also work inside SharePoint, next to the organisation's sites and files. A plugin approved with Copilot Chat or Copilot Cowork in mind reaches a new surface without a separate decision, so the plugin inventory needs reviewing with SharePoint in mind before the December CY2026 target. Microsoft's agent settings page notes that data processed by non-Microsoft services isn't subject to Microsoft agreements, which matters most for third-party plugins that bundle remote MCP servers.

If nobody acts, the roadmap states that any plugin made available to the organisation works in Copilot in SharePoint. The **User access** setting under **Agents > Settings** defaults to **All users**, which Microsoft describes as all users being able to access agents and plugins, subject to existing app policies and user assignments. Microsoft Learn documents no setting that turns plugins on or off for Copilot in SharePoint alone at the time of writing (November 2026), so the decision is made plugin by plugin, for every Copilot experience at once.

## Risk assessment

**Data exposure**
- Microsoft has not described what SharePoint content Copilot in SharePoint passes to a plugin or its MCP servers. Microsoft's agent settings page warns that data processed by non-Microsoft services isn't subject to Microsoft agreements. Control: set the plugin's **Users** to **No users** or block it (controls table), or clear external publishers in **Agent and plugin access**.
- Restricted Content Discovery keeps Copilot in SharePoint and AI actions off a site regardless of other availability settings (controls table).

**Security & identity**
- Microsoft's plugin management page says package approval or blocking doesn't grant or revoke connected-service permissions or credentials; users might still need to sign in, grant consent or configure a service connection after installation. Review consent for each plugin's services separately in Microsoft Entra.
- Approving a registered MCP server requires a role that can grant tenant-wide consent; the page names AI Administrator and Global Administrator.

**Autonomy & actions**
- What a plugin can do on a site depends on its skills and MCP tools. Tool-level control lets administrators turn off individual tools, such as tools that write or delete, on supported MCP servers registered on Agent 365; Microsoft says it is rolling out and supports only specific server types. The Agent 365 Tooling Gateway enforces these policies for supported tools and experiences that use the gateway.

**Change & support**
- Blocking a plugin prevents users from accessing it and any agents that depend on it, across the organisation. Microsoft Learn documents no SharePoint-only block, so removing a plugin from SharePoint removes it from every Copilot experience.
- Plugins users added themselves can appear in SharePoint; expect help desk questions about where they came from.

## Cost and licensing

**Licence.** Copilot in SharePoint needs a Microsoft 365 Copilot licence. [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) describes a hybrid model: everyday individual productivity is included with that licence, and advanced work requires usage-based billing and consumes Copilot Credits. Microsoft has not published whether running a plugin in Copilot in SharePoint counts as everyday or advanced work.

**Meter.** Advanced work in SharePoint is billed in Copilot Credits through a spending policy: Microsoft 365 admin center > **Copilot** > **Cost management** > **Add spending policy**. Under **Access scope**, choose all users or specific security groups, then select **Advanced work in SharePoint** under **Agents and services**. See [Copilot Credits](/concepts/copilot-credits/) and [spending policies](/concepts/spending-policies/).

**Plugin dependencies.** Microsoft's plugin guidance asks publishers to give administrators each plugin's required licences, permissions, consent, connections and external services. Check that record for each plugin before allowing it in SharePoint.

**Automation.** The Microsoft Graph Package Management API in the controls table requires a Microsoft Agent 365 licence.

**Not yet published:** any licence or credit rate specific to plugins in Copilot in SharePoint.

## Scope

- **Users:** people with a Microsoft 365 Copilot licence who use Copilot in SharePoint. Microsoft's plugin management page says plugin availability controls govern who can discover and use plugin packages in Copilot experiences.
- **Plugins:** the roadmap names plugins installed tenant-wide by an admin and plugins added by the user.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap item. The Copilot in SharePoint page says Microsoft 365 Government (GCC, GCC High, DoD), Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Platforms:** Web.
- **Release phases:** Preview and General Availability, as the roadmap lists them.

## Governance guidance

### Before rollout
- Review the plugin list under **Agents > Tools > Plugins** in the Microsoft 365 admin center and decide which plugins should be usable next to SharePoint content.
- Set each sensitive plugin's **Users** to **Specific users and groups** or **No users**, or block it, before the December CY2026 target.
- Turn on **Restrict content from Microsoft Copilot** for sites whose content should stay out of Copilot in SharePoint.

### At rollout
- Test an allowed plugin in Copilot in SharePoint with a pilot account and record the sign-in, consent and connection steps it asks for.
- Tell site owners and the help desk that plugins users added themselves can appear in Copilot in SharePoint.

### After rollout
- Watch Message center for a post on this roadmap item that confirms defaults and controls.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use an individual plugin, in Copilot in SharePoint and other Copilot experiences</strong><br><small>App</small><br><small class="controls__note">Options: All users, No users, Specific users and groups. The request body sets availableTo and allowedUsersAndGroups. API needs a Microsoft Agent 365 licence. Preview API; subject to change and not supported for production applications.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Plugins › plugin › Users <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Blocking a plugin package for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Also blocks the package's included agents; shared MCP servers and connectors can remain available to other plugins. API needs a Microsoft Agent 365 licence. Preview API; subject to change and not supported for production applications.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Plugins › plugin › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a site</strong><br><small>Site</small><br><small class="controls__note">Restricted Content Discovery; the Copilot in SharePoint page says it applies regardless of other availability settings.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for plugins in Copilot in SharePoint only</strong><br><small>Tenant</small><br><small class="controls__note">Plugin availability and blocking apply across Copilot experiences; no SharePoint-specific setting is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Publisher categories.** **Agents > Settings > Agent and plugin access** sets, tenant-wide, which publisher categories (Microsoft, your organisation, certified external publishers) users can discover and install plugins from. Plugins in an unselected category stay discoverable but show "This plugin is blocked by your organization's policy." Microsoft's [Agent settings](https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings) page gives different discovery guidance: disabled categories do not appear in the Agent store, except Microsoft-built items remain visible but cannot be installed. Microsoft Graph Tenant Configuration Management (preview) lists a `microsoft.agent.allowedagenttypes` resource for this setting ([Supported Agent resources](https://learn.microsoft.com/graph/utcm-agent-resources)).
- **User access.** **Agents > Settings > User access** limits which users can use agents and plugins at all; its default is **All users** ([Agent settings](https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings)).
- **Plugins and MCP servers are governed separately.** Plugin availability settings don't by themselves change an MCP server's status in the Tools registry. Blocking an MCP server disables all the tools it exposes and can affect every dependent plugin. This blocks governed Agent 365 and Microsoft 365 admin center consumption, not direct access to the underlying API or service outside that boundary.
- **Package boundary.** User availability and blocking apply to the whole plugin package, not to each skill, agent, MCP server or connection inside it.
- **Graph calls** use the beta Package Management API, which needs a Microsoft Agent 365 licence and the delegated permission `CopilotPackages.ReadWrite.All`.

## Open questions

- Will Microsoft add a setting that allows or blocks plugins in Copilot in SharePoint separately from other Copilot experiences? Watch Message center and the Get started with Copilot in SharePoint page.
- What SharePoint content (the current page, the site, selected files) does Copilot in SharePoint pass to a plugin and its MCP servers?
- Does running a plugin in Copilot in SharePoint count as advanced work billed in Copilot Credits?
- Which audit events record plugin use in Copilot in SharePoint, and where do they appear?

<!-- rationale
risk: Medium. Plugins already allowed in the tenant, including third-party ones that bundle MCP servers, are planned to work in Copilot in SharePoint without a new decision; the existing plugin availability and block controls in the Microsoft 365 admin center cover them.
cost: Low. Copilot in SharePoint already needs a Microsoft 365 Copilot licence. Whether plugin use counts as advanced work billed in Copilot Credits is not yet published, so the known cost is admin review time.
impact: Medium. Copilot in SharePoint users who have access to plugins see them on SharePoint sites, and administrators who manage plugins need to review which ones reach SharePoint.
-->

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState / default: Enterprise-store plugins in Copilot in SharePoint have default state on. | Found: If you've already installed a plugin in Copilot or Copilot Cowork, you can turn it on in Copilot in SharePoint from the Plugins panel. | Fix: Change defaultState to "user-opt-in". In Why it matters, clarify: "Allowed plugins become available in Copilot in SharePoint without a separate administrator approval; users turn on installed plugins from the Plugins panel." Keep availability distinct from activation. | Source: https://learn.microsoft.com/copilot/improve/release-notes#december-15,-2026
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; controls[1].governs / behaviour: Blocking a plugin prevents access across the organisation and Copilot experiences. | Found: You can block a plugin or skill package across your entire organization ... Blocking a plugin prevents users from accessing the plugin and any agents that depend on it. | Fix: Add: "In Copilot Cowork, blocking applies to new conversations; conversations already using the plugin continue until they end." Cite https://learn.microsoft.com/plugins/retire-plugin#stop-distribution-and-access, which supplies this qualification to the general blocking guidance. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers
-->
