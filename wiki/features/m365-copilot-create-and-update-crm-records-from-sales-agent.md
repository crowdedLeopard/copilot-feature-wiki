---
title: "Sales agent: create, update and delete CRM records from Microsoft 365 Copilot chat"
slug: "m365-copilot-create-and-update-crm-records-from-sales-agent"
roadmapId: 579900
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Sellers will be able to create, update and delete Dynamics 365 Sales records by asking Sales agent in Microsoft 365 Copilot. The roadmap says it is off by default and an administrator enables it per environment."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Covered by the Sales agent licensing options: a Microsoft 365 Copilot licence plus access to Dynamics 365 Sales or Salesforce, or Dynamics 365 Sales Enterprise or Premium access (CRM data only). Nothing specific to record changes is published."
audiences: ["service-owner","power-platform-admin","m365-admin","compliance"]
tags: ["sales-agent","m365-copilot","dynamics-365","write-actions","security-roles","auditing","agents"]
sources:
  - title: "Microsoft 365 Roadmap 579900"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579900"
    kind: "roadmap"
  - title: "Use Sales agent in Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/use-sales-chat"
    kind: "learn"
  - title: "Set up record creation in Dynamics 365 with Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/set-up-record-creation-dynamics-365"
    kind: "learn"
  - title: "Privileges required to use Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/privileges"
    kind: "learn"
  - title: "Administrator settings for Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/administrator-settings-sales-app"
    kind: "learn"
  - title: "Configure access settings for features in the Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings"
    kind: "learn"
  - title: "Manage access to Sales agent and Dynamics 365 Sales plugins across Microsoft apps"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps"
    kind: "learn"
  - title: "Set up Sales agent in Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/set-up-sales-chat"
    kind: "learn"
  - title: "Extend Sales agent with custom tools and knowledge in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/extend-sales-chat-custom-tools"
    kind: "learn"
  - title: "Audit Sales agent activity with Microsoft Purview"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/audit-sales-agent-purview"
    kind: "learn"
  - title: "Which Dynamics 365 security roles a seller holds, and so which records they can change (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/assign-security-roles"
    kind: "learn"
  - title: "Which Dynamics 365 security roles a seller holds, and so which records they can change (REST API)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/aad-group-team"
    kind: "learn"
  - title: "Blocking Sales agent for the whole organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Blocking Sales agent for the whole organisation (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Search of Sales agent read and update activity in the audit log (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-discover-and-act-on-recommended-lead-and-opportunity-actions-in-sales-agent","m365-copilot-use-dataverse-business-skills-in-sales-agent","security-roles","m365-copilot-federated-connectors-write-update-delete","m365-copilot-enable-semantic-model-in-sales-agent"]
controls:
  - governs: "Whether sellers can create, update and delete CRM records from Sales agent chat in an environment"
    scope: "environment"
    ui: null
    api: null
    note: "The roadmap item says this is off by default and enabled by an administrator per environment. Microsoft Learn documents no such setting at the time of writing (December 2026)."
  - governs: "Whether Sales agent chat can reach CRM data in an environment, and for which security groups"
    scope: "environment"
    ui:
      surface: "Sales agent administrator settings (Sales app in Outlook or Teams)"
      path: "Sales > Settings > Environment > Access settings > Allow access to Sales Chat"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings"
    api: null
    note: "On for all users by default. Needs System Administrator or System Customizer in Dynamics 365, or an appropriately privileged custom role. When off, Sales stays visible but responses include no Sales data."
  - governs: "Whether Sales agent is available in Microsoft 365 Copilot, and to which security groups"
    scope: "tenant"
    ui:
      surface: "Sales agent administrator settings (Sales app in Outlook or Teams)"
      path: "Sales > Settings > Tenant > Access settings > Allow access to Sales agent > Microsoft 365 Copilot"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps"
    api: null
    note: "Needs Global Administrator, Exchange Administrator or Power Platform Administrator. Does not grant access to CRM data."
  - governs: "Which Dynamics 365 security roles a seller holds, and so which records they can change"
    scope: "user"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Users + permissions > Users > user > Manage security roles"
      docs: "https://learn.microsoft.com/power-platform/admin/assign-security-roles"
    api:
      kind: "rest"
      call: "POST /api/data/v9.0/systemusers(azureactivedirectoryobjectid=<user object ID>)/systemuserroles_association/$ref"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/aad-group-team"
    note: "Dataverse Web API. Assigns a role to a user; the role's own privileges decide what the seller can create, update or delete. The request body's @odata.id identifies the role to assign."
  - governs: "Which custom tools, including record creation tools, Sales agent carries and who can use them"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > Sales > Custom tools & knowledge > Choose agent > Extend Sales > agent > Assign Users"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/extend-sales-chat-custom-tools"
    api: null
    note: "Today's documented route to record creation. Users and groups are chosen in the Assign Users pane. Tools can create, update and delete records depending on the source agent."
  - governs: "Blocking Sales agent for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Blocks use of the whole Sales agent, not only record changes. The Graph API is beta and requires a Microsoft Agent 365 licence."
  - governs: "Search of Sales agent read and update activity in the audit log"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/audit-sales-agent-purview"
    api:
      kind: "graph"
      call: "POST /v1.0/security/auditLog/queries"
      docs: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0"
    note: "Filter the search to Copilot interactions. Audit Reader is the minimum role. Deletions are recorded as Update; prompts are not captured. The request body's operationFilters selects the audited activity."
confidence: "medium"
created: "2026-12-15"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-12-15"
    note: "New briefing: planned record creation, updates and deletion from Sales agent chat, off by default per environment, with today's access settings, record creation setup and audit controls."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-15"
    note: "Corrected: custom tools already allow record deletion from chat, so only the new environment setting is undocumented; noted the preview dependency of record creation setup, custom-role option and default-table qualifier."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 82 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 88 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 87 statements confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 93
  confirmed: 93
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "0a8fcaf546fc70eee234406c30d98fa4"
---

## What's changing

Microsoft plans to let sellers create new CRM records, update existing information and delete records that are no longer needed by asking Sales agent in Microsoft 365 Copilot in natural language, without leaving the conversation. The roadmap item states that record creation, updates and deletion are off by default, must be explicitly enabled by an administrator for the environment, and respect the seller's existing CRM permissions.

Microsoft Learn already documents two narrower write paths. Sales agent "can update opportunity records and add notes to opportunities in your CRM": it identifies the opportunity, confirms the change with the seller, and "Confirmation is required before any update is saved to your CRM". It can update only Opportunity fields of the String, DateTime, Money, Integer, Decimal, Double and Picklist data types. Separately, an administrator can set up record creation in Dynamics 365 by downloading a model-driven app package from Power Apps, uploading it as a custom agent in the Microsoft 365 admin center and copying its tools and knowledge into Sales agent; the seller then reviews an inline form and selects **Create**. This route uses **Enable your app in Microsoft 365 Copilot** on the **Upcoming** tab, which Microsoft identifies as displaying preview features; availability depends on preview features being available in the environment. Microsoft Learn does not yet describe the roadmap item's new environment setting or how the planned capability relates to these existing write paths (December 2026).

The item is **In development**. Its description says public preview is planned for mid-December 2026 for Dynamics 365 Sales customers, while the record's preview date is January CY2027; general availability is targeted for June CY2027. The record lists Worldwide (Standard Multi-Tenant) and the Web platform.

## Why it matters

The roadmap plans CRM record creation, updates and deletion from Sales agent chat, with an administrator opt-in for each environment. According to the roadmap, nothing changes until an administrator enables it for an environment, so the decision is which environments get it and which sellers can use Sales agent there.

Once it is on, the boundary is the seller's own Dynamics 365 permissions: Microsoft's record creation page says data access and record creation follow Dynamics 365 security roles and field-level security. A seller whose roles allow broad deletes in the app will be able to delete through a prompt too, so the Delete privileges in sellers' roles matter more than they did. Plan for a pilot and for how deletions will be traced afterwards.

## Risk assessment

**Data exposure**
- No new read access is described: tenant access settings "don't grant access to CRM data", and users reach only the records, tables and fields their security roles permit. If no synonyms are configured, the default Dynamics 365 tables Sales agent can access include Lead, Opportunity, Account, Contact, Quote, Salesorder and Invoice; which of these the new capability can write to is not yet documented.

**Security & identity**
- Changes run under the seller's CRM permissions (roadmap) and, for record creation, follow Dynamics 365 security roles and field-level security (Learn). Sellers on the Salesperson or Sales Manager roles get the Sales agent privileges automatically; custom roles need the Sales Copilot User role or the listed privileges. Review Delete privileges before enabling.

**Autonomy & actions**
- Requests are matched to records from natural language. For today's opportunity updates, Microsoft documents a confirmation before saving and a clarifying question when several records match; whether deletion will ask for the same confirmation is not yet documented.

**Change & support**
- Microsoft Purview audits Sales agent interactions automatically, with the action recorded as Read or Update; "The delete actions are also recorded as Update", and prompt text is not captured. Entries can take 30 minutes to 2 hours to appear, with 180 days' standard retention. Investigating a deletion means reading the resources listed in the record, not filtering on a delete action.

## Cost and licensing

**Licence.** The Sales agent pages say that to use Sales agent in Microsoft 365 Copilot a user needs either a licence to access Microsoft 365 Copilot **and** access to Dynamics 365 Sales or Salesforce (CRM data and Microsoft 365 Graph grounding), or Dynamics 365 Sales Enterprise or Premium access without a Microsoft 365 Copilot licence (CRM data only). The roadmap names Dynamics 365 Sales customers for the preview.

**Meter.** Microsoft has published no licence, meter or charge specific to creating, updating or deleting records through Sales agent at the time of writing (December 2026).

**Indirect costs.** Admin time to decide which environments to enable, to review sellers' security roles and to brief pilot sellers. The existing custom-agent route to record creation also needs a Microsoft 365 AI admin to allow custom app uploads.

## Scope

- **Who:** Dynamics 365 Sales customers for the public preview, per the roadmap. Whether environments connected to Salesforce get the capability is not stated.
- **Licences:** the Sales agent licensing options above.
- **Roles:** Sales agent environment settings need the System Administrator or System Customizer role in Dynamics 365, or an appropriately privileged custom role. Tenant access settings need Global Administrator, Exchange Administrator or Power Platform Administrator. The current record creation setup needs System Administrator or System Customizer in Dynamics 365 plus the AI Administrator role.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant); Web.
- **Rollout:** per environment, enabled by an administrator (roadmap). Preview planned for mid-December 2026 (description) or January CY2027 (record); general availability targeted for June CY2027.

## Governance guidance

### Before rollout
- Choose the Dynamics 365 environments, if any, where sellers should be able to change records from chat, and start with a test environment.
- Check which security roles sellers hold in each of those environments in the Power Platform admin center, and which of those roles allow deleting accounts, contacts, leads and opportunities.
- Confirm who can reach Sales agent at all, using **Allow access to Sales agent** at tenant level and **Allow access to Sales Chat** at environment level.
- Look at the **Custom tools & knowledge** tab for Sales in the Microsoft 365 admin center: tools copied there from a declarative agent can already create, update and delete records.

### At rollout
- Turn on record changes only in the chosen environments once Microsoft documents the setting, and read whether it separates create, update and delete.
- Limit the pilot by adding a security group under **Allow access** in **Allow access to Sales Chat**.
- Tell pilot sellers that changes are saved to Dynamics 365 under their own permissions, and to check the record Sales agent names before confirming.

### After rollout
- Search the Microsoft Purview audit log for Copilot interactions from Sales agent with the Update action, remembering that deletions are also logged as Update.
- Revisit sellers' Delete privileges if audit shows unexpected changes.
- Keep the organisation-wide block in **Agents > All agents** as the fallback; it blocks use of the whole Sales agent, not only record changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether sellers can create, update and delete CRM records from Sales agent chat in an environment</strong><br><small>Environment</small><br><small class="controls__note">The roadmap item says this is off by default and enabled by an administrator per environment. Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Sales agent chat can reach CRM data in an environment, and for which security groups</strong><br><small>Environment</small><br><small class="controls__note">On for all users by default. Needs System Administrator or System Customizer in Dynamics 365, or an appropriately privileged custom role. When off, Sales stays visible but responses include no Sales data.</small></td><td data-label="Admin UI"><strong>Sales agent administrator settings (Sales app in Outlook or Teams)</strong><br>Sales › Settings › Environment › Access settings › Allow access to Sales Chat <a href="https://learn.microsoft.com/microsoft-sales-copilot/access-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Sales agent is available in Microsoft 365 Copilot, and to which security groups</strong><br><small>Tenant</small><br><small class="controls__note">Needs Global Administrator, Exchange Administrator or Power Platform Administrator. Does not grant access to CRM data.</small></td><td data-label="Admin UI"><strong>Sales agent administrator settings (Sales app in Outlook or Teams)</strong><br>Sales › Settings › Tenant › Access settings › Allow access to Sales agent › Microsoft 365 Copilot <a href="https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Dynamics 365 security roles a seller holds, and so which records they can change</strong><br><small>User</small><br><small class="controls__note">Dataverse Web API. Assigns a role to a user; the role's own privileges decide what the seller can create, update or delete. The request body's @odata.id identifies the role to assign.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Users + permissions › Users › user › Manage security roles <a href="https://learn.microsoft.com/power-platform/admin/assign-security-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST /api/data/v9.0/systemusers(azureactivedirectoryobjectid=&lt;user object ID&gt;)/systemuserroles_association/$ref</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/aad-group-team" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which custom tools, including record creation tools, Sales agent carries and who can use them</strong><br><small>Agent</small><br><small class="controls__note">Today's documented route to record creation. Users and groups are chosen in the Assign Users pane. Tools can create, update and delete records depending on the source agent.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › Sales › Custom tools &amp; knowledge › Choose agent › Extend Sales › agent › Assign Users <a href="https://learn.microsoft.com/microsoft-sales-copilot/extend-sales-chat-custom-tools" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Blocking Sales agent for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Blocks use of the whole Sales agent, not only record changes. The Graph API is beta and requires a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Search of Sales agent read and update activity in the audit log</strong><br><small>Tenant</small><br><small class="controls__note">Filter the search to Copilot interactions. Audit Reader is the minimum role. Deletions are recorded as Update; prompts are not captured. The request body's operationFilters selects the audited activity.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/microsoft-sales-copilot/audit-sales-agent-purview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/auditLog/queries</code> <a href="https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The controls stack. The tenant **Allow access to Sales agent** setting decides which apps and security groups can use Sales agent, the environment **Allow access to Sales Chat** setting decides access per CRM environment, the roadmap's new environment setting will decide whether record changes are allowed, and the seller's Dynamics 365 security roles decide which records can actually change. Tenant access settings do not grant access to CRM data or override licensing, environment or security requirements.

Access setting changes can take up to 15 minutes to take effect, and security group membership changes up to one hour. Turning off **Allow access to Sales Chat** leaves Sales visible in Microsoft 365 Copilot, but its responses no longer include Sales data. Microsoft Learn documents no PowerShell or API equivalent for the Sales agent administrator settings at the time of writing (December 2026). Viewing audit logs needs at least the **Audit Reader** role in the Purview portal; see also [Dataverse security roles](/concepts/security-roles/).

## Open questions

- Will the environment setting control create, update and delete separately, and per table, or as one switch? Watch the Sales agent access settings page on Microsoft Learn.
- Will deleting a record require the same confirmation step Microsoft documents for opportunity updates?
- Will the new setting also govern the opportunity updates and notes Sales agent can make today, and will it replace the custom-agent record creation setup?
- Will environments connected to Salesforce get the capability, or only Dynamics 365 Sales?
- Will Purview audit records distinguish deletions from updates, given deletions are currently recorded as Update?

<!-- rationale
risk: Low. The roadmap item states that record creation, updates and deletion are off by default and must be enabled by an administrator for each environment; once on, changes follow each seller's existing CRM permissions.
cost: Low. Microsoft has published no licence or meter specific to record changes; Sales agent already needs Microsoft 365 Copilot plus Dynamics 365 Sales or Salesforce access, or Dynamics 365 Sales Enterprise or Premium. The known cost is admin time.
impact: Medium. Sellers using Sales agent with Dynamics 365 Sales notice it, and only in environments where an administrator turns it on.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: Another licensing option is Dynamics 365 Sales Enterprise or Premium access without a Microsoft 365 Copilot licence. | Found: Dynamics 365 Sales Enterprise or Premium access, without a Microsoft 365 Copilot license | Fix: Keep the licensing options and add: 'The Sales agent FAQ separately says a Microsoft 365 Copilot licence is required to access Sales agent; this differs from the CRM-only option in the use and setup pages.' Cite https://learn.microsoft.com/microsoft-sales-copilot/sales-m365-copilot-faq#sales-agent-in-microsoft-365-copilot, whose licence-error answer states: 'You must have a Microsoft 365 Copilot license to access Sales agent.' | Source: https://learn.microsoft.com/microsoft-sales-copilot/use-sales-chat
- [supported, minor] controls[1].note; Governance controls / behaviour: With environment Sales Chat access off, users can still ask questions and get responses, but those responses contain no Sales data. | Found: They can still ask questions and get responses, but the responses will not include any Sales data. | Fix: Keep the cited access-settings behaviour and add: 'The Sales agent FAQ's access-error answer instead says users will not receive responses when Sales Chat is disabled, although its administrator answer agrees that responses remain available without Sales data.' Cite https://learn.microsoft.com/microsoft-sales-copilot/sales-m365-copilot-faq#sales-agent-in-microsoft-365-copilot. | Source: https://learn.microsoft.com/microsoft-sales-copilot/access-settings
-->
