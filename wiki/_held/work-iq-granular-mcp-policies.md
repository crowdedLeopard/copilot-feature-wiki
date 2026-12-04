---
title: "Work IQ: granular MCP policies to restrict platforms, workloads and operations"
slug: "work-iq-granular-mcp-policies"
roadmapId: 570671
topic: "copilot-studio"
products: ["Work IQ","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans finer-grained Work IQ MCP policies by trusted platform, workload and operation. Today Learn documents a tenant-level policy switch only. Nothing is documented as changing automatically; review before the January CY2027 preview."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Developer"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Work IQ API usage is billed on usage in Copilot Credits shared with other eligible services, independent of Microsoft 365 Copilot licensing (Work IQ overview). No separate licence or price for the planned granular policies is published."
audiences: ["m365-admin","security","service-owner","maker"]
tags: ["work-iq","mcp","agent-governance","policy","guardrails","least-privilege","write-actions","m365-admin-center","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 570671"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570671"
    kind: "roadmap"
  - title: "Policy governance for Work IQ MCP"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    kind: "learn"
  - title: "Work IQ overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/"
    kind: "learn"
  - title: "Manage plugins, skills, and MCP servers"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    kind: "learn"
  - title: "Connect and use Work IQ in Gemini Enterprise"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/gemini-enterprise"
    kind: "learn"
  - title: "Use Copilot Connectors with Work IQ APIs"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/connectors-in-work-iq-apis"
    kind: "learn"
  - title: "Agent 365 Package Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Whether Work IQ MCP can be used through governed Agent 365 and admin center pathways (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Which users can sign in to Work IQ through a given client app (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/serviceprincipal-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["work-iq","mcp","m365-copilot-work-iq-apis-remote-mcp-server-support","agent-identity","copilot-credits"]
controls:
  - governs: "Whether Work IQ MCP policy is on for the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Work IQ MCP > Policy"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    api: null
    note: "Policy tab shown when it's available. A change can take up to 24 hours to apply. Tenant-level only; this is not the planned granular policy."
  - governs: "Whether Work IQ MCP can be used through governed Agent 365 and admin center pathways"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Registry > MCP server > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Blocks every tool on the server; doesn't disable the API outside governed pathways. The API needs a Microsoft Agent 365 licence and CopilotPackages.ReadWrite.All."
  - governs: "Which users can sign in to Work IQ through a given client app"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > application > Properties > Assignment required?"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/gemini-enterprise"
    api:
      kind: "graph"
      call: "PATCH /v1.0/servicePrincipals/{id}"
      docs: "https://learn.microsoft.com/graph/api/serviceprincipal-update?view=graph-rest-1.0"
    note: "The request body sets appRoleAssignmentRequired. Per client app, not per operation or workload; path documented in the Gemini Enterprise setup."
  - governs: "Per-platform, per-workload or per-operation Work IQ MCP restrictions"
    scope: "tenant"
    ui: null
    api: null
    note: "Planned by the roadmap item. Learn says per-user, per-app, per-agent and scenario-specific templates aren't part of the initial control surface."
confidence: "medium"
created: "2026-11-17"
updated: "2026-12-04"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-11-17"
    note: "New briefing: the roadmap plans granular Work IQ MCP policies; Learn documents only a tenant-level policy switch today."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected licensing to consumption through Copilot Credits (Work IQ API page), removed the unsupported tool count and dropped the After rollout cost-review step."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected the workload-restriction statement to refer to the planned tenant-level granular policy controls, and attributed the mutation default to the MCP policy page alongside the Copilot Studio page."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 71 statements confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-04"
    note: "Preview target moved to January CY2027 and general availability to February CY2027; added the Tools registry block and Entra client-assignment controls with their Graph calls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 69 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Removed the unsupported statement about earlier preview and general availability targets; the current January CY2027 preview and February CY2027 general availability targets are unchanged."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 70 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-04"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 68
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "46c0c1b7d12ec5bf89d2b0956f0a138b"
---

## What's changing

The roadmap item states that Microsoft plans granular policies that restrict MCP (Model Context Protocol, the standard agents use to call tools) access to trusted platforms, workloads and supported operations for Work IQ. Microsoft Learn does not describe these granular policies yet, so what follows about them is the roadmap's description.

What Learn documents today is the policy layer for Work IQ MCP: a request-time layer, written in Rego (the policy language of Open Policy Agent), that can allow or deny specific MCP tool requests based on tenant policy. The [policy governance page](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp) says that in the initial release this control is tenant-level: tenant administrators can turn Work IQ MCP policy on or off for the tenant in the Microsoft 365 admin center. Per-user, per-app, per-agent or scenario-specific policy templates aren't part of the initial control surface, and more granular controls and policy templates might be added later based on customer requests, feedback and usage. Microsoft has not said whether this roadmap item is that addition.

The same page says that by default mutation operations (create, update, delete and actions that modify data, such as sending email) aren't allowed, and that administrators can enable supported mutation scenarios through tenant policy in the Microsoft 365 admin center.

The roadmap status is In development, with the preview targeted for January CY2027 and general availability for February CY2027. The record lists Worldwide (Standard Multi-Tenant) as the cloud and Developer as the platform.

## Why it matters

Every documented lever over Work IQ MCP today is coarse: the tenant-level policy switch, blocking the Work IQ MCP server in the Tools registry, and Microsoft Entra assignment on each client app. A security team that wants one AI platform to stay read-only while another may send mail on a user's behalf has no documented Work IQ setting for that split today. The roadmap's "trusted platforms, workloads, and supported operations" wording points at exactly that gap, which is why this item matters to security teams and owners of MCP clients.

Microsoft has not stated what happens when the granular policies arrive. No source says existing behaviour changes, so plan on today's tenant-level policy continuing until someone configures the new policies, and use the preview to learn what they cover before anyone relies on them as a boundary.

## Risk assessment

**Data exposure**

- Work IQ MCP tools give agents direct access to Microsoft 365 data (mail, calendar, files, people, chat and sites) and the ability to act on it. Policy can't grant access beyond what the signed-in user is already allowed to access, so it narrows access and does not widen it.
- Connector access through Work IQ is enabled by default; administrators can enable or disable connector participation in Work IQ paths through tenant-level policies.

**Security & identity**

- The delegated `WorkIQAgent.Ask` permission includes read and write access and isn't read-only; a prompt asking an AI client not to make changes doesn't restrict the OAuth grant. Policy is the layer that narrows what the grant allows.
- How a "trusted platform" will be identified is not described. Today, **Assignment required?** on each client's Entra enterprise app limits which users can sign in through it (third controls row).

**Autonomy & actions**

- Mutation operations aren't allowed by default. The page describes the current policy as tenant-level and applying across the tenant, so confirm whether a mutation scenario enabled today can be limited to particular clients or agents once the granular policies are documented.

**Change & support**

- A request can fail because of tenant policy even when the user is authenticated and the app holds the OAuth permission. Learn tells developers to treat policy-denied responses as governance decisions, so expect tickets that look like agent faults.
- A saved policy change can take up to 24 hours to apply across the tenant.
- Blocking the Work IQ MCP server in the Tools registry stops use through governed Agent 365 and Microsoft 365 admin center pathways, but doesn't automatically disable the underlying API outside that path.

## Cost and licensing

The [Work IQ overview](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/) says Work IQ API access is independent of Microsoft 365 Copilot licensing and available through usage-based billing. Microsoft 365 Copilot licensed users get Work IQ in all Microsoft 365 Copilot experiences and agents, subject to usage-based billing for custom and third-party agents; users without a Microsoft 365 Copilot licence are billed based on usage. Work IQ API usage consumes Copilot Credits shared with other eligible services. See [Copilot Credits](/concepts/copilot-credits/).

The [Gemini Enterprise setup page](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/gemini-enterprise) says Work IQ API usage is billed in Copilot Credits through the Microsoft 365 admin center, through an identity-based spending policy that covers the **Work IQ API for custom apps and agents** service.

Automating the server block through the Package Management API requires a Microsoft Agent 365 licence. A separate licence, price or Copilot Credits rate for the planned granular policies is not yet published. The known indirect cost is administrator time to design, test and monitor policy.

## Scope

The roadmap record lists products Work IQ and Microsoft Copilot (Microsoft 365), Worldwide (Standard Multi-Tenant) as the cloud and Developer as the platform. It is not listed for US Government clouds on the record.

The current policy is configured in the Microsoft 365 admin center by an account that has permission to manage tenant-level Work IQ or Copilot settings. If the policy settings don't appear, Learn says to check that the tenant has access to Work IQ MCP and that the admin account has the required permissions. Approving MCP server registration requests in the Tools page needs access to that page and the ability to grant tenant-wide consent; the AI Administrator and Global Administrator roles meet both.

## Governance guidance

### Before rollout

- Open Agents > Tools > Work IQ MCP in the Microsoft 365 admin center and record whether the Policy tab is shown and whether policy is on (first controls row).
- List the MCP clients that call Work IQ MCP by their Entra enterprise app, and set **Assignment required?** to Yes with approved users or groups on each client your organisation registered (third row).
- Note which clients need mutation scenarios such as sending mail, so security can map them against the granular policies once documented.
- Decide whether any client should be stopped outright, bearing in mind that blocking Work IQ MCP in the Tools registry does not disable the endpoint outside governed pathways (second row).

### At rollout

- Read the Learn page for the granular policies once it is published, and check its stated default before the January CY2027 preview target.
- Test one read request and one mutation request from a pilot client after any policy change, allowing up to 24 hours for it to apply.
- Tell developers and agent owners that policy-denied responses are governance decisions, and where to raise them.

### After rollout

- Watch Message center and the Work IQ MCP policy governance page for the granular controls, an API for the policy and the February CY2027 general availability target.
- Compare Entra assignments on Work IQ client apps with any trusted-platform list the new policies introduce, so the two controls do not contradict each other.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Work IQ MCP policy is on for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Policy tab shown when it's available. A change can take up to 24 hours to apply. Tenant-level only; this is not the planned granular policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Policy <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Work IQ MCP can be used through governed Agent 365 and admin center pathways</strong><br><small>Tenant</small><br><small class="controls__note">Blocks every tool on the server; doesn't disable the API outside governed pathways. The API needs a Microsoft Agent 365 licence and CopilotPackages.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Registry › MCP server › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can sign in to Work IQ through a given client app</strong><br><small>App</small><br><small class="controls__note">The request body sets appRoleAssignmentRequired. Per client app, not per operation or workload; path documented in the Gemini Enterprise setup.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › application › Properties › Assignment required? <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/gemini-enterprise" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/servicePrincipals/{id}</code> <a href="https://learn.microsoft.com/graph/api/serviceprincipal-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Per-platform, per-workload or per-operation Work IQ MCP restrictions</strong><br><small>Tenant</small><br><small class="controls__note">Planned by the roadmap item. Learn says per-user, per-app, per-agent and scenario-specific templates aren't part of the initial control surface.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The first row is the only Work IQ MCP-specific policy control Learn documents. Microsoft Learn documents no API for it at the time of writing (December 2026): the Copilot policy settings Graph API lists five supported settings, and Work IQ MCP is not among them. The policy page says supported mutation scenarios are enabled through tenant policy in the Microsoft 365 admin center.

The second row blocks the whole server. The Agent 365 page also describes tool-level granular control (a **Tools** tab with **Enabled** or **Disabled** toggles per tool), which is rolling out and supports only specific types of MCP servers registered on Agent 365; it does not say whether Work IQ MCP is one, so open the server's Tools tab to see. The Package Management API's overview says a package can be an MCP server.

The third row works per client app, not per operation, and Learn notes that group assignment can require extra licensing. Whatever policy allows, each request is still checked against the signed-in user's Microsoft 365 permissions.

## Open questions

- Does this roadmap item deliver the "more granular controls and policy templates" that the Work IQ MCP policy governance page says might be added later? Watch that page and Message center.
- What counts as a "trusted platform" or workload, and is a platform identified by its Entra client app or by something else?
- Which operations can be allowed per platform or workload, and can a mutation scenario such as sending mail be enabled for one client and not others?
- Is the new policy enforcing or inactive until an administrator configures it, and does a preview configuration carry over to general availability?
- Will the granular policies, or the existing tenant switch, gain a Microsoft Graph API?

<!-- rationale
risk: Medium. Work IQ MCP tools reach mail, calendar, files, people, chat and sites, and the only documented Work IQ MCP policy control is tenant-level. Microsoft has not stated the default for the planned granular policies.
cost: Low. No charge for the policies themselves is published. Work IQ API usage is already billed in Copilot Credits, so the known new cost is admin time to design and test policy.
impact: Medium. Administrators configure it, but developers and owners of agents and MCP clients that call Work IQ MCP would see requests denied by policy.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: first sentence / absence: Every documented lever over Work IQ MCP is coarse and consists of the tenant policy switch, server block and client assignment. | Found: Your agent or application needs either WorkIQ.Read or WorkIQ.Act in its access token to access the SharePoint Tools. Request the scope that matches your scenario. ... A read-only token doesn't expose paths for actions that change data. | Fix: Replace the first sentence of Why it matters with: 'The tenant-level policy switch, Tools registry server block and Entra client-app assignment are three documented controls over Work IQ MCP.' Removing 'Every' and the exhaustive framing avoids denying the documented read/read-write permission distinction. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/sharepoint-iq
- [contradicted, blocker] Why it matters: second sentence / absence: There is no documented Work IQ setting to keep one platform read-only while another has write access such as sending mail. | Found: WorkIQ.Read ... Allows the app to use WorkIQ to read Microsoft 365 data that the signed-in user can access. ... WorkIQ.Act ... Allows the app to use WorkIQ to read and make changes to Microsoft 365 data that the signed-in user can access. | Fix: Replace the second sentence of Why it matters with: 'The initial tenant policy control surface does not include per-app or scenario-specific policy templates.' This is the narrower gap stated at https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp and does not deny the separate read and read/write OAuth permissions. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/permissions
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: MCP definition / behaviour: MCP means Model Context Protocol and is the protocol through which agents use the tools. | Found: The Work IQ MCP server exposes Microsoft 365 intelligence capabilities and connected enterprise sources to AI agents through the Model Context Protocol (MCP). | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/overview to sources for the MCP definition. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/overview
- [supported, minor] What's changing; Risk assessment: Autonomy & actions / default: The Work IQ MCP policy page says mutation operations are not allowed by default. | Found: By default, mutation operations aren't allowed for safety. | Fix: After the mutation-default sentence, add: 'The Copilot Studio Microsoft Copilot experience page instead says write operations are on by default, subject to organizational permissions and policies.' Cite https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq, which states 'Write operations are on by default. Your organization's permissions and policies still apply.' Keep the existing attribution to the MCP policy page rather than treating the two experiences as interchangeable. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp
- [supported, minor] controls[0].ui; Governance guidance: Before rollout / admin-path: The Work IQ MCP tenant policy is reached in Microsoft 365 admin center through Agents > Tools > Work IQ MCP > Policy. | Found: In the left navigation, select Agents > Tools. ... In the tools registry, select Work IQ MCP. ... select the Policy tab when it's available. ... Review the current policy state, then turn policy on or off for the tenant as needed. | Fix: Keep the path, which correctly reaches the Policy tab, and append to controls[0].note: 'On the Policy tab, review the current policy state and turn policy on or off for the tenant.' This supplies the remaining documented action without inventing a setting label. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp
- [supported, minor] controls[1].api / command: POST /beta/copilot/admin/catalog/packages/{id}/block blocks a package to prevent its use. | Found: Block a Copilot package to prevent its usage. ... POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block | Fix: Append to controls[1].note: 'The Package Management block API is beta; Microsoft does not support beta APIs in production applications.' The cited reference explicitly states this limitation. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block
-->
