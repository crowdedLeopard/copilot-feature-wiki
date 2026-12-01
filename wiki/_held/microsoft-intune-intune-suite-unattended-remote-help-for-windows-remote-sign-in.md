---
title: "Microsoft Intune Remote Help: unattended remote sign-in to corporate Windows devices"
slug: "microsoft-intune-intune-suite-unattended-remote-help-for-windows-remote-sign-in"
roadmapId: 499154
topic: "governance"
products: ["Microsoft Intune"]
summary: "Helpers with a dedicated Intune permission can open a session on a corporate Windows device and sign in with credentials, without the user accepting. Off until an admin enables Remote Help and grants the permission."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "August CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Remote Help licence for helpers and sharers. Microsoft 365 E3 (and E5, E7) include Remote Help from July 2026; other plans buy it as a standalone add-on or in the Intune Suite. Learn pages disagree on whether Intune Plan 2 includes it."
audiences: ["m365-admin","security","service-owner","finops"]
tags: ["intune","intune-suite","remote-help","intune-rbac","least-privilege","conditional-access","settings-catalog"]
sources:
  - title: "Planning for Remote Help with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/remote-help/plan"
    kind: "learn"
  - title: "Deploying Remote Help with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/remote-help/deploy"
    kind: "learn"
  - title: "Using Remote Help with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/remote-help/start-session"
    kind: "learn"
  - title: "Troubleshoot and Monitor Remote Help"
    url: "https://learn.microsoft.com/intune/remote-help/troubleshoot"
    kind: "learn"
  - title: "Microsoft Intune planning guide"
    url: "https://learn.microsoft.com/intune/fundamentals/planning-guide"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Use Microsoft Intune Suite add-on capabilities"
    url: "https://learn.microsoft.com/intune/fundamentals/add-ons"
    kind: "learn"
  - title: "remoteAssistanceSettings resource type"
    url: "https://learn.microsoft.com/graph/api/resources/intune-remoteassistance-remoteassistancesettings?view=graph-rest-beta"
    kind: "docs"
  - title: "Microsoft 365 Roadmap item 499154"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499154"
    kind: "roadmap"
  - title: "Whether Remote Help, including unattended sessions, can be used in the tenant (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-remoteassistance-remoteassistancesettings-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Which roles carry the Windows unattended control remote sign-in permission (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Which roles carry the Windows unattended control remote sign-in permission (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Which helpers hold the role and which devices they can reach unattended (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role"
    kind: "learn"
  - title: "Which helpers hold the role and which devices they can reach unattended (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether target Windows devices accept Remote Desktop connections (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Record of Remote Help sessions, including unattended sessions (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-remoteassistance-devicemanagementreports-getremoteassistancesessionsreport?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["intune-rbac","conditional-access","microsoft-intune-on-demand-remediations-single-device","licensing"]
controls:
  - governs: "Whether Remote Help, including unattended sessions, can be used in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Remote Help > Settings > Enable Remote Help"
      docs: "https://learn.microsoft.com/intune/remote-help/deploy"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/remoteAssistanceSettings"
      docs: "https://learn.microsoft.com/graph/api/intune-remoteassistance-remoteassistancesettings-update?view=graph-rest-beta"
    note: "Disabled by default. The request body sets remoteAssistanceState. Applies to all Remote Help, not only unattended sessions."
  - governs: "Which roles carry the Windows unattended control remote sign-in permission"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "The request body sets rolePermissions. The built-in Help Desk Operator role does not include this permission."
  - governs: "Which helpers hold the role and which devices they can reach unattended"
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
  - governs: "Whether target Windows devices accept Remote Desktop connections"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > Windows 10 and later > Settings catalog > Create > Basics > Configuration settings > Add settings > Allow users to connect remotely by using Remote Desktop Services"
      docs: "https://learn.microsoft.com/intune/remote-help/deploy"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    note: "A prerequisite for unattended sessions. The request body sets settingInstance."
  - governs: "Tenant-wide switch for Windows unattended sessions only"
    scope: "tenant"
    ui: null
    api: null
    note: "The tenant Remote Help settings cover enabling Remote Help, unenrolled devices and chat; unattended access is granted through the role permission."
  - governs: "Record of Remote Help sessions, including unattended sessions"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant admin > Remote Help > Remote Help sessions"
      docs: "https://learn.microsoft.com/intune/remote-help/troubleshoot"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/reports/getRemoteAssistanceSessionsReport"
      docs: "https://learn.microsoft.com/graph/api/intune-remoteassistance-devicemanagementreports-getremoteassistancesessionsreport?view=graph-rest-beta"
    note: "Records persist for 30 days on Microsoft servers. Only metadata is stored."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-06-24T23:15:55"
changes:
  - date: "2026-12-01"
    note: "New briefing: Windows unattended remote sign-in for Remote Help, with its custom-role permission, device prerequisites, session report and licensing."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 82
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "c584eec7c63e23042b9a9b8eaf2c3df4"
---

## What's changing

Remote Help, the Intune remote assistance tool, gains an unattended mode for Windows in which a helper connects to a device and signs in to it with credentials, without a user having to accept the connection. Microsoft Learn calls the permission behind it **Remote Help app - Windows unattended control remote sign-in**, and describes it as starting "an unattended remote sign-in session to a targeted, physical, corporate-owned Windows device without requiring the sharer to accept the connection each time".

The helper starts the session from the Microsoft Intune admin center (**Devices > All devices**, select the device, then **New remote assistance session > Remote Help > Continue > Initiate unattended control**). Windows App opens in a browser tab, and the helper signs in to the remote device with a local Windows account, an Active Directory domain account or a Microsoft Entra ID account. If nobody is signed in, the session starts automatically. If a user is signed in, they are asked whether to allow it; if they do not respond within 30 seconds, their session is locked with work preserved and the helper connects to a separate Windows session. The user can reclaim the device by signing back in from the lock screen. Only one unattended session can be active on a device at a time.

On Windows, attended and unattended support use separate applications: unattended sessions rely on the Azure Virtual Desktop agent and its bootloader on the target device, not on the attended Remote Help app.

The roadmap item lists the feature as **In development** with a target of August CY2026, for general availability on Desktop in Worldwide (Standard Multi-Tenant). Microsoft Learn already documents the permission, prerequisites and procedure for Windows unattended remote sign-in, so the documentation is ahead of the roadmap status.

## Why it matters

This is a different trust model from attended Remote Help. Attended sessions need the user to accept; this one lets a helpdesk account reach a corporate PC whose user is away, asleep at the desk or ignoring the prompt, and sign in with whatever account the helper holds. The deciding controls are the Intune role that carries the new permission and the scope groups of its assignment, so the quality of your Intune role-based access control (RBAC) design now determines who can get onto which PCs unannounced.

If nobody acts, nothing changes: Remote Help is disabled for a tenant by default, and the built-in Help Desk Operator role does not include the Windows unattended permission, so an admin must create and assign a custom role. Target devices also need the Azure Virtual Desktop agent, its bootloader and Remote Desktop enabled before a session can start, which puts packaging and device configuration work on the endpoint team.

## Risk assessment

**Data exposure**
- When joining, the helper is prompted to allow file transfer, clipboard paste-through and the Remote Desktop virtual printer, so files and text can move between the helper's machine and the device. Learn documents this as a choice at connection time.
- Microsoft keeps session metadata (who helped whom, on which device, start and end times, features used) for 30 days; session content such as screen images or keystrokes is not recorded.

**Security & identity**
- A compromised helper account holding the permission reaches every device in its assignment's scope groups without user acceptance. Microsoft's planning guidance highly recommends requiring MFA or a compliant device for helper accounts through Conditional Access, and scoping the role only to device groups that need unattended support.
- The helper signs in to the device with a local, Active Directory or Entra account. Learn states that signing in with a standard user account does not grant administrator privileges, so the account the helper chooses decides what the session can do.
- Target devices must have Remote Desktop enabled, and Learn asks you to make sure the firewall allows Remote Desktop Protocol traffic first. Confirm that your firewall rules limit inbound RDP to what this feature needs.

**Autonomy & actions**
- The session starts without a response after 30 seconds, and immediately when nobody is signed in. The signed-in user sees the lock screen and cannot watch what the helper does; they can sign back in and choose to continue or disconnect the session.

**Change & support**
- Unattended support works only on physical, Intune-managed, corporate-owned x64 Windows devices that are Microsoft Entra joined or hybrid joined, powered on and online. Windows 365, Azure Virtual Desktop, unenrolled and personal (BYOD) devices are not supported, and it is not available for tenants in the Switzerland North datacenter region.
- The Azure Virtual Desktop agent updates itself, and Learn states the update process cannot be controlled or managed.

## Cost and licensing

**Licence.** The Remote Help planning page requires "a Remote Help license for everyone targeted to use the service", both helpers and sharers. Unattended remote sign-in is a Remote Help capability, so that requirement applies to it.

**Which plans include it.** The Intune planning guide states that starting July 2026 Microsoft 365 E3 includes Intune Plan 2, Remote Help and Advanced Analytics, that E5 and E7 include everything in E3, and that customers on other plans can buy the Intune Suite as a separate subscription. The Intune Suite add-ons page lists Remote Help as a standalone add-on and as part of the Intune Suite. Microsoft's pages disagree on Intune Plan 2: the Intune licensing page lists Remote Help among Plan 2's capabilities, while the add-ons table does not tick Plan 2 for Remote Help and the Remote Help planning page says it requires a subscription in addition to Plan 1 or Plan 2.

**Meter.** No usage meter is documented for Remote Help; it is licensed per person.

**Indirect costs.** Packaging and deploying the Azure Virtual Desktop agent and bootloader as Win32 apps, a settings catalog profile to enable Remote Desktop, and the RBAC work for a custom role.

**Not yet published.** Learn states the sharer licence exemption only for Android dedicated devices with no signed-in user; it does not say whether a Windows device reached with nobody signed in needs a licensed sharer.

## Scope

- **Helpers:** users in the admin group of a role assignment that includes **Remote Help app - Windows unattended control remote sign-in**, together with **Remote Tasks - Offer remote assistance** and **Remote Assistance Connector - Read**. The built-in Help Desk Operator role does not include the Windows unattended permission.
- **Devices:** physical, corporate-owned, Intune-managed x64 Windows devices, Microsoft Entra joined or hybrid joined, with the Intune Management Extension, the Azure Virtual Desktop agent and bootloader, and Remote Desktop enabled. Helpers, sharers and devices must be in the same tenant.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). Learn states Remote Help is not supported in DoD tenants, and Windows unattended remote sign-in is not available for tenants in the Switzerland North datacenter region.
- **Roles to configure:** creating and assigning the custom role needs the Intune Role Administrator built-in role or a custom role with the Roles permissions.

## Governance guidance

### Before rollout
- Decide which helpdesk tier may hold unattended access, and create a dedicated custom Intune role with **Remote Help app - Windows unattended control remote sign-in** for them only.
- Create device groups that contain only the corporate Windows devices that need unattended support, to use as the role assignment's scope groups.
- Check that Remote Help is enabled for the tenant under **Tenant administration > Remote Help**, and that helpers and sharers hold a Remote Help licence.
- Agree with the security team which accounts helpers may use to sign in to devices, since the session runs with that account's rights.

### At rollout
- Deploy the Azure Virtual Desktop agent, then the bootloader with a dependency on the agent, as Win32 apps to the scoped device groups.
- Assign a settings catalog profile that sets **Allow users to connect remotely by using Remote Desktop Services** to Enabled for the same device groups.
- Assign the custom role to a small pilot helper group, scoped to a pilot device group.
- Tell users of in-scope devices that a helper can connect after 30 seconds without a response, and that signing back in reclaims the device.

### After rollout
- Review the **Remote Help sessions** tab for sessions of type unattended, and export them before the 30-day retention ends if you need longer records.
- Review the role assignment's admin groups and scope groups whenever helpdesk staff or device groups change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Remote Help, including unattended sessions, can be used in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Disabled by default. The request body sets remoteAssistanceState. Applies to all Remote Help, not only unattended sessions.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Remote Help › Settings › Enable Remote Help <a href="https://learn.microsoft.com/intune/remote-help/deploy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/remoteAssistanceSettings</code> <a href="https://learn.microsoft.com/graph/api/intune-remoteassistance-remoteassistancesettings-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which roles carry the Windows unattended control remote sign-in permission</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets rolePermissions. The built-in Help Desk Operator role does not include this permission.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which helpers hold the role and which devices they can reach unattended</strong><br><small>Group</small><br><small class="controls__note">The request body sets members and resourceScopes. Needs Intune Role Administrator or a custom role with Roles permissions.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › role › Assignments › + Assign › Basics › Admin Groups › Add groups › group › Scope (Groups) <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-deviceandappmanagementroleassignment-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether target Windows devices accept Remote Desktop connections</strong><br><small>Group</small><br><small class="controls__note">A prerequisite for unattended sessions. The request body sets settingInstance.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › Windows 10 and later › Settings catalog › Create › Basics › Configuration settings › Add settings › Allow users to connect remotely by using Remote Desktop Services <a href="https://learn.microsoft.com/intune/remote-help/deploy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for Windows unattended sessions only</strong><br><small>Tenant</small><br><small class="controls__note">The tenant Remote Help settings cover enabling Remote Help, unenrolled devices and chat; unattended access is granted through the role permission.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Record of Remote Help sessions, including unattended sessions</strong><br><small>Tenant</small><br><small class="controls__note">Records persist for 30 days on Microsoft servers. Only metadata is stored.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant admin › Remote Help › Remote Help sessions <a href="https://learn.microsoft.com/intune/remote-help/troubleshoot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/reports/getRemoteAssistanceSessionsReport</code> <a href="https://learn.microsoft.com/graph/api/intune-remoteassistance-devicemanagementreports-getremoteassistancesessionsreport?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

There is no separate tenant switch for unattended sessions: the tenant setting turns Remote Help on or off as a whole, and access to unattended sessions is decided by the role permission and the scope groups of its assignment. Permissions from several role assignments add up, so a helper in two assignments may reach more devices than either grants alone; see [scope tags and permission behaviour](https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role).

Conditional Access for helpers is set in Microsoft Entra after creating the Remote Assistance Service service principal, as the [Remote Help deployment page](https://learn.microsoft.com/intune/remote-help/deploy) describes; the planning page states Conditional Access policies for Remote Help are supported only on Windows and macOS. See also [/concepts/intune-rbac/](/concepts/intune-rbac/) and [/concepts/conditional-access/](/concepts/conditional-access/).

## Open questions

- Does a Windows device reached in an unattended session with nobody signed in need a licensed sharer, as attended sessions do? Watch the Remote Help planning page.
- When will the roadmap item move from In development to Launched, given that Learn already documents the procedure? Watch the roadmap and Message center.
- Will Microsoft add a tenant-level setting to allow or block Windows unattended sessions separately from Remote Help as a whole? Watch the Remote Help deployment page and the remoteAssistanceSettings Graph reference.
- Do Conditional Access policies apply to the helper's sign-in to Windows App in the browser during an unattended session? Watch the Remote Help deployment page.

<!-- rationale
risk: Medium. Nothing happens until an admin grants the Windows unattended control remote sign-in permission, but once granted a helper's session starts automatically if the device's user does not respond within 30 seconds.
cost: Medium. Helpers and sharers need a Remote Help licence: included in Microsoft 365 E3, E5 and E7 from July 2026, otherwise a standalone add-on or the Intune Suite.
impact: Low. Only helpers given the custom role and the users of the Windows devices scoped to it notice; users see a notification and a locked screen during a session.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].note; Scope: Roles to configure; Governance controls table / role: A custom role with the Roles permissions is sufficient to create and assign the unattended-support role. | Found: A custom role that includes the following permissions and actions: ... **Roles**: ... Assign ... Create ... Delete ... Read ... Update ... **Organization**: ... Read | Fix: Replace 'a custom role with Roles permissions' in controls[2].note, its rendered note and Scope with 'a custom role with Roles Assign, Create, Delete, Read and Update, plus Organization Read', as documented at https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Custom-role permissions are reached through Tenant administration > Roles > All roles > Create > Basics > Permissions. | Found: choose **Tenant administration** > **Roles** > **All roles** > **Create**. ... On the **Permissions** page, choose the permissions you want to use with this role. | Fix: The path stops on the right page; extend controls[1].ui and its rendered counterpart to 'Tenant administration > Roles > All roles > Create > Basics > Permissions > Remote Help app > Windows unattended control remote sign-in', using the permission listed on the cited custom-role page. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role
- [supported, minor] Scope: Roles to configure; controls[2].note / role: Intune Role Administrator is the built-in role needed to manage custom roles and assignments. | Found: To manage RBAC roles and assignments in Intune, your account must have one of the following permission sets: ... The Intune built-in role of **Intune Role Administrator**. Least privileged built-in role | Fix: Keep the role-assignment page's requirement, but append to Scope: 'Microsoft's custom-role creation page instead names Intune Service Administrator as the required Microsoft Entra role.' Cite https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role for that differing guidance. | Source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role
- [supported, minor] Risk assessment: Security & identity; Governance controls; Open questions / applicability: The Remote Help planning page highly recommends MFA or compliant-device Conditional Access for helper accounts. | Found: Requiring MFA or compliant device status for helper accounts through Conditional Access is highly recommended. | Fix: Keep the attributed recommendation but add: 'The Remote Help overview separately states that Remote Help Conditional Access policies apply to attended sessions and do not apply to unattended access.' Cite https://learn.microsoft.com/intune/remote-help/#platform-specific-capabilities. Replace the final Open questions bullet with that documented limitation rather than presenting unattended applicability as wholly unpublished. | Source: https://learn.microsoft.com/intune/remote-help/plan
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: Every control the governance checklist tells administrators to configure appears in the controls table. | Found: Checklist: 'Deploy the Azure Virtual Desktop agent, then the bootloader with a dependency on the agent, as Win32 apps'. The controls table covers tenant enablement, roles, role assignment, Remote Desktop, the absent unattended switch and session reporting, but not Win32 app deployment. | Fix: The At rollout step for deploying the agent and bootloader and configuring their dependency has no corresponding controls-table row. Record this checklist/table gap; do not add a control row as part of this correction.
-->
