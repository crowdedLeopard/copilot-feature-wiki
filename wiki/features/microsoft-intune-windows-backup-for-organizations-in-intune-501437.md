---
title: "Microsoft Intune: Windows Backup for Organizations settings backup and restore at enrollment (Worldwide)"
slug: "microsoft-intune-windows-backup-for-organizations-in-intune-501437"
roadmapId: 501437
topic: "governance"
products: ["Microsoft Intune"]
summary: "Intune controls for backing up users' Windows settings and offering a restore page during device setup, for Worldwide tenants. Restore is off until an admin turns it on; Windows 11, version 26H2 turns backup on by default unless a policy is set."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "October CY2025"
previewDate: "August CY2025"
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Microsoft Intune: Microsoft's Intune licensing page requires an Intune licence for any user or device that benefits from the service. The feature's Learn page names no Intune plan or add-on for it."
audiences: ["m365-admin","security","service-owner","end-user"]
tags: ["intune","windows-backup-for-organizations","windows-11","restore","settings-catalog","conditional-access","microsoft-graph","backup-and-recovery"]
sources:
  - title: "Windows Backup for Organizations in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore"
    kind: "learn"
  - title: "Windows settings backup and restore overview"
    url: "https://learn.microsoft.com/windows/configuration/windows-backup/"
    kind: "learn"
  - title: "Windows settings backup and restore policy settings"
    url: "https://learn.microsoft.com/windows/configuration/windows-backup/policy-settings"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 501437"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501437"
    kind: "roadmap"
  - title: "Whether users see the restore page during Windows device enrollment (tenant-wide) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-onboarding-windowsrestoredeviceenrollmentconfiguration-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether devices back up users' Windows settings and Store app list (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Deleting a user's backed-up Windows settings data (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/windowssetting-delete?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["conditional-access","m365-dedicated-backup-administrator-role-for-m365-backup"]
controls:
  - governs: "Whether users see the restore page during Windows device enrollment (tenant-wide)"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Enrollment > Windows > Enrollment options > Windows Backup and Restore > Show restore page"
      docs: "https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfigurationId}"
      docs: "https://learn.microsoft.com/graph/api/intune-onboarding-windowsrestoredeviceenrollmentconfiguration-update?view=graph-rest-beta"
    note: "Requires Intune Service Administrator. The request body sets state (notConfigured, enabled or disabled) on the windowsRestoreDeviceEnrollmentConfiguration."
  - governs: "Whether devices back up users' Windows settings and Store app list"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Managed devices > Configuration > Create > Windows 10 and later > Settings Catalog > Sync your settings > Enable Windows backup"
      docs: "https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta"
    note: "Adds a setting to a settings catalog policy; the request body sets settingInstance. Set Enable Windows Backup to Disabled to stop scheduled backups."
  - governs: "Deleting a user's backed-up Windows settings data"
    scope: "user"
    ui: null
    api:
      kind: "graph"
      call: "DELETE /beta/users/{user-id}@{tenant-id}/settings/windows"
      docs: "https://learn.microsoft.com/graph/api/windowssetting-delete?view=graph-rest-beta"
    note: "Caller needs the Microsoft 365 Backup Administrator Microsoft Entra role and UserWindowsSettings.ReadWrite.All (delegated only)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2025-09-10T23:15:44"
changes:
  - date: "2026-11-30"
    note: "New briefing for the Worldwide roadmap item: tenant-wide restore page and backup policy with their Graph calls, and the Windows 11, version 26H2 default-on backup."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 83 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the default state to on and impact to high for the Windows 11, version 26H2 default-on backup; removed checklist steps for controls that have no row in the table."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-20"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 80
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "9f9f2ad30a341bc62780fa7a746d43e3"
---

## What's changing

Windows Backup for Organizations lets users back up their Windows settings and restore them on a new or reimaged PC, with the backup and restore controls managed in Microsoft Intune. Microsoft is renaming it **Windows settings backup and restore**, and both names appear on Microsoft Learn during the transition. This briefing covers roadmap item 501437, which lists the feature for Worldwide (Standard Multi-Tenant); Microsoft lists the same feature for GCC, GCC High and DoD under item 501438.

There are two parts. **Backup** is a settings catalog policy (**Enable Windows backup**) assigned to groups. Once it applies, a scheduled task backs up the user's settings, preferences and list of installed Microsoft Store apps every eight days. **Restore** is a tenant-wide enrollment setting (**Show restore page**). When it is on, a user setting up a Microsoft Entra joined PC sees a restore page after signing in during the out-of-box experience (OOBE), and can restore a backup from a previous device or set the PC up as new. Microsoft's Windows page describes the feature as opt-in and disabled by default, and the Intune page gives the restore setting's default as **Not configured**, which turns restore off for all devices.

One exception matters for Worldwide tenants. The Windows page says that from Windows 11, version 26H2, backup is enabled by default for eligible devices whose backup policy is **Not Configured**, excluding devices in privacy sensitive countries or regions and in sovereign or restricted cloud environments. A policy explicitly set to enabled or disabled is still honoured, and restore still has to be configured by administrators.

The roadmap record shows status In development, a preview target of August CY2025 and a general availability target of October CY2025; both targets have passed and the record has not changed since September 2025. Microsoft Learn already documents both settings in the Microsoft Intune admin center, so check your own tenant rather than the roadmap status.

## Why it matters

This puts a copy of each user's Windows preferences and Store app list into the organisation tenant's data store, and makes restore a single tenant-wide switch: once **Show restore page** is on, it applies to every Windows device enrolled afterwards. For a Windows 11 refresh this can cut the time users spend rebuilding their desktop, but restore depends on sign-in working during OOBE, so Conditional Access design and the enrollment method decide whether it works.

If nobody acts, Microsoft documents that restore stays off and backup stays off, except that devices on Windows 11, version 26H2 or later back up by default where the backup policy is not configured. A tenant that does not want those backups needs to set the backup policy to Disabled explicitly.

## Risk assessment

**Data exposure**
- Backups hold user settings, preferences and the list of installed Microsoft Store apps in the organisation tenant's data store. The Windows backup page in Settings also lists an **Accounts, WiFi networks and passwords** group, which the **Don't sync passwords** policy keeps from syncing.
- Microsoft documents reading, exporting and deleting a user's backup through Microsoft Graph beta APIs or PowerShell scripts that wrap them (see the controls table).

**Security & identity**
- Conditional Access for cloud applications might prevent the user obtaining an access token, which breaks restore. Microsoft's fix is a custom policy that allows the Microsoft service with app ID d32c68ad-72d2-4acb-a0c7-46bb2cf93873, a Conditional Access change that needs a security review.
- Where an authentication strength policy enforces phishing-resistant MFA and excludes the Intune apps, a user enrolling without a strong method might get a phishing-resistant MFA prompt for the restore app. For Hyper-V virtual machines Microsoft suggests considering a Temporary Access Pass.

**Autonomy & actions**
- Once the backup policy applies, backups run automatically every eight days. On the restore page the user chooses whether to restore a backup or set the device up as new.

**Change & support**
- The Intune page lists provisioning methods where restore isn't supported, including Hybrid Azure AD Join, self-deployment mode, the technician flow of Autopilot pre-provisioning, Autopilot reset, Group Policy enrollment and Configuration Manager co-management enrollment. Users enrolled that way get no restore page, which the help desk should expect.
- The feature doesn't work for shared or userless devices.

## Cost and licensing

**Licence.** Microsoft's [Intune licensing page](https://learn.microsoft.com/intune/fundamentals/licensing) states that an Intune licence is required for any user or device that benefits directly or indirectly from the Intune service. The [feature's Learn page](https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore) lists device, role and configuration requirements and names no Intune plan or add-on for this feature.

**Meter.** Microsoft publishes no separate meter, price or storage charge for these backups at the time of writing (November 2026).

**Indirect costs.** Admin time to set both policies, review Conditional Access, test restore on each enrollment method you use, and brief the help desk.

## Scope

- **Cloud.** Worldwide (Standard Multi-Tenant), as the roadmap record lists it. The Windows page says the feature is currently unavailable for GCCH and Sovereign clouds or China.
- **Backup.** Devices must be Microsoft Entra joined or Microsoft Entra hybrid joined, on Windows 10, version 22H2 or Windows 11, version 22H2 or later at the builds Learn lists. The two Learn pages give different Windows 10 builds (19044.6216 on the Intune page, 19045.6216 on the Windows page).
- **Restore at OOBE.** Devices must be Microsoft Entra joined and on Windows 11, version 22H2 or later; the user must have at least one backup profile; Windows Autopilot profiles must use user-driven mode, not self-deploying mode.
- **Restore at first sign-in.** The Windows page also documents restore at a user's first sign-in after enrollment, on Windows 11, version 24H2 or 25H2 at the builds it lists, enabled through a device configuration policy applied after enrollment.
- **Not supported.** Windows 11 SE, Windows 10 Holographic, IoT Core and TeamOS editions.
- **Roles.** The restore setting needs Intune Service Administrator permissions; the Windows page also allows Global administrator.
- **Prerequisite.** Configure **Install Windows quality updates** in the enrollment status page profile.

## Governance guidance

### Before rollout
- Decide whether you want backups, then set **Enable Windows backup** explicitly to Enabled or Disabled for your Windows groups, so the Windows 11, version 26H2 default does not decide for you.
- Test restore on a pilot Entra joined device under your Conditional Access and authentication strength policies.
- List which of your enrollment methods support restore, and use user-driven Autopilot for refresh devices where you want restore.

### At rollout
- Turn **Show restore page** on (Intune Service Administrator) once backups exist for the users being refreshed; it is applied at enrollment, to every Windows device enrolled afterwards.
- Tell users what the restore page offers and that **Remember my preferences** and **Remember my apps** in Settings stop their own backups.

### After rollout
- Review each device's **Windows Backup and Restore profile** status on its Enrollment page in the Intune admin center (for example Succeeded, Failed, No Backup Profiles, Setup as New PC Selected).
- Agree with HR and privacy owners how leavers' backups are deleted, using the Graph delete call or Microsoft's **Remove-WindowsBackup** script.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see the restore page during Windows device enrollment (tenant-wide)</strong><br><small>Tenant</small><br><small class="controls__note">Requires Intune Service Administrator. The request body sets state (notConfigured, enabled or disabled) on the windowsRestoreDeviceEnrollmentConfiguration.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Enrollment › Windows › Enrollment options › Windows Backup and Restore › Show restore page <a href="https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfigurationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-onboarding-windowsrestoredeviceenrollmentconfiguration-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether devices back up users' Windows settings and Store app list</strong><br><small>Group</small><br><small class="controls__note">Adds a setting to a settings catalog policy; the request body sets settingInstance. Set Enable Windows Backup to Disabled to stop scheduled backups.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Managed devices › Configuration › Create › Windows 10 and later › Settings Catalog › Sync your settings › Enable Windows backup <a href="https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Deleting a user's backed-up Windows settings data</strong><br><small>User</small><br><small class="controls__note">Caller needs the Microsoft 365 Backup Administrator Microsoft Entra role and UserWindowsSettings.ReadWrite.All (delegated only).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /beta/users/{user-id}@{tenant-id}/settings/windows</code> <a href="https://learn.microsoft.com/graph/api/windowssetting-delete?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The restore setting is tenant-wide: the Graph reference calls it a tenant level default setting that is not targetable and is applied during enrollment, and the Windows page says enrollment policy changes don't apply to devices already enrolled. For restore at first sign-in on enrolled devices, the Windows page documents a separate settings catalog setting, **Enable Windows Restore** (category **Windows Backup And Restore**), assigned to groups.
- Disabling the backup policy stops scheduled backups. Deleting data already backed up is a separate Graph call, which needs the Microsoft 365 Backup Administrator Microsoft Entra role and the delegated UserWindowsSettings.ReadWrite.All permission. Microsoft also publishes PowerShell scripts that wrap the same APIs (**Get-WindowsBackup**, **Remove-WindowsBackup**).
- Which setting groups are backed up is set by the Sync your settings policies on the [policy settings page](https://learn.microsoft.com/windows/configuration/windows-backup/policy-settings), such as **Do not sync** and **Don't sync passwords**, given there as CSP and Group Policy paths.
- The Windows page says to use either Group Policy or CSP for this feature, not both, and not to set EnableActivityFeed, PublishUserActivities, UploadUserActivities, EnableCDP or AllowConnectedDevices to Disabled, or Windows Backup doesn't apply.

## Open questions

- When will Windows 11, version 26H2 reach your devices, and which countries or regions count as privacy sensitive for the default-on backup exclusion? Watch the Windows settings backup and restore overview.
- How long are backups kept in the organisation tenant's data store after a user stops backing up or leaves? Watch the Intune Learn page.
- Will roadmap item 501437 move to Launched, and will Message center announce general availability for Worldwide tenants?
- Will the Intune admin center offer a way to view or delete a user's backup without Graph or the scripts? Watch the Intune Learn page.

<!-- rationale
risk: Medium. Settings, the Store app list and possibly the Wi-Fi and passwords group are copied to the tenant's data store, backup turns on by default from Windows 11, version 26H2, and restore can need a Conditional Access exception.
cost: Low. Covered by the Intune licence users and devices already need; Microsoft publishes no separate meter or price, so the cost is admin time for policies, Conditional Access review and testing.
impact: High. Backup becomes enabled by default for eligible Windows 11, version 26H2 devices with an unconfigured backup policy; restore still requires administrator configuration.
-->

<!-- verifier-findings (2026-12-20, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; summary; What's changing; Why it matters; rationale: impact / default: Backup is on by default from Windows 11 version 26H2 for eligible devices with an unconfigured backup policy, excluding privacy-sensitive regions and sovereign or restricted clouds. | Found: Starting with Windows 11, version 26H2, Windows settings backup is enabled by default for eligible devices. ... Not in privacy sensitive countries or regions. ... Not in sovereign or restricted cloud environments. ... With the backup policy in a Not Configured state | Fix: Keep defaultState as on and the qualified 26H2 statement. Append: 'The SettingsSync CSP reference still says an unconfigured backup policy prevents backup, whereas the Windows overview documents the 26H2 default-on exception.' Cite https://learn.microsoft.com/windows/client-management/mdm/policy-csp-settingssync#enablewindowsbackup. | Source: https://learn.microsoft.com/windows/configuration/windows-backup/
- [supported, minor] What's changing; Risk assessment: Autonomy & actions / behaviour: After the backup policy applies, a scheduled task runs automatically every eight days. | Found: The backup scheduled task runs every eight days automatically. | Fix: Keep the eight-day interval. Append: 'The Windows FAQ's comparison table calls the schedule weekly, although its on-demand backup answer also says every eight days.' Cite https://learn.microsoft.com/windows/configuration/windows-backup/faq. | Source: https://learn.microsoft.com/windows/configuration/windows-backup/
- [supported, minor] Scope: Cloud / availability: The Windows overview says the feature is currently unavailable in GCCH, Sovereign clouds or China. | Found: This feature is currently unavailable for GCCH and Sovereign clouds or China. | Fix: Append: 'The Intune feature page states a broader restriction: the feature is not supported in Government cloud or 21Vianet.' Keep the separate roadmap coverage statements. The existing source https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore supports the addition. | Source: https://learn.microsoft.com/windows/configuration/windows-backup/
- [supported, minor] Scope: Restore at first sign-in / availability: The Windows overview documents first-sign-in restore after enrollment on Windows 11 version 24H2 or 25H2 at specified builds. | Found: Restore requirements during first sign-in ... Windows 11, version 24H2 build 26100.7922 or later ... Windows 11, version 25H2 build 26200.7922 or later ... The device already completed enrollment. | Fix: Append: 'The Windows FAQ's comparison table and on-demand restore answer still say restore is available during OOBE only, although the FAQ also documents first-sign-in restore for Cloud PCs.' Cite https://learn.microsoft.com/windows/configuration/windows-backup/faq. | Source: https://learn.microsoft.com/windows/configuration/windows-backup/
- [supported, minor] Risk assessment: Data exposure; Governance controls: third bullet; rationale: risk / applicability: The policy reference describes the Accounts, WiFi networks and passwords group and a Don't sync passwords policy that prevents its synchronization. | Found: Prevent the Accounts, WiFi networks and passwords group from syncing to and from this PC. This turns off and disables the Accounts, WiFi networks and passwords option on the Accounts > Windows backup page in Settings. | Fix: Remove 'and possibly the Wi-Fi and passwords group' from the risk rationale. After the Data exposure sentence about this policy, append: 'The Windows backup catalog marks the Accounts, WiFi networks and passwords group as not backed up, although the policy reference describes its sync control.' Cite https://learn.microsoft.com/windows/configuration/windows-backup/catalog, which marks the group with a cross. | Source: https://learn.microsoft.com/windows/configuration/windows-backup/policy-settings
- [contradicted, minor] Governance guidance: At rollout and After rollout; Governance controls table / consistency: Every control named in the governance checklist has a corresponding controls-table row. | Found: Checklist: 'Remember my preferences' and 'Remember my apps'; 'Review each device's Windows Backup and Restore profile status'. Table: restore page, backup policy, deleting backed-up data only. | Fix: Change the At rollout bullet to 'Tell users what the restore page offers.' Remove the After rollout bullet beginning 'Review each device's Windows Backup and Restore profile status'. These checklist controls have no table rows; do not add rows.
-->
