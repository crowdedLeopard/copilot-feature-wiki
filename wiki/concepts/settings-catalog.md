---
kind: "concept"
title: "Intune settings catalog: how are individual device settings built into a policy and assigned?"
slug: "settings-catalog"
summary: "The settings catalog is the Intune profile type that lists every configurable setting for a platform, so administrators build a policy from individual settings, decide which users or devices receive it and see per-setting status and conflicts."
created: "2026-12-03"
updated: "2026-12-03"
version: 2
tags: ["settings-catalog","intune","policy","macos","ios","declarative-device-management","assignment-filters","group-policy","microsoft-graph","powershell"]
covers: []
sources:
  - title: "Use the Intune settings catalog to configure settings"
    url: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/"
    kind: "learn"
  - title: "View and monitor device configuration policies in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/monitor-device-profile"
    kind: "learn"
  - title: "Configuration service providers for IT pros"
    url: "https://learn.microsoft.com/windows/configuration/provisioning-packages/how-it-pros-can-use-configuration-service-providers"
    kind: "learn"
  - title: "Create deviceManagementConfigurationPolicy"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Create deviceManagementConfigurationSetting"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    kind: "learn"
  - title: "New-MgBetaDeviceManagementConfigurationPolicyAssignment"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devicemanagement/new-mgbetadevicemanagementconfigurationpolicyassignment?view=graph-powershell-beta"
    kind: "learn"
  - title: "List of platforms, policies, and app types supported by assignment filters in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/filters/ref-supported-workloads"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Use audit logs to track and monitor events in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/governance/monitor-audit-logs"
    kind: "learn"
related: ["intune-rbac","group-policy","intune-suite","microsoft-intune-recovery-lock-management-for-macos","microsoft-intune-windows-backup-for-organizations-in-intune-501437","microsoft-intune-assignment-filters-support-for-apple-declarative-device-management-ddm"]
controls:
  - governs: "Creation of a settings catalog policy for a platform and the settings it manages"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > platform > Settings catalog > Create > Basics > Configuration settings > Add settings"
      docs: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "Needs at least the Policy and Profile Manager role. The request body sets name, platforms and technologies."
  - governs: "Which settings an existing catalog policy manages and their values"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > policy > Configuration settings"
      docs: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    note: "The minus sign in the UI sets a setting to Not configured and removes it from the policy. The Graph call adds a setting. The request body supplies settingInstance."
  - governs: "Which users or groups receive a catalog policy"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > platform > Settings catalog > Create > Basics > Configuration settings > Scope tags > Assignments"
      docs: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/"
    api:
      kind: "powershell"
      call: "New-MgBetaDeviceManagementConfigurationPolicyAssignment -DeviceManagementConfigurationPolicyId <string> -Target <IMicrosoftGraphDeviceAndAppManagementAssignmentTarget>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devicemanagement/new-mgbetadevicemanagementconfigurationpolicyassignment?view=graph-powershell-beta"
    note: "The target can carry an assignment filter ID and filter type."
  - governs: "Which IT teams' scope tags a catalog policy carries"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > platform > Settings catalog > Create > Basics > Configuration settings > Scope tags"
      docs: "https://learn.microsoft.com/intune/device-configuration/settings-catalog/"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "The request body sets roleScopeTagIds when the policy is created. Scope tags are explained on the Intune RBAC concept page."
confidence: "medium"
dependents: 7
changes:
  - date: "2026-12-03"
    note: "New concept page explaining the Intune settings catalog: how policies are built from individual settings, scope behaviour, conflicts, licensing and the admin centre and Graph controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 84 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the reporting note so View report and the per-setting status report are described separately, removed an unsupported claim about removed settings, and completed the wizard paths in the controls table."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 100
  confirmed: 100
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "ab4cd7280516171b90e03b79b160aea2"
---

## What it is

The settings catalog is a profile type in Microsoft Intune that lists all the settings you can configure for a platform and puts them in one place, so an administrator builds a policy by picking individual settings instead of starting from a fixed template. Each policy created this way is a device configuration profile, which Intune then assigns to groups of users or devices.

### How it works

- **Where the settings come from.** For Windows, the settings are generated directly from the Windows configuration service providers (CSPs, the interfaces Windows exposes to device management) and include administrative templates (ADMX). For Apple devices they are generated from Apple's profile-specific payload keys, and Apple declarative device management (DDM) is built into the catalog. Android (AOSP) and corporate-owned Android Enterprise devices have their own list. Microsoft keeps the current list in the IntunePMFiles/DeviceConfig GitHub repository.
- **A policy starts empty.** You add only the settings you want to manage. Each added setting shows a default value that Microsoft says is the same as the operating system's default. Selecting the minus sign sets it to **Not configured** and removes it from the policy.
- **User or device scope.** On Windows, a setting tagged `(User)` writes to HKEY_CURRENT_USER and a `(Device)` setting to HKEY_LOCAL_MACHINE. The scope of the setting, not the type of group it is assigned to, decides how it lands (see Risks and limits).
- **Delivery.** The next time an assigned device checks for configuration updates, it applies the settings.

| | Settings catalog | Templates |
|---|---|---|
| What you choose | Individual settings from the full list | A logical group of settings, such as kiosk, VPN or Wi-Fi |
| Suited to | A specific setting, or every setting for one feature such as BitLocker | Configuring a scenario as Microsoft groups it |

Microsoft describes the catalog as a natural transition to cloud policy for administrators used to on-premises Group Policy Objects; see [Group Policy](/concepts/group-policy/).

## Why it matters

Some device controls are delivered as catalog settings rather than as switches of their own: Microsoft documents configuring [Recovery Lock on Macs](/features/microsoft-intune-recovery-lock-management-for-macos/) through the settings catalog. For such a feature, the catalog policy is where the administrator decides the value, which devices receive it and where its deployment status is read.

Because a policy holds only the settings added to it, the catalog manages nothing an administrator has not chosen, and two policies can set the same setting to different values. Intune reports that as a conflict in the policy status, so plan which policy owns each setting before several teams start building catalog policies for the same devices.

## Cost and licensing

Microsoft publishes no separate price or meter for the settings catalog; it is a profile type within Intune device configuration. Intune is licensed through three plans: **Microsoft Intune Plan 1** (the base service), **Plan 2** and the **Microsoft Intune Suite**, which are additive to Plan 1, and most organisations get Intune in a Microsoft 365 bundle such as E3, E5 or E7. An Intune licence is required for any user or device that benefits directly or indirectly from the service, including access through a Microsoft API, and devices without a user can be covered by a device-only subscription. The Microsoft Graph API for catalog policies requires an active Intune licence for the tenant. A feature that a catalog setting configures may need a higher plan of its own; see [Microsoft Intune Suite](/concepts/intune-suite/).

## Risks and limits

- **Removing a setting unlocks it.** The minus sign (Not configured) stops Intune managing the setting: at the next check-in it is no longer locked, and another policy or the device user can change it.
- **Conflicts.** Setting the same setting to different values in two policies, including catalog policies, causes a conflict. The setting shows in per-setting status, and the policy under **Assignment failures**.
- **Scope reaches further than the group.** A device-scoped setting assigned to a user applies to all users on the device once that user signs in and Intune syncs; a user-scoped setting assigned to a device applies to all users of that device. Where both scopes of a setting are assigned, user scope takes precedence.
- **Early check-ins.** Before a user hive exists, some user-scoped settings show as *not applicable*, which can be misread as a failure.
- **Edition filters hide settings.** Filtering the picker to a Windows edition such as Windows Professional hides the Microsoft Edge, Office and OneDrive settings, because the edition does not decide whether they apply.
- **Multi-value fields.** Each value goes on its own line; packing several values into one field can hit a character limit.
- **Duplicates are unassigned.** **Duplicate** copies settings and scope tags but not assignments.
- **tvOS and visionOS imports.** Variables are not supported in imported Apple Configurator or Profile Manager files, so placeholders do not apply.
- **Beta API.** The Graph calls for catalog policies are under `/beta/`, which Microsoft says is subject to more frequent change; pin and test scripts that use them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Creation of a settings catalog policy for a platform and the settings it manages</strong><br><small>Tenant</small><br><small class="controls__note">Needs at least the Policy and Profile Manager role. The request body sets name, platforms and technologies.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › platform › Settings catalog › Create › Basics › Configuration settings › Add settings <a href="https://learn.microsoft.com/intune/device-configuration/settings-catalog/" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which settings an existing catalog policy manages and their values</strong><br><small class="controls__note">The minus sign in the UI sets a setting to Not configured and removes it from the policy. The Graph call adds a setting. The request body supplies settingInstance.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › policy › Configuration settings <a href="https://learn.microsoft.com/intune/device-configuration/settings-catalog/" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups receive a catalog policy</strong><br><small>Group</small><br><small class="controls__note">The target can carry an assignment filter ID and filter type.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › platform › Settings catalog › Create › Basics › Configuration settings › Scope tags › Assignments <a href="https://learn.microsoft.com/intune/device-configuration/settings-catalog/" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-MgBetaDeviceManagementConfigurationPolicyAssignment -DeviceManagementConfigurationPolicyId &lt;string&gt; -Target &lt;IMicrosoftGraphDeviceAndAppManagementAssignmentTarget&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devicemanagement/new-mgbetadevicemanagementconfigurationpolicyassignment?view=graph-powershell-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which IT teams' scope tags a catalog policy carries</strong><br><small class="controls__note">The request body sets roleScopeTagIds when the policy is created. Scope tags are explained on the Intune RBAC concept page.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › platform › Settings catalog › Create › Basics › Configuration settings › Scope tags <a href="https://learn.microsoft.com/intune/device-configuration/settings-catalog/" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Creating a catalog policy in the admin centre needs at least the **Policy and Profile Manager** built-in Intune role; scope tags filter a policy to specific IT groups, as explained in [Intune role-based access control](/concepts/intune-rbac/). Through Microsoft Graph, creating a policy needs DeviceManagementConfiguration.ReadWrite.All or DeviceManagementEndpointSecurity.ReadWrite.All, and adding settings needs DeviceManagementConfiguration.ReadWrite.All.

Assignment filters narrow an assignment by device properties; Microsoft's filter support list includes settings catalog profiles, with separate MDM and DDM rows for Apple platforms. For Apple DDM filters, see the [DDM filters briefing](/features/microsoft-intune-assignment-filters-support-for-apple-declarative-device-management-ddm/).

**Watching it.** Selecting a policy under **Devices > Manage devices > Configuration** shows device status; **View report** gives per-device detail; the separate per-setting status report counts devices succeeded, in conflict or in error. **Devices > Monitor > Assignment failures** lists catalog policies that failed through an error or conflict. Create, edit, delete and assign actions create Intune audit events under **Tenant administration > Audit logs**; auditing is enabled for all customers and can't be disabled, and Graph returns two years of audit events. Reading them needs the Intune Administrator Microsoft Entra role or an Intune role with **Audit data - Read**.

## What to check

- List the profiles under Devices > Manage devices > Configuration whose Profile type is Settings Catalog, and confirm each one's assignments.
- Decide which value each setting should hold before removing it from a policy, since removal unlocks it on devices.
- Check the scope tags on catalog policies so that they are filtered to the intended IT teams.
- Confirm whether settings you assign to user groups are device-scoped, and so reach every user on shared devices.
- Confirm that scripts calling the beta configurationPolicies endpoints still work after Graph changes.

## Open questions

- Which Intune plan does Microsoft list the settings catalog under? The licensing page describes Plan 1 as the base service but does not name profile types.
- When will the configurationPolicies endpoints used for catalog policies be published in Microsoft Graph v1.0?
- How does Intune choose the value a device keeps when two catalog policies conflict on a setting?

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: configured feature's own plan / licensing: A feature configured by a catalog setting may require a higher plan of its own. | Found: Personal Data Encryption license entitlements are granted by the following licenses: Windows Enterprise E3 | Windows Enterprise E5 | Windows Education A3 | Windows Education A5 | Fix: Add https://learn.microsoft.com/windows/security/operating-system-security/data-protection/personal-data-encryption/ and https://learn.microsoft.com/windows/security/operating-system-security/data-protection/personal-data-encryption/configure to sources: together they support feature-specific licensing and catalog configuration. Also add https://learn.microsoft.com/intune/device-configuration/assign-device-profile for assignment to user or device groups. Keep the existing claims unchanged; no example or new control row is needed. | Source: https://learn.microsoft.com/windows/security/operating-system-security/data-protection/personal-data-encryption/
-->
