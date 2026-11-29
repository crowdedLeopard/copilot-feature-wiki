---
title: "Microsoft Purview: Purview Agent Deployment role added to built-in analyst and admin role groups"
slug: "microsoft-purview-role-group-changes-in-purview"
roadmapId: 551147
topic: "governance"
products: ["Microsoft Purview"]
summary: "A new Purview Agent Deployment role in nine built-in Purview role groups lets their members deploy Security Copilot agents in Purview. Admins who want fewer deployers must move analysts to custom role groups."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "The role comes with existing Purview role groups. The agents it deploys need per-seat licensing for the solution (Microsoft Data Loss Prevention for the DLP triage agent) plus pay-as-you-go Security Compute Units, per the agent's setup page."
audiences: ["security","compliance","m365-admin","finops"]
tags: ["purview","role-groups","security-copilot","security-compute-units","least-privilege","agent-identity","dlp","auditing"]
sources:
  - title: "Microsoft Purview: Role Group changes in Purview"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=551147"
    kind: "roadmap"
  - title: "Roles and role groups in Microsoft Defender for Office 365 and Microsoft Purview"
    url: "https://learn.microsoft.com/defender-office-365/scc-permissions"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Get started with the Microsoft Purview Triage Agent in Data Loss Prevention"
    url: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started"
    kind: "learn"
  - title: "Security Copilot agents in Microsoft Purview overview"
    url: "https://learn.microsoft.com/purview/copilot-in-purview-agents-overview"
    kind: "learn"
  - title: "Learn about Security Copilot for Microsoft 365 E5 and E7 included customers"
    url: "https://learn.microsoft.com/copilot/security/security-copilot-inclusion"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Removing analysts from built-in role groups that carry Purview Agent Deployment (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/remove-rolegroupmember"
    kind: "learn"
  - title: "Which roles a new custom role group holds, so analysts can work without Purview Agent Deployment (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-rolegroup"
    kind: "learn"
  - title: "Who is in the Purview Agent Management role group, which exists to enable, set up and manage Purview agents (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Audit trail of role group definition and membership changes (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
videos: []
related: ["role-groups","microsoft-purview-data-security-investigations-role-based-access-simplification","agent-identity","microsoft-purview-permissions-audit-log-improvements","microsoft-purview-role-groups-ui-enhancements"]
controls:
  - governs: "Removing analysts from built-in role groups that carry Purview Agent Deployment"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Remove members"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Remove-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/remove-rolegroupmember"
    note: "Needs the Role Management role or global administrator. Run in Security & Compliance PowerShell."
  - governs: "Which roles a new custom role group holds, so analysts can work without Purview Agent Deployment"
    scope: "group"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > Create role group > Name the role group > Add roles to the role group > Choose roles"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "New-RoleGroup -Name \"<role-group-name>\" -Roles \"<role>\",\"<role>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-rolegroup"
    note: "List the roles the analysts need and leave out Purview Agent Deployment. The Roles parameter applies in Security & Compliance PowerShell."
  - governs: "Who is in the Purview Agent Management role group, which exists to enable, set up and manage Purview agents"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Purview Agent Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "The role group holds Purview Agent Deployment and Purview Content Analyst."
  - governs: "Deployed Triage Agent in DLP: triggers, alert timeframe, remediation reminders and policy scope"
    scope: "agent"
    ui:
      surface: "Microsoft Purview portal"
      path: "Agents > Explore agents > Go to agent > Edit agent > Agent configuration"
      docs: "https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started"
    api: null
    note: "Microsoft says agent settings can only be edited from the Microsoft Purview portal. Deactivate and remove are on the same agent page."
  - governs: "Audit trail of role group definition and membership changes"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog"
      docs: "https://learn.microsoft.com/purview/audit-search"
    note: "Operations: UpdateRBACRoleGroupDefinition, CreateRBACRoleGroupDefinition, GrantPermissionsAsync, DeletePermissionAsync."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-04-02T23:15:15"
changes:
  - date: "2026-11-29"
    note: "New briefing: the Purview Agent Deployment role, the nine role groups that carry it, and how to limit agent deployment with custom role groups."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 78 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 74
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "d648b79da83d11a0959e80e607532aeb"
---

## What's changing

Microsoft has added a new Microsoft Purview role, **Purview Agent Deployment**, to built-in role groups used by analysts and administrators, so that their members can deploy the Security Copilot agents that run in Purview. Microsoft's role reference describes the role as "Deploy Purview Agents" and lists it in nine role groups: Compliance Administrator, Data Security Management, Information Protection, Information Protection Analysts, Information Protection Investigators, Insider Risk Management, Insider Risk Management Analysts, Insider Risk Management Investigators and Purview Agent Management. The same reference marks it as a role that is not assigned to the Organization Management role group by default.

Security Copilot agents in Purview triage Data Loss Prevention (DLP) and Insider Risk Management alerts, or help find sensitive data (the Posture agents). The role is one of several an analyst needs. For the Triage Agent in DLP, Microsoft's setup page asks analysts for one role from each of three groups, with Purview Agent Deployment in the second group and Security Copilot Contributor or Purview Copilot Workspace Contributor in the third.

The roadmap item states that the change does not alter default data access or visibility into customer content, that all other permissions in each role group are unchanged, and that analysts in custom role groups cannot deploy agents unless the role is added to those groups. Microsoft's suggested way to limit deployment is a custom role group without the role. The item is listed as Launched (General Availability), with a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

The change widened who can start an agent in Purview without anyone in the tenant choosing it. An analyst given a built-in role group to work alerts can now deploy a triage agent that consumes Security Compute Units (SCUs, the capacity Security Copilot runs on), can run on a schedule Microsoft sets, and by default processes alerts from all DLP policies generated in the past 30 days. If nobody acts, those role groups keep the role, and the decision to run an agent sits with whoever is in them.

The decision for a service owner is whether agent deployment should belong to a smaller, named group. The roadmap item's route is a custom role group without the role; Purview also has a dedicated Purview Agent Management role group for the people who should deploy agents.

## Risk assessment

**Data exposure**
- The roadmap item states that the role change itself does not change default data access. Deploying an agent does create new access: when the Triage Agent in DLP uses an agent identity, it is assigned roles including Information Protection Analyst, Purview content Analyst and Data classification content viewer, so it reads the content behind alerts. Who can trigger that is governed by role group membership (rows 1 to 3).

**Security & identity**
- At setup the deploying person chooses between a new Microsoft Entra agent identity (Microsoft's recommended option) and **Assign and use my identity**, which associates all agent activity with that person. An agent set up on an analyst's own identity is harder to account for when the analyst changes role; Microsoft recommends migrating such agents to an agent identity. See [/concepts/agent-identity/](/concepts/agent-identity/).
- The Microsoft Entra Compliance Administrator role maps to the Compliance Administrator role group, which carries the role. Members of an Entra role are managed in Microsoft Entra ID, not on the Purview role group page.

**Autonomy & actions**
- After setup the Triage Agent in DLP starts within 30 to 60 minutes and can run automatically on a schedule that organisations cannot configure. With remediation reminders (preview) turned on, it sends a Teams chat to the last person who modified a SharePoint or OneDrive file in an alert. These settings are under the agent's configuration (row 4).
- There can be only one instance of each agent in a tenant, so an analyst's deployment is the tenant's agent.

**Change & support**
- Analysts moved to custom role groups lose the ability to deploy agents unless the role is added to those groups, so expect requests from them. The roadmap item recommends updating RBAC documentation, internal processes and onboarding guides.

## Cost and licensing

**Licence.** The roadmap item names no licence for the role, which comes with the role groups listed above. The agents it lets people deploy are licensed separately: the [Triage Agent in DLP setup page](https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started) says that agent requires both the standard per seat licensing model and the pay-as-you-go billing model, and that the organisation must be licensed for Microsoft Data Loss Prevention.

**Meter.** The [Security Copilot agents in Microsoft Purview overview](https://learn.microsoft.com/purview/copilot-in-purview-agents-overview) says Purview agents run on Security Compute Units and that the organisation must have SCUs provisioned for them to run. The DLP triage page says the number of SCUs consumed depends on the number and type of alerts processed. Microsoft's [Security Copilot inclusion page](https://learn.microsoft.com/copilot/security/security-copilot-inclusion) lists agentic scenarios across Microsoft Purview among the core experiences included for Microsoft 365 E5 and E7 customers.

**Tracking.** SCU consumption for the Triage Agent in DLP is shown in the Purview portal under **Agents > Explore agents > View agent > Edit agent > Usage monitoring**.

**Indirect costs.** Admin time to review membership of nine role groups, build custom role groups and rewrite RBAC and onboarding documentation.

## Scope

- **Who gets the role:** members of the nine built-in role groups listed above, including anyone who holds the Microsoft Entra Compliance Administrator role through its mapping to the Compliance Administrator role group. Custom role groups do not get it unless an admin adds it.
- **Who manages role groups:** global administrators, or users with the Role Management role, which the permissions page says is assigned only to the Organization Management role group (the role reference also lists it in Purview Administrators).
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), web, as the roadmap record lists them.
- **Prerequisites for deploying the Triage Agent in DLP:** the tenant must be onboarded to Microsoft Security Copilot, with Microsoft 365 data sharing and the Microsoft Purview plug-in enabled in Security Copilot.
- **Status:** Launched (General Availability), target February CY2026.

## Governance guidance

### Before rollout
- List the members of the nine built-in role groups that carry Purview Agent Deployment, under Settings > Roles and scopes > Role groups in the Microsoft Purview portal (row 1).
- Decide who should deploy agents, and add them to the Purview Agent Management role group (row 3).
- Confirm whether the tenant is onboarded to Security Copilot and has SCUs provisioned, since the agents need both to run.

### At rollout
- Create a custom role group with the analyst roles people need but without Purview Agent Deployment (row 2), and add the analysts who should not deploy agents.
- Remove those analysts from every built-in role group that carries the role (row 1); a role group only stops granting access when it is the only means by which the member has it.
- Update RBAC documentation and onboarding guides to say which role groups can deploy agents, as the roadmap item recommends.

### After rollout
- Open Agents > Explore agents and check, for each deployed agent, its configuration (row 4) and whether its deployment configurations tab shows an agent identity or a user's identity.
- Search the audit log for UpdateRBACRoleGroupDefinition, GrantPermissionsAsync and DeletePermissionAsync to see role group changes (row 5).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Removing analysts from built-in role groups that carry Purview Agent Deployment</strong><br><small>User</small><br><small class="controls__note">Needs the Role Management role or global administrator. Run in Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Remove members <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/remove-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which roles a new custom role group holds, so analysts can work without Purview Agent Deployment</strong><br><small>Group</small><br><small class="controls__note">List the roles the analysts need and leave out Purview Agent Deployment. The Roles parameter applies in Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › Create role group › Name the role group › Add roles to the role group › Choose roles <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-RoleGroup -Name &quot;&lt;role-group-name&gt;&quot; -Roles &quot;&lt;role&gt;&quot;,&quot;&lt;role&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-rolegroup" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who is in the Purview Agent Management role group, which exists to enable, set up and manage Purview agents</strong><br><small>User</small><br><small class="controls__note">The role group holds Purview Agent Deployment and Purview Content Analyst.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Purview Agent Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Deployed Triage Agent in DLP: triggers, alert timeframe, remediation reminders and policy scope</strong><br><small>Agent</small><br><small class="controls__note">Microsoft says agent settings can only be edited from the Microsoft Purview portal. Deactivate and remove are on the same agent page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Agents › Explore agents › Go to agent › Edit agent › Agent configuration <a href="https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Audit trail of role group definition and membership changes</strong><br><small>Tenant</small><br><small class="controls__note">Operations: UpdateRBACRoleGroupDefinition, CreateRBACRoleGroupDefinition, GrantPermissionsAsync, DeletePermissionAsync.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog</code> <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles required.** The permissions page says viewing and changing role groups needs a global administrator or the Role Management role, which it says is assigned only to Organization Management; Microsoft's role reference also lists Role Management in the Purview Administrators role group.
- **Role groups add up.** Removing a member from a role group removes a feature only if that role group was the member's only means of access to it, so a custom role group without Purview Agent Deployment restricts an analyst only once they are out of every built-in group that carries it.
- **Adding the role to a custom group.** Where a custom role group should deploy agents, add Purview Agent Deployment through the [Update a custom Microsoft Purview role group](https://learn.microsoft.com/purview/purview-permissions) procedure (Edit roles of the role group > Choose roles).
- **Entra roles.** Holders of the Entra Compliance Administrator role reach the Compliance Administrator role group through the mapping; their membership is managed in Microsoft Entra ID.
- **PowerShell.** The role group cmdlets run in Security & Compliance PowerShell.
- **Agent settings.** Microsoft says agent settings can only be edited from the Microsoft Purview portal, even for an agent deployed from the Defender XDR portal.

## Open questions

- Can Purview Agent Deployment be removed from a built-in role group, or is a custom role group the only way to withhold it? Watch the Permissions in the Microsoft Purview portal page.
- Does the role gate deployment of the Insider Risk Management triage agent and the Posture agents in the same way as the DLP triage agent? Watch each agent's get-started page.
- Will Microsoft add the role to further built-in role groups as new Purview agents arrive, and will Message center announce it?
- Which audit record shows which user deployed an agent and which identity they chose? Watch the Audit log activities page.

<!-- rationale
risk: Medium. Members of nine built-in role groups can now deploy agents that read alert content and consume Security Compute Units; Purview role groups control it, but only once an admin reorganises membership.
cost: Variable. The role costs nothing itself, but the agents it lets people deploy run on Security Compute Units (SCUs), and consumption depends on the number and type of alerts processed.
impact: Medium. Data security and insider risk analysts and admins in the affected role groups gain a new ability; end users see nothing unless an agent's Teams reminders are turned on.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Autonomy & actions / behaviour: Turning on remediation reminders sends a Teams chat to the last modifier of a SharePoint or OneDrive file in an alert. | Found: This is applicable only for the alerts categorized as "Needs Attention". If your organization's settings for Microsoft Teams do not allow the deployment of new Microsoft Teams apps, the Remediation reminders will not be sent to users in your organization. | Fix: Replace the sentence with: 'With remediation reminders (preview) turned on, the DLP triage agent sends a Teams chat to the last modifier of a SharePoint or OneDrive file for alerts categorised as Needs Attention, provided the organisation's Teams settings allow deployment of the app.' Cite https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started. | Source: https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started
- [unsupported, blocker] rationale: cost / cost: The role costs nothing itself. | Found: Searched: Purview Agent Deployment role licensing price no additional cost; "Purview Agent Deployment" "cost" "license". Read scc-permissions, purview-permissions, DLP triage setup, Security Copilot inclusion and purview-billing-models; none states that the role itself is free. | Fix: Delete 'The role costs nothing itself, but' and start the cost rationale: 'Variable. The agents that this role lets people deploy run on Security Compute Units (SCUs), and consumption depends on the number and type of alerts processed.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing: Licence / licensing: The licensing model is mixed, with per-seat solution licensing and pay-as-you-go SCUs for agents. | Found: This agent requires both the standard per seat licensing model and the pay-as-you-go billing model. | Fix: Keep mixed, but qualify licensing.notes and the Licence paragraph with: 'The DLP triage setup page describes per-seat DLP licensing plus pay-as-you-go SCUs. The Security Copilot inclusion page also documents an included monthly SCU allocation for eligible Microsoft 365 E5 and E7 customers, so SCU use does not always mean a separate charge.' Both source pages are already cited. | Source: https://learn.microsoft.com/purview/copilot-in-purview-triage-dlp-agent-get-started
- [supported, minor] Governance controls: Adding the role to a custom group / admin-path: The linked custom-role-group update procedure uses Edit roles of the role group > Choose roles to add a role. | Found: On Edit roles of the role group, select Choose roles to add roles to update the roles assigned to the role group. | Fix: Expand the parenthetical route to 'Microsoft Purview portal > Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Name the role group > Edit roles of the role group > Choose roles', as given by the already-linked update procedure. | Source: https://learn.microsoft.com/purview/purview-permissions
- [supported, minor] Governance guidance: Before rollout / admin-path: Settings > Roles and scopes > Role groups is the starting page for inspecting affected role-group membership. | Found: Go to Settings > Roles and scopes to view and manage compliance and governance roles in your organization. Select Role groups. On Role groups for Microsoft Purview solutions, select a Microsoft Purview role group | Fix: Use the full row 1 route in this checklist item: 'Microsoft Purview portal > Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group'. Stop there when reviewing rather than removing members. | Source: https://learn.microsoft.com/purview/purview-permissions
- [unsupported, minor] rationale: impact / behaviour: End users see nothing unless an agent's Teams reminders are turned on. | Found: Searched: Purview Triage Agent DLP end users notifications reminders Needs Attention Teams app allowed. Read DLP triage setup and agents overview. These document reminders, not the exhaustive absence of other end-user effects across all Purview agents. | Fix: Delete '; end users see nothing unless an agent's Teams reminders are turned on'. Keep: 'Medium. Data security and insider risk analysts and admins in the affected role groups gain a new ability.'
- [contradicted, minor] Governance guidance: Before rollout and After rollout; controls / consistency: All controls the governance checklist tells readers to review are represented in the controls table. | Found: Confirm whether the tenant is onboarded to Security Copilot and has SCUs provisioned check ... whether its deployment configurations tab shows an agent identity or a user's identity. The table has membership, role selection, agent configuration and audit rows, but no onboarding/SCU or identity row. | Fix: The Before rollout onboarding/SCU check and After rollout identity-choice check have no corresponding control rows. Remove those checklist clauses; retain their already-documented facts in Scope and Risk assessment. Do not add control rows during correction.
-->
