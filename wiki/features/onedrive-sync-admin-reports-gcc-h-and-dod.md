---
title: "OneDrive: sync health reports in the Microsoft 365 Apps admin center for GCC High and DoD"
slug: "onedrive-sync-admin-reports-gcc-h-and-dod"
roadmapId: 496988
topic: "modern-work"
products: ["OneDrive"]
summary: "OneDrive sync admin reports, which show sync errors, app versions and Known Folder Move progress per device, now support GCC High and DoD. Devices report only after an administrator enables a policy on them."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "OneDrive is included in Microsoft 365 and Office 365 plans and SharePoint plans, and is also available as a standalone plan. No licence specific to sync admin reports is published at the time of writing (December 2026)."
audiences: ["m365-admin","service-owner"]
tags: ["onedrive","sync-app","telemetry","microsoft-365-apps","group-policy","intune","settings-catalog","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 496988"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496988"
    kind: "roadmap"
  - title: "OneDrive sync reports in the Apps Admin Center"
    url: "https://learn.microsoft.com/sharepoint/sync-health"
    kind: "learn"
  - title: "IT Admins - Use OneDrive policies to control sync settings"
    url: "https://learn.microsoft.com/sharepoint/use-group-policy"
    kind: "learn"
  - title: "Deploy and configure the OneDrive sync app for Mac"
    url: "https://learn.microsoft.com/sharepoint/deploy-and-configure-on-macos"
    kind: "learn"
  - title: "Overview of the Microsoft 365 Apps admin center"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview"
    kind: "learn"
  - title: "OneDrive for US government environments"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/onedrive"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Microsoft Graph national cloud deployments"
    url: "https://learn.microsoft.com/graph/deployments"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Which domain-joined Windows devices send sync health data to the dashboard"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Computer Configuration > Policies > Administrative Templates > OneDrive > Enable sync health reporting for OneDrive"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    api:
      kind: "other"
      call: "[HKLM\\SOFTWARE\\Policies\\Microsoft\\OneDrive]\"EnableSyncAdminReports\"=dword:00000001"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    note: "Device-level setting. If disabled or not configured, the device's data does not appear in the reports."
  - governs: "Which Intune-managed Windows devices send sync health data to the dashboard"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Configuration > new policy > Windows 10 and later > Settings catalog > Add settings > OneDrive > Enable sync health reporting for OneDrive"
      docs: "https://learn.microsoft.com/sharepoint/sync-health"
    api:
      kind: "other"
      call: "reg.exe add HKLM\\Software\\Policies\\Microsoft\\OneDrive /v EnableSyncAdminReports /t REG_DWORD /d 1"
      docs: "https://learn.microsoft.com/sharepoint/sync-health"
    note: "Intune Administrator sign-in. The reg.exe command is run from a Command Prompt opened as administrator on the device."
  - governs: "Which Mac devices send sync health data to the dashboard"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Configuration > new policy > macOS > Settings catalog > Add settings > OneDrive > Enable sync health reporting for OneDrive"
      docs: "https://learn.microsoft.com/sharepoint/sync-health"
    api:
      kind: "other"
      call: "EnableSyncAdminReports key set to 1 (integer) in /Library/Preferences/com.microsoft.OneDrive.plist"
      docs: "https://learn.microsoft.com/sharepoint/deploy-and-configure-on-macos"
    note: "Standalone edition path. The Mac App Store edition uses /Library/Containers/com.microsoft.OneDrive-mac/Data/Library/Preferences/com.microsoft.OneDrive-mac.plist."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-04T00:15:19"
changes:
  - date: "2026-12-02"
    note: "New briefing: sync health reports for GCC High and DoD, with the device setting by Group Policy, Intune and Mac .plist, the viewing roles and the differing endpoint guidance."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 81 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: added the GCC High and DoD Apps admin center addresses, noted that Microsoft Graph Data Connect export is not supported in these clouds, set licensing to included with OneDrive, changed 'error history' to 'error status' and removed the role-review checklist step."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 85
  confirmed: 84
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "e1e793f7cbfa0b274bde19212a4f5395"
---

## What's changing

Microsoft has added support for the OneDrive sync admin reports in the GCC High and DoD environments. The reports are the OneDrive sync health dashboard in the Microsoft 365 Apps admin center (Health > OneDrive Sync), which shows which devices have sync errors, which known folders (Desktop, Documents, Pictures) each device has moved into OneDrive through Known Folder Move, and which sync app version each device runs.

The dashboard has three tabs. **Overview** summarises devices with at least one sync issue, Known Folder Move progress and devices on the current app version. **Devices** lists each user, email address, device name, errors, known folders, app and operating system versions, and last synced and last reported times. **Issues** lists the error messages found and how many devices each affects.

Nothing is reported until an administrator acts. A device appears only after the **Enable sync health reporting for OneDrive** setting (registry value EnableSyncAdminReports) is enabled on it; Microsoft's policy reference says that if the setting is disabled or not configured, the device's data does not appear. The setup steps on Learn note that customers with Office 365 GCC High and DoD do not need the **Tenant Association Key** that other tenants generate.

The roadmap item lists the feature as Launched (General Availability) for GCC High and DoD, with a target of August CY2025, on Desktop and Mac.

## Why it matters

For GCC High and DoD tenants, this gives the help desk and the OneDrive service owner a per-device view of sync failures and Known Folder Move progress without asking users for screenshots of error messages. It is most useful during a Known Folder Move rollout or a sync app upgrade, where the **Known folders** and **Sync app version** cards show progress across the estate.

If nobody acts, devices do not send sync health data to the dashboard, because the setting must be enabled on each device you want reports from. Enabling it creates a new view of user and device information (names, email addresses, device names, error status) that several admin roles can browse, so decide who should see it before turning it on widely.

## Risk assessment

**Data exposure**
- Enabled devices report user name, email address, device name, known folders, error status and app and operating system versions to the dashboard. Device records are kept for 30 days by default before they expire from the report.
- Microsoft Graph Data Connect does not support national cloud deployments, including GCC High and DoD.

**Security & identity**
- Setup needs Office Apps Administrator or Microsoft 365 Administrator; after setup, Global Reader, Security Administrator, Office Apps Administrator and Reports Reader can view the dashboard. Review who holds Reports Reader and Global Reader, since they gain sight of per-user device data.

**Autonomy & actions**
- No change: the dashboard reports status; the page describes no action it takes on devices or files.

**Change & support**
- Reports take up to three days to appear after the setting is enabled, devices must be on for at least five hours, and clients do not report while the user is signed out. Forcing a device to report is unsupported, so set help desk expectations.
- The older SyncAdminReports registry key is no longer supported; devices using it do not appear. Use EnableSyncAdminReports.

## Cost and licensing

**Licence.** OneDrive is included in Microsoft 365 and Office 365 plans and SharePoint plans, and is also available as a standalone plan. No licence specific to sync admin reports is published at the time of writing (December 2026).

**Meter.** The sync reports page names no charge for the dashboard. The general sync reports page describes chargeable Microsoft Graph Data Connect exports, but Microsoft Graph Data Connect does not support GCC High or DoD.

**Indirect costs.** Admin time to deploy the device setting by Group Policy, Intune or a Mac .plist, and to stage the rollout at the pace Microsoft recommends.

## Scope

- **Clouds:** the roadmap item lists GCC High and DoD. Learn's setup steps say GCC High and DoD customers do not need a Tenant Association Key, and the page says the feature is not available to customers of Office 365 operated by 21Vianet.
- **Platforms:** Windows and macOS sync app, version 22.232 or later, on the Insiders, Production or Deferred update ring. For the Mac App Store edition, the dashboard shows the installed version but excludes these devices from the **Sync app version** card.
- **Roles:** Office Apps Administrator or Microsoft 365 Administrator to set up; Global Reader, Security Administrator, Office Apps Administrator or Reports Reader to view. The Intune setup steps sign in as an Intune Administrator.
- **Network:** the sync reports page says devices should allow connections to https://clients.config.office.net. The Microsoft 365 Apps admin center overview lists `*.office365.us` for GCC High and `*.apps.mil` and `*.office365.us` for DoD. The two pages give different addresses for these clouds.
- **Status:** Launched, General Availability, target August CY2025.

## Governance guidance

### Before rollout
- Decide which admins may view per-user sync data.
- Confirm with the network team which endpoints GCC High or DoD devices must reach for sync reporting, given that the sync reports page and the Apps admin center overview list different addresses.
- Check that pilot devices run OneDrive sync app 22.232 or later, and note whether any Macs use the Mac App Store edition, which uses a different .plist location.

### At rollout
- Enable **Enable sync health reporting for OneDrive** on a few test devices first, by Group Policy for domain-joined Windows devices or by an Intune settings catalog policy for Windows and macOS.
- Set the EnableSyncAdminReports key to 1 in the .plist for the edition installed on Macs managed by script, with OneDrive quit first.
- Widen the rollout at the pace Microsoft recommends: a few test devices per day, then up to 100 per day, then gradually up to 10,000 per day.

### After rollout
- Open the Microsoft 365 Apps admin center at Health > OneDrive Sync after three days and confirm the pilot devices appear on the **Devices** tab.
- Use the **Issues** tab to find errors affecting many devices, and the **Known folders** card to track Known Folder Move progress.
- Troubleshoot a missing Windows device by running reg.exe query HKLM\Software\Policies\Microsoft\OneDrive /v EnableSyncAdminReports as an administrator to confirm the setting applied.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which domain-joined Windows devices send sync health data to the dashboard</strong><br><small class="controls__note">Device-level setting. If disabled or not configured, the device's data does not appear in the reports.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Computer Configuration › Policies › Administrative Templates › OneDrive › Enable sync health reporting for OneDrive <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>[HKLM\SOFTWARE\Policies\Microsoft\OneDrive]&quot;EnableSyncAdminReports&quot;=dword:00000001</code> <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Intune-managed Windows devices send sync health data to the dashboard</strong><br><small class="controls__note">Intune Administrator sign-in. The reg.exe command is run from a Command Prompt opened as administrator on the device.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Configuration › new policy › Windows 10 and later › Settings catalog › Add settings › OneDrive › Enable sync health reporting for OneDrive <a href="https://learn.microsoft.com/sharepoint/sync-health" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>reg.exe add HKLM\Software\Policies\Microsoft\OneDrive /v EnableSyncAdminReports /t REG_DWORD /d 1</code> <a href="https://learn.microsoft.com/sharepoint/sync-health" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Mac devices send sync health data to the dashboard</strong><br><small class="controls__note">Standalone edition path. The Mac App Store edition uses /Library/Containers/com.microsoft.OneDrive-mac/Data/Library/Preferences/com.microsoft.OneDrive-mac.plist.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Configuration › new policy › macOS › Settings catalog › Add settings › OneDrive › Enable sync health reporting for OneDrive <a href="https://learn.microsoft.com/sharepoint/sync-health" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>EnableSyncAdminReports key set to 1 (integer) in /Library/Preferences/com.microsoft.OneDrive.plist</code> <a href="https://learn.microsoft.com/sharepoint/deploy-and-configure-on-macos" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Each row sets the same device value, EnableSyncAdminReports, by a different route: a device sends sync health data only when it is enabled there. Setting the Group Policy back to **Not configured** does not change a registry value already written, so set it to **Disabled** to stop a device reporting. On a device that does not meet the requirements (app version, update ring), the setting has no effect. Who can read the dashboard is decided by the admin roles listed under Scope. The Intune steps on Learn also tick a **Sync Admin Reports** setting that holds the Tenant Association Key, which GCC High and DoD customers do not need.

## Open questions

- Which endpoint must GCC High and DoD devices reach to send sync health data: https://clients.config.office.net, as the sync reports page says, or the `*.office365.us` and `*.apps.mil` addresses the Microsoft 365 Apps admin center overview lists for those clouds? Watch the sync reports page on Learn.
- Microsoft documents https://config.office365.us for GCC High and https://config.apps.mil for DoD access to the Microsoft 365 Apps admin center; the sync-health setup page links https://config.office.com.
- Microsoft Graph Data Connect does not support national cloud deployments, including GCC High and DoD.
- In the Intune settings catalog, should GCC High and DoD tenants leave the **Sync Admin Reports** key setting unticked, or tick it with an empty key?

<!-- rationale
risk: Low. Devices send no sync health data until an administrator enables the EnableSyncAdminReports setting on them; once enabled, the dashboard shows user names, email addresses and device names to admin roles.
cost: Low. The sync reports page names no licence for the dashboard; the known cost is admin time to deploy the device policy.
impact: Low. Only administrators see the dashboard; Microsoft's setup steps say the setting does not affect users.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The dashboard-monitoring checklist steps have no corresponding controls-table row. | Found: After rollout: Open the Microsoft 365 Apps admin center at Health > OneDrive Sync ... Use the Issues tab ... Known folders card. Controls table: only Windows Group Policy, Windows Intune and Mac reporting settings. | Fix: Remove the first two After rollout checklist bullets, which name dashboard monitoring without a corresponding table row. Keep the supported dashboard path and reporting descriptions in What's changing; do not add a new control row as part of this correction.
-->
