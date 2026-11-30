---
title: "Microsoft Intune: Windows Backup for Organizations settings backup and restore at enrollment (GCC, GCC High, DoD)"
slug: "microsoft-intune-windows-backup-for-organizations-in-intune"
roadmapId: 501438
topic: "governance"
products: ["Microsoft Intune"]
summary: "Intune controls for backing up users' Windows settings and offering a restore page during device setup, listed for GCC, GCC High and DoD. Nothing happens until an admin configures it, and Learn says the feature isn't supported in Government cloud."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "December CY2025"
previewDate: "August CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Part of Microsoft Intune: Microsoft's Intune licensing page requires an Intune licence for any user or device that benefits from the service. The feature's Learn page names no Intune plan or add-on for it."
audiences: ["m365-admin","security","service-owner","end-user"]
tags: ["intune","windows-backup-for-organizations","windows-11","backup-and-recovery","restore","settings-catalog","conditional-access","microsoft-graph","gcc","gcc-high","dod"]
sources:
  - title: "Windows Backup for Organizations in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore"
    kind: "learn"
  - title: "Windows settings backup and restore overview"
    url: "https://learn.microsoft.com/windows/configuration/windows-backup/"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "windowsRestoreDeviceEnrollmentConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/intune-onboarding-windowsrestoredeviceenrollmentconfiguration?view=graph-rest-beta"
    kind: "docs"
  - title: "Microsoft 365 Roadmap item 501438"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501438"
    kind: "roadmap"
  - title: "Whether users see the restore page during Windows device enrollment (tenant-wide) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-onboarding-windowsrestoredeviceenrollmentconfiguration-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether devices back up users' Windows settings and Store app list (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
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
      call: "POST /beta/deviceManagement/configurationPolicies"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta"
    note: "Creates a settings catalog policy, the policy type Learn uses for Enable Windows backup. Set it to Disabled to stop scheduled backups."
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
roadmapModified: "2025-10-24T22:00:49"
changes:
  - date: "2026-11-30"
    note: "New briefing: tenant-wide restore page and backup policy with their Graph calls, and Learn's statement that the feature isn't supported in Government cloud."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 73
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "033f58a421fda098e5019ac8aea9330e"
---

## What's changing

Windows Backup for Organizations lets users back up their Windows settings and restore them on a new or reimaged PC, with the controls managed in Microsoft Intune. Microsoft is renaming it **Windows settings backup and restore**, and both names appear on Microsoft Learn during the transition.

There are two parts. **Backup** is a settings catalog policy (**Enable Windows backup**) assigned to groups. Once applied, a scheduled task runs every eight days and backs up the user's settings, preferences and the list of installed Microsoft Store apps. **Restore** is a tenant-wide enrollment setting (**Show restore page**). When it is on, a user setting up a Microsoft Entra joined PC sees a restore page after signing in during the out-of-box experience (OOBE), and can restore a backup from a previous device or set the PC up as new. Microsoft documents the restore setting's default as **Not configured**, which turns restore off for all devices, and describes the feature as opt-in and disabled by default.

The roadmap item lists this entry for GCC, GCC High and DoD with status In development, a preview target of August CY2025 and a general availability target of December CY2025. Both target dates have passed and the record has not been updated since October 2025. Microsoft also lists the feature for Worldwide under roadmap item 501437. **The sources disagree on availability for this item's clouds.** The Intune page lists as a known issue that "this feature isn't supported in Government cloud or 21Vianet", and the Windows page says it "is currently unavailable for GCCH and Sovereign clouds or China".

The Windows page also says that from Windows 11, version 26H2, backup is enabled by default for eligible devices whose backup policy is Not Configured. It lists devices "not in sovereign or restricted cloud environments" among the conditions, and says restore still has to be configured by administrators.

## Why it matters

For a government-cloud tenant, the first question is whether this works at all: the roadmap lists GCC, GCC High and DoD, but Microsoft's Intune documentation says the feature isn't supported in Government cloud. Do not plan a Windows 11 refresh around it until Microsoft's documentation and the admin centre in your own tenant agree that it is available.

Where it is available, the feature copies user settings and a Store app list into the organisation's tenant data store, and the enrollment restore setting is tenant-wide: the Graph reference calls it not targetable, so it reaches every device enrolled in the tenant. If nobody acts, Microsoft documents that restore stays off, and backup stays off unless the Windows 11, version 26H2 default applies to a device. That default excludes sovereign or restricted cloud environments.

## Risk assessment

**Data exposure**
- Backups hold user settings, preferences and the list of installed Microsoft Store apps, kept in the organisation tenant's data store. Administrators can read, export or delete a user's backup through Microsoft Graph beta (see the controls table).
- Users can stop their own backups in **Settings > Accounts > Windows backup** with the **Remember my preferences** and **Remember my apps** toggles. These toggles can be changed only when an administrator has enabled backup or Enterprise State Roaming.

**Security & identity**
- Restore needs the user to sign in with the same work or school account they used for the backup. Conditional Access policies for cloud applications can block the restore flow. Microsoft's fix is a custom policy that allows the Microsoft service with app ID d32c68ad-72d2-4acb-a0c7-46bb2cf93873, which is a change to your Conditional Access design that needs a security review.
- Users enrolling without a strong authentication method can meet a phishing-resistant MFA prompt for the restore app during OOBE. Microsoft suggests a Temporary Access Pass for Hyper-V virtual machines.

**Autonomy & actions**
- No change: the feature acts only on a user's own settings, at a user's choice on the restore page.

**Change & support**
- The restore page appears to every user enrolling a qualifying device once it is turned on. Restore is not supported for Hybrid Azure AD Join, self-deploying mode, Autopilot pre-provisioning technician flow, Autopilot reset, Group Policy or co-management enrollment, among other methods, so the help desk will see users who expected a restore and got none.

## Cost and licensing

**Licence.** Microsoft's [Intune licensing page](https://learn.microsoft.com/intune/fundamentals/licensing) states that an Intune licence is required for any user or device that benefits directly or indirectly from the Intune service. The [feature's Learn page](https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore) lists device, role and configuration requirements and names no Intune plan or add-on for this feature.

**Meter.** Microsoft publishes no separate meter or price for this feature at the time of writing (November 2026).

**Indirect costs.** Admin time to configure the two policies, review Conditional Access, test restore on each enrollment method you use, and brief the help desk.

## Scope

- **Clouds.** The roadmap record lists GCC, GCC High and DoD for this item. Microsoft Learn says the feature isn't supported in Government cloud and is unavailable for GCCH and Sovereign clouds. Treat availability as unconfirmed until both agree.
- **Backup.** Devices must be Microsoft Entra joined or Microsoft Entra hybrid joined, on Windows 10, version 22H2 or Windows 11, version 22H2 or later at the builds Learn lists.
- **Restore at OOBE.** Devices must be Microsoft Entra joined and on Windows 11, version 22H2 or later. The user must have at least one backup profile. Windows Autopilot profiles must use user-driven mode, not self-deploying mode.
- **Not supported.** Shared or userless devices, and Windows 11 SE, Windows 10 Holographic, IoT Core and TeamOS editions.
- **Roles.** Configuring the restore setting requires Intune Service Administrator permissions; the Windows page also allows Global administrator.
- **Prerequisite.** Configure the **Install Windows quality updates** setting in the enrollment status page profile.

## Governance guidance

### Before rollout
- Confirm in your own Intune admin centre and on the feature's Learn page whether Windows Backup and Restore is offered in your government cloud before planning around it.
- Decide whether the tenant wants restore at all, since **Show restore page** is tenant-wide and applies to every device enrolled in the tenant.
- Review Conditional Access policies with the security team for the restore-flow exception Microsoft describes for app ID d32c68ad-72d2-4acb-a0c7-46bb2cf93873.
- Check that your Autopilot profiles use user-driven mode and that the enrollment status page profile has **Install Windows quality updates** configured.

### At rollout
- Create the settings catalog policy with **Enable Windows backup** and assign it to a pilot group of users or devices first.
- Turn on **Show restore page** under **Devices > Enrollment > Windows > Windows Backup and Restore** only after the backup policy has run on pilot devices.
- Tell users what the restore page offers and that **Remember my preferences** and **Remember my apps** control what is backed up.

### After rollout
- Check restore results per device under **Devices > Windows** > device **> Enrollment**, in the **Windows Backup and Restore profile** row (statuses include Succeeded, Failed and No Backup Profiles).
- Delete a leaver's backup data through the Microsoft Graph beta delete operation, run by a holder of the Microsoft 365 Backup Administrator role.
- Set **Enable Windows Backup** to Disabled for groups that should not be backed up; the scheduled backup then stops running.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see the restore page during Windows device enrollment (tenant-wide)</strong><br><small>Tenant</small><br><small class="controls__note">Requires Intune Service Administrator. The request body sets state (notConfigured, enabled or disabled) on the windowsRestoreDeviceEnrollmentConfiguration.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Enrollment › Windows › Enrollment options › Windows Backup and Restore › Show restore page <a href="https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfigurationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-onboarding-windowsrestoredeviceenrollmentconfiguration-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether devices back up users' Windows settings and Store app list</strong><br><small>Group</small><br><small class="controls__note">Creates a settings catalog policy, the policy type Learn uses for Enable Windows backup. Set it to Disabled to stop scheduled backups.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Managed devices › Configuration › Create › Windows 10 and later › Settings Catalog › Sync your settings › Enable Windows backup <a href="https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/configurationPolicies</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Deleting a user's backed-up Windows settings data</strong><br><small>User</small><br><small class="controls__note">Caller needs the Microsoft 365 Backup Administrator Microsoft Entra role and UserWindowsSettings.ReadWrite.All (delegated only).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /beta/users/{user-id}@{tenant-id}/settings/windows</code> <a href="https://learn.microsoft.com/graph/api/windowssetting-delete?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The restore setting is a single tenant-level setting. The Graph reference describes its `state` property as "a tenant level default setting that is not targetable", applied during enrollment. Changing it does not affect devices already enrolled.
- Microsoft documents a second way to enable restore after enrollment: a settings catalog policy with **Enable Windows Restore** in the **Windows Backup And Restore** category, which can be assigned to groups. See [Windows settings backup and restore overview](https://learn.microsoft.com/windows/configuration/windows-backup/).
- Deleting backup data needs a different role from configuring the feature: the Graph delete call requires the Microsoft 365 Backup Administrator Microsoft Entra role and the delegated permission UserWindowsSettings.ReadWrite.All. Microsoft also publishes PowerShell scripts that wrap the same APIs (`Remove-WindowsBackup -UserId user@contoso.com`).
- The Windows page warns not to set EnableActivityFeed, PublishUserActivities, UploadUserActivities, EnableCDP or AllowConnectedDevices to Disabled, or Windows Backup doesn't apply.

## Open questions

- Will Microsoft support Windows Backup for Organizations in GCC, GCC High and DoD, as roadmap item 501438 lists, when Learn says it isn't supported in Government cloud? Watch the feature's Learn page and Message center.
- Do GCC tenants count as "sovereign or restricted cloud environments" for the Windows 11, version 26H2 default-on backup?
- Where is backed-up settings data stored for a government-cloud tenant, and how long is it kept after a user stops backing up?
- Will a roadmap status update replace the passed December CY2025 target for this item?

<!-- rationale
risk: Low. Microsoft documents restore as off until an administrator turns it on (default Not configured), describes the feature as opt-in, and excludes sovereign or restricted cloud environments from the Windows 11, version 26H2 default-on backup.
cost: Low. It sits inside Intune, which needs an Intune licence for each user or device that benefits; Microsoft publishes no separate charge for this feature. The known cost is admin time and testing.
impact: Low. Microsoft documents restore as off until an administrator turns it on. Once the tenant-wide restore page is on, every user who sets up a qualifying new or reset PC is offered a restore.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; controls[1].note; Governance controls table / command: POST /beta/deviceManagement/configurationPolicies is the automation equivalent for deciding whether Windows backup runs. | Found: Create a new deviceManagementConfigurationPolicy object. ... In the request body, supply a JSON representation for the deviceManagementConfigurationPolicy object. | Fix: Replace controls[1].api.call with 'POST /beta/deviceManagement/configurationPolicies/{deviceManagementConfigurationPolicyId}/settings' and api.docs with https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationsetting-create?view=graph-rest-beta. Replace the note's first sentence with 'Creates a setting in an existing settings catalog policy; the request body sets settingInstance for Enable Windows backup.' The cited policy-creation operation only creates the policy that will hold the setting. | Source: https://learn.microsoft.com/graph/api/intune-deviceconfigv2-devicemanagementconfigurationpolicy-create?view=graph-rest-beta
- [contradicted, blocker] Risk assessment: Autonomy & actions / behaviour: The feature acts only at the user's choice on the restore page. | Found: The backup scheduled task runs every eight days automatically. It backs up the user settings, preferences, and the list of installed Microsoft Store apps. | Fix: Replace the bullet with 'Once the backup policy is applied, backups run automatically every eight days. On the restore page, the user chooses whether to restore a previous backup or configure the device as new.' | Source: https://learn.microsoft.com/windows/configuration/windows-backup/
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / record: Microsoft also lists the feature for Worldwide under roadmap item 501437. | Found: Item 501437: "title": "Microsoft Intune: Windows Backup for organizations in Intune", "clouds": ["Worldwide (Standard Multi-Tenant)"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=501437 to sources for the separate Worldwide roadmap entry.
- [supported, minor] Risk assessment: Security & identity / behaviour: Users enrolling without a strong authentication method can encounter a phishing-resistant MFA prompt for restore during OOBE. | Found: Your organization enforces PRMFA through a Microsoft Entra ID authentication strength policy. ... You exclude the Microsoft Intune apps ... from that policy. ... User enrolls a device during OOBE without using a strong authentication method. | Fix: Replace the prompt sentence with 'When an authentication strength policy enforces phishing-resistant MFA and excludes the Microsoft Intune apps, a user enrolling during OOBE without a strong authentication method might encounter a phishing-resistant MFA prompt for the restore app.' | Source: https://learn.microsoft.com/windows/configuration/windows-backup/
- [supported, minor] Risk assessment: Change & support / availability: The Intune page lists Hybrid Azure AD Join, self-deployment, pre-provisioning technician flow, Autopilot reset, Group Policy and co-management enrollment as unsupported restore methods. | Found: The restore feature isn't supported with the following provisioning methods: ... Hybrid Azure AD Join ... Self-deployment mode ... Windows Autopilot reset flow ... Enrollment via Group Policy ... Enrollment via Configuration Manager co-management | Fix: Change 'Restore is not supported for' to 'The Intune page lists the enrollment restore experience as unsupported for'. Add the qualification 'The Windows overview separately documents first-sign-in restore after enrollment for Microsoft Entra joined or Microsoft Entra Hybrid joined devices.' The already-cited Windows overview describes that newer case. | Source: https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore
- [supported, minor] Scope: Backup / availability: Backup is supported on Windows 10 version 22H2 and Windows 11 version 22H2 or later at the documented builds. | Found: Windows 10, version 22H2 ... Windows 11, version 22H2 ... Windows 11, version 23H2 ... Windows 11, version 24H2 ... Devices running this version can still enroll in Intune and use eligible features, but functionality won't be guaranteed and can vary. | Fix: Add to the Scope: Backup bullet: 'Windows 10 is an allowed Intune version after its end of support, but Microsoft does not guarantee functionality and says it can vary.' | Source: https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore
- [supported, minor] Scope: Not supported / availability: The Intune page says the feature does not work for shared or userless devices. | Found: This feature doesn't work for shared or userless devices. | Fix: Attribute the shared-device statement explicitly: 'The Intune page lists shared or userless devices as a known unsupported case.' Add 'The Windows FAQ separately recommends disabling first-sign-in restore on Windows 365 Flex shared Cloud PCs because the experience can be unreliable.' Cite https://learn.microsoft.com/windows/configuration/windows-backup/faq, which describes that shared-PC case rather than a blanket inability to enable it. | Source: https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore
- [supported, minor] Governance guidance: At rollout / admin-path: The prose directs administrators to Show restore page through Devices > Enrollment > Windows > Windows Backup and Restore. | Found: Go to Devices > Enrollment. ... Select the Windows tab. ... Under Enrollment options, select Windows Backup and Restore. ... For Show restore page, select On. | Fix: Replace the prose path with 'Devices > Enrollment > Windows > Enrollment options > Windows Backup and Restore > Show restore page', matching controls[0].ui. The omitted Enrollment options is a heading rather than a separate selection. | Source: https://learn.microsoft.com/intune/device-enrollment/windows/enable-backup-restore
- [contradicted, minor] Governance guidance; Governance controls table / consistency: The checklist directs administrators to review controls that have no corresponding controls-table rows. | Found: Review Conditional Access policies with the security team ... Whether users see the restore page during Windows device enrollment (tenant-wide) ... Whether devices back up users' Windows settings and Store app list ... Deleting a user's backed-up Windows settings data | Fix: The Before rollout steps reviewing Conditional Access, Autopilot user-driven mode and Install Windows quality updates, and the After rollout step checking per-device reporting, have no corresponding controls-table rows. Do not add unverified rows in this correction.
- [supported, minor] summary / default: Nothing happens until an administrator configures the feature. | Found: To use this feature, an IT administrator must first configure backup and restore policies. ... Starting with Windows 11, version 26H2, Windows settings backup is enabled by default for eligible devices. | Fix: Replace 'Nothing happens until an admin configures it' with 'Restore requires admin configuration'. The body already explains the default-on backup exception and its sovereign-cloud exclusion, but the summary should not generalise the older opt-in description. | Source: https://learn.microsoft.com/windows/configuration/windows-backup/
-->
