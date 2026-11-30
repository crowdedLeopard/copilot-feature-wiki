---
title: "Microsoft Intune: TPM attestation of Windows devices at enrollment, with a device attestation status report"
slug: "microsoft-intune-windows-enrollment-attestation"
roadmapId: 378649
topic: "governance"
products: ["Microsoft Intune"]
summary: "Intune checks at enrollment that a physical Windows device keeps its enrollment credentials in its TPM, and reports the result. Admins should grant the Attest device permission deliberately and plan for devices that fail."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
previewDate: "April CY2024"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Covered by the Intune licence that the Microsoft Intune licensing page requires for every user or device that benefits from the service. The Windows enrollment attestation page names no plan or add-on for this feature."
audiences: ["security","service-owner"]
tags: ["intune","intune-rbac","microsoft-graph","windows-11","tpm-attestation"]
sources:
  - title: "Windows enrollment attestation"
    url: "https://learn.microsoft.com/intune/device-enrollment/windows/attestation"
    kind: "learn"
  - title: "Intune Reports"
    url: "https://learn.microsoft.com/intune/device-management/reports/overview"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Built-in role permissions for Microsoft Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/ref-built-in-roles"
    kind: "learn"
  - title: "Intune Reports and Properties Available Using Graph API"
    url: "https://learn.microsoft.com/intune/device-management/reports/ref-graph-available-reports"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Intune: Windows enrollment attestation"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=378649"
    kind: "roadmap"
  - title: "Attestation of selected Windows devices on demand (Attest device action) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-devices-manageddevice-initiatedeviceattestation?view=graph-rest-beta"
    kind: "learn"
  - title: "Which Intune roles may run the Attest device action (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Which Intune roles may run the Attest device action (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which administrators hold the role and which users or devices they manage (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role"
    kind: "learn"
  - title: "Which administrators hold the role and which users or devices they manage (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-intune-additional-granular-rbac-controls-to-manage-antivirus-firewall-bitlocker","microsoft-intune-new-enrollment-policies-experience-for-ios-ipados-ade"]
controls:
  - governs: "Attestation of selected Windows devices on demand (Attest device action)"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Reports > Device Management > Device attestation status (preview) > device > Attest device"
      docs: "https://learn.microsoft.com/intune/device-enrollment/windows/attestation"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/managedDevices/{managedDeviceId}/initiateDeviceAttestation"
      docs: "https://learn.microsoft.com/graph/api/intune-devices-manageddevice-initiatedeviceattestation?view=graph-rest-beta"
    note: "Up to 100 devices at a time, at least 1 minute apart. Graph permission: DeviceManagementManagedDevices.PrivilegedOperations.All; beta API."
  - governs: "Which Intune roles may run the Attest device action"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "Grant Remote tasks: Indicates remote device action to initiate MDM attestation. The request body sets rolePermissions. Built-in Help Desk Operator and School Administrator include it."
  - governs: "Which administrators hold the role and which users or devices they manage"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > role > Assignments > + Assign > Basics > Admin Groups > Add groups > group > Scope (Groups)"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0"
    note: "The request body sets members and resourceScopes. Needs Intune Role Administrator or a custom role with Roles permissions."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2025-09-09T23:15:14"
changes:
  - date: "2026-11-30"
    note: "New briefing: TPM attestation at Windows enrollment, the Device attestation status report, the Attest device action and its role permission and Graph beta call."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 65
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "4e5f2eacce139b537366e0e39a18936e"
---

## What's changing

Microsoft Intune will check, when a physical Windows device enrols, that the device's enrollment credentials are stored in its hardware, and will report the result to administrators. The roadmap item states that physical Windows devices will be attested at enrollment, and that administrators can view attestations in a new **Device attestation status** report and force attestation from that report. The check uses the device's Trusted Platform Module (TPM, the security chip that holds keys).

The Microsoft Learn page [Windows enrollment attestation](https://learn.microsoft.com/intune/device-enrollment/windows/attestation) says the TPM attestation happens during Intune device management enrollment, after the TPM attestation that occurs in Windows Autopilot pre-provision and Shared device mode. The report lists each device with its UPN, ownership, OS version, TPM version and TPM manufacturer, an attestation status and a **Status detail** that explains a failure, such as "TPM isn't available", "TPM isn't ready" or "Feature isn't supported". Administrators can select devices in the report and run the **Attest device** action: up to 100 devices at a time, at least 1 minute apart, and attestation can take up to 15 minutes. Devices enrolled through what the page calls an "AP ODJ" method always fail attestation at enrollment and have to be attested from the report afterwards.

The roadmap record gives the status as In development, with a preview date of April CY2024 and a general availability target of March CY2026. Microsoft Learn already documents the report, under the label **Device attestation status (preview)** on the feature page, so the record and Learn differ: the feature is documented as a preview while the roadmap still lists it as in development.

## Why it matters

This gives security and compliance teams a per-device record of which Windows devices hold their Intune enrollment credential in hardware. Microsoft's page presents it as a way to help organisations prove they follow strict security measures during enrollment, so expect auditors to ask for the report once it exists. Because the roadmap says devices will be attested at enrollment, the report will fill up without anyone acting, and every device that fails will sit in it with a reason that someone has to own.

Plan to treat the report as evidence and a work queue. The Learn page describes reporting and a retry action; it does not describe a failed attestation changing a device's compliance, its access or its enrollment. Fleets with many Windows 365 Cloud PCs, Azure Virtual Desktop session hosts or other virtual machines will see those devices listed as not attestable, which is expected and should not be escalated.

## Risk assessment

**Data exposure**
- No change to user data: the documented feature is a check on where the enrollment key is stored and a report listing device name, device ID, UPN, OS and TPM details for administrators.

**Security & identity**
- Status details such as "Entra token doesn't match device identity" and "TPM isn't trusted" point to devices whose enrollment cannot be tied to trusted hardware; route them to security review rather than retrying blindly.
- Virtual machines cannot attest even with virtual TPMs (Hyper-V and Azure virtual machines, Azure Virtual Desktop session hosts, Windows 365 Cloud PCs, Microsoft Dev Box), so the report gives no hardware assurance for them.

**Autonomy & actions**
- **Attest device** is a remote task that needs its own Intune role permission (controls table, row 2). The built-in Help Desk Operator and School Administrator roles already include it, so check who holds those roles.
- The Graph beta action `initiateDeviceAttestation` needs the `DeviceManagementManagedDevices.PrivilegedOperations.All` permission; an app granted it can trigger attestation on managed devices.

**Change & support**
- Microsoft warns that troubleshooting a TPM usually requires a Wipe and Reset action, which can result in data loss, and says to have backups first.
- "TPM isn't ready" means the user needs to reset TPM ownership, which lands on the help desk.
- Windows 10 devices can still enrol, but Microsoft says functionality is not guaranteed and can vary after Windows 10 reached end of support on October 14, 2025.

## Cost and licensing

**Licence.** The [Microsoft Intune licensing](https://learn.microsoft.com/intune/fundamentals/licensing) page says an Intune licence is required for any user or device that benefits directly or indirectly from the Microsoft Intune service, including access through a Microsoft API, and describes Microsoft Intune Plan 1 as the base service. The [Windows enrollment attestation](https://learn.microsoft.com/intune/device-enrollment/windows/attestation) page lists Windows builds, TPM 2.0 and physical devices as its requirements and names no licence or plan, so nothing beyond the Intune licence is published for this feature.

**Meter.** Microsoft publishes no separate charge or meter for the feature at the time of writing (November 2026).

**Indirect costs.** Admin and help desk time to work through failed devices; firmware updates for "TPM isn't available"; and, where TPM troubleshooting needs a Wipe and Reset, the user downtime and backup effort that follow. The Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Devices:** physical Windows devices with TPM 2.0 or later, on Windows 10 (10.0.19045.3996 or later) or Windows 11 (10.0.22000.2713 or later; 10.0.22621.2792 or later; 10.0.22631.2792 or later). Microsoft recommends the latest updates for a more successful attestation rate.
- **Out of scope:** virtual machines, including Hyper-V and Azure virtual machines, Azure Virtual Desktop session hosts, Windows 365 Cloud PCs and Microsoft Dev Box.
- **Roles:** running **Attest device** needs the Remote tasks permission for MDM attestation in an Intune role; viewing the report is in the Intune admin center under **Reports**.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Platforms:** Desktop, per the roadmap record.
- **Windows 10:** an allowed version in Intune, with functionality not guaranteed after end of support.

## Governance guidance

### Before rollout
- Compare Windows device builds against the minimum builds on the Learn page and schedule updates for devices below them.
- Review which groups hold the Help Desk Operator and School Administrator roles, since both include the Attest device permission.
- Create or adjust a custom Intune role if a separate team should run Attest device, under Tenant administration > Roles.
- List Windows 365 Cloud PCs, Azure Virtual Desktop session hosts, Dev Box and other virtual machines so their "Feature isn't supported" rows are expected.

### At rollout
- Generate the Device attestation status report, filtered by attestation status and ownership type, to get a baseline.
- Run Attest device on "Not started" devices in batches of up to 100, waiting at least 1 minute between runs.
- Attest devices enrolled through an AP ODJ method from the report, because they always fail at enrollment.

### After rollout
- Retry Attest device for the status details the Learn page lists as worth retrying before escalating.
- Send "TPM isn't ready" devices to the help desk for a TPM ownership reset and "TPM isn't available" devices for firmware updates.
- Confirm backups exist before any TPM troubleshooting that needs a Wipe and Reset.
- Restrict any app granted DeviceManagementManagedDevices.PrivilegedOperations.All for scripted attestation to the accounts that need it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Attestation of selected Windows devices on demand (Attest device action)</strong><br><small class="controls__note">Up to 100 devices at a time, at least 1 minute apart. Graph permission: DeviceManagementManagedDevices.PrivilegedOperations.All; beta API.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Reports › Device Management › Device attestation status (preview) › device › Attest device <a href="https://learn.microsoft.com/intune/device-enrollment/windows/attestation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/managedDevices/{managedDeviceId}/initiateDeviceAttestation</code> <a href="https://learn.microsoft.com/graph/api/intune-devices-manageddevice-initiatedeviceattestation?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Intune roles may run the Attest device action</strong><br><small>Tenant</small><br><small class="controls__note">Grant Remote tasks: Indicates remote device action to initiate MDM attestation. The request body sets rolePermissions. Built-in Help Desk Operator and School Administrator include it.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which administrators hold the role and which users or devices they manage</strong><br><small>Group</small><br><small class="controls__note">The request body sets members and resourceScopes. Needs Intune Role Administrator or a custom role with Roles permissions.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › role › Assignments › + Assign › Basics › Admin Groups › Add groups › group › Scope (Groups) <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The **Attest device** permission is named slightly differently on two Learn pages: the custom role page lists it under Remote tasks as "Indicates remote device action to initiate Mobile Device Management (MDM) attestation if device is capable for it"; the attestation page shortens it. It is the same Remote tasks permission.
- Managing Intune roles and assignments needs the Intune Role Administrator built-in role or a custom role with the Roles permissions the assign-role page lists. The **Scope (Groups)** page of an assignment limits the users or devices the assigned admins may manage.
- The Graph action `initiateDeviceAttestation` is documented under `/beta/`, which Microsoft says is subject to more frequent change.
- The Graph reports reference lists an export named `TpmAttestationStatus` with AttestationStatus, AttestationStatusDetail, TpmVersion and TpmManufacturer columns, but associates it with the Device encryption status report rather than this one.

## Open questions

- Does a failed or "Not started" attestation affect device compliance, Conditional Access or enrollment, or is it report-only? Watch the Windows enrollment attestation page.
- Can attestation at enrollment be turned off or limited to some devices? Neither the roadmap item nor the Learn page describes such a setting.
- When will the report drop its "(preview)" label, given the roadmap still lists the item as In development with a March CY2026 target? Watch Message center and the roadmap item.
- Is the `TpmAttestationStatus` Graph export the export for this report? Watch the Intune Graph reports reference.
- Will the feature reach US Government clouds? The roadmap record lists only Worldwide.

<!-- rationale
risk: Low. The change adds a hardware check at enrollment and an admin report; the one new admin action, Attest device, is gated by its own Intune role permission.
cost: Low. The feature comes with the Intune licence each user or device already needs; the cost is admin time to work through devices that fail attestation.
impact: Low. What Microsoft documents is an admin report and an admin device action; Intune administrators and help desk staff are the people who notice.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].note; Governance controls: role-management prerequisite / role: Managing Intune roles and assignments requires Intune Role Administrator or a custom role with Roles permissions. | Found: A custom role that includes the following permissions and actions: Roles: - Assign - Create - Delete - Read - Update Organization: - Read | Fix: Replace the prerequisite in controls[2].note, the rendered table and the prose with: 'The assign-role page requires Intune Role Administrator, or a custom role with Roles: Assign, Create, Delete, Read and Update, plus Organization: Read.' Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role. Add: 'The create-custom-role page instead names the Microsoft Entra Intune Service Administrator role for creating, editing or assigning roles.' This preserves the disagreement with https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: TPM explanation / behaviour: A Trusted Platform Module is a security chip that holds keys. | Found: A TPM is a microchip designed to provide basic security-related functions, primarily involving encryption keys. | Fix: Add https://learn.microsoft.com/windows/security/hardware-security/tpm/tpm-fundamentals to sources for the explanation of TPM hardware and keys. | Source: https://learn.microsoft.com/windows/security/hardware-security/tpm/tpm-fundamentals
- [supported, minor] controls[1].ui; Governance controls: second table row / admin-path: The custom-role path is Tenant administration > Roles > All roles > Create > Basics > Permissions. | Found: choose Tenant administration > Roles > All roles > Create. ... On the Permissions page, choose the permissions you want to use with this role. | Fix: The path stops on the page holding the control. Extend it to 'Tenant administration > Roles > All roles > Create > Basics > Permissions > Remote tasks > Indicates remote device action to initiate Mobile Device Management (MDM) attestation if device is capable for it.' The feature page documents setting that permission to Yes. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role
- [contradicted, minor] Governance guidance: After rollout, final bullet / consistency: The checklist tells administrators to restrict apps granted DeviceManagementManagedDevices.PrivilegedOperations.All, but the controls table has no app-permission control. | Found: Restrict any app granted DeviceManagementManagedDevices.PrivilegedOperations.All for scripted attestation to the accounts that need it. The table covers Attest device, Intune role permissions and Intune role assignments. | Fix: Remove the final After rollout bullet about restricting apps granted DeviceManagementManagedDevices.PrivilegedOperations.All; it directs configuration of a control absent from the table.
-->
