---
title: "Viva Glint: granular admin permissions and Service Admin assignment moves to the Microsoft 365 admin center"
slug: "microsoft-viva-viva-glint-new-permissions"
roadmapId: 547837
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Glint adds finer admin permissions, renames its top role to Viva Glint Service Admin and lets only the Microsoft 365 admin center assign it. Glint and tenant admins should check who holds the role and how it is granted."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with Viva Glint: the Viva Glint licensing page says a Viva Suite or Viva Glint subscription plan is required for using Viva Glint. Nothing specific to these permissions is priced."
audiences: ["m365-admin","service-owner","security"]
tags: ["viva-glint","least-privilege","m365-admin-center","glint-advanced-configuration","survey-results-access","delegation","auditing"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Viva: Viva Glint - New Permissions"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=547837"
    kind: "roadmap"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Set up Viva Glint User Roles"
    url: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    kind: "learn"
  - title: "Manage Viva Glint Advanced Configuration settings and tasks"
    url: "https://learn.microsoft.com/viva/glint/setup/understand-advanced-configuration"
    kind: "learn"
  - title: "Viva Glint Activity Audit Log"
    url: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Microsoft Entra built-in roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference"
    kind: "learn"
  - title: "Create unifiedRoleAssignment"
    url: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    kind: "learn"
  - title: "vivaGlintUserAuditRecord resource type"
    url: "https://learn.microsoft.com/graph/api/resources/security-vivaglintuserauditrecord?view=graph-rest-1.0"
    kind: "learn"
  - title: "List auditLogRecords"
    url: "https://learn.microsoft.com/graph/api/security-auditlogquery-list-records?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-glint-new-survey-owner-role-provides-access-to-survey-results","microsoft-viva-enhanced-ai-governance-for-glint-copilot","auditing"]
controls:
  - governs: "Who holds the Viva Glint Service Admin role"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Global Administrator or Viva Glint Tenant Administrator. Do not add support users here."
  - governs: "Who holds the Viva Glint Tenant Administrator role that can assign or remove Service Admins"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Roles > Role assignments > Viva Glint Tenant Administrator > Assigned > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    note: "The request body sets roleDefinitionId and principalId. Privileged Role Administrator is the least privileged role for the call. Use direct, not group, assignment with PIM."
  - governs: "Which admin permissions a Viva Glint user role grants, including Advanced Configuration and Manage Integrations"
    scope: "group"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Employees > User Roles > role > Permissions"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "Service Admins only. Permissions combine across every role a user holds. Roles cannot be deleted once created. Manage Integrations also requires Manage Surveys to access all functionality in the Viva Integrations area."
  - governs: "Whether an admin user has Advanced Configuration access on their profile"
    scope: "user"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Employees > People > user > Service Admin: Advanced Configuration Access > Advanced Configuration access"
      docs: "https://learn.microsoft.com/viva/glint/setup/understand-advanced-configuration"
    api: null
    note: "Viva Glint Admins can update their own access to Advanced Configuration."
  - governs: "Review of the in-app Viva Glint Activity Audit Log"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > Activity Audit Log"
      docs: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    api: null
    note: "Keeps a rolling year of activity. Support user activity is not shown. The API gap refers only to this in-app log, not the Microsoft 365 unified audit log."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-06T23:00:50"
changes:
  - date: "2026-12-06"
    note: "New briefing: Service Admin assignment now via the Microsoft 365 admin center, granular Glint permissions, and the controls and audit log that govern them."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: Manage Integrations needs Manage Surveys for full Viva Integrations access; the audit log row now covers only the in-app log; completed the Advanced Configuration access path; narrowed the risk and impact rationales."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 64
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fc8809005a4431a85104df24b148659c"
---

## What's changing

Viva Glint, Microsoft's employee survey platform, is splitting its administration into finer permissions and tightening who can create its most powerful administrators. The roadmap item states that new, more granular permissions cover four areas: Advanced Configuration, Nudges, General Settings and Viva Integrations. It also renames the highest privileged role to **Viva Glint Service Admin** and restricts the assignment of new Service Admins to the Microsoft 365 admin center.

Microsoft Learn now describes the role model this way. The [Service Admin assignment page](https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps) says the role was formerly known as "Company Admin" within the Viva Glint app, and that users can only be added to or removed from it by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator from the Microsoft 365 admin center. The [User Roles page](https://learn.microsoft.com/viva/glint/setup/set-up-user-roles) lists an **Advanced Configuration** permission and a **Manage Integrations** permission for the Viva Integrations area under a role's permissions, alongside a Notifications section. Manage Integrations also requires Manage Surveys to access all functionality in the Viva Integrations area. Learn does not name a separate permission label for General Settings at the time of writing (December 2026).

The roadmap item is marked Launched, with a target of February CY2026, as General Availability on the web, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether existing custom roles received any of the new permissions when the change arrived.

## Why it matters

Viva Glint Service Admins have access to all administrative functionality and all survey data in the app, so who holds the role is the main confidentiality decision in a Glint deployment. Moving assignment to the Microsoft 365 admin center puts it in the hands of Global Administrators and Viva Glint Tenant Administrators, where it can be governed alongside other admin roles. Any process in which Glint administrators promoted each other inside the app no longer works, and requests now need to go to whoever holds those Microsoft 365 roles.

A narrower role can grant Viva Integrations access instead of full Service Admin, but full integration functionality also requires Manage Surveys. That only helps if someone builds those narrower roles; the restriction on assigning Service Admins applies already.

## Risk assessment

**Data exposure**
- Service Admins see all survey data in the app. Keep the role small: Learn says at least one Service Admin is required and typically no more than 5 is recommended.
- Viva Glint combines permissions and data access across every role a user holds, so adding a new granular permission to a second role can widen what that user sees. Check effective access for users in more than one role.

**Security & identity**
- Service Admin assignment is now tied to the Microsoft 365 admin center, so the Viva Glint Tenant Administrator role becomes the gate. Treat it as a privileged role.
- Tenant Admins using a Privileged Identity Management (PIM) account must be directly assigned, not through a group, or they get access errors.

**Autonomy & actions**
- The roadmap describes administrative permissions and Service Admin assignment, rather than an autonomous capability. The **Advanced Configuration** permission, which Learn warns can cause permanent changes to the app, should go only to advanced users.

**Change & support**
- Support users must not be added to the Service Admin role from the Microsoft 365 admin center; Learn says they then cannot sign in to Viva Glint.
- User role definitions cannot be deleted once created, so name and scope any new granular roles before building them.

## Cost and licensing

The [Viva Glint licensing page](https://learn.microsoft.com/viva/glint/setup/glint-order-teams) says a Viva Suite or Viva Glint subscription plan is required for using Viva Glint, and that individual user licence assignment isn't required. These permissions are part of the app, and Microsoft publishes no separate price or meter for them.

The indirect cost is admin time: moving Service Admin requests to Microsoft 365 administrators, and designing and testing narrower user roles.

## Scope

- **Who configures it:** Microsoft 365 Global Administrators and Viva Glint Tenant Administrators assign Service Admins in the Microsoft 365 admin center. Service Admins create and edit user roles and their permissions inside Viva Glint.
- **Who is affected:** Viva Glint administrators and anyone granted admin permissions through a user role.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platform:** Web.
- **Prerequisites:** a Viva Glint tenant on a Viva Suite or Viva Glint subscription. Learn asks that Service Admins have First Name, Last Name, Employee ID and Email populated in Microsoft Entra before assignment.

## Governance guidance

### Before rollout
- List current Viva Glint Service Admins in the Microsoft 365 admin center and remove anyone who no longer needs all survey data.
- Decide who holds the Viva Glint Tenant Administrator role, since it now gates Service Admin assignment, and assign it directly rather than through a group where PIM is used.
- Tell Glint administrators that new Service Admins are requested through Microsoft 365 administrators, not added in the app.

### At rollout
- Open each custom user role's Permissions page in Viva Glint and record which roles now carry Advanced Configuration or Manage Integrations.
- Build narrower roles for people who need only one admin area, instead of granting Service Admin; a role with Manage Integrations also needs Manage Surveys for full Viva Integrations functionality.
- Check users who hold more than one role, because their permissions and data access are combined.

### After rollout
- Review the Viva Glint Activity Audit Log for Service Admin added, Service Admin removed and Access enabled events.
- Remove Advanced Configuration access from profiles that no longer need it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who holds the Viva Glint Service Admin role</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator or Viva Glint Tenant Administrator. Do not add support users here.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Viva Glint Tenant Administrator role that can assign or remove Service Admins</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets roleDefinitionId and principalId. Privileged Role Administrator is the least privileged role for the call. Use direct, not group, assignment with PIM.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Roles › Role assignments › Viva Glint Tenant Administrator › Assigned › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which admin permissions a Viva Glint user role grants, including Advanced Configuration and Manage Integrations</strong><br><small>Group</small><br><small class="controls__note">Service Admins only. Permissions combine across every role a user holds. Roles cannot be deleted once created. Manage Integrations also requires Manage Surveys to access all functionality in the Viva Integrations area.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Employees › User Roles › role › Permissions <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an admin user has Advanced Configuration access on their profile</strong><br><small>User</small><br><small class="controls__note">Viva Glint Admins can update their own access to Advanced Configuration.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Employees › People › user › Service Admin: Advanced Configuration Access › Advanced Configuration access <a href="https://learn.microsoft.com/viva/glint/setup/understand-advanced-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Review of the in-app Viva Glint Activity Audit Log</strong><br><small>Tenant</small><br><small class="controls__note">Keeps a rolling year of activity. Support user activity is not shown. The API gap refers only to this in-app log, not the Microsoft 365 unified audit log.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › Activity Audit Log <a href="https://learn.microsoft.com/viva/glint/setup/activity-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Two roles decide Service Admin membership: Microsoft 365 Global Administrator and Viva Glint Tenant Administrator. The Microsoft Entra role definition lists "Assign or remove Viva Glint service admins" among the Tenant Administrator's tasks, so assigning that Entra role is the scriptable route to delegating the decision. Assigning Service Admins themselves, and editing user role permissions inside Viva Glint, have no API on Microsoft Learn at the time of writing (December 2026).

Advanced Configuration is granted in two places: as a permission inside a user role, and as **Service Admin: Advanced Configuration Access** on an admin user's profile. Learn says the permission also needs Manage Surveys, Manage Users, View Attribute Data, Manage User File Uploads and Manage Service Configuration to reach all Advanced Configuration functions. Support user activity does not appear in the Activity Audit Log; Viva Glint events are also recorded in the Microsoft 365 unified audit log.

## Open questions

- Which permission label governs General Settings, and does Manage Service Configuration still grant it? Watch the [User Roles page](https://learn.microsoft.com/viva/glint/setup/set-up-user-roles).
- Did existing custom roles receive any of the new Advanced Configuration, Nudges, General Settings or Viva Integrations permissions automatically when the change arrived?
- Which permission controls Nudges setup, and is it the Notifications section shown on the User Roles page?
- Will Microsoft publish an API for assigning Viva Glint Service Admins or editing user role permissions?

<!-- rationale
risk: Low. The change narrows who can create Viva Glint Service Admins and splits admin powers into smaller permissions. The exposure left is the existing one: Service Admins see all survey data.
cost: Low. Viva Glint needs a Viva Suite or Viva Glint subscription, and nothing new is priced for this change; the cost is admin time to move role assignments and review custom roles.
impact: Low. The roadmap describes changes to administration permissions and Service Admin assignment; we expect administrators to be the main audience affected.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Viva Glint is Microsoft's employee survey platform. | Found: Microsoft Viva Glint is a people-driven platform that provides visibility into the health of your organization. Create a people-science based measurement strategy to assess employee engagement and translate insights into action. | Fix: Add https://learn.microsoft.com/viva/glint/introduction-viva-glint to sources to support the product description. | Source: https://learn.microsoft.com/viva/glint/introduction-viva-glint
- [supported, minor] controls[1].note; Governance controls table / role: Privileged Role Administrator is the least privileged role supported for the Graph role-assignment call. | Found: For delegated access using work or school accounts, the signed-in user must be assigned a supported Microsoft Entra role or a custom role ... Privileged Role Administrator is the least privileged role supported for this operation. | Fix: Replace the role sentence in controls[1].note and the rendered table with 'For delegated access using work or school accounts, Privileged Role Administrator is the least privileged supported role for the call.' The reference also supports application permissions. | Source: https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0
- [supported, minor] controls[3].ui; Governance controls table; Governance controls; Governance guidance / admin-path: Profile access is at Configuration > Employees > People > user > Service Admin: Advanced Configuration Access > Advanced Configuration access in the Viva Glint admin dashboard. | Found: On the user's detail page, in Service Admin: Advanced Configuration Access, select the pencil symbol to edit. ... In the dialog, turn on Advanced Configuration access and select Save. | Fix: Set controls[3].ui.path and the corresponding rendered path to 'Configuration > Employees > People > user > Service Admin: Advanced Configuration Access > pencil symbol > Advanced Configuration access'. The omitted edit icon is a minor omission. | Source: https://learn.microsoft.com/viva/glint/setup/understand-advanced-configuration
-->
