---
title: "Microsoft 365 Copilot: federated Copilot connectors read third-party data in real time"
slug: "m365-copilot-federated-copilot-connectors-in-m365-copilot"
roadmapId: 569212
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Federated Copilot connectors let licensed users query third-party systems through MCP using their own identity, without indexing. Admins should set connector availability and User access before the December CY2026 target."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "December CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Federated connectors need a Microsoft 365 Copilot add-on licence (or Microsoft 365 E7); they are not supported with Copilot Studio licences or Microsoft 365 Copilot pay-as-you-go. Learn says no extra charges apply for connector grounding in Copilot."
audiences: ["m365-admin","security","compliance","end-user"]
tags: ["copilot-connectors","federated-connectors","mcp","m365-copilot","m365-admin-center","write-actions","real-time","extensibility","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 569212"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569212"
    kind: "roadmap"
  - title: "Federated connectors overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/federated-connectors-overview"
    kind: "learn"
  - title: "Manage federated connector availability"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors"
    kind: "learn"
  - title: "Set up custom federated connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/set-up-custom-federated-connectors"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Microsoft 365 Copilot connectors overview"
    url: "https://learn.microsoft.com/plugins/overview-copilot-connector"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Update Copilot package"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    kind: "learn"
  - title: "Submit a federated Microsoft 365 Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/submit-federated-connector"
    kind: "learn"
  - title: "Microsoft 365 Copilot service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Supported Agent resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-agent-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat"
    url: "https://learn.microsoft.com/purview/ai-m365-copilot"
    kind: "learn"
  - title: "Model Context Protocol (MCP) overview"
    url: "https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/mcp-overview"
    kind: "learn"
  - title: "Agent 365 Package Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview"
    kind: "learn"
videos: []
related: ["m365-copilot-federated-connectors-write-update-delete","mcp","m365-admin-center-usage-reports-m365-copilot-connectors"]
controls:
  - governs: "Which connector publisher types are available to users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > Agent and plugin access"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Roles per Learn: Global Administrator or Search Administrator. Clearing a type sets its connectors' staged rollout to No users and applies to future connectors. API: general TCM preview control, global service only."
  - governs: "Maximum population that can use any connector"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > User access"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "UI options: All users (default), Specific users or groups, No users. Staging can narrow but not widen this. API: general TCM preview control, everyone or noOne only, global service only."
  - governs: "Enabling, disabling and staging an individual connector"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your connections > connector > Staged rollout"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "Enable, Disable and Delete are in Your connections; Delete is custom only. API: package availability (body sets availableTo, allowedUsersAndGroups); beta, Agent 365 licence, global service only."
  - governs: "Blocking a connector or its tools"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "API manages organisation-catalog packages representing agents and tools, including plugins, MCP servers and skills. Beta, needs an Agent 365 licence, not in US Government clouds."
  - governs: "Tenant-wide switch for all write, update and delete tools"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn says write, update and delete tools are part of the connector and aren't enabled separately; users set approval per tool."
confidence: "medium"
created: "2026-11-18"
updated: "2027-01-02"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-11-18"
    note: "New briefing: federated Copilot connectors at general availability, with the Learn-documented availability controls, licence requirement and write-action approval model."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 89 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after verification: added the Graph TCM preview API for publisher types and User access, reworded the audit-trail and Purview statements, and dropped the Purview checklist bullet."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 98 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after verification: the write, update and delete row now names only the tenant-wide bulk switch, and the page notes that Agents > Tools documents tool-level and connector-level blocking."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 99 statements not yet confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 119 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 116 statements not yet confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 122 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Target moved to December CY2026 per the roadmap record; sign-in wording now applies where a source requires authentication, and the staged rollout and Copilot Chat Sources paths name each step."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 107 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 93 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2027-01-02"
    note: "Corrected after verification: the connector enablement row now gives the Graph Update package API, and the package-blocking note no longer calls its coverage of federated connectors unconfirmed."
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 129 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 129
  confirmed: 129
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "27326ca333acf5e84db4fb9920ac0dad"
---

## What's changing

Federated Copilot connectors let Microsoft 365 Copilot query third-party systems live, using the Model Context Protocol (MCP, an open standard for connecting AI tools to data sources). The roadmap item states that they do not store or index customer data in Microsoft, that access uses the user's own identity, and that administrators govern them in the Microsoft 365 admin center. It says that with general availability they will be supported across the Researcher agent and Microsoft 365 Chat.

Microsoft Learn already documents federated connectors, so this item reads as a general availability milestone for a documented capability. The Learn overview lists more experiences than the roadmap text: Microsoft 365 Copilot Chat, Agents, Cowork, and Copilot in Word, Excel, PowerPoint and Outlook, as well as Researcher. It states that Researcher stays read-only, while where a connector provides the tools, Copilot can create, update or delete data in the connected system with the user's approval.

The roadmap record gives the status as In development, the release phase as General Availability and the target as December CY2026, which is a Microsoft target and not a commitment. It lists Desktop, Mac and Web, and the GCC, GCC High and DoD clouds. Learn does not say which of the documented connectors or experiences arrive with this milestone.

## Why it matters

This puts a new path from Copilot to systems outside Microsoft 365 in front of licensed users. The documented identity model limits what Copilot can reach to what the signed-in user can already reach in the source, and the source system remains the system of record. Learn also says admins can audit connector activity in Microsoft Purview; the connector overview gives no audit path or event names.

Microsoft has not stated what happens on arrival, so plan on the documented controls rather than assuming a default. Learn says Microsoft-built connectors are available when **Allow agents and plugins built by Microsoft** is selected and the user is in **User access**, and that external-publisher connectors are available only when their option is selected or an admin turns on the individual connector. Deciding those settings before the target month is the sensible preparation.

## Risk assessment

**Data exposure**

- Learn states that federated connectors do not index external data into Microsoft 365 and that Copilot accesses only data the user already has permission to see. Responses still reach the user's Copilot conversation, so a user who can see sensitive source records can bring them into Copilot output.
- Connector-specific sensitivity-label and data-policy enforcement on returned source data is not stated in the connector documentation. Microsoft Purview does document auditing, eDiscovery and retention for Copilot prompts and responses.

**Security & identity**

- Where a source requires authentication, users sign in with their own credentials. The Learn overview says OAuth 2.0 and encrypted communication secure access, and that the source system enforces permissions.
- Custom connectors support Microsoft Entra SSO, OAuth 2.0 or No Auth. Check which method a custom connector uses before allowing it.

**Autonomy & actions**

- Where a connector provides the tools, Copilot can create, update or delete data in the third-party system. Learn says these tools require user approval and default to Needs approval.
- A user can choose Always allow for a tool, which then does not ask again until the user changes the setting or the publisher changes the tool. A publisher-added or changed write tool is reset to Needs approval.
- Learn says write, update and delete tools are part of the connector and are not enabled separately. Learn also documents tool-level and connector-level blocking under **Agents** > **Tools**.

**Change & support**

- Publishers can add or change tools over time, so a connector's capabilities can change after you approve it.
- Learn says changes to enable, disable and staging take up to 10 minutes to take effect, and that users may need to refresh Copilot.
- If your MCP server restricts source IP addresses, Learn says to allow Microsoft 365 Copilot's static egress addresses; static egress is enabled by default.

## Cost and licensing

Learn's connector prerequisites page says federated connectors require a Microsoft 365 Copilot add-on licence for every user who queries the federated source. Its licensing table marks federated connectors as supported with Microsoft 365 + Microsoft 365 Copilot add-on and Microsoft 365 E7, and not supported with a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go.

The same page says that if your organisation has Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply. No Copilot Credits or other meter for federated connectors is documented at the time of writing (November 2026). Charges or terms set by the third-party source are outside these pages and are not published there.

Indirect costs are admin time to configure the controls below, and for custom connectors the work of building and registering an MCP server.

## Scope

**Users.** Learn says a user sees a federated connector only when its publisher type is allowed (or the connector was turned on individually), the connector is enabled, the user is in **User access** and in any staged rollout, and the user has a Microsoft 365 Copilot licence. Where authentication is required, users also connect to each source themselves in Copilot Chat under **Microsoft 365 Copilot Chat** > **...** > **Settings** > **Sources** > data source > **Connect**.

**Roles.** Learn pages differ: the availability page names Global Administrator or Search Administrator, the custom connector page names Global Administrator or AI Administrator, and the prerequisites page names AI administrator.

**Clouds and platforms.** The roadmap lists GCC, GCC High and DoD, and Desktop, Mac and Web. Learn's connectors overview says Copilot connectors are available in those government clouds, while the Microsoft 365 Copilot service description says external connections and partner connectors are not enabled by default for government clouds. The custom connector FAQ notes a connector may not be available in your cloud (for example GCC).

**Rollout.** The roadmap target is December CY2026. Learn does not describe a rollout mechanism for this milestone.

## Governance guidance

### Before rollout

- Decide per publisher type whether to allow Microsoft, your organisation's and external publishers' connectors in **Agent and plugin access** (controls table, first row), noting that clearing a type applies to connectors released in future too.
- Set **User access** to the population you are willing to pilot, because it caps who can use any connector (controls table, second row).
- Review each connector you intend to enable for write, update or delete tools, and check its privacy terms and third-party agreements against your acceptable-use rules, as Learn advises.
- Confirm that pilot users hold a Microsoft 365 Copilot add-on licence or Microsoft 365 E7.

### At rollout

- Stage each enabled connector to a pilot group using **Staged rollout** before releasing it with **Deploy to all users** (controls table, third row).
- Brief users that actions run under their own permissions in the third-party service, that write actions ask for approval, and what **Always allow** does.
- Check the connector as a non-admin test user under **Microsoft 365 Copilot Chat** > **...** > **Settings** > **Sources**, allowing up to 10 minutes for changes to apply.

### After rollout

- Disable or block a connector that behaves unexpectedly, using **Disable** in **Your connections** or **Block** in **Agents** > **Tools** (controls table, third and fourth rows).
- Re-check connectors with write tools when publishers change them, since changed write tools are reset to Needs approval for users.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which connector publisher types are available to users</strong><br><small>Tenant</small><br><small class="controls__note">Roles per Learn: Global Administrator or Search Administrator. Clearing a type sets its connectors' staged rollout to No users and applies to future connectors. API: general TCM preview control, global service only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › Agent and plugin access <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Maximum population that can use any connector</strong><br><small>Tenant</small><br><small class="controls__note">UI options: All users (default), Specific users or groups, No users. Staging can narrow but not widen this. API: general TCM preview control, everyone or noOne only, global service only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › User access <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Enabling, disabling and staging an individual connector</strong><br><small>Tenant</small><br><small class="controls__note">Enable, Disable and Delete are in Your connections; Delete is custom only. API: package availability (body sets availableTo, allowedUsersAndGroups); beta, Agent 365 licence, global service only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your connections › connector › Staged rollout <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Blocking a connector or its tools</strong><br><small>Agent</small><br><small class="controls__note">API manages organisation-catalog packages representing agents and tools, including plugins, MCP servers and skills. Beta, needs an Agent 365 licence, not in US Government clouds.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for all write, update and delete tools</strong><br><small>Tenant</small><br><small class="controls__note">Learn says write, update and delete tools are part of the connector and aren't enabled separately; users set approval per tool.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn says **Agent and plugin access**, **User access**, the connector's own enable and staged rollout settings, and any block in **Agents** > **Tools** must all allow a user; if any one is restrictive the user cannot use the connector. A setting on an individual connector takes precedence over the bulk **Agent and plugin access** setting, and **User access** always applies. **Installed for** and agent sharing settings do not apply to federated connectors.

The API side of the first two rows is a general Tenant Configuration Management (TCM) preview control in Microsoft Graph beta: `POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors` with mode `applyOnce`. Learn says it is available only in the global service, not in national clouds. It needs the delegated `ConfigurationMonitoring.ReadWrite.All` permission for the calling app, the delegated `CopilotPolicySettings.ReadWrite` permission for the TCM service principal, and AI Administrator for the signed-in user. For publisher types, the `microsoft.agent.allowedagenttypes` resource takes a body such as `{"displayName":"Configure publisher access","mode":"applyOnce","baseline":{"displayName":"Publisher access","resources":[{"displayName":"Allowed agent types","resourceType":"microsoft.agent.allowedagenttypes","resourceVersion":1,"properties":{"valueObject":{"areMicrosoftAppsAllowed":true,"areTenantScopedAppsAllowed":true,"areISVAppsAllowed":false,"areMicrosoftCertifiedThirdPartyAppsAllowed":true}}}]}}`. For User access, the `microsoft.agent.useraccess` resource supports `everyone` or `noOne`, not specific-user or group assignment: `{"displayName":"Configure agent user access","mode":"applyOnce","baseline":{"displayName":"User access","resources":[{"displayName":"Agent user access","resourceType":"microsoft.agent.useraccess","resourceVersion":1,"properties":{"valueObject":{"userAssignmentCategory":"noOne"}}}]}}`.

Microsoft Learn documents no tenant-wide switch for all write, update and delete tools at the time of writing (November 2026). The Graph Package Management API manages organisation-catalog packages representing agents and tools, including plugins, MCP servers and skills, and Learn's connector submission guide says partner connectors reach customers as packaged plugins. It requires a Microsoft Agent 365 licence and is not available in the US Government clouds.

The API side of the third row is the Package Management API's **Update package** operation (preview), which sets a package's availability through `availableTo` and `allowedUsersAndGroups`. It describes package availability; Learn does not document how it maps to each connector-specific enablement and staged rollout setting.

## Open questions

- What is the default state when federated connectors reach general availability: which connectors are available to licensed users without admin action? Watch the Learn federated connectors pages and Message center.
- Which of the documented experiences (Chat, Agents, Cowork, Word, Excel, PowerPoint, Outlook, Researcher) and which connectors are in the December CY2026 general availability scope, given the roadmap names only Researcher and Microsoft 365 Chat?
- Which federated connectors are available in GCC, GCC High and DoD, given the service description says external connections and partner connectors are not enabled by default there?
- Do sensitivity labels or data policies apply on returned source data from federated connectors, and which Purview audit events record connector reads and writes?
- How do package availability updates in the Graph Package Management API map to connector-specific enablement and staged rollout? Watch the Package Management API reference and the Learn federated connectors pages.

<!-- rationale
risk: Medium. Connectors act under each user's identity, and where a connector provides the tools it can create, update or delete data in the third-party system, so availability and approval settings need deciding.
cost: Low. Learn says federated connectors need a Microsoft 365 Copilot add-on licence (or Microsoft 365 E7) per user and that connector grounding is included with those licences, so the main cost is admin time.
impact: Medium. Only users with a Microsoft 365 Copilot licence who are allowed to use a connector and, where required, sign in to the source notice it, and Microsoft has not stated what happens on arrival.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Open questions / availability: The Learn federated overview lists Copilot in PowerPoint as a supported experience. | Found: Copilot in Word, Excel, PowerPoint, and Outlook | Fix: Keep the attribution to the overview and add: 'The connector submission guide instead describes PowerPoint as coming soon.' Cite https://learn.microsoft.com/microsoft-365/copilot/connectors/submit-federated-connector, which says 'with PowerPoint coming soon'. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/federated-connectors-overview
- [supported, minor] What's changing; Risk assessment: Autonomy & actions; rationale: risk / behaviour: Where the connector supplies the tools, Copilot can create data in the connected system. | Found: Where a connector provides the tools, Copilot can also create, update, or delete data in the connected system on the user's behalf. | Fix: After the write-action description add: 'The general Copilot connectors overview still calls federated connectors read-only, alongside a note targeting write actions for early October 2026; the federated overview documents create, update and delete tools.' Cite https://learn.microsoft.com/microsoft-365/copilot/connectors/overview. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/federated-connectors-overview
- [supported, minor] controls[0].api; Governance controls / command: POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors can apply a publisher-access baseline. | Found: Create a new configurationMonitor object ... applies a desired-state baseline once in applyOnce mode. | Fix: Retain the call and add to controls[0].note: 'The request body sets mode to applyOnce and baseline.resources to microsoft.agent.allowedagenttypes, resourceVersion 1; properties.valueObject sets areMicrosoftAppsAllowed, areTenantScopedAppsAllowed, areISVAppsAllowed and areMicrosoftCertifiedThirdPartyAppsAllowed.' These properties are documented at https://learn.microsoft.com/graph/utcm-agent-resources. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [supported, minor] controls[1].api; Governance controls / command: POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors can apply an agent User access baseline. | Found: Create a new configurationMonitor object ... applies a desired-state baseline once in applyOnce mode. | Fix: Retain the call and add to controls[1].note: 'The request body sets mode to applyOnce and baseline.resources to microsoft.agent.useraccess, resourceVersion 1; properties.valueObject.userAssignmentCategory is everyone or noOne.' Cite the already-listed https://learn.microsoft.com/graph/utcm-agent-resources for the resource properties. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [supported, minor] controls[2].api; Governance controls table; Governance controls / command: PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id} updates package availability, with connector-specific UI mapping left unconfirmed. | Found: PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}; allowedUsersAndGroups: Users/groups for whom the package is available. | Fix: Keep the documented package-availability call and its caveat, but change controls[2].governs to 'Individual connector enablement and staging in the UI; package availability through the API'. This avoids presenting a documented package audience operation as a verified one-to-one implementation of every connector UI setting. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update
- [supported, minor] controls[0].note; controls[1].note; Governance controls / availability: The TCM remediation and applyOnce guide says TCM is global-service only, not available in national clouds. | Found: TCM is available only in the global service, not in national clouds. | Fix: Keep the guide's restriction but add: 'Microsoft's Create configurationMonitor reference instead marks Global service, US Government L4 and US Government L5 (DOD) as supported; the applyOnce guide still says global only.' The conflicting reference is https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta. In controls[0].note and controls[1].note qualify 'global service only' as 'global only per the applyOnce guide; the endpoint reference lists US Government support'. | Source: https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources
-->
