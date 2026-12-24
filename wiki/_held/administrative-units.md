---
kind: "concept"
title: "Administrative units: which users can a delegated administrator manage?"
slug: "administrative-units"
summary: "Administrative units are Microsoft Entra ID containers of users, groups or devices. Roles scoped to a unit, in Entra or in Purview role groups, let regional or departmental administrators manage only those members."
created: "2026-11-27"
updated: "2026-12-11"
version: 5
tags: ["administrative-units","entra-id","purview","role-groups","delegation","least-privilege","dlp","adaptive-scopes","microsoft-graph"]
covers: []
sources:
  - title: "Administrative units in Microsoft Entra ID"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/administrative-units"
    kind: "learn"
  - title: "Create or delete administrative units"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage"
    kind: "learn"
  - title: "Restricted management administrative units in Microsoft Entra ID"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-restricted-management"
    kind: "learn"
  - title: "Add users, groups, or devices to an administrative unit"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add"
    kind: "learn"
  - title: "Assign Microsoft Entra roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Administrative units in Microsoft Purview"
    url: "https://learn.microsoft.com/purview/purview-admin-units"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
related: ["role-groups","insider-risk-management","sensitivity-labels","auditing","microsoft-purview-data-loss-prevention-admin-units-support-for-copilot-and-cowork-dlp","microsoft-purview-compliance-portal-information-protection-admin-unit-scoping-in-content-e","microsoft-purview-communication-compliance-support-for-adaptive-policy-scopes"]
controls:
  - governs: "Creating an administrative unit"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Roles & admins > Admin units > Add"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage"
    api:
      kind: "graph"
      call: "POST /v1.0/directory/administrativeUnits"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage"
    note: "At least Privileged Role Administrator."
  - governs: "Whether a unit's members are protected from tenant-level administrators (restricted management)"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Roles & admins > Admin units > Add > Restricted management administrative unit"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage"
    api:
      kind: "graph"
      call: "POST /v1.0/directory/administrativeUnits"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage"
    note: "The request body sets isMemberManagementRestricted. Set at creation only; it can't be changed later. Maximum 100 per tenant."
  - governs: "Which users, groups and devices belong to a unit"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Roles & admins > Admin units > administrative unit > Users > Add member"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add"
    api:
      kind: "graph"
      call: "POST /v1.0/directory/administrativeUnits/{admin-unit-id}/members/$ref"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add"
    note: "Groups > Add and Devices > Add device for the other member types. The request body sets @odata.id to the user, group or device. Adding a group does not add its members."
  - governs: "Which Entra role an administrator holds over a unit's members"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Roles & admins > Admin units > administrative unit > Roles and administrators > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "The request body sets directoryScopeId to /administrativeUnits/<ID>. Only roles with permissions over unit objects are offered."
  - governs: "Which units a Purview role-group member is restricted to"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > member > Assign admin units"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api: null
    note: "Needs the Role management role. Members with no units stay unrestricted. An overlapping Entra role takes precedence."
  - governs: "Which units a DLP policy is scoped to"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Admin units"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DlpCompliancePolicy -Name <String> -PolicyRBACScopes <administrative-unit-ObjectID>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Path as documented for the Copilot, Copilot Chat and Cowork location, where unit support is in preview. Security & Compliance PowerShell."
  - governs: "Which SharePoint sites belong to a unit for Purview policies"
    scope: "site"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Administrative units > administrative unit > Edit"
      docs: "https://learn.microsoft.com/purview/purview-admin-units"
    api: null
    note: "A query on site URL, site name or RefinableString00-99. Needs the admin unit extension manager role. Auto-labelling and DLP policies only."
confidence: "high"
dependents: 18
changes:
  - date: "2026-11-27"
    note: "New concept page: how Microsoft Entra administrative units scope delegated roles, how Microsoft Purview reuses them, their licensing and the controls in each portal."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 82 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-27"
    note: "Corrected restricted management units: they block direct changes to members' Entra properties by unassigned administrators, while related Microsoft 365 operations, licence assignment and usage location updates stay allowed. Bulk adding narrowed to users; Graph request body noted."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 95 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-27"
    note: "Corrected Purview scoping: for overlapping capabilities, an Entra role takes precedence over a unit-scoped Purview role-group assignment and gives unscoped access. Summary reworded accordingly."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 111 statements confirmed"
  - date: "2026-12-11"
    note: "Re-checked against Microsoft Learn. Added which group types restricted management units accept, the 30-minute removal of protections on deletion, that Graph application permissions don't reach them, and that guests and service principals need tenant-wide read to use a unit-scoped role."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 124 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Removed the unsupported statement that administrative units have no meter; Microsoft's licensing pages list prerequisites but do not say whether a meter exists."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 120 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 115 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 120 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-24"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 120
  confirmed: 119
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "ebfb59c798d6d27c213f4ecaa9c741e5"
---

## What it is

An **administrative unit** is a Microsoft Entra ID container that can hold only users, groups or devices. A role assigned with the unit as its scope applies only to the unit's members, so a regional or departmental administrator can manage their part of the organisation without a tenant-wide role.

### How it works

- **The unit.** Created in the Microsoft Entra admin center, with PowerShell or with Microsoft Graph. A user can belong to several units. Units can't be nested.
- **Members.** Users, groups and devices can be added manually, users also in bulk, and users and devices by dynamic membership rules. Adding a group brings the group itself into the unit's scope, not the group's members.
- **Scoped role assignments.** A role such as Helpdesk Administrator or Groups Administrator assigned over a unit applies only when managing the unit's members, not the unit itself and not tenant-wide settings. Unit-scoped administrators can use the Microsoft 365 admin center for basic management of users in their units.
- **Restricted management units.** A variant in which only administrators explicitly assigned at the unit's scope can change members' Microsoft Entra properties. Operations on related objects in Microsoft 365 services are not affected, and assigning licences and updating usage location stay allowed. Global Administrators and Privileged Role Administrators can still manage the unit itself and assign themselves a role over it.

### In Microsoft Purview

Purview reuses the same Entra units. A role-group member who is assigned units becomes a *restricted administrator*: in the solutions that support units (data lifecycle management, DLP, Communication Compliance, Insider Risk Management, records management and sensitivity labelling), visibility and management permissions are restricted to members of their units. Members with no units are *unrestricted administrators*. Purview can also associate SharePoint sites with a unit by query, for auto-labelling and DLP policies. Role groups themselves are explained in [Purview role groups](/concepts/role-groups/).

## Why it matters

Administrative units are how an organisation divides administration by region, subsidiary or department. In Entra they narrow which users a Helpdesk or User Administrator can change. In Purview they decide which users a regional compliance team writes policies for and whose alerts and activity it sees. For DLP on Microsoft 365 Copilot, Copilot Chat and Cowork, scoping follows the user who submits the prompt, not the owner of the content ([example](/features/microsoft-purview-data-loss-prevention-admin-units-support-for-copilot-and-cowork-dlp/)).

The scope covers management, not sight of the directory: units don't prevent members or administrators from using their default user permissions to browse users, groups and resources outside the unit. An Entra role also overrides a unit: where a user holds both an Entra role and a unit-scoped Purview role-group assignment, the Entra role takes precedence and their effective permissions for overlapping capabilities are unscoped. The first assignment of units in Purview changes what people see at once: restricted administrators can't see or edit existing policies, or historical alerts and activity explorer data, which stay visible to unrestricted administrators.

## Cost and licensing

**Microsoft Entra ID.** Creating administrative units is available with Microsoft Entra ID Free. Each administrator assigned directory roles over a unit's scope needs a Microsoft Entra ID P1 licence, and each member a Free licence. Where a unit uses dynamic membership rules, each member needs P1. Restricted management units carry the same P1-per-administrator, Free-per-member requirement.

**Microsoft Purview.** Microsoft's page on administrative units in Purview lists Microsoft Entra ID P1 or P2 licensing as a prerequisite, together with one of: Microsoft 365 E5/A5/G5; Microsoft 365 E5/A5/G5/F5 Compliance or F5 Security & Compliance; Microsoft 365 E5/A5/G5/F5 Information Protection & Governance; or Microsoft 365 E5/A5/F5 Insider Risk Management. The `New-DlpCompliancePolicy` reference also states that administrative units are available only in Microsoft Entra ID P1 or P2. The Purview page does not say which users the Entra licence is counted for.

## Risks and limits

- **No nesting.** Units can't be nested, so a country-and-region structure needs separate flat units, each with its own role assignments.
- **Group membership does not flow.** An administrator scoped to a unit that contains a group can rename the group and change its membership, but can't reset passwords or edit properties of its members unless those users are added to the unit directly. Members of dynamic distribution groups don't automatically become unit members.
- **Dynamic units hold no groups.** Groups can't be added by rule, and a unit with dynamic membership rules can't contain groups; Purview's guidance is to create one unit for users and another for groups.
- **Insider Risk Management alerts for group-added users are hidden.** Restricted administrators can't access alerts for users who reach their unit through security or distribution groups; only unrestricted administrators see them.
- **Restricted management is fixed at creation.** The setting can't be changed afterwards, a tenant can have at most 100 such units, and they accept users, devices and security groups but not Microsoft 365, mail-enabled security or distribution groups. Their users and groups can't be managed with Microsoft Entra ID Governance features such as Privileged Identity Management, entitlement management, lifecycle workflows and access reviews. Microsoft Graph application permissions don't apply to their objects. Deleting one can take up to 30 minutes to remove all protections.
- **Guests and service principals need tenant-wide read.** They can't use a unit-scoped role without the Directory Readers role (or another role with read permissions) at tenant scope.
- **Defender XDR scopes only DLP.** Microsoft Defender XDR supports units only for DLP alerts, up to 100 units.
- **SharePoint site queries are slow and coarse.** A query can take up to five days to populate, and administrators who select a unit can't include or exclude individual sites.
- **Intune is outside it.** Managing devices in Intune is not supported with administrative units.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Creating an administrative unit</strong><br><small>Tenant</small><br><small class="controls__note">At least Privileged Role Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Roles &amp; admins › Admin units › Add <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/directory/administrativeUnits</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a unit's members are protected from tenant-level administrators (restricted management)</strong><br><small>Group</small><br><small class="controls__note">The request body sets isMemberManagementRestricted. Set at creation only; it can't be changed later. Maximum 100 per tenant.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Roles &amp; admins › Admin units › Add › Restricted management administrative unit <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/directory/administrativeUnits</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-manage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users, groups and devices belong to a unit</strong><br><small>Group</small><br><small class="controls__note">Groups &gt; Add and Devices &gt; Add device for the other member types. The request body sets @odata.id to the user, group or device. Adding a group does not add its members.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Roles &amp; admins › Admin units › administrative unit › Users › Add member <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/directory/administrativeUnits/{admin-unit-id}/members/$ref</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-add" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Entra role an administrator holds over a unit's members</strong><br><small>User</small><br><small class="controls__note">The request body sets directoryScopeId to /administrativeUnits/&lt;ID&gt;. Only roles with permissions over unit objects are offered.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Roles &amp; admins › Admin units › administrative unit › Roles and administrators › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which units a Purview role-group member is restricted to</strong><br><small>User</small><br><small class="controls__note">Needs the Role management role. Members with no units stay unrestricted. An overlapping Entra role takes precedence.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › member › Assign admin units <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which units a DLP policy is scoped to</strong><br><small class="controls__note">Path as documented for the Copilot, Copilot Chat and Cowork location, where unit support is in preview. Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Admin units <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpCompliancePolicy -Name &lt;String&gt; -PolicyRBACScopes &lt;administrative-unit-ObjectID&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites belong to a unit for Purview policies</strong><br><small>Site</small><br><small class="controls__note">A query on site URL, site name or RefinableString00-99. Needs the admin unit extension manager role. Auto-labelling and DLP policies only.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Administrative units › administrative unit › Edit <a href="https://learn.microsoft.com/purview/purview-admin-units" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Creating units, adding existing members and assigning unit-scoped roles in the Microsoft Entra admin center needs at least the Privileged Role Administrator role. Assigning units to Purview role-group members needs the *Role management* role, and associating SharePoint sites with a unit needs the *admin unit extension manager* role.

A unit decides whose data a role reaches, not what the role allows: administrators of unit-scoped Copilot DLP policies still need the DLP permissions required to create and manage policies. Restricted administrators must select one or more of their units when they create a policy; unrestricted administrators can keep the entire directory or select units. A unit-scoped Purview assignment does not restrict a user who also holds an Entra role with overlapping capabilities.

Creating restricted management units, changing their members and changing roles scoped over them are recorded in the Microsoft Entra audit logs. Purview applies unit scoping to audit log search access.

## What to check

- List your units under **Entra ID > Roles & admins > Admin units** and confirm which users are members directly rather than through a group.
- Review each unit's **Roles and administrators** to see who holds a scoped role.
- Check which Purview role-group members have **Assign admin units** set, and whether any of them also hold an Entra role that makes their access unscoped.
- Count Microsoft Entra ID P1 licences for administrators with unit-scoped directory roles and for members of dynamic-membership units.
- Decide whether a unit needs restricted management before creating it, because the setting can't be changed later.
- Check which DLP policies are scoped to units rather than the full directory, in the portal or through `PolicyRBACScopes`.

## Open questions

- Does a Purview restricted administrator who holds no Entra directory role over the unit need a Microsoft Entra ID P1 licence? The Entra page ties P1 to administrators with directory roles over the unit; the Purview page lists P1 or P2 without saying for whom.
- Will Microsoft document a PowerShell or Graph operation for assigning units to Purview role-group members, or for SharePoint site queries? Not yet documented at the time of writing (December 2026).
- When does administrative unit support for the Microsoft Copilot, Copilot Chat, and Copilot Cowork DLP location leave preview?

<!-- verifier-findings (2026-12-24, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What it is: How it works, Restricted management units / behaviour: Only administrators explicitly assigned at the restricted unit's scope can change members' Microsoft Entra properties. | Found: The cross-tenant synchronization service, `Microsoft.Azure.SyncFabric`, is exempt from restricted management administrative unit checks in app-only flows. Its authorized synchronization operations can include deleting protected users and removing users from protected security groups. | Fix: Replace the first sentence of the Restricted management units bullet with: 'For administrators, changing members’ Microsoft Entra properties requires an explicit role assignment at the restricted unit’s scope. The cross-tenant synchronization service, Microsoft.Azure.SyncFabric, is exempt in app-only flows and can perform authorized synchronization operations that delete protected users or change protected security-group membership, including removing users.' Cite https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-restricted-management#cross-tenant-synchronization. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-restricted-management
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What it is: In Microsoft Purview; Why it matters / applicability: Supporting Purview solutions restrict role-group members' visibility and management permissions to assigned unit members. | Found: Microsoft Purview solutions that support administrative units restrict visibility and management permissions to members of the assigned unit. | Fix: After the general Purview scoping description, add: 'In Insider Risk Management, administrative units do not scope Content explorer access, global settings or notice templates.' The task-by-role table at the already-cited https://learn.microsoft.com/purview/insider-risk-management-permissions#effect-of-admin-unit-scoping-on-insider-risk-management-roles marks those capabilities Unrestricted. | Source: https://learn.microsoft.com/purview/purview-admin-units
- [supported, minor] Risks and limits: Restricted management is fixed at creation / behaviour: Microsoft Graph application permissions do not apply to restricted-unit objects. | Found: Assigning [Microsoft Graph application permissions](/en-us/graph/permissions-reference) alone doesn't grant access to restricted objects. | Fix: Replace 'Microsoft Graph application permissions don’t apply to their objects' with 'Microsoft Graph application permissions alone do not grant access to restricted objects; an application needs a Microsoft Entra role assigned at the restricted unit’s scope, apart from the cross-tenant synchronization exception.' This preserves the distinction between Graph application permissions and an application's explicit scoped role assignment documented at https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-restricted-management#programmability. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-restricted-management
-->
