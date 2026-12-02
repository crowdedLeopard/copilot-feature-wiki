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
  model: "unknown"
  notes: "The OneDrive sync reports page lists sync app version, update ring, admin roles and network access as requirements and names no licence. No licence specific to sync admin reports is published at the time of writing (December 2026)."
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
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 77
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "432ededba0f98a11dacf8431839bbbe9"
---

## What's changing

Microsoft has added support for the OneDrive sync admin reports in the GCC High and DoD environments. The reports are the OneDrive sync health dashboard in the Microsoft 365 Apps admin center (Health > OneDrive Sync), which shows which devices have sync errors, which known folders (Desktop, Documents, Pictures) each device has moved into OneDrive through Known Folder Move, and which sync app version each device runs.

The dashboard has three tabs. **Overview** summarises devices with at least one sync issue, Known Folder Move progress and devices on the current app version. **Devices** lists each user, email address, device name, errors, known folders, app and operating system versions, and last synced and last reported times. **Issues** lists the error messages found and how many devices each affects.

Nothing is reported until an administrator acts. A device appears only after the **Enable sync health reporting for OneDrive** setting (registry value EnableSyncAdminReports) is enabled on it; Microsoft's policy reference says that if the setting is disabled or not configured, the device's data does not appear. The setup steps on Learn note that customers with Office 365 GCC High and DoD do not need the **Tenant Association Key** that other tenants generate.

The roadmap item lists the feature as Launched (General Availability) for GCC High and DoD, with a target of August CY2025, on Desktop and Mac.

## Why it matters

For GCC High and DoD tenants, this gives the help desk and the OneDrive service owner a per-device view of sync failures and Known Folder Move progress without asking users for screenshots of error messages. It is most useful during a Known Folder Move rollout or a sync app upgrade, where the **Known folders** and **Sync app version** cards show progress across the estate.

If nobody acts, devices do not send sync health data to the dashboard, because the setting must be enabled on each device you want reports from. Enabling it creates a new view of user and device information (names, email addresses, device names, error history) that several admin roles can browse, so decide who should see it before turning it on widely.

## Risk assessment

**Data exposure**
- Enabled devices report user name, email address, device name, known folders, error status and app and operating system versions to the dashboard. Device records are kept for 30 days by default before they expire from the report.
- Exporting the data through Microsoft Graph Data Connect copies it to Azure storage you manage; Microsoft's page advises planning access restrictions and retention before exporting.

**Security & identity**
- Setup needs Office Apps Administrator or Microsoft 365 Administrator; after setup, Global Reader, Security Administrator, Office Apps Administrator and Reports Reader can view the dashboard. Review who holds Reports Reader and Global Reader, since they gain sight of per-user device data.

**Autonomy & actions**
- No change: the dashboard reports status; the page describes no action it takes on devices or files.

**Change & support**
- Reports take up to three days to appear after the setting is enabled, devices must be on for at least five hours, and clients do not report while the user is signed out. Forcing a device to report is unsupported, so set help desk expectations.
- The older SyncAdminReports registry key is no longer supported; devices using it do not appear. Use EnableSyncAdminReports.

## Cost and licensing

**Licence.** The OneDrive sync reports page lists its requirements as sync app version 22.232 or later for Windows and macOS, a sync app on the Insiders, Production or Deferred ring, admin roles and network access, and names no licence. No licence specific to sync admin reports is published at the time of writing (December 2026).

**Meter.** The sync reports page names no charge for the dashboard. Exporting sync health data is a separate step: the page states that Microsoft Graph Data Connect and the Azure services used by your pipeline can incur charges.

**Indirect costs.** Admin time to deploy the device setting by Group Policy, Intune or a Mac .plist, and to stage the rollout at the pace Microsoft recommends.

## Scope

- **Clouds:** the roadmap item lists GCC High and DoD. Learn's setup steps say GCC High and DoD customers do not need a Tenant Association Key, and the page says the feature is not available to customers of Office 365 operated by 21Vianet.
- **Platforms:** Windows and macOS sync app, version 22.232 or later, on the Insiders, Production or Deferred update ring. For the Mac App Store edition, the dashboard shows the installed version but excludes these devices from the **Sync app version** card.
- **Roles:** Office Apps Administrator or Microsoft 365 Administrator to set up; Global Reader, Security Administrator, Office Apps Administrator or Reports Reader to view. The Intune setup steps sign in as an Intune Administrator.
- **Network:** the sync reports page says devices should allow connections to https://clients.config.office.net. The Microsoft 365 Apps admin center overview lists `*.office365.us` for GCC High and `*.apps.mil` and `*.office365.us` for DoD. The two pages give different addresses for these clouds.
- **Status:** Launched, General Availability, target August CY2025.

## Governance guidance

### Before rollout
- Decide which admins may view per-user sync data, and review who holds Reports Reader, Global Reader and Security Administrator, since these roles can open the dashboard once it is set up.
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
- At what address do GCC High and DoD administrators sign in to the Microsoft 365 Apps admin center to open Health > OneDrive Sync, given that the setup steps link https://config.office.com?
- Can GCC High and DoD tenants export the OneDriveSyncHealth and OneDriveSyncErrors datasets through Microsoft Graph Data Connect?
- In the Intune settings catalog, should GCC High and DoD tenants leave the **Sync Admin Reports** key setting unticked, or tick it with an empty key?

<!-- rationale
risk: Low. Devices send no sync health data until an administrator enables the EnableSyncAdminReports setting on them; once enabled, the dashboard shows user names, email addresses and device names to admin roles.
cost: Low. The sync reports page names no licence for the dashboard; the known cost is admin time to deploy the device policy, plus possible Azure and Microsoft Graph Data Connect charges if you export the data.
impact: Low. Only administrators see the dashboard; Microsoft's setup steps say the setting does not affect users.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: second paragraph / behaviour: Administrators can browse error history in the dashboard. | Found: Searched: 'OneDrive sync health error history' and 'sync health error history dashboard'; read sync-health Devices, Issues, export and limitations sections. Dashboard text describes current errors; historical extraction is described separately. | Fix: Replace 'error history' with 'error status' in Why it matters, matching the Devices tab description at https://learn.microsoft.com/sharepoint/sync-health.
- [contradicted, blocker] Open questions: admin-center sign-in address / absence: The GCC High and DoD Microsoft 365 Apps admin center sign-in addresses remain an open question. | Found: US Government Community (GCC) High customers can access the Microsoft 365 Apps admin center at https://config.office365.us Department of Defense (DoD) customers can access the Microsoft 365 Apps admin center at https://config.apps.mil | Fix: Replace the sign-in-address Open questions bullet with: 'Microsoft documents https://config.office365.us for GCC High and https://config.apps.mil for DoD access to the Microsoft 365 Apps admin center; the sync-health setup page links https://config.office.com.' Cite https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy. Do not claim that the cloud-policy page independently documents the OneDrive navigation. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [contradicted, blocker] Open questions: Graph Data Connect; Risk assessment; Cost and licensing; rationale: cost / absence: Whether GCC High and DoD can export the OneDrive sync datasets through Graph Data Connect is undocumented. | Found: Microsoft Graph Data Connect does not support any of the national cloud deployments. Microsoft Graph for US Government L4 (GCC High) Microsoft Graph for US Government L5 (DOD) | Fix: Replace the Graph Data Connect Open questions bullet with: 'Microsoft Graph Data Connect does not support national cloud deployments, including GCC High and DoD.' Cite https://learn.microsoft.com/graph/deployments. Replace the Data exposure export bullet with that same sentence. In Meter, replace the export discussion with: 'The general sync reports page describes chargeable Microsoft Graph Data Connect exports, but Microsoft Graph Data Connect does not support GCC High or DoD.' Remove 'plus possible Azure and Microsoft Graph Data Connect charges if you export the data' from the cost rationale. | Source: https://learn.microsoft.com/graph/deployments
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown. | Found: OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can also be purchased as a standalone plan. | Fix: Set licensing.model to 'included'. Replace licensing.notes and the Licence paragraph with: 'OneDrive is included in Microsoft 365 and Office 365 plans and SharePoint plans, and is also available as a standalone plan. No licence specific to sync admin reports is published at the time of writing (December 2026).' Cite https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description. This is the standard's product-level licensing understatement, not a feature-specific entitlement contradiction. | Source: https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist instructs administrators to review role assignments, but the controls table contains only device-reporting settings. | Found: review who holds Reports Reader, Global Reader and Security Administrator Control rows: Which domain-joined Windows devices ...; Which Intune-managed Windows devices ...; Which Mac devices send sync health data to the dashboard | Fix: The Before rollout instruction to review who holds Reports Reader, Global Reader and Security Administrator has no corresponding controls-table row. Remove that checklist instruction; retain the documented role information under Scope and the advice to decide who should see the data.
-->
