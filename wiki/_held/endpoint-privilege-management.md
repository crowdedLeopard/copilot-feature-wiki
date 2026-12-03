---
kind: "concept"
title: "Endpoint Privilege Management (EPM): which Windows files can standard users run as administrator?"
slug: "endpoint-privilege-management"
summary: "Endpoint Privilege Management is the Intune add-on that lets users run Windows as standard users and elevate approved files. Administrators use its policies to decide which files elevate, how, with whose approval, and what Intune is told about it."
created: "2026-12-03"
updated: "2026-12-03"
version: 1
tags: ["endpoint-privilege-management","intune","intune-suite","endpoint-security","least-privilege","intune-rbac"]
covers: []
sources:
  - title: "Use Endpoint Privilege Management with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/epm/overview"
    kind: "learn"
  - title: "Managing elevation settings with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    kind: "learn"
  - title: "Creating elevation rules with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    kind: "learn"
  - title: "Plan and Prepare for Endpoint Privilege Management Deployment"
    url: "https://learn.microsoft.com/intune/epm/deployment-planning"
    kind: "learn"
  - title: "Reports for Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/monitor-reports"
    kind: "learn"
  - title: "Support approved file elevations for Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/manage-support-approvals"
    kind: "learn"
  - title: "approve action"
    url: "https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta"
    kind: "learn"
  - title: "Create a custom role in Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Create roleDefinition"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Manage endpoint security in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-security/endpoint-security-policies"
    kind: "learn"
  - title: "Microsoft Intune planning guide"
    url: "https://learn.microsoft.com/intune/fundamentals/planning-guide"
    kind: "learn"
  - title: "Microsoft Intune advanced capabilities"
    url: "https://learn.microsoft.com/intune/fundamentals/advanced-capabilities"
    kind: "learn"
  - title: "Use Microsoft Intune Suite add-on capabilities"
    url: "https://learn.microsoft.com/intune/fundamentals/add-ons"
    kind: "learn"
  - title: "Create deviceManagementConfigurationPolicy"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    kind: "learn"
related: ["intune-suite","intune-rbac","microsoft-intune-intune-suite-support-approvals-can-now-be-requested-by-non-primary-users","microsoft-intune-intune-suite-endpoint-privilege-management-virtual-account-support","microsoft-intune-intune-suite-operational-dashboard-to-gain-insight-on-epm-status-and-elev"]
controls:
  - governs: "Default elevation response for files that match no elevation rule"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Configuration settings > Default elevation response"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "Device-scoped; Not Configured behaves as Deny all requests. Graph: technologies endpointPrivilegeManagement; the reference does not list this setting's ID."
  - governs: "Whether EPM is enabled on targeted devices"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Configuration settings > Endpoint Privilege Management"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "Enabled by default; components removed seven days after disabling. Graph: technologies endpointPrivilegeManagement; the reference does not list this setting's ID."
  - governs: "Which files elevate, and with which elevation type"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Configuration settings > Edit instance > Elevation type"
      docs: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "Defaults to User confirmed; up to 100 rules per policy. Graph: technologies endpointPrivilegeManagement; the reference does not list rule setting IDs."
  - governs: "Whether child processes of an elevated file also run elevated"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Configuration settings > Edit instance > Child process behavior"
      docs: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "Defaults to Require rule to elevate. Graph: technologies endpointPrivilegeManagement; the reference does not list rule setting IDs."
  - governs: "Approval of a pending support approved elevation request"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Elevation requests > request > Approve"
      docs: "https://learn.microsoft.com/intune/epm/manage-support-approvals"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/elevationRequests/{privilegeManagementElevationRequestId}/approve"
      docs: "https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta"
    note: "Needs Endpoint Privilege Management Elevation Requests rights. Request body sets reviewerJustification. Approval lasts 24 hours."
  - governs: "Which administrators can author EPM policies, view reports and handle elevation requests (custom role)"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "Permissions: Endpoint Privilege Management Policy Authoring and Endpoint Privilege Management Elevation Requests. Request body sets rolePermissions."
  - governs: "How much elevation data devices report to Intune"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Configuration settings > Reporting scope"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "Applies when Send elevation data for reporting is Yes (default); default scope reports all endpoint elevations. Graph: technologies endpointPrivilegeManagement."
confidence: "high"
dependents: 5
changes:
  - date: "2026-12-03"
    note: "New concept page explaining EPM's policy types, elevation types, default elevation response, licensing, roles and controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 102 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 102
  confirmed: 95
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "3f89aabd6b650032fa14eb6bfa75d538"
---

## What it is

Endpoint Privilege Management (EPM) is a Microsoft Intune capability for Windows that lets users work as standard users, without local administrator rights, and still run selected files with administrator privileges under rules the organisation sets. A file that EPM elevates gets full administrative capability on the device, so the rules decide what is effectively admin access.

### Three policy types

EPM is configured with policies under **Endpoint security** in the Microsoft Intune admin center, each assigned to groups of users or devices:

- **Windows elevation settings policy**: switches the EPM client on or off, sets the *default elevation response* for files that match no rule, and sets what devices report. These settings are device-scoped and apply to every user on the device, even when the policy is assigned to a user group. Assigning this policy installs the EPM client.
- **Windows elevation rules policy**: identifies files (by name, hash, certificate, path and other attributes) and gives each an elevation type and a child process behaviour. Rules assigned to a user follow that user to every device; rules assigned to a device apply to everyone on it. A device also needs an elevation settings policy that enables EPM for rules to take effect.
- **Elevation system settings policy**: lets standard users change selected Windows settings, at present network settings (IPv4, IPv6 and DNS).

### Elevation types

| Type | What happens |
|---|---|
| Automatic | Elevates silently, with no prompt |
| User confirmed (rule default) | User confirms; can also require Windows authentication, a business justification or both |
| Support approved | User submits a request; an admin approves it in Intune |
| Elevate as current user | Runs under the user's own account after Windows authentication |
| Deny | Blocks elevation of the file |

Except for *Elevate as current user*, EPM elevates through a virtual account isolated from the user's account, and neither account is added to the local Administrators group. Users trigger elevation from the **Run with elevated access** right-click menu. EPM handles `.exe`, `.msi` and `.ps1` files.

## Why it matters

EPM is how an Intune tenant removes standing local admin rights without stopping installs, driver updates and diagnostics. The decisive setting is the default elevation response: left at *Not Configured*, the client denies every request for a file with no rule, while *Require user confirmation* lets users elevate any file. Microsoft recommends *Require support approval* or *Deny all requests*.

EPM also gives visibility. With the reporting defaults (*Send elevation data for reporting* set to **Yes**, scope *Diagnostic data and all endpoint elevations*), devices report unmanaged elevations too, such as *Run as administrator* by users who still hold admin rights, which shows who is ready to lose them. See [the operational dashboard briefing](/features/microsoft-intune-intune-suite-operational-dashboard-to-gain-insight-on-epm-status-and-elev/) for where that view is going.

## Cost and licensing

EPM needs a subscription in addition to Microsoft Intune Plan 1 or Plan 2. Microsoft Learn says it can be licensed as a standalone add-on or as part of the Microsoft Intune Suite, and the Intune planning guide says that starting July 2026 Microsoft 365 E5 and E7 include it. Prices are on Microsoft's Intune plans and pricing page; see [Microsoft Intune Suite](/concepts/intune-suite/) for the licence itself. Advanced capabilities can be trialled for 90 days, for up to 250 users per tenant, from **Tenant administration > Intune add-ons**.

**Analyze with Copilot** on an elevation request needs a Microsoft Security Copilot licence as well; see [Security Compute Units](/concepts/security-compute-units/).

## Risks and limits

- **User confirmation as the default**: *Require user confirmation* applies to every file without a rule, so any file can be elevated after a click.
- **Weak rules**: a rule on file name and certificate alone can be matched by a renamed file signed by the same publisher. Microsoft recommends file hashes and a *File path* in a location standard users cannot modify; files on network shares are not supported.
- **Child processes**: *Allow child processes to run elevated* skips rule evaluation for children, deny rules included, so a shell launched from an elevated app runs as admin.
- **Elevate as current user**: the process inherits the user's full context, a broader attack surface than the virtual account.
- **Conflicting settings policies**: the client reverts to default behaviour until the conflict is resolved, and a conflict on enabling EPM leaves EPM enabled.
- **Approvals cannot be cut short**: an approved request lets the user elevate that file for 24 hours, with no custom period or cancellation. Intune does not notify admins of new requests, nor users of denials.
- **Existing admins are not constrained**: *Deny all requests* does not stop users with administrative permissions using *Run as administrator* on unmanaged files.
- **Limits**: 100 rules per elevation rules policy in the admin centre; report data kept for 30 days, processed every 24 hours. Devices must run a supported 64-bit Windows 10 or 11 build, or be Windows 365 or single-session Azure Virtual Desktop, and be Microsoft Entra joined or hybrid joined and Intune enrolled or co-managed.
- **Disabling is delayed**: disabling EPM deactivates the client at the next sync, but components are removed after seven days.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Default elevation response for files that match no elevation rule</strong><br><small>Group</small><br><small class="controls__note">Device-scoped; Not Configured behaves as Deny all requests. Graph: technologies endpointPrivilegeManagement; the reference does not list this setting's ID.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Configuration settings › Default elevation response <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether EPM is enabled on targeted devices</strong><br><small>Group</small><br><small class="controls__note">Enabled by default; components removed seven days after disabling. Graph: technologies endpointPrivilegeManagement; the reference does not list this setting's ID.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Configuration settings › Endpoint Privilege Management <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which files elevate, and with which elevation type</strong><br><small>Group</small><br><small class="controls__note">Defaults to User confirmed; up to 100 rules per policy. Graph: technologies endpointPrivilegeManagement; the reference does not list rule setting IDs.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation rules policy › Configuration settings › Edit instance › Elevation type <a href="https://learn.microsoft.com/intune/epm/create-elevation-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether child processes of an elevated file also run elevated</strong><br><small>Group</small><br><small class="controls__note">Defaults to Require rule to elevate. Graph: technologies endpointPrivilegeManagement; the reference does not list rule setting IDs.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation rules policy › Configuration settings › Edit instance › Child process behavior <a href="https://learn.microsoft.com/intune/epm/create-elevation-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Approval of a pending support approved elevation request</strong><br><small>User</small><br><small class="controls__note">Needs Endpoint Privilege Management Elevation Requests rights. Request body sets reviewerJustification. Approval lasts 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Elevation requests › request › Approve <a href="https://learn.microsoft.com/intune/epm/manage-support-approvals" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/elevationRequests/{privilegeManagementElevationRequestId}/approve</code> <a href="https://learn.microsoft.com/graph/api/intune-epmgraphapiservice-privilegemanagementelevationrequest-approve?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which administrators can author EPM policies, view reports and handle elevation requests (custom role)</strong><br><small>Tenant</small><br><small class="controls__note">Permissions: Endpoint Privilege Management Policy Authoring and Endpoint Privilege Management Elevation Requests. Request body sets rolePermissions.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How much elevation data devices report to Intune</strong><br><small>Group</small><br><small class="controls__note">Applies when Send elevation data for reporting is Yes (default); default scope reports all endpoint elevations. Graph: technologies endpointPrivilegeManagement.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Configuration settings › Reporting scope <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Working with EPM policies and reports needs the **Endpoint Privilege Management Policy Authoring** permission; approving requests needs **Endpoint Privilege Management Elevation Requests**, and admins see only requests within their scope. Built-in roles: **Endpoint Privilege Manager** and **Endpoint Security Manager** hold all rights of both; **Endpoint Privilege Reader** and **Read Only Operator** can view reports, policies and requests. See [Intune role-based access control](/concepts/intune-rbac/).

Rules beat the default response: the default applies only when no rule matches and the user chose **Run with elevated access**. Where rules overlap, *Deny* always wins, user-assigned rules beat device-assigned ones, and a hashed rule is the most specific. EPM policy changes and request decisions appear in **Tenant administration > Audit logs**; elevations appear under **Endpoint security > Endpoint Privilege Management > Reports**. In Microsoft Graph, configuration policies list endpointPrivilegeManagement among their technologies, but the reference does not give the setting identifiers for each EPM setting.

## What to check

- Confirm the tenant's EPM licence shows as **Active** under **Tenant administration > Intune add-ons**.
- Review the **Default elevation response** in every Windows elevation settings policy, and replace *Require user confirmation* unless you need it.
- Look for conflicting elevation settings policies on the same devices.
- Audit rules set to *Automatic*, *Elevate as current user* or *Allow child processes to run elevated*, and add a hash or protected *File path* where missing.
- Check who holds Endpoint Privilege Manager, Endpoint Security Manager or a custom role with **Modify elevation requests**.
- Assign someone to check the **Elevation requests** tab, since Intune sends no alert.
- Set **Reporting scope** to match what you need to see, and export report data you need beyond 30 days.

## Open questions

- Which sovereign clouds support EPM? The EPM planning page lists GCC High and DoD, while the Intune add-ons page says add-ons are not supported in sovereign clouds.
- Which Graph setting definition identifiers set the default elevation response, reporting scope and rule properties?
- Can an approved support request be revoked before 24 hours? The custom role permission mentions revoking, while the support approvals page says cancellation is not supported.

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risks and limits: User confirmation as the default / behaviour: With Require user confirmation as the default, any unmatched file can be elevated after a click. | Found: Multiple validation options can be selected to satisfy the needs of the organization. If no options are selected, then the user is only required to select continue to complete the elevation. | Fix: Replace the bullet's explanation with 'Require user confirmation applies to every file without a rule. If no validation options are selected, the user need only select Continue; administrators can additionally require Windows authentication, a business justification, or both.' | Source: https://learn.microsoft.com/intune/epm/manage-elevation-settings
- [contradicted, blocker] controls[0].api / command: POST /beta/deviceManagement/configurationPolicies sets the default elevation response. | Found: Create a new deviceManagementConfigurationPolicy object. | Fix: Set controls[0].api to null and update its rendered cell. The cited operation creates the policy container; its request-body reference does not document the default elevation response. Keep the note narrowly stating that this reference does not list the EPM setting identifier, not that Graph has no settings API. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] controls[1].api / command: POST /beta/deviceManagement/configurationPolicies enables or disables EPM on targeted devices. | Found: Create a new deviceManagementConfigurationPolicy object. | Fix: Set controls[1].api to null and update its rendered cell. The cited request body documents technologies, not the EPM client Enabled/Disabled setting; endpointPrivilegeManagement selects a policy technology, not that setting. Retain the narrower note about the missing setting identifier. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] controls[2].api / command: POST /beta/deviceManagement/configurationPolicies configures file detection and elevation type. | Found: Create a new deviceManagementConfigurationPolicy object. | Fix: Set controls[2].api to null and update its rendered cell. The cited operation creates a policy and documents neither the file-detection setting nor the elevation-type property or identifier. Retain only the narrower note about missing rule setting identifiers. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] controls[3].api / command: POST /beta/deviceManagement/configurationPolicies sets child process elevation behavior. | Found: Create a new deviceManagementConfigurationPolicy object. | Fix: Set controls[3].api to null and update its rendered cell. The cited operation creates the policy container, with no documented request-body property for child process behavior. Retain only the narrower note about missing rule setting identifiers. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] controls[6].api / command: POST /beta/deviceManagement/configurationPolicies configures EPM reporting scope. | Found: Create a new deviceManagementConfigurationPolicy object. | Fix: Set controls[6].api to null and update its rendered cell. The cited operation creates a policy, but its request-body reference does not document a reporting-scope setting. Keep the technology fact separate from any assertion that it sets reporting scope. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Elevation system settings policy / behaviour: Elevation system settings policies let standard users change IPv4, IPv6 and DNS settings. | Found: This policy type supports network settings, which include IPv4, IPv6, and DNS server configuration. | Fix: Add the qualification 'Microsoft notes that EPM System settings (Network settings) is rolling out gradually and may not yet be available in your tenant.' Add https://learn.microsoft.com/intune/epm/manage-system-settings to sources; that page states this qualification. | Source: https://learn.microsoft.com/intune/epm/overview
- [supported, minor] Cost and licensing: Tenant administration > Intune add-ons / admin-path: Advanced capability trials start from Tenant administration > Intune add-ons. | Found: Go to Tenant administration > Intune add-ons. | Fix: Complete the route: 'Tenant administration > Intune add-ons > All add-ons > capability > View details > Go to Microsoft 365 admin center > Start free trial'. | Source: https://learn.microsoft.com/intune/fundamentals/advanced-capabilities
- [supported, minor] Risks and limits: Limits / availability: EPM supports specified Windows 10 and Windows 11 builds. | Found: Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality won't be guaranteed and can vary. | Fix: Replace 'a supported 64-bit Windows 10 or 11 build' with 'a listed 64-bit Windows build; Windows 10 is allowed in Intune, but functionality is not guaranteed'. Keep the existing deployment-planning citation. | Source: https://learn.microsoft.com/intune/epm/deployment-planning
- [supported, minor] controls[2].ui / admin-path: The printed rules-policy creation path reaches Edit instance > Elevation type. | Found: To configure a rule, select Edit instance to open its Rule properties page, and then configure the following: | Fix: Include the omitted page heading: 'Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Configuration settings > Edit instance > Rule properties > Elevation type'. | Source: https://learn.microsoft.com/intune/epm/create-elevation-rules
- [supported, minor] controls[3].ui / admin-path: The printed rules-policy creation path reaches Edit instance > Child process behavior. | Found: Child process behavior: By default, this option is set to Require rule to elevate | Fix: Include the omitted page heading: 'Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Configuration settings > Edit instance > Rule properties > Child process behavior'. | Source: https://learn.microsoft.com/intune/epm/create-elevation-rules
- [contradicted, minor] What to check: licence status; Governance controls / consistency: The licence-status control named by What to check has no corresponding controls-table row. | Found: Confirm the tenant's EPM licence shows as **Active** under **Tenant administration > Intune add-ons**. | Fix: Remove the licence-status checklist bullet; it has no corresponding table row, and the cost section already points readers to Intune add-ons.
-->
