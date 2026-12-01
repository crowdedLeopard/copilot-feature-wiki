---
kind: "concept"
title: "Intune role-based access control: which administrators can change what, on which users and devices?"
slug: "intune-rbac"
summary: "Intune RBAC is the permission model of the Intune admin center. Roles say what an administrator may do, scope groups say whose users and devices they may manage, and scope tags say which policies, apps and devices they can see."
created: "2026-12-01"
updated: "2026-12-01"
version: 1
tags: ["intune-rbac","intune","least-privilege","endpoint-security","endpoint-privilege-management","microsoft-graph","delegation"]
covers: ["scope-tags"]
sources:
  - title: "Role-based access control (RBAC) with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/overview"
    kind: "learn"
  - title: "Assign Microsoft Intune roles for role-based access control"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role"
    kind: "learn"
  - title: "Create a custom role in Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Use role-based access control (RBAC) and scope tags for distributed IT"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/scope-tags"
    kind: "learn"
  - title: "Use access policies to require multi admin approval"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/multi-admin-approval"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Unlicensed admins"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing/unlicensed-admins"
    kind: "learn"
  - title: "Use audit logs to track and monitor events in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/governance/monitor-audit-logs"
    kind: "learn"
  - title: "Create roleDefinition"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "docs"
  - title: "Create deviceAndAppManagementRoleAssignment"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0"
    kind: "docs"
  - title: "Create roleScopeTag"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-rolescopetag-create?view=graph-rest-beta"
    kind: "docs"
  - title: "Create operationApprovalPolicy"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-operationapprovalpolicy-create?view=graph-rest-beta"
    kind: "docs"
related: ["microsoft-intune-additional-granular-rbac-controls-to-manage-antivirus-firewall-bitlocker","microsoft-intune-windows-enrollment-attestation","microsoft-intune-intune-suite-endpoint-privilege-management-virtual-account-support","microsoft-intune-enrollment-time-grouping-for-ios-ipados-automated-device-enrollment","role-groups","security-roles"]
controls:
  - governs: "Which permissions a custom Intune role grants"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "Permissions are set in the rolePermissions property. Built-in roles cannot be edited."
  - governs: "Which administrators hold a role and which users or devices they manage"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > role > Assignments > + Assign > Basics > Admin Groups > Scope (Groups) > Scope (Tags)"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0"
    note: "Admin groups go in members, scope groups in resourceScopes. Least privileged built-in role: Intune Role Administrator."
  - governs: "Scope tags and the devices they are assigned to"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > Scope (Tags) > Create > Basics > Assignments"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/scope-tags"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/roleScopeTags"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-rolescopetag-create?view=graph-rest-beta"
    note: "Needs the Entra Intune Administrator role. Beta API."
  - governs: "Whether each role assignment's permissions stay within its own scope tags (Scoped permissions)"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > Settings > Scoped permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/scope-tags"
    api: null
    note: "Opt-in public preview; cannot be undone. Run the Permissions Assessment Report on the same page first."
  - governs: "Second-administrator approval for changes to roles (Multi Admin Approval)"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Multi Admin Approval > Access policies > Create"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/multi-admin-approval"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/operationApprovalPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-operationapprovalpolicy-create?view=graph-rest-beta"
    note: "Approver groups go in approverGroupIds and the protected area in policyType. Beta API."
  - governs: "Whether administrators need an Intune licence to use the admin center"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > Administrator Licensing > Allow access to unlicensed admins"
      docs: "https://learn.microsoft.com/intune/fundamentals/licensing"
    api: null
    note: "Only needed in tenants created before July 2021. Cannot be undone. Needs the Entra Intune Administrator role."
confidence: "high"
dependents: 8
changes:
  - date: "2026-12-01"
    note: "New page: how Intune roles, role assignments and scope tags work, the Scoped permissions preview, and where each control sits."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 98 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 98
  confirmed: 93
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "fbcc6fee7d43f3ce066fb6171a28bd46"
---

## What it is

Intune role-based access control (RBAC) decides what each Intune administrator may do and to which users and devices. Microsoft describes it as an extension of Microsoft Entra ID RBAC.

### The parts

| Part | What it decides |
| --- | --- |
| Role | Permissions: management categories such as Device configuration or Audit data, each with actions such as Read, Write, Update and Delete |
| Role assignment: Admin Groups | Which security groups of administrators receive the role |
| Role assignment: Scope (Groups) | Which groups of users and devices those administrators may manage |
| Scope tags | Which Intune objects (policies, apps, devices) those administrators can see |

Built-in roles, such as Help Desk Operator, Policy and Profile Manager, Endpoint Security Manager and Endpoint Privilege Manager, are the same in every tenant and their permissions cannot be edited. Custom roles can combine any Intune permission. Roles are assigned to groups, not to individual users.

Several Microsoft Entra roles also reach into Intune. Intune Administrator (shown as Intune Service Administrator in Microsoft Graph and PowerShell) and Global Administrator have read/write access to all Intune data; Security Administrator has read-only access with full permissions for the Endpoint security node. Intune RBAC does not apply to Entra roles, so an Intune Administrator has full access whatever scope tags they hold.

An object with no tag gets the **Default** scope tag, and an object an administrator creates inherits all of that administrator's scope tags.

## Why it matters

Most Intune changes arrive as new permissions or new objects inside this model: a new remote action, such as the attestation action in [Windows enrollment attestation](/features/microsoft-intune-windows-enrollment-attestation/), or a permission split such as the [granular endpoint security permissions](/features/microsoft-intune-additional-granular-rbac-controls-to-manage-antivirus-firewall-bitlocker/). Each one needs someone to decide which custom roles get it. Whoever holds the role and the scope decides who can wipe a device, elevate a file or change a compliance policy.

Permissions from several groups add up and there is no deny permission. By default, when one administrator holds assignments with different scope tags in the same permission category, Intune merges them, so a read-only assignment in one office can become full control there. Microsoft recommends day-to-day work under built-in or custom Intune roles rather than the privileged Entra roles.

## Cost and licensing

- **Administrators:** unlicensed admin access is on by default for tenants created after July 2021; older tenants need an Intune licence for each administrator unless **Allow access to unlicensed admins** is turned on. That setting cannot be undone.
- **Microsoft Graph:** the Intune RBAC APIs require an active Intune licence for the tenant.
- **Just-in-time access:** Privileged Identity Management (PIM) for the Intune Administrator role needs Microsoft Entra ID P2 or Microsoft Entra ID Governance.
- A separate charge or meter for roles, role assignments or scope tags is not documented.

## Risks and limits

- **No deny, and merging across assignments.** A user's permissions are the sum of every assignment; with different scope tags in one category the merge can grant more than intended until Scoped permissions is turned on.
- **Scoped permissions is a preview and one-way.** Microsoft states that enabling it cannot be undone; run the Permissions Assessment Report first.
- **No scope tag means every tag.** An assignment with no scope tag lets the administrator see all objects their permissions allow.
- **Entra roles bypass scope.** Intune Administrator and Global Administrator are not limited by scope tags or scope groups.
- **Nested groups.** With unlicensed admins, role assignments reach only direct members of the admin group; nested members without an Intune licence get no role. Intune supports up to 1,000 unlicensed admins per security group on the licensing page and 350 on the Unlicensed admins page.
- **All users and All devices are virtual groups.** They cannot parent Entra groups in Scope (Groups); add specific groups separately or scoped admins lose access to them.
- **Exclude groups.** An exclude group in a policy or app assignment must be inside, or listed as, a scope group of the admin's role assignment.
- **Objects without scope tags.** Corp device identifiers, Windows Autopilot devices, device compliance locations and Jamf devices do not support scope tags.
- **Limits and timing.** Up to 100 scope tags per role and per object. Automatic scope tag assignment overwrites manual tags. PIM for Groups elevation into an Intune role typically takes up to 15 minutes, against about 10 seconds for the Entra Intune Administrator role.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which permissions a custom Intune role grants</strong><br><small>Tenant</small><br><small class="controls__note">Permissions are set in the rolePermissions property. Built-in roles cannot be edited.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which administrators hold a role and which users or devices they manage</strong><br><small>Group</small><br><small class="controls__note">Admin groups go in members, scope groups in resourceScopes. Least privileged built-in role: Intune Role Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › role › Assignments › + Assign › Basics › Admin Groups › Scope (Groups) › Scope (Tags) <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Scope tags and the devices they are assigned to</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Entra Intune Administrator role. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › Scope (Tags) › Create › Basics › Assignments <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/scope-tags" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/roleScopeTags</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-rolescopetag-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether each role assignment's permissions stay within its own scope tags (Scoped permissions)</strong><br><small>Tenant</small><br><small class="controls__note">Opt-in public preview; cannot be undone. Run the Permissions Assessment Report on the same page first.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › Settings › Scoped permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/scope-tags" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Second-administrator approval for changes to roles (Multi Admin Approval)</strong><br><small>Tenant</small><br><small class="controls__note">Approver groups go in approverGroupIds and the protected area in policyType. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Multi Admin Approval › Access policies › Create <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/multi-admin-approval" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/operationApprovalPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-operationapprovalpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether administrators need an Intune licence to use the admin center</strong><br><small>Tenant</small><br><small class="controls__note">Only needed in tenants created before July 2021. Cannot be undone. Needs the Entra Intune Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › Administrator Licensing › Allow access to unlicensed admins <a href="https://learn.microsoft.com/intune/fundamentals/licensing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Roles needed.** Intune Role Administrator is the least privileged built-in role for managing roles and assignments; a custom role needs Roles (Assign, Create, Delete, Read, Update) and Organization (Read). Creating, updating or deleting scope tags needs the Entra Intune Administrator role. Turning on Scoped permissions needs a custom role with Organization Update, which no built-in Intune role includes, or Intune Administrator. Graph calls need DeviceManagementRBAC.ReadWrite.All.

**How they interact.** A role grants actions; the assignment's Scope (Groups) limits whose users and devices; scope tags limit which objects are visible. An administrator can assign only scope tags they hold and target only groups in their own Scope (Groups). Multi Admin Approval adds a second approver for role changes; app-only callers can be excluded from it, which bypasses the approval for that resource type.

**Watching it.** **Tenant administration > Roles > Monitor** offers My permissions, Roles by permission and Admin permissions. Role changes appear in **Tenant administration > Audit logs** under the Role category, readable with Audit data Read; Graph returns two years of audit events. Purview and Dataverse use separate permission models: [role groups](/concepts/role-groups/) and [security roles](/concepts/security-roles/).

## What to check

- List who holds Intune Administrator or Global Administrator and move routine work to Intune roles.
- Review each custom role's permissions after Intune adds new permissions.
- Check every role assignment's Scope (Groups) for All users or All devices.
- Find role assignments with no scope tag, which see every object.
- Run the Permissions Assessment Report before deciding on Scoped permissions.
- Decide whether role changes should need Multi Admin Approval, and review its app exclusions.
- Confirm nested admin groups in tenants using unlicensed admin access.

## Open questions

- Which is the current limit of unlicensed admins per security group: 1,000 or 350? Microsoft's two pages differ.
- The custom role page asks for the Entra Intune Service Administrator role to create or assign roles, while the assignment page names Intune Role Administrator. Which applies to custom role creation?
- When will Scoped permissions become the default, and is there a Graph API for the setting?

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api / command: POST /beta/deviceManagement/roleScopeTags governs both scope tags and the devices they are assigned to. | Found: Create a new roleScopeTag object. | displayName | String | The display or friendly name of the Role Scope Tag. | | description | String | Description of the Role Scope Tag. | | Fix: Narrow controls[2].governs to 'Scope tag definitions' in front matter and the rendered table, and append to its note: 'The API creates the tag only; it does not assign devices.' The cited create operation has no assignment property. Device assignments instead use the separate action documented at https://learn.microsoft.com/graph/api/intune-rbac-rolescopetag-assign?view=graph-rest-beta . | Source: https://learn.microsoft.com/graph/api/intune-rbac-rolescopetag-create?view=graph-rest-beta
- [contradicted, blocker] controls[3].api; Open questions: Graph API / absence: Microsoft has not documented an API for enabling Scoped permissions. | Found: This action will enable per permissions scope tag on the tenant. POST https://graph.microsoft.com/beta/deviceManagement/enableTenantPerPermissionsScopeTagSetting | Fix: Set controls[3].api to kind 'graph', call 'POST /beta/deviceManagement/enableTenantPerPermissionsScopeTagSetting', and docs 'https://learn.microsoft.com/graph/api/intune-deviceconfig-devicemanagement-enabletenantperpermissionsscopetagsetting?view=graph-rest-beta'. Update the rendered table. Append 'Beta API; requires DeviceManagementServiceConfig.ReadWrite.All.' to the note. Remove 'and is there a Graph API for the setting?' from Open questions. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfig-devicemanagement-enabletenantperpermissionsscopetagsetting?view=graph-rest-beta
- [contradicted, blocker] controls[5].api / absence: Microsoft has not documented an API for enabling unlicensed administrator access. | Found: Upon enabling, users assigned as administrators via Role Assignment Memberships will no longer require an assigned Intune license. POST https://graph.microsoft.com/beta/deviceManagement/enableUnlicensedAdminstrators | Fix: Set controls[5].api to kind 'graph', call 'POST /beta/deviceManagement/enableUnlicensedAdminstrators', and docs 'https://learn.microsoft.com/graph/api/intune-deviceconfig-devicemanagement-enableunlicensedadminstrators?view=graph-rest-beta'. Preserve Microsoft's spelling 'Adminstrators'. Update the rendered table and append 'Beta API; requires DeviceManagementServiceConfig.ReadWrite.All.' to the note. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfig-devicemanagement-enableunlicensedadminstrators?view=graph-rest-beta
- [contradicted, blocker] Governance controls: Roles needed / role: Graph calls need DeviceManagementRBAC.ReadWrite.All. | Found: One of the following permissions is required to call this API. Delegated (work or school account) | DeviceManagementRBAC.Read.All, DeviceManagementRBAC.ReadWrite.All Application | DeviceManagementRBAC.Read.All, DeviceManagementRBAC.ReadWrite.All | Fix: Replace the blanket sentence with 'Role-definition, role-assignment and scope-tag creation require DeviceManagementRBAC.ReadWrite.All; use each operation reference for other calls.' The approval-policy creation reference also accepts DeviceManagementRBAC.Read.All, while the two enable actions identified in this verdict require DeviceManagementServiceConfig.ReadWrite.All. | Source: https://learn.microsoft.com/graph/api/intune-rbac-operationapprovalpolicy-create?view=graph-rest-beta
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Default scope tag / behaviour: An object with no tag gets the Default scope tag. | Found: The default scope tag is automatically added to all untagged objects that support scope tags. | Fix: Replace with 'An untagged object that supports scope tags gets the Default scope tag.' The page already lists unsupported object types later; carry that qualification into this sentence. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/scope-tags
- [supported, minor] Why it matters: Windows enrollment attestation example / applicability: Windows enrollment attestation includes an RBAC-controlled device action. | Found: To use the Attest device action, you require a role based permission known as Remote tasks: Indicates mobile device management (MDM) attestation if device is capable for it. | Fix: Add the missing Microsoft sources used by the examples and cross-product comparison: https://learn.microsoft.com/intune/device-enrollment/windows/attestation ; https://learn.microsoft.com/intune/device-configuration/endpoint-security/manage-policies ; https://learn.microsoft.com/purview/purview-permissions ; https://learn.microsoft.com/power-platform/admin/security-roles-privileges . These support the attestation example, granular endpoint-security transition, Purview role groups and Dataverse security roles respectively. | Source: https://learn.microsoft.com/intune/device-enrollment/windows/attestation#attest-device-action
- [supported, minor] Cost and licensing: Administrators; controls[5].note / default: Unlicensed admin access is enabled by default for tenants created after July 2021. | Found: This access is enabled by default for tenants created after July 2021 and applies to all administrator roles, including Intune administrators and Microsoft Entra administrators. | Fix: Attribute the July rule explicitly to the licensing page and add: 'The RBAC overview instead describes unlicensed access by user-account creation after June 2021.' Both sources are already cited: https://learn.microsoft.com/intune/fundamentals/licensing and https://learn.microsoft.com/intune/fundamentals/role-based-access-control/overview . | Source: https://learn.microsoft.com/intune/fundamentals/licensing
- [supported, minor] controls[0].ui / admin-path: The custom-role permission path is Microsoft Intune admin center > Tenant administration > Roles > All roles > Create > Basics > Permissions. | Found: choose Tenant administration > Roles > All roles > Create. 2. On the Basics page, enter a name and description for the new role, then choose Next. 3. On the Permissions page, choose the permissions you want to use with this role. | Fix: The cited article supports the printed route, but https://learn.microsoft.com/intune/fundamentals/role-based-access-control/quickstart-custom-role#create-a-custom-role additionally says to select 'Intune role' from the Create drop-down. Add this documented alternate step to the row note and cite that page. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role
- [supported, minor] controls[4].ui / admin-path: Multi Admin Approval access-policy creation starts at Tenant administration > Multi Admin Approval > Access policies > Create in the Intune admin center. | Found: go to Tenant administration > Multi Admin Approval > Access policies > select Create. 2. On Basics, enter a Name, and optional Description. For Profile type, select from available options. | Fix: The path reaches the correct creation wizard but stops before its controls. Extend it to 'Tenant administration > Multi Admin Approval > Access policies > Create > Basics > Profile type (Role) > Approvers' in front matter and the rendered table; the cited article identifies the Role policy type and the Approvers page. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/multi-admin-approval
- [contradicted, minor] What to check: list Entra role holders / consistency: Every control reviewed in What to check has a controls-table row. | Found: What to check: 'List who holds Intune Administrator or Global Administrator'. The controls table covers Intune role definitions, assignments, scope tags, Scoped permissions, MAA and administrator licensing, but not Entra role membership. | Fix: The checklist step 'List who holds Intune Administrator or Global Administrator and move routine work to Intune roles' has no corresponding Entra role-membership control row. This is a checklist/table coverage finding only; do not add a new unverified row as part of this correction.
-->
