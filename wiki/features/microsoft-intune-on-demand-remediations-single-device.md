---
title: "Microsoft Intune: run a remediation script on demand on a single Windows device"
slug: "microsoft-intune-on-demand-remediations-single-device"
roadmapId: 124890
topic: "governance"
products: ["Microsoft Intune"]
summary: "Intune admins with the Run Remediation permission can push a Remediations script package to one Windows device straight away, without assigning it. Check who holds the permission and which packages scope tags let them see."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Desktop"]
targetDate: "December CY2025"
previewDate: "June CY2023"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included with the licences Remediations requires of device users: Windows Enterprise E3 or E5 (in Microsoft 365 F3, E3, E5), Windows Education A3 or A5 (in Microsoft 365 A3, A5), or Windows VDA per user. No separate licence for the on-demand action is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["intune","remediations","intune-rbac","scope-tags","powershell","microsoft-graph","auditing","gcc","gcc-high"]
sources:
  - title: "Remediations"
    url: "https://learn.microsoft.com/intune/device-management/tools/deploy-remediations"
    kind: "learn"
  - title: "Device action: run remediation (preview)"
    url: "https://learn.microsoft.com/intune/device-management/actions/run-remediation"
    kind: "learn"
  - title: "Built-in role permissions for Microsoft Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/ref-built-in-roles"
    kind: "learn"
  - title: "Enable Windows diagnostic data and license verification"
    url: "https://learn.microsoft.com/intune/privacy/enable-windows-diagnostic-data"
    kind: "learn"
  - title: "Send Intune log data to Azure Storage, Event Hubs, or Log Analytics"
    url: "https://learn.microsoft.com/intune/governance/integrate-azure-monitor"
    kind: "learn"
  - title: "Microsoft Intune: On demand remediations - single device"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=124890"
    kind: "roadmap"
  - title: "Which administrators may run a remediation on demand (Run Remediation permission) (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Which administrators may run a remediation on demand (Run Remediation permission) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which script packages a role holder can see and run on demand (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-devices-devicehealthscript-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Sending a script package to one Windows device on demand (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-devices-manageddevice-initiateondemandproactiveremediation?view=graph-rest-beta"
    kind: "learn"
  - title: "Record of remote actions taken against devices (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/governance/monitor-audit-logs"
    kind: "learn"
  - title: "Record of remote actions taken against devices (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-auditing-auditevent-list?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-intune-additional-granular-rbac-controls-to-manage-antivirus-firewall-bitlocker","auditing"]
controls:
  - governs: "Which administrators may run a remediation on demand (Run Remediation permission)"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "The permission is Remote tasks/Run Remediation; the request body sets rolePermissions. Built-in Help Desk Operator and School Administrator roles already include it."
  - governs: "Which script packages a role holder can see and run on demand"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Scripts and remediations > script package > Properties > Edit > Select scope tags"
      docs: "https://learn.microsoft.com/intune/device-management/tools/deploy-remediations"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/deviceHealthScripts/{deviceHealthScriptId}"
      docs: "https://learn.microsoft.com/graph/api/intune-devices-devicehealthscript-update?view=graph-rest-beta"
    note: "The request body sets roleScopeTagIds. Scope tags limit which packages a user can see."
  - governs: "Sending a script package to one Windows device on demand"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > All devices > device > Run remediation"
      docs: "https://learn.microsoft.com/intune/device-management/actions/run-remediation"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/managedDevices/{managedDeviceId}/initiateOnDemandProactiveRemediation"
      docs: "https://learn.microsoft.com/graph/api/intune-devices-manageddevice-initiateondemandproactiveremediation?view=graph-rest-beta"
    note: "Preview. The request body sets scriptPolicyId. Graph permission: DeviceManagementManagedDevices.PrivilegedOperations.All."
  - governs: "Record of remote actions taken against devices"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Audit logs"
      docs: "https://learn.microsoft.com/intune/governance/monitor-audit-logs"
    api:
      kind: "graph"
      call: "GET /v1.0/deviceManagement/auditEvents"
      docs: "https://learn.microsoft.com/graph/api/intune-auditing-auditevent-list?view=graph-rest-1.0"
    note: "Read-only record. Needs the Intune Administrator Entra role or an Intune role with Audit data - Read."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2025-06-11T23:00:02"
changes:
  - date: "2026-12-01"
    note: "New briefing: on-demand Remediations for a single Windows device, with the Run Remediation permission, scope tags, Graph action and audit log controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 67 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 69 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 77 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 74
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "02942e30aa9073b630cb81538ef7cfaa"
---

## What's changing

Intune administrators can run a Remediations script package on one Windows device on demand, instead of waiting for an assigned schedule. Remediations are script packages, each made of a detection script, a remediation script and metadata, that detect and fix common support issues on a user's device.

Microsoft Learn documents the action as **Run remediation (preview)**. The admin picks a device, opens the action, chooses a script package from a list and selects **Run remediation**; **View details** shows the package's detection and remediation script contents before it is sent. The package does not need to be assigned to the user or device. Learn gives two routes to the action: the Remediations page goes through **Devices > By platform > Windows** and the device's **...** menu, and the device action page goes through **Devices > All devices** and the row of action icons at the top of the device overview.

The device must be online and able to reach Intune and Windows Push Notification Service (WNS) when the action is sent, or it does not receive it. Only one **Run remediation** action can be issued at a time for the same device, and several sent in a short period can overwrite each other. Results appear on the device under **Monitor > Remediations**.

The roadmap item is **In development**, with a preview date of June CY2023 and a general availability target of December CY2025, which has passed. Microsoft Learn still labels the action as preview at the time of writing (December 2026). Microsoft has not stated whether the action appears automatically for role holders when it reaches general availability.

## Why it matters

This turns Remediations from a scheduled, assigned deployment into something a help desk operator can fire at one machine during a support call. That shortens fixes, but it also means a script runs on a device without the change review that an assignment to a group usually gets. Who can do it is decided by the **Remote tasks/Run Remediation** permission, which Microsoft's built-in role reference lists in the Help Desk Operator and School Administrator roles, and which packages they can pick is decided by scope tags.

Microsoft has not stated what happens on arrival, and no source says existing behaviour on devices changes; Learn describes the feature as a device action that an admin sends to one device. The decision for service owners is whether the help desk roles in the tenant should hold the permission, and whether every script package visible to them is safe to run on any device in their scope.

## Risk assessment

**Data exposure**
- A script package can read anything its script is written to read on the device; Microsoft's script requirements tell admins not to put passwords or personal data in scripts and not to use scripts to collect personal data. Review packages visible to help desk roles with that in mind.

**Security & identity**
- The **Remote tasks/Run Remediation** permission is in the built-in Help Desk Operator and School Administrator roles, so everyone assigned those roles can run any package they can see. Use a custom role without the permission where that is too broad (Tenant administration > Roles).
- The Graph action requires the `DeviceManagementManagedDevices.PrivilegedOperations.All` permission, delegated or application. Any app registration granted it can trigger on-demand remediations; review consents for that permission.

**Autonomy & actions**
- The action runs a script that was not assigned to the device, as soon as the device receives it. Scope tags on script packages limit which packages a user can see, and are the documented control over what can be sent.

**Change & support**
- Two documented routes to the action, and the preview label, mean help desk instructions may need updating when it reaches general availability. Overlapping actions on one device can overwrite each other, so tell operators to wait for a result before sending another.

## Cost and licensing

The Remediations page on Microsoft Learn states that Remediations require users of the devices to have Windows Enterprise E3 or E5 (included in Microsoft 365 F3, E3 or E5), Windows Education A3 or A5 (included in Microsoft 365 A3 or A5), or Windows Virtual Desktop Access (VDA) per user. Running a package on demand is a section of that page and uses the same packages, so the same requirement applies.

The Remediations page lists no licence or charge for the on-demand action beyond that requirement, and no meter is documented for it at the time of writing (December 2026). The Graph API for Intune requires an active Intune licence for the tenant. Indirect costs are admin time to design roles and scope tags, and to review script packages before help desk staff can see them.

## Scope

- **Devices**: Windows only. Devices must be Microsoft Entra joined or Microsoft Entra hybrid joined, and either MDM enrolled in Intune running Windows Enterprise, Professional or Education edition, or co-managed. The Intune Management Extension must be installed; Intune installs it when a Win32 app, PowerShell script or Remediation is assigned to the user or device.
- **Prerequisite**: Remediations must already be configured. Intune lists Remediations among the features that need the tenant to attest that it owns eligible Windows licences (Tenant administration > Connectors and tokens > Windows data, **I confirm that my tenant owns one of these licenses**, which is Off by default), and an Intune Service Administrator must confirm the licensing requirements before Remediations are used for the first time.
- **Roles**: an Intune admin, or a role with **Run remediation** under **Remote tasks**; during the public preview the user also needs **Organization: Read**. The device action page lists Help Desk Operator, School Administrator, or a custom role with **Remote tasks/Run Remediation** plus permissions that give access to managed devices.
- **Clouds**: the roadmap item lists Worldwide (Standard Multi-Tenant), GCC and GCC High.
- **Platform**: the roadmap item lists Desktop. It covers a single device; the roadmap item does not describe running on several devices at once.

## Governance guidance

### Before rollout
- Review which Intune roles hold **Remote tasks/Run Remediation**, including the built-in Help Desk Operator and School Administrator roles, and who is assigned to them.
- Create a custom role without the permission for help desk staff who should not run scripts, starting from Tenant administration > Roles > All roles > Create.
- Apply scope tags to each script package so that help desk roles see only packages that are safe to run on any device in their scope.
- Read the detection and remediation scripts of every package those roles can see, checking for collection of personal data, which Microsoft's script requirements rule out.

### At rollout
- Tell help desk operators that the device must be online and reachable through WNS, and to send one **Run remediation** action at a time per device.
- Document which of the two admin centre routes your support runbooks use, since Learn describes both.
- Check app registrations granted `DeviceManagementManagedDevices.PrivilegedOperations.All`, since that permission lets them call the on-demand Graph action.

### After rollout
- Review Intune audit logs (Tenant administration > Audit logs, Category: Device) for remote actions against devices, and route them to Log Analytics if your security team reviews them there.
- Check the device's **Monitor > Remediations** view after each on-demand run to confirm the outcome.
- Revisit role permissions when Learn removes the preview label, in case the **Organization: Read** requirement changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which administrators may run a remediation on demand (Run Remediation permission)</strong><br><small>User</small><br><small class="controls__note">The permission is Remote tasks/Run Remediation; the request body sets rolePermissions. Built-in Help Desk Operator and School Administrator roles already include it.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which script packages a role holder can see and run on demand</strong><br><small class="controls__note">The request body sets roleScopeTagIds. Scope tags limit which packages a user can see.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Scripts and remediations › script package › Properties › Edit › Select scope tags <a href="https://learn.microsoft.com/intune/device-management/tools/deploy-remediations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/deviceHealthScripts/{deviceHealthScriptId}</code> <a href="https://learn.microsoft.com/graph/api/intune-devices-devicehealthscript-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Sending a script package to one Windows device on demand</strong><br><small class="controls__note">Preview. The request body sets scriptPolicyId. Graph permission: DeviceManagementManagedDevices.PrivilegedOperations.All.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › All devices › device › Run remediation <a href="https://learn.microsoft.com/intune/device-management/actions/run-remediation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/managedDevices/{managedDeviceId}/initiateOnDemandProactiveRemediation</code> <a href="https://learn.microsoft.com/graph/api/intune-devices-manageddevice-initiateondemandproactiveremediation?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Record of remote actions taken against devices</strong><br><small>Tenant</small><br><small class="controls__note">Read-only record. Needs the Intune Administrator Entra role or an Intune role with Audit data - Read.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Audit logs <a href="https://learn.microsoft.com/intune/governance/monitor-audit-logs" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /v1.0/deviceManagement/auditEvents</code> <a href="https://learn.microsoft.com/graph/api/intune-auditing-auditevent-list?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The **Run Remediation** permission is the decisive control: it is listed under **Remote tasks** and is already part of the built-in Help Desk Operator and School Administrator roles, so restricting it means using custom roles for staff who should not have it. Scope tags on script packages then limit which packages a permitted user can see; the Remediations page states that a package does not need to be assigned to a user or device to be run on demand, so assignment is not a limit. The Graph action is a beta API, which Microsoft says is subject to more frequent change. Intune states that auditing is enabled for all customers and cannot be disabled, and that remote actions create audit events; reading them needs the Intune Administrator Microsoft Entra role or an Intune role with **Audit data - Read**.

## Open questions

- When will the on-demand action leave preview, given that the roadmap target of December CY2025 has passed while the item is still **In development**? Watch the roadmap item and the Remediations page on Learn.
- Will the **Organization: Read** requirement that applies during the public preview be dropped at general availability? Watch the Remediations prerequisites on Learn.
- Which audit activity name records an on-demand run, and does it name the script package sent? Check Tenant administration > Audit logs after a test run.
- Will Microsoft extend the action from a single device to several devices at once? Watch Message center and the roadmap.

<!-- rationale
risk: Medium. Anyone holding the Run Remediation permission, including the built-in Help Desk Operator role, can run any script package they can see on a device immediately; scope tags and role design are the controls.
cost: Low. On-demand runs are part of Remediations, which require device users to hold Windows Enterprise E3/E5, Windows Education A3/A5 or Windows VDA per user; the cost beyond that is admin time on roles and scope tags.
impact: Low. Intune administrators and help desk staff use the action; the only users affected are those whose single device an admin targets.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: A script package can read anything its script is written to read on the device. | Found: Searched: 'Intune on-demand remediation immediately execution script permissions access data system user'; read Remediations, Device action: run remediation and deviceHealthScript update properties. They do not state unrestricted read access; runAsAccount permits system or user. | Fix: Delete 'A script package can read anything its script is written to read on the device; ' and start the remaining sentence 'Microsoft's script requirements tell admins not to put passwords or personal data in scripts and not to use scripts to collect personal data.'
- [unsupported, major] summary; Risk assessment: Autonomy & actions; rationale: risk / behaviour: On-demand scripts execute immediately, as soon as the device receives the action. | Found: Searched: 'Intune on-demand remediation immediately execution script permissions access data system user'; read Remediations, Device action: run remediation and the Graph action reference. They document triggering on demand, not immediate execution upon receipt. | Fix: Replace 'straight away' with 'on demand' in the summary, delete ', as soon as the device receives it' from the Autonomy & actions bullet, and delete 'immediately' from the risk rationale.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: first paragraph / behaviour: Each script package is made of a detection script, a remediation script and metadata. | Found: Each script package consists of a detection script, a remediation script, and metadata. / A script package can contain a detection script or both a detection script and a remediation script. | Fix: Qualify the package description: 'Remediations are script packages containing a detection script and metadata, and optionally a remediation script.' The same cited page explicitly permits detection-only packages. | Source: https://learn.microsoft.com/intune/device-management/tools/deploy-remediations
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The governance table covers the checklist's recommendation to configure log routing to Log Analytics. | Found: Checklist: 'route them to Log Analytics if your security team reviews them there.' The audit row gives Tenant administration > Audit logs and GET /v1.0/deviceManagement/auditEvents, not a routing control. | Fix: Delete 'and route them to Log Analytics if your security team reviews them there' from the After rollout checklist bullet.
-->
