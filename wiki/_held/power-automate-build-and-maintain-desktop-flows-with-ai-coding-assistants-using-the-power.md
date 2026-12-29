---
title: "Power Automate for desktop: MCP server lets AI coding assistants build and maintain desktop flows"
slug: "power-automate-build-and-maintain-desktop-flows-with-ai-coding-assistants-using-the-power"
roadmapId: 582581
topic: "power-platform"
products: ["Power Automate"]
summary: "Makers will be able to connect AI coding assistants such as GitHub Copilot CLI and Claude Code to Power Automate for desktop to build and fix desktop flows. Preview is targeted for February CY2027; decide which assistants are approved."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "March CY2027"
previewDate: "February CY2027"
risk: "high"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's licence types page says the attended RPA entitlement (Power Automate Premium) is needed for most RPA operations, including creating desktop flows in non-default environments. The roadmap says existing Power Automate licensing continues to apply; nothing specific to the MCP server is published."
audiences: ["power-platform-admin","maker","security"]
tags: ["power-automate","desktop-flows","mcp","mcp-server","github-copilot-cli","coding-agents","computer-use","data-policies","gcc","gcc-high","dod"]
sources:
  - title: "Power Automate: Build and maintain desktop flows with AI coding assistants using the Power Automate for desktop MCP server"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582581"
    kind: "roadmap"
  - title: "Governance in Power Automate for desktop"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    kind: "learn"
  - title: "Data loss prevention (DLP) policy creation"
    url: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    kind: "learn"
  - title: "Manage data policies"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "Add-ConnectorsToPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    kind: "learn"
  - title: "Tenant settings"
    url: "https://learn.microsoft.com/power-platform/admin/tenant-settings"
    kind: "learn"
  - title: "Types of Power Automate licenses"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types"
    kind: "learn"
  - title: "Get started with the Power Automate plugin for GitHub Copilot CLI and Claude Code"
    url: "https://learn.microsoft.com/power-automate/power-automate-plugin-external-tools"
    kind: "learn"
videos: []
related: ["mcp","power-automate-get-help-while-you-build-desktop-flows-with-ai-assisted-authoring","power-automate-power-automate-for-desktop-invoke-computer-use-action-in-public-preview","power-automate-self-healing"]
controls:
  - governs: "Tenant or environment switch for the Power Automate for desktop MCP server"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026). See the notes for the support-led copilot disablement."
  - governs: "Whether desktop flow modules, including UI automation, can be classified in a data policy"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Settings > Tenant settings > Desktop flow actions in DLP > Show desktop flow actions in DLP policies"
      docs: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -Connectors <desktop flow module objects> -PolicyName <policy name> -Classification Blocked"
      docs: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    note: "The setting can't be changed once enabled. The PowerShell script on the same page adds modules to a policy without turning the setting on."
  - governs: "Which desktop flow modules, including UI automation, desktop flows in an environment may use"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy > New Policy"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -PolicyName <policy GUID> -Connectors <desktop flow module objects> -Classification Blocked"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    note: "Modules are assigned to a group inside the policy wizard. Only modules explicitly classified are enforced. Governs saved flows, not the assistant."
  - governs: "Whether work or school accounts without an attended RPA licence can sign in to Power Automate for desktop"
    scope: "other"
    ui:
      surface: "Windows registry"
      path: "HKEY_LOCAL_MACHINE > SOFTWARE > Microsoft > Power Automate Desktop > RestrictNoLicenseOrgIDAccountsSignIns"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    api:
      kind: "other"
      call: "Registry value RestrictNoLicenseOrgIDAccountsSignIns (DWORD) = 1 under HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Power Automate Desktop"
      docs: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    note: "Set per machine. Governs sign-in to Power Automate for desktop, not the MCP server specifically."
confidence: "low"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:04:11"
changes:
  - date: "2026-12-29"
    note: "New briefing for roadmap item 582581: the Power Automate for desktop MCP server for AI coding assistants."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 65
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "dd0f575567efec3a65237ccfbcbd3554"
---

## What's changing

Microsoft plans a Power Automate for desktop MCP server that lets makers create, troubleshoot and maintain desktop flows from an AI coding assistant. The roadmap item names GitHub Copilot CLI, Claude Code, Codex, Cursor and OpenCode, connected to Power Automate for desktop through the Model Context Protocol (MCP, an open protocol through which AI tools call external tools). Microsoft Learn does not describe this feature yet at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

A maker describes the automation in natural language and the assistant builds or modifies the desktop flow, or helps investigate an existing one. The item also lists computer use-assisted UI automation authoring, in which supported AI models interact with applications, identify UI elements, capture selectors and generate UI automation actions, and an integrated terminal in the Power Automate for desktop designer that opens the maker's AI coding CLI. The roadmap states that the actions created then run through Power Automate for desktop's own automation framework, without the AI model repeating the interactions at runtime.

This is a different tool from the existing Power Automate plugin for GitHub Copilot CLI and Claude Code, whose Learn page says its desktop flow support covers discovery, execution and machine-group operations and that it can't be used to edit Power Automate Desktop scripts.

The roadmap item is In development, with public preview targeted for February CY2027 and general availability targeted for March CY2027. Microsoft has not stated whether the server is available to makers on arrival or needs an administrator to enable it.

## Why it matters

This brings a maker-chosen AI tool, which may come from a vendor other than Microsoft, into the authoring of robotic process automation (RPA) on machines that can reach line-of-business applications. During authoring the assistant reads flows and, with computer use, interacts with the applications being automated. The roadmap does not describe what the assistant's model receives or where it is processed, so the approval decision is about the assistant as much as about Power Automate.

Microsoft has not stated what happens on arrival. Once a flow is saved it is an ordinary desktop flow, so desktop flow data policies decide which modules it may use. They do not decide which assistant a maker connects, and the Power Platform admin center's tenant settings list no entry for this MCP server at the time of writing (December 2026). Expect the decision on approved assistants to fall to the organisation's own AI tool policy rather than to a Power Platform switch, at least during the preview.

## Risk assessment

**Data exposure**
- With computer use, the roadmap says AI models interact with applications and identify UI elements while the flow is authored. Confirm what the chosen assistant's model receives from the screen, and where it is processed, before allowing it near applications that hold personal or financial data; the roadmap does not describe it.
- Desktop flow data policies classify desktop flow modules, including UI automation, as Business, Non-business or Blocked, but only modules explicitly placed in a group are enforced (controls table, rows 2 and 3).

**Security & identity**
- The roadmap does not say which identity the MCP server uses to read or save flows. The existing Power Automate plugin for cloud flows calls Power Automate services with the maker's signed-in identity; Microsoft has not said whether the desktop MCP server works the same way.
- The registry value RestrictNoLicenseOrgIDAccountsSignIns stops work or school accounts without a per-user plan with attended RPA licence from signing in to Power Automate for desktop, which narrows who can reach the designer and its terminal (row 4).

**Autonomy & actions**
- The assistant builds and modifies flows, including existing ones, from natural-language instructions. Microsoft has not described an approval step, so changes to shared or production flows are only as reviewed as the maker's own process.
- At runtime the roadmap says the generated actions execute without the AI model, so scheduled or unattended runs do not depend on the assistant.

**Change & support**
- Turning on **Show desktop flow actions in DLP policies** can't be reversed, and once desktop flow modules are in a policy, non-compliant desktop flows are suspended. Plan the classification before makers start generating flows in volume.

## Cost and licensing

**Licence.** Microsoft's licence types page says the attended RPA entitlement is needed for most RPA operations, including registering a machine, adding premium and custom actions to desktop flows, sharing desktop flows and creating desktop flows in non-default environments. The same page recommends Power Automate Premium as giving users the full set of capabilities to create both API based and desktop automations. The roadmap item says this approach lets organisations continue to use their existing Power Automate licensing. A licence specific to the MCP server is not yet published.

**Meter.** A Power Platform meter for the MCP server is not yet published. The AI work happens in the maker's AI coding assistant; the roadmap does not say how that assistant is licensed or billed, so budget for it under that tool's own terms.

**Caps.** No spending control for this feature is documented, and the controls table has none.

**Indirect costs.** Admin time to classify desktop flow modules in data policies, to decide which assistants are approved and to set machine registry values.

## Scope

- **Who**: makers who build desktop flows in Power Automate for desktop, using an AI coding assistant they connect. The roadmap names GitHub Copilot CLI, Claude Code, Codex, Cursor and OpenCode.
- **Clouds**: Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platform**: Desktop.
- **Release**: public preview targeted for February CY2027 and general availability for March CY2027; status In development.
- **Configuring roles**: the Tenant settings page in the Power Platform admin center needs the Power Platform Administrator or Dynamics 365 Administrator role.
- **Prerequisites**: not yet published, including the supported Power Automate for desktop version and how an assistant is connected to the server.

## Governance guidance

### Before rollout
- Decide which AI coding assistants, if any, makers may connect to Power Automate for desktop; the roadmap names five, including non-Microsoft tools.
- Turn on **Show desktop flow actions in DLP policies** in the Power Platform admin center only after planning module classification, because the setting can't be turned off once enabled.
- Classify the UI automation module and the other desktop flow modules explicitly in each environment's data policy; modules left out of every group are not enforced.
- Set RestrictNoLicenseOrgIDAccountsSignIns on managed machines where only makers with an attended RPA licence should sign in to Power Automate for desktop.

### At rollout
- Pilot the MCP server in a non-production environment with test data before makers use it against production applications.
- Ask pilot makers which assistant and model they connected and what application content it saw during computer use.
- Check the Power Automate for desktop governance page and Message center for an admin setting for the MCP server.

### After rollout
- Review desktop flows suspended for data policy violations to find generated flows that use blocked modules.
- Require a human review of assistant-modified flows before they are shared or run unattended.
- Revisit the approved-assistant list when Microsoft publishes the general availability documentation.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or environment switch for the Power Automate for desktop MCP server</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026). See the notes for the support-led copilot disablement.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether desktop flow modules, including UI automation, can be classified in a data policy</strong><br><small>Tenant</small><br><small class="controls__note">The setting can't be changed once enabled. The PowerShell script on the same page adds modules to a policy without turning the setting on.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Settings › Tenant settings › Desktop flow actions in DLP › Show desktop flow actions in DLP policies <a href="https://learn.microsoft.com/power-automate/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -Connectors &lt;desktop flow module objects&gt; -PolicyName &lt;policy name&gt; -Classification Blocked</code> <a href="https://learn.microsoft.com/power-automate/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which desktop flow modules, including UI automation, desktop flows in an environment may use</strong><br><small>Environment</small><br><small class="controls__note">Modules are assigned to a group inside the policy wizard. Only modules explicitly classified are enforced. Governs saved flows, not the assistant.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy › New Policy <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -PolicyName &lt;policy GUID&gt; -Connectors &lt;desktop flow module objects&gt; -Classification Blocked</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether work or school accounts without an attended RPA licence can sign in to Power Automate for desktop</strong><br><small class="controls__note">Set per machine. Governs sign-in to Power Automate for desktop, not the MCP server specifically.</small></td><td data-label="Admin UI"><strong>Windows registry</strong><br>HKEY_LOCAL_MACHINE › SOFTWARE › Microsoft › Power Automate Desktop › RestrictNoLicenseOrgIDAccountsSignIns <a href="https://learn.microsoft.com/power-automate/desktop-flows/governance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value RestrictNoLicenseOrgIDAccountsSignIns (DWORD) = 1 under HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Power Automate Desktop</code> <a href="https://learn.microsoft.com/power-automate/desktop-flows/governance" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no tenant or environment switch for the Power Automate for desktop MCP server at the time of writing (December 2026). The Power Automate for desktop governance page says that to prevent users from using any copilot capability, administrators contact Microsoft Customer Support to disable all copilot functionality in the tenant; Microsoft has not said whether that covers the MCP server.
- Data policies act on the saved desktop flow, not on the assistant: makers with the latest Power Automate for desktop can't debug, run or save a desktop flow that violates a policy. They do not decide which assistant connects or what it sees. DLP for desktop flows needs Power Automate for desktop 2.14.173.21294 or later.
- Registry values are set per machine. To block Power Automate for desktop entirely on a Windows 10 or Windows 11 workstation, the governance page points to [AppLocker](https://learn.microsoft.com/power-automate/desktop-flows/governance).
- Tenant settings need the Power Platform Administrator or Dynamics 365 Administrator role.

## Open questions

- Will administrators get a tenant or environment setting to turn the Power Automate for desktop MCP server on or off, or to limit which AI coding assistants can connect? Watch the governance page and Message center.
- Is the MCP server available to makers by default in the February CY2027 preview, and in which environments?
- What does a computer use-capable model receive from the screen during authoring, and where is it processed when a non-Microsoft assistant is used?
- Which identity does the MCP server use to read and save desktop flows, and are its changes recorded in an audit log?
- Does the copilot disablement that Microsoft Customer Support applies also turn off the MCP server and the designer terminal?

<!-- rationale
risk: High. Makers can connect AI coding assistants, including non-Microsoft ones, that use computer use to interact with business applications while building flows, and Microsoft Learn documents no admin switch for the MCP server at the time of writing (December 2026).
cost: Low. The roadmap says organisations keep using their existing Power Automate licensing; the only known cost is admin time. A licence or meter for the MCP server is not yet published, and the AI assistant's own cost sits with that tool.
impact: Medium. Makers who build desktop flows notice it; users of the resulting flows and other staff see no change described.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Scheduled or unattended runs do not depend on the assistant. | Found: Searched: 'Power Automate for desktop MCP runtime unattended'; read the roadmap and returned unattended-runtime documentation. The roadmap removes the need to repeat the generated UI interactions, but does not state that every scheduled or unattended run has no assistant dependency. | Fix: Replace the runtime bullet with: 'The roadmap says the generated UI automation actions execute through Power Automate for desktop without requiring the AI model to repeat the same interactions at runtime.'
- [contradicted, blocker] controls[1].api / command: Add-ConnectorsToPolicy is the automation equivalent of the tenant setting that exposes desktop-flow modules for classification. | Found: If you don't want to turn on the Show desktop flow actions in DLP policies setting, you can use the following PowerShell script to add all desktop flow modules to the Blocked group of a DLP policy. | Fix: Replace controls[1].api.call with 'Set-TenantSettings -RequestBody <updated tenant settings object>' and its docs with https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/set-tenantsettings. Replace the note with 'The setting cannot be changed once enabled. In the tenant settings object, set powerPlatform.governance.policy.enableDesktopFlowDataPolicyManagement to true; this exposes desktop flow action groups in data policies. The property is documented in the preview tenant-settings API reference.' Cite https://learn.microsoft.com/power-platform/admin/list-tenantsettings for that property. Leave Add-ConnectorsToPolicy in controls[2], where it performs the classification the row describes. | Source: https://learn.microsoft.com/power-automate/prevent-data-loss
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: MCP explanation / behaviour: MCP is an open protocol connecting AI applications with external tools. | Found: The model context protocol (MCP) is an open protocol that enables seamless integration between large language model (LLM) applications and external data sources and tools. | Fix: Cite https://learn.microsoft.com/power-apps/maker/model-driven-apps/power-apps-mcp-server for the general MCP definition, or remove the parenthetical definition. | Source: https://learn.microsoft.com/power-apps/maker/model-driven-apps/power-apps-mcp-server
- [supported, minor] controls[1].ui; Governance guidance: Before rollout / admin-path: The cited DLP page gives Settings > Tenant settings > Desktop flow actions in DLP > Show desktop flow actions in DLP policies. | Found: On the left side panel, select Settings. On the Tenant settings page, select Desktop flow actions in DLP. Turn on Show desktop flow actions in DLP policies, and then select Save. | Fix: The cited page supports this path, but https://learn.microsoft.com/power-platform/admin/tenant-settings now gives Manage > Tenant settings. Use 'Manage > Tenant settings > Desktop flow actions in DLP > Show desktop flow actions in DLP policies' and note that the DLP article still shows the older Settings route. | Source: https://learn.microsoft.com/power-automate/prevent-data-loss
- [supported, minor] controls[2].ui; controls[2].note / admin-path: Security > Settings > Data and privacy > Data policy > New Policy opens the wizard used to classify modules. | Found: Select Security in the navigation pane. In the Security pane, under Settings, select Data and privacy. In the Data protection and privacy screen, select the Data policy section. Select + New Policy. | Fix: Extend the route to 'Security > Settings > Data and privacy > Data policy > New Policy > Pre-built connectors'. In the note, say: 'On the Assign connectors screen, explicitly classify desktop flow modules as Business, Non-business or Blocked.' The existing path reaches the correct wizard but stops before its classification page. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
-->
