---
title: "Microsoft 365 companion apps (People, Files, Calendar) on the Windows 11 taskbar: retiring on 16 December 2026"
slug: "m365-m365-companion-apps-a-suite-of-apps-designed-to-enhance-productivity"
roadmapId: 486856
topic: "modern-work"
products: ["Microsoft 365","Windows"]
summary: "The companion apps that installed automatically on Windows 11 devices with Microsoft 365 Apps retire on 16 December 2026 and get no further security fixes. Administrators must stop deployments and uninstall them from managed devices."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "August CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft provided the companion apps at no extra cost with eligible Microsoft 365 or Office 365 licences. Users needed a commercial licence that includes both Exchange Online and SharePoint (OneDrive) Online."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["microsoft-365-apps","windows-11","intune","taskbar-pinning","powershell","feature-retirement"]
sources:
  - title: "Microsoft 365 Roadmap 486856"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=486856"
    kind: "roadmap"
  - title: "Microsoft 365 companion apps retirement"
    url: "https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement"
    kind: "learn"
  - title: "Overview of Microsoft 365 companion apps"
    url: "https://learn.microsoft.com/microsoft-365-apps/companions/overview"
    kind: "learn"
  - title: "Overview of the Microsoft 365 Apps admin center"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview"
    kind: "learn"
  - title: "Delete mobileAppAssignment"
    url: "https://learn.microsoft.com/graph/api/intune-apps-mobileappassignment-delete?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-updated-settings-for-the-m365-app-on-windows"]
controls:
  - governs: "Automatic installation of the companion apps through Microsoft 365 Apps updates"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Device Configuration > Modern App settings > Microsoft 365 companion apps > Enable automatic installation of Microsoft 365 companion apps"
      docs: "https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement"
    api: null
    note: "Microsoft has stopped automatic installation but does not clear this setting. Office Apps Administrator is the recommended role; Global Reader does not support the Modern App Settings page."
  - governs: "Intune assignments that install or offer the companion apps"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Windows > Microsoft 365 companion apps Win32 app > Manage > Properties > Assignments"
      docs: "https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement"
    api:
      kind: "graph"
      call: "DELETE /v1.0/deviceAppManagement/mobileApps/{mobileAppId}/assignments/{mobileAppAssignmentId}"
      docs: "https://learn.microsoft.com/graph/api/intune-apps-mobileappassignment-delete?view=graph-rest-1.0"
    note: "Delete the Required and Available for enrolled devices assignments. The Graph call needs DeviceManagementApps.ReadWrite.All or DeviceManagementConfiguration.ReadWrite.All and an active Intune licence."
  - governs: "Removal of installed companion apps from managed Windows devices"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Scripts and remediations > Platform scripts > Add > Windows 10 and later"
      docs: "https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement"
    api:
      kind: "powershell"
      call: "Remove-AppxPackage -Package $package.PackageFullName -AllUsers"
      docs: "https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement"
    note: "Part of Microsoft's uninstall script; run in the system context (Run this script using the logged on credentials: No) and in 64-bit PowerShell."
confidence: "high"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-03-04T00:15:19"
changes:
  - date: "2026-12-12"
    note: "New briefing: the companion apps retire on 16 December 2026; covers the automatic-installation setting, Intune assignments and Microsoft's uninstall script."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 72 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 77 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-23"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 75
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "b2b7595e809e503a058e0e7d8b7564d9"
---

## What's changing

Microsoft 365 companions are three Windows 11 taskbar apps (People, Files and Calendar) that give quick access to people, files and calendar, powered by Microsoft Graph. Microsoft Learn now states that Microsoft will retire all three on **December 16, 2026**, and that the apps "will be fully retired and nonfunctional before December 16, 2026". That is four days after this briefing was written.

The apps arrived without admin action: starting late October 2025, Windows 11 devices with Microsoft 365 Apps installed them silently as part of the update process, unless an administrator cleared the automatic-installation setting in the Microsoft 365 Apps admin center. They could also be deployed through Microsoft Intune or another distribution tool, or installed by users. Microsoft has stopped automatic installation through Microsoft 365 Apps updates, but Learn states that tenant admins must remove the apps from all devices where they are installed. Uninstalling one app uninstalls all of them.

The roadmap item lists the suite as Launched, General Availability, with a target of August CY2025, for Worldwide (Standard Multi-Tenant) on Desktop. The roadmap record does not mention the retirement; Microsoft Learn does, so the two sources now describe different stages of the product's life.

## Why it matters

This is a clean-up job with a hard date. Microsoft no longer provides updates and fixes, including security fixes, for the companion apps, so every device that still has them carries unsupported software until it is removed. Because the default was automatic installation, many tenants will have the apps on most Windows 11 devices with Microsoft 365 Apps without anyone having chosen them.

Nothing is lost in data terms: Learn states that removing the apps doesn't delete or affect Microsoft 365 data, because files, events and contacts live in Microsoft 365 services. The work is in three places: the Microsoft 365 Apps admin center setting, any Intune assignment that would reinstall the apps, and the uninstall itself. An Intune **Required** assignment left in place reinstalls the apps after they are removed.

## Risk assessment

**Data exposure**
- No new exposure from the retirement. The apps show what Microsoft 365 already holds: Learn says files in shared locations are accessible to team members with the appropriate permissions, and the People app shows external contacts a user has interacted with through Microsoft 365 services.

**Security & identity**
- The apps receive no further updates or security fixes. Learn's answer to any issue during the retirement period is to uninstall them, using the uninstall script deployed through Intune platform scripts (controls row 3).

**Autonomy & actions**
- No change: the apps act only when a user opens them.

**Change & support**
- Intune **Required** assignments reinstall the apps after removal, and **Available for enrolled devices** assignments let users reinstall them from Company Portal (row 2).
- Users on unmanaged devices must uninstall the apps themselves; expect helpdesk questions about where People, Files and Calendar went. Microsoft points users to Outlook and Teams for calendar and people, and to Windows Search Box, File Explorer, SharePoint and OneDrive for files.

## Cost and licensing

The retirement page states that Microsoft provided the companion apps at no extra cost with eligible Microsoft 365 or Office 365 licenses. The overview page states that users needed a commercial licence that includes both Exchange Online and SharePoint (OneDrive) Online, and lists the qualifying service plans (Exchange Online Plan 1, Plan 2 and Kiosk; SharePoint Plan 1, Plan 2 and Kiosk, and the Education SharePoint plans).

The cost of the retirement is admin time: clearing the setting, deleting Intune assignments, deploying the uninstall script, monitoring removal and telling users. The script uses the Microsoft Intune Management Extension, which Learn says Intune installs automatically when a PowerShell script is assigned. Graph calls for Intune require an active Intune licence for the tenant.

## Scope

- **Devices:** Windows 11 devices with Microsoft 365 Apps received the apps automatically from late October 2025; Learn states the apps can't be installed on 32-bit devices.
- **Users:** those with a commercial licence including Exchange Online and SharePoint (OneDrive) Online. Without Teams, calling and instant messaging in People, files shared through chats and meetings in Files, and Teams meetings and chats in Calendar were unavailable.
- **Roles:** the Microsoft 365 Apps admin center lists Office Apps Administrator as the recommended role, alongside Security Administrator and Global Administrator; Global Reader does not support the Modern App Settings page.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record. **Platform:** Desktop.
- **Unmanaged devices:** users must remove the apps themselves through Windows Settings > Apps > Installed apps.

## Governance guidance

### Before rollout
- Clear **Enable automatic installation of Microsoft 365 companion apps** under Modern App settings in the Microsoft 365 Apps admin center (row 1), as Microsoft recommends, so the setting does not suggest the apps are still wanted.
- Delete any **Required** and **Available for enrolled devices** assignments on the **Microsoft 365 companion apps Win32 app** entry in Intune (row 2), so Intune does not reinstall them.
- Remove installer links and deployment instructions for the apps from internal software catalogues and documentation.
- Send users Microsoft's announcement template, naming Outlook, Teams, Windows Search Box, File Explorer, SharePoint and OneDrive as the replacements.

### At rollout
- Deploy Microsoft's uninstall script as an Intune platform script for Windows 10 and later, in the system context and 64-bit PowerShell host, to the groups holding affected devices (row 3).
- Tell users of unmanaged devices to uninstall Microsoft 365 companions from Windows Settings > Apps > Installed apps.
- Remove the apps with another software-management tool where Intune is not used, running the script with administrator permissions.

### After rollout
- Review **Device status** for the uninstall platform script under Devices > Scripts and remediations > Platform scripts until no reporting device still has the apps.
- Check for a leftover **Required** assignment on any device where the apps reappear, then uninstall again.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Automatic installation of the companion apps through Microsoft 365 Apps updates</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft has stopped automatic installation but does not clear this setting. Office Apps Administrator is the recommended role; Global Reader does not support the Modern App Settings page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Device Configuration › Modern App settings › Microsoft 365 companion apps › Enable automatic installation of Microsoft 365 companion apps <a href="https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Intune assignments that install or offer the companion apps</strong><br><small>App</small><br><small class="controls__note">Delete the Required and Available for enrolled devices assignments. The Graph call needs DeviceManagementApps.ReadWrite.All or DeviceManagementConfiguration.ReadWrite.All and an active Intune licence.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Windows › Microsoft 365 companion apps Win32 app › Manage › Properties › Assignments <a href="https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/deviceAppManagement/mobileApps/{mobileAppId}/assignments/{mobileAppAssignmentId}</code> <a href="https://learn.microsoft.com/graph/api/intune-apps-mobileappassignment-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of installed companion apps from managed Windows devices</strong><br><small class="controls__note">Part of Microsoft's uninstall script; run in the system context (Run this script using the logged on credentials: No) and in 64-bit PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Scripts and remediations › Platform scripts › Add › Windows 10 and later <a href="https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-AppxPackage -Package $package.PackageFullName -AllUsers</code> <a href="https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Microsoft 365 Apps admin center setting only governs automatic installation through Microsoft 365 Apps updates, which Microsoft has already stopped; Learn notes that Microsoft's change won't clear the setting. The overview page gives the label as **Enable automatic installation of Microsoft 365 companion apps and Microsoft 365 Apps**, while the retirement page gives it without the last three words. Neither the setting nor the Intune assignments remove apps already installed: that takes the uninstall script. The script also removes the provisioned package (Remove-AppxProvisionedPackage) so new users on a device do not get the apps, and deletes the package's XPD inventory registry key. If the platform script fails, Intune retries it three times and then stops until the script or its settings change. Microsoft Learn documents no Graph or PowerShell operation for the Modern App settings page at the time of writing (December 2026).

## Open questions

- What happens on 16 December 2026 to copies still installed on devices that were never cleaned up: are they removed by Microsoft, or do they stay as non-functional apps? Watch the retirement page on Microsoft Learn.
- Will the roadmap item be updated to show the retirement, or a Message center post be sent to tenants? Watch Message center.
- Does uninstalling remove any data the apps stored locally on the device? The retirement page points to the Data Storage Notice in the Get started with Microsoft 365 companions support article.

<!-- rationale
risk: Medium. Microsoft no longer provides updates or security fixes for the companion apps, and they stay on devices until an administrator or user removes them; the data they show stays in Microsoft 365.
cost: Low. Microsoft provided the apps at no extra cost with eligible Microsoft 365 or Office 365 licences; the cost now is admin time to stop deployments, run the uninstall script and tell users.
impact: Medium. The apps were installed automatically on Windows 11 devices with Microsoft 365 Apps, so users who adopted them lose them from the taskbar and need to move to Outlook, Teams and File Explorer.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Autonomy & actions / behaviour: The apps act only when a user opens them. | Found: These tools are designed to launch automatically when you start your device—so your tools are ready the moment you are. | Fix: Remove 'the apps act only when a user opens them' from Risk assessment: Autonomy & actions. Microsoft's Get started article documents automatic startup; the overview also recommends configuring them as start-up apps. | Source: https://support.microsoft.com/office/get-started-with-microsoft-365-companions-a27df74a-cc41-4e74-8216-51091dc30194
- [contradicted, blocker] Open questions: local data / absence: Whether uninstalling removes data the apps stored locally is still an open question. | Found: Uninstalling the M365 companion apps will remove the related stored files. | Fix: Replace the final Open questions bullet with 'Microsoft states that uninstalling the M365 companion apps removes the related stored files; see Removing stored files in Get started with Microsoft 365 companions.' Link that sentence and add https://support.microsoft.com/office/get-started-with-microsoft-365-companions-a27df74a-cc41-4e74-8216-51091dc30194 to sources. | Source: https://support.microsoft.com/office/get-started-with-microsoft-365-companions-a27df74a-cc41-4e74-8216-51091dc30194
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; Why it matters; Risk assessment: Security & identity; rationale: risk / behaviour: Microsoft no longer provides updates or fixes, including security fixes, for the companion apps. | Found: Microsoft no longer provides updates and fixes, including security fixes, for the companion apps. | Fix: After this statement in Why it matters, add: 'The overview still describes frequent updates and bug fixes, whereas the retirement guidance says updates and fixes have ended.' The conflicting text is under Updates and support at https://learn.microsoft.com/microsoft-365-apps/companions/overview. | Source: https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Companion-app assignments are under Intune admin center > Apps > Windows > Microsoft 365 companion apps Win32 app > Manage > Properties > Assignments. | Found: Select the Microsoft 365 companion apps Win32 app entry, and then select Manage > Properties. [...] Scroll down to Assignments, and select Edit to change the assignments. | Fix: Complete controls[1].ui.path and its rendered table path as 'Apps > Windows > Microsoft 365 companion apps Win32 app > Manage > Properties > Assignments > Edit'. The existing path reaches the right page but stops before editing the assignments. | Source: https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: At rollout / admin-path: The Intune script-deployment route is Devices > Scripts and remediations > Platform scripts > Add > Windows 10 and later. | Found: In the Intune admin center, go to Devices > Scripts and remediations > Platform scripts > Add > Windows 10 and later. [...] In Script settings, enter the following properties [...] Script location | Fix: Extend controls[2].ui.path and its rendered table path to 'Devices > Scripts and remediations > Platform scripts > Add > Windows 10 and later > Basics > Script settings > Script location', reaching the script-selection control. Keep the existing system-context and 64-bit note. | Source: https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement
- [supported, minor] Scope: Unmanaged devices; Governance guidance: At rollout / admin-path: Users can remove the apps through Windows Settings > Apps > Installed apps. | Found: To uninstall, go to Windows Settings > Apps > Installed apps, search for Microsoft 365 companions, and select the … menu next to it. Select Uninstall, and then confirm. | Fix: Complete both occurrences of this path as 'Windows Settings > Apps > Installed apps > Microsoft 365 companions > Uninstall'. The current path reaches the list but omits the app and uninstall control. | Source: https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement
-->
