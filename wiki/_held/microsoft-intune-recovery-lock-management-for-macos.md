---
title: "Microsoft Intune: Recovery Lock password management for macOS"
slug: "microsoft-intune-recovery-lock-management-for-macos"
roadmapId: 501457
topic: "governance"
products: ["Microsoft Intune"]
summary: "Intune can set, rotate and store a password that guards recoveryOS on supervised Apple silicon Macs. Nothing is set until an administrator assigns a settings catalog policy; decide who may view the password first."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Mac"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's licensing page says an Intune licence is required for any user or device that benefits from the Intune service. The Recovery Lock page names no Intune plan or add-on for this feature."
audiences: ["m365-admin","security","service-owner"]
tags: ["intune","macos","settings-catalog","intune-rbac","intune-device-actions","auditing","microsoft-graph","gcc","gcc-high","dod"]
sources:
  - title: "Configure Recovery Lock on macOS devices in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-recovery-lock-macos"
    kind: "learn"
  - title: "Device action: rotate Recovery Lock passcode"
    url: "https://learn.microsoft.com/intune/device-management/actions/rotate-recovery-lock-passcode"
    kind: "learn"
  - title: "rotateRecoveryLockPasscode action"
    url: "https://learn.microsoft.com/graph/api/intune-devices-manageddevice-rotaterecoverylockpasscode?view=graph-rest-beta"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Create a custom role in Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Use audit logs to track and monitor events in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/governance/monitor-audit-logs"
    kind: "learn"
  - title: "Microsoft Intune: Recovery Lock management for macOS"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501457"
    kind: "roadmap"
  - title: "Whether Recovery Lock is set on assigned Macs (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Which administrators can view or rotate Recovery Lock passwords (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Record of remote actions taken against devices (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-auditing-auditevent-list?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["intune-rbac","microsoft-intune-macos-custom-compliance","microsoft-intune-assignment-filters-support-for-apple-declarative-device-management-ddm"]
controls:
  - governs: "Whether Recovery Lock is set on assigned Macs"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Settings catalog > Create > Basics > Configuration settings > Add settings > Recovery Lock Password > Enable Recovery Lock Password"
      docs: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-recovery-lock-macos"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    note: "Policy and Profile Manager role. The Graph call adds a setting to a settings catalog policy; the reference does not list the Recovery Lock setting definitions."
  - governs: "How often Intune rotates the Recovery Lock password automatically"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Settings catalog > Create > Basics > Configuration settings > Add settings > Recovery Lock Password > Recovery Lock Password Rotation Schedule"
      docs: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-recovery-lock-macos"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    note: "Number of months, from 1 to 12."
  - governs: "On-demand rotation of one Mac's Recovery Lock passcode"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > All devices > device > Secure > Rotate Recovery Lock Passcode"
      docs: "https://learn.microsoft.com/intune/device-management/actions/rotate-recovery-lock-passcode"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/managedDevices/{managedDeviceId}/rotateRecoveryLockPasscode"
      docs: "https://learn.microsoft.com/graph/api/intune-devices-manageddevice-rotaterecoverylockpasscode?view=graph-rest-beta"
    note: "Applies at the device's next check-in. Needs DeviceManagementManagedDevices.ReadWrite.All. Gradually rolling out per the Learn page."
  - governs: "Which administrators can view or rotate Recovery Lock passwords"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "Permissions: Remote tasks > View macOS recovery lock password, and Rotate macOS recovery lock password. The Intune administrator Entra role also has access."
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
    note: "Microsoft says remote actions create audit events; whether viewing a password is logged is not documented."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2025-12-02T00:16:00"
changes:
  - date: "2026-12-01"
    note: "New briefing: Recovery Lock policy and rotate passcode device action for supervised Apple silicon Macs, with roles, Graph calls and audit."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 54
  unconfirmed: 2
  contradicted: 4
  attempts: 1
  hash: "3362d81607d2f64a7ae72ea245f50d51"
---

## What's changing

Intune can now manage the Recovery Lock password, the password a Mac asks for before it opens recoveryOS. When an administrator adds a Recovery Lock policy, Intune generates a strong, random password and sets it on the device. Users must then enter that password to reach the recovery partition environment, and access to the **Startup Options** screen is protected. The roadmap item states the aim: to stop users booting company-owned devices into recovery mode, reinstalling macOS and bypassing remote management.

The policy is built in the Intune settings catalog under the **Recovery Lock Password** category, with two settings: **Enable Recovery Lock Password** and **Recovery Lock Password Rotation Schedule** (1 to 12 months). When the schedule triggers, Intune updates the password on the device and stores it in the Intune admin center. A new device action, **Rotate Recovery Lock Passcode**, resets the password on demand, and administrators read the current password from the device's **Passwords and keys** view. Unenrolling a device clears the password automatically; unassigning the policy makes Intune attempt to clear it.

The roadmap record lists the item as **In development**, targeted for February CY2026, for General Availability in Worldwide, GCC, GCC High and DoD. Microsoft Learn already documents the policy and the device action, and the device action page notes that it is gradually rolling out, with full availability expected by late April 2026. The record and Learn therefore disagree on status; check your own tenant for the settings.

## Why it matters

Recovery Lock closes a route around device management on Macs the organisation owns: without it, the roadmap says a user can reinstall macOS from recovery and bypass remote management. Microsoft Learn describes it as a policy an administrator creates and assigns, so if nobody acts, Macs carry on as today with recoveryOS unprotected by a managed password.

Turning it on creates a new class of secret in Intune. Every supervised Apple silicon Mac in scope gets a password that the help desk will be asked for whenever someone needs recovery, and that anyone holding the **View macOS recovery lock password** permission can read. Who holds that permission, and how quickly a disclosed password is rotated, decides whether the control holds.

## Risk assessment

**Data exposure**
- Intune stores each device's Recovery Lock password in the Intune admin center, where it can be viewed under **Passwords and keys**. Anyone holding a role with **Remote tasks/View macOS recovery lock password**, or the Intune administrator Microsoft Entra role, can read it; set that in a custom role (controls table, row 4).
- The feature itself reads no user content; it protects the recovery environment.

**Security & identity**
- A Recovery Lock password given to a user to fix one Mac stays valid until it is rotated. Rotate it on demand afterwards (row 3) or rely on the 1 to 12 month schedule (row 2).
- Configuring the policy needs the Policy and Profile Manager built-in role; rotating needs Intune administrator or a custom role with **Remote tasks / Rotate macOS Recovery Lock password** plus device read permissions such as Managed devices/Read.

**Autonomy & actions**
- Intune rotates the password on the schedule set in the policy without an administrator acting. An on-demand rotation applies only when the device next checks in with Intune; until then the existing passcode remains in effect, even though the admin center already shows the new one. Help desk staff reading the password for an offline Mac need to know this.

**Change & support**
- Microsoft's page warns that a shorter rotation interval can increase help desk calls if users need the recovery partition often.
- Intel Macs, Macs below macOS 11.5 and unsupervised Macs are outside the feature, so a mixed estate keeps an unprotected recovery path on those devices.
- Unassigning the policy makes Intune only attempt to clear the password; unenrolling clears it automatically.

## Cost and licensing

**Licence.** The Microsoft Intune licensing page states that an Intune licence is required for any user or device that benefits directly or indirectly from the Intune service. The Recovery Lock page lists device and role prerequisites and names no Intune plan (Plan 2 or Intune Suite) or add-on, so a requirement specific to this feature is not yet published.

**Meter.** None is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to build the policy and roles, and help desk time handing out and rotating passwords, which Microsoft's page links to the rotation interval chosen.

## Scope

- **Devices:** macOS 11.5 or later on Apple silicon, enrolled in Intune and supervised. Recovery Lock isn't available for Macs with Intel chips.
- **Roles:** Policy and Profile Manager to configure the policy; Intune administrator, or a custom role with the Remote tasks permissions for rotating and viewing the password, to run the device action.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.
- **Rollout:** the record says In development, target February CY2026; the device action page says it is gradually rolling out with full availability expected by late April 2026.
- **Prerequisite for the device action:** the device must already have a policy that enables Recovery Lock.

## Governance guidance

### Before rollout
- Inventory Macs in Intune to find which are Apple silicon, on macOS 11.5 or later and supervised; the rest stay outside the feature.
- Create a custom Intune role for the help desk with **View macOS recovery lock password** and, if they should reset passwords, **Rotate macOS recovery lock password** (see /concepts/intune-rbac/).
- Choose a rotation schedule between 1 and 12 months that balances exposure of a disclosed password against help desk calls.
- Write the help desk procedure: device > **Passwords and keys** > **View Recovery Lock Passcode**, and rotate after handing a password out.

### At rollout
- Create a macOS settings catalog policy with the **Recovery Lock Password** settings and assign it to a pilot device group first.
- Check the Per setting status report for the policy and confirm a password appears under **Passwords and keys** for pilot devices.
- Extend the assignment to the remaining supported Macs once the pilot reports success.

### After rollout
- Rotate the passcode on demand for any Mac whose password was disclosed, and allow for the device needing to check in first.
- Review **Tenant administration > Audit logs** for device actions taken against Macs.
- Unenroll rather than only unassign when a Mac leaves management, since unassigning makes Intune only attempt to clear the password.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Recovery Lock is set on assigned Macs</strong><br><small>Group</small><br><small class="controls__note">Policy and Profile Manager role. The Graph call adds a setting to a settings catalog policy; the reference does not list the Recovery Lock setting definitions.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Settings catalog › Create › Basics › Configuration settings › Add settings › Recovery Lock Password › Enable Recovery Lock Password <a href="https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-recovery-lock-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How often Intune rotates the Recovery Lock password automatically</strong><br><small>Group</small><br><small class="controls__note">Number of months, from 1 to 12.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Settings catalog › Create › Basics › Configuration settings › Add settings › Recovery Lock Password › Recovery Lock Password Rotation Schedule <a href="https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-recovery-lock-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>On-demand rotation of one Mac's Recovery Lock passcode</strong><br><small class="controls__note">Applies at the device's next check-in. Needs DeviceManagementManagedDevices.ReadWrite.All. Gradually rolling out per the Learn page.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › All devices › device › Secure › Rotate Recovery Lock Passcode <a href="https://learn.microsoft.com/intune/device-management/actions/rotate-recovery-lock-passcode" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/managedDevices/{managedDeviceId}/rotateRecoveryLockPasscode</code> <a href="https://learn.microsoft.com/graph/api/intune-devices-manageddevice-rotaterecoverylockpasscode?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which administrators can view or rotate Recovery Lock passwords</strong><br><small>Tenant</small><br><small class="controls__note">Permissions: Remote tasks &gt; View macOS recovery lock password, and Rotate macOS recovery lock password. The Intune administrator Entra role also has access.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Record of remote actions taken against devices</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft says remote actions create audit events; whether viewing a password is logged is not documented.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Audit logs <a href="https://learn.microsoft.com/intune/governance/monitor-audit-logs" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /v1.0/deviceManagement/auditEvents</code> <a href="https://learn.microsoft.com/graph/api/intune-auditing-auditevent-list?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents Recovery Lock as a settings catalog policy assigned to groups. The view and rotate permissions are separate custom-role permissions under **Remote tasks**, so a role can let staff read passwords without resetting them. Microsoft Graph automation for the rotate action is in the /beta endpoint, which Microsoft says is subject to more frequent change. The Graph settings reference documents how settings are added to a settings catalog policy but does not list the Recovery Lock setting definitions at the time of writing (December 2026).

## Open questions

- Is viewing a Recovery Lock password recorded in the Intune audit logs, and under which activity? Watch the audit logs page and Message center.
- Will Microsoft update the roadmap status from In development now that Learn documents the policy and device action? Watch the roadmap item.
- How can an administrator confirm the password was cleared from a Mac after unassigning the policy, given Intune only attempts to clear it? Watch the Recovery Lock page.
- Will a v1.0 Graph operation for rotating the passcode follow the /beta one? Watch the managedDevice reference.

<!-- rationale
risk: Medium. Until a Recovery Lock policy is assigned, the roadmap says users can boot company Macs into recovery and reinstall macOS, bypassing remote management; once it is, Intune holds a password that anyone with the view permission can read.
cost: Low. The cost the sources show is admin and help desk time; the devices need an Intune licence, and the Recovery Lock page names no separate plan or add-on.
impact: Low. Users of assigned Macs notice it only when they try to open recoveryOS or Startup Options; administrators and the help desk handle the passwords.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The feature itself reads no user content. | Found: Searched: "Recovery Lock" "user content" Intune privacy. Read the Recovery Lock configuration and rotation pages and the Intune privacy search excerpt; none states this feature reads no user content. | Fix: Remove 'The feature itself reads no user content'; retain only 'It protects the recovery environment.'
- [unsupported, major] Risk assessment: Change & support / behaviour: Unsupported Macs necessarily retain an unprotected recovery path. | Found: Searched: Intune Intel Mac recovery mode firmware password protection. Read the Recovery Lock prerequisites and search results. The prerequisites exclude these devices but do not establish that their recovery paths have no other protection. | Fix: Replace 'so a mixed estate keeps an unprotected recovery path on those devices' with 'so those devices are not covered by this Recovery Lock feature.'
- [contradicted, blocker] controls[0].ui; Governance controls table / admin-path: The printed creation path reaches Enable Recovery Lock Password directly after choosing the Recovery Lock Password category. | Found: Select the Recovery Lock Password category, select Select all these settings, and then close the settings picker. | Fix: Replace the path in both representations with 'Devices > Manage devices > Configuration > Create > New policy > macOS > Settings catalog > Create > Basics > Configuration settings > Add settings > Recovery Lock Password > Select all these settings > Enable Recovery Lock Password'. Close the settings picker after selecting the settings, as the cited page instructs. | Source: https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-recovery-lock-macos
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: The printed creation path reaches Recovery Lock Password Rotation Schedule directly after choosing the Recovery Lock Password category. | Found: Select the Recovery Lock Password category, select Select all these settings, and then close the settings picker. | Fix: Replace the path in both representations with 'Devices > Manage devices > Configuration > Create > New policy > macOS > Settings catalog > Create > Basics > Configuration settings > Add settings > Recovery Lock Password > Select all these settings > Recovery Lock Password Rotation Schedule'. Close the settings picker after selecting the settings, as the cited page instructs. | Source: https://learn.microsoft.com/intune/device-configuration/settings-catalog/configure-recovery-lock-macos
- [contradicted, blocker] Governance guidance: Before rollout, help-desk procedure / admin-path: The password-viewing procedure starts at device > Passwords and keys > View Recovery Lock Passcode. | Found: select Devices > All devices. ... From the devices list, select a device. ... To view the new passcode, select Passwords and keys > View Recovery Lock Passcode. | Fix: Replace the procedure with 'Microsoft Intune admin center > Devices > All devices > device > Passwords and keys > View Recovery Lock Passcode', so it includes the route to the device. | Source: https://learn.microsoft.com/intune/device-management/actions/rotate-recovery-lock-passcode
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls table / command: POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings adds a setting to a settings catalog policy. | Found: POST /deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings ... settingInstance | deviceManagementConfigurationSettingInstance | Setting Instance | Fix: Keep the endpoint; the pre-check's missing-path lead is not confirmed. Add to the note: 'The request body supplies settingInstance; this generic reference does not name Recovery Lock-specific setting definitions.' | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta
- [supported, minor] controls[1].api; Governance controls table / command: POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings is the settings-create operation used for policy settings. | Found: POST /deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings ... In the request body, supply a JSON representation for the deviceManagementConfigurationSetting object. | Fix: Keep the endpoint and add to the note: 'The request body supplies settingInstance; this generic reference does not name the Recovery Lock rotation-schedule definition.' | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta
- [supported, minor] controls[3].ui; Governance controls table / admin-path: Tenant administration > Roles > All roles > Create > Basics > Permissions reaches the custom-role permissions page. | Found: choose Tenant administration > Roles > All roles > Create. ... On the Basics page ... On the Permissions page, choose the permissions you want to use with this role. | Fix: The path stops on the right page. Extend it to 'Tenant administration > Roles > All roles > Create > Basics > Permissions > Remote tasks > View macOS recovery lock password' and state in the note that 'Rotate macOS recovery lock password' is the separate rotation permission on that page. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role
- [supported, minor] controls[3].api; Governance controls table / command: POST /v1.0/deviceManagement/roleDefinitions creates an Intune role definition with configured permissions. | Found: POST https://graph.microsoft.com/v1.0/deviceManagement/roleDefinitions ... rolePermissions ... List of Role Permissions this role is allowed to perform. | Fix: Keep the endpoint and add to the note: 'The request body sets rolePermissions to define the role's permissions.' | Source: https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0
- [contradicted, minor] Governance guidance versus controls / consistency: The checklist names password viewing, policy-status reporting and unenrollment controls that have no matching controls-table rows. | Found: Checklist: 'View Recovery Lock Passcode'; 'Check the Per setting status report'; 'Unenroll rather than only unassign'. Table: enable policy, rotation schedule, rotate action, role permissions, audit logs. | Fix: The 'Write the help desk procedure', 'Check the Per setting status report', and 'Unenroll rather than only unassign' checklist steps have no corresponding control rows. No additional rows are requested by this correction.
-->
