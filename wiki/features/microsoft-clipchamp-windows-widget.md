---
title: "Microsoft Clipchamp: Windows 11 widget to start screen and camera recordings and new video projects"
slug: "microsoft-clipchamp-windows-widget"
roadmapId: 488099
topic: "modern-work"
products: ["Microsoft Clipchamp"]
summary: "A Clipchamp widget for Windows 11 gives users a shortcut to screen recording, camera recording and new video projects. It is launched; no widget-specific admin setting is documented, so review it against your Windows widgets policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Clipchamp service description says Clipchamp Standard is included for Microsoft 365 E3, E5, Business Premium and Business Standard and Office 365 E3, E5, Business Premium and Business Standard users. No licence or charge specific to the widget is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["clipchamp","windows-11","group-policy","licensing"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Clipchamp: Windows Widget"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=488099"
    kind: "roadmap"
  - title: "Features in Microsoft Clipchamp"
    url: "https://learn.microsoft.com/clipchamp/features-clipchamp"
    kind: "learn"
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Policy CSP - NewsAndInterests"
    url: "https://learn.microsoft.com/windows/client-management/mdm/policy-csp-newsandinterests"
    kind: "learn"
  - title: "Windows 11 overview"
    url: "https://learn.microsoft.com/windows/whats-new/windows-11-overview"
    kind: "learn"
  - title: "Integrate with the widget picker"
    url: "https://learn.microsoft.com/windows/apps/design/widgets/widgets-picker-integration"
    kind: "learn"
  - title: "Product names and service plan identifiers for licensing"
    url: "https://learn.microsoft.com/entra/identity/users/licensing-service-plan-reference"
    kind: "learn"
  - title: "Whether a user's licence includes the Microsoft Clipchamp service (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Whether a user's licence includes the Microsoft Clipchamp service (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-clipchamp-copilot-video-creation-updates","m365-copilot-create-videos-in-the-clipchamp-start-page","group-policy","licensing"]
controls:
  - governs: "Whether the Windows widgets experience, including the Clipchamp widget, is allowed on a device"
    scope: "other"
    ui:
      surface: "Group Policy"
      path: "Computer Configuration > Administrative Templates > Windows Components > Widgets > Allow widgets"
      docs: "https://learn.microsoft.com/windows/client-management/mdm/policy-csp-newsandinterests"
    api:
      kind: "other"
      call: "./Device/Vendor/MSFT/Policy/Config/NewsAndInterests/AllowNewsAndInterests"
      docs: "https://learn.microsoft.com/windows/client-management/mdm/policy-csp-newsandinterests"
    note: "Device scope; Windows 11, version 21H2 and later. Value 0 is Not allowed; 1 (default) is Allowed. Applies to the entire widgets experience, not to Clipchamp alone."
  - governs: "Whether a user's licence includes the Microsoft Clipchamp service"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses > Turn apps and services on or off"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId \"<UPN>\" -AddLicenses $addLicenses -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    note: "The DisabledPlans property in -AddLicenses carries the service plan ID; the Microsoft Clipchamp plan is a1ace008-72f3-4ea0-8dac-33b3a23a2472. Effect on the widget is not stated."
  - governs: "Setting that hides or disables the Clipchamp widget alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Clipchamp-specific widget setting at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-12T00:15:53"
changes:
  - date: "2026-12-07"
    note: "New briefing: Clipchamp widget for Windows 11, with the Windows widgets policy and Clipchamp licence controls that apply today."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 61 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 61
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "d52c8f65c1cb38ceb0c72a5673d14861"
---

## What's changing

Microsoft Clipchamp now has a widget for Windows 11. The roadmap item states that it gives Windows 11 users a quick way to launch screen recording, camera recording and to create video projects.

Microsoft Learn does not describe this widget yet at the time of writing (December 2026), so what is known about its behaviour is the roadmap's description. Microsoft has not stated whether the widget is added to users' Widgets Board automatically or whether each user adds it. Windows' own developer documentation describes the Widgets Board as having a widget picker that lets users choose which available widgets to add to the board.

The roadmap record lists the item as **Launched**, in **General Availability**, for the **Worldwide (Standard Multi-Tenant)** cloud on **Desktop**, with a target date of May CY2025.

## Why it matters

The widget is another entry point into Clipchamp recording rather than a new capability: screen and camera recording are already offered from the Clipchamp homepage, player page and editor. For most tenants the question is whether the extra entry point fits the way Windows widgets are managed on corporate devices, and whether help desk staff should expect questions about it.

Microsoft has not stated what happens on arrival, so plan on the basis that no source says existing Clipchamp behaviour changes. The Windows **Allow widgets** policy, which applies to the entire widgets experience, is the device control that already reaches it.

## Risk assessment

**Data exposure**
- The widget starts recordings and projects in Clipchamp. Microsoft's Clipchamp service description says video projects are stored on OneDrive or SharePoint, where existing sharing, retention and data loss prevention settings apply. Where recordings started from the widget are saved is not described (see Open questions).

**Security & identity**
- No change described: Microsoft has not said which account the widget signs in with. Confirm on a test device that it uses the user's work account before announcing it.

**Autonomy & actions**
- No change: the widget launches recordings a user starts; nothing in the roadmap description acts on its own.

**Change & support**
- Screen recording from a desktop shortcut makes it easier to capture whatever is on screen, including other applications. The controls are the existing ones: whether widgets are allowed on the device and whether the user's licence includes the Microsoft Clipchamp service.

## Cost and licensing

**Licence.** The Microsoft Clipchamp service description says Clipchamp Standard is included for users with Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard. A premium add-on is available for these users, and both Standard and Premium are sold as stand-alone subscriptions.

**Meter.** No meter for the widget is published.

**Indirect costs.** Admin time to decide how Windows widgets are managed, and help desk time for questions about the new shortcut. Recordings and projects stored in OneDrive or SharePoint count against existing storage.

**Not yet published.** A licence or price specific to the widget.

## Scope

- **Users:** Windows 11 users, per the roadmap description. The Windows **Allow widgets** policy applies to Windows 11, version 21H2 and later.
- **Licences:** Clipchamp Standard comes with the Microsoft 365 and Office 365 plans listed under Cost and licensing.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Desktop.
- **Rollout:** Launched; target date May CY2025.
- **Prerequisites:** Not yet documented beyond Windows 11.

## Governance guidance

### Before rollout
- Check whether the Windows **Allow widgets** policy (AllowNewsAndInterests) is already set on corporate Windows 11 devices, since the policy applies to the entire widgets experience.
- Confirm which users hold the Microsoft Clipchamp service in their licence (Microsoft 365 admin center > Billing > Licenses), and whether any have had it turned off.
- Test the widget on a managed Windows 11 device signed in with a work account, and record where the resulting screen and camera recordings are saved.

### At rollout
- Tell help desk staff that the Clipchamp widget is a shortcut to existing Clipchamp recording, and which policy hides widgets on managed devices.

### After rollout
- Watch Message center for Clipchamp posts that describe widget settings or defaults.
- Revisit the Windows widgets policy if Microsoft publishes a setting specific to the Clipchamp widget.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Windows widgets experience, including the Clipchamp widget, is allowed on a device</strong><br><small class="controls__note">Device scope; Windows 11, version 21H2 and later. Value 0 is Not allowed; 1 (default) is Allowed. Applies to the entire widgets experience, not to Clipchamp alone.</small></td><td data-label="Admin UI"><strong>Group Policy</strong><br>Computer Configuration › Administrative Templates › Windows Components › Widgets › Allow widgets <a href="https://learn.microsoft.com/windows/client-management/mdm/policy-csp-newsandinterests" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>./Device/Vendor/MSFT/Policy/Config/NewsAndInterests/AllowNewsAndInterests</code> <a href="https://learn.microsoft.com/windows/client-management/mdm/policy-csp-newsandinterests" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user's licence includes the Microsoft Clipchamp service</strong><br><small>User</small><br><small class="controls__note">The DisabledPlans property in -AddLicenses carries the service plan ID; the Microsoft Clipchamp plan is a1ace008-72f3-4ea0-8dac-33b3a23a2472. Effect on the widget is not stated.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses › Turn apps and services on or off <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &quot;&lt;UPN&gt;&quot; -AddLicenses $addLicenses -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting that hides or disables the Clipchamp widget alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Clipchamp-specific widget setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns off the Clipchamp widget alone at the time of writing (December 2026). The **Allow widgets** policy is device-wide and applies to the entire widgets experience, so setting it to Not allowed affects every widget, not only Clipchamp's. Turning off the Microsoft Clipchamp service in a user's licence controls access to Clipchamp; Microsoft has not said how the widget behaves for a user without that service. The PowerShell route needs the User.ReadWrite.All permission scope or another permission listed for the assign license Graph API.

## Open questions

- Is the Clipchamp widget added to users' Widgets Board automatically, or must each user add it from the widget picker? Watch Message center and the Clipchamp features page on Microsoft Learn.
- Which Clipchamp app on Windows provides the widget, and does it sign in with the user's work account or a personal Microsoft account?
- Where are screen and camera recordings started from the widget saved: OneDrive, SharePoint or the local device?
- Does the widget honour a licence with the Microsoft Clipchamp service turned off?
- Will Microsoft publish a policy to hide the Clipchamp widget without turning off all Windows widgets?

<!-- rationale
risk: Low. The widget is a shortcut to recording and editing that Clipchamp already offers; Microsoft has described no new data access, and the Windows Allow widgets policy applies to the entire widgets experience.
cost: Low. Clipchamp Standard is included with Microsoft 365 E3, E5, Business Standard and Business Premium and the matching Office 365 plans; nothing specific to the widget is published, so the known cost is admin and support time.
impact: Low. Only Windows 11 users who open the Widgets Board see it, and Microsoft has not stated whether the widget is added to their board automatically.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The licensing control is at Microsoft 365 admin center > Billing > Licenses > product > Assign licenses > Turn apps and services on or off. | Found: In the Assign licenses panel, begin typing the name of a user or group, and then select it from the results to add it to the list. Select Turn apps and services on or off to assign or remove access to specific items. | Fix: Set controls[1].ui.path and its rendered path to 'Billing > Licenses > product > Assign licenses > user or group > Turn apps and services on or off'. The omitted target-selection step is documented at https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
- [supported, minor] Risk assessment: Data exposure / applicability: Existing retention settings apply to Clipchamp project files stored on OneDrive or SharePoint. | Found: All files stored in SharePoint (and SharePoint Embedded) or OneDrive sites can be retained by applying a retention policy or retention label. | Fix: Add https://learn.microsoft.com/purview/retention-policies-sharepoint to sources and cite it for the retention clause in Risk assessment: Data exposure. | Source: https://learn.microsoft.com/purview/retention-policies-sharepoint
- [supported, minor] Risk assessment: Data exposure / applicability: Existing data loss prevention settings apply to content stored on OneDrive or SharePoint. | Found: Conditions that support policy tips in SharePoint in Microsoft 365 and OneDrive for work or school web client Content contains Content is shared from Microsoft 365 Document property is File extension is | Fix: Add https://learn.microsoft.com/purview/dlp-spo-odbweb-policy-tips to sources and cite it for the general OneDrive/SharePoint DLP clause. Retain that clause without adding a claim that DLP inspects recorded screen imagery. | Source: https://learn.microsoft.com/purview/dlp-spo-odbweb-policy-tips
- [supported, minor] Risk assessment: Change & support / behaviour: Clipchamp screen recording can capture other application windows or the entire screen. | Found: Select the screen that you want to record by choosing: a web browser tab, a window, or the entire screen. Then select Share. | Fix: Add https://support.microsoft.com/office/microsoft-clipchamp-screen-recorder-e98d8791-2b82-4dc7-889a-959724e3cbad to sources and cite it for the screen-capture premise in Risk assessment: Change & support. | Source: https://support.microsoft.com/office/microsoft-clipchamp-screen-recorder-e98d8791-2b82-4dc7-889a-959724e3cbad
- [supported, minor] Cost and licensing: Indirect costs / cost: Recordings and projects stored on OneDrive or SharePoint count against existing file storage. | Found: Videos in Microsoft Stream consume the existing file storage quota from OneDrive and SharePoint. | Fix: Add https://learn.microsoft.com/clipchamp/storage-quota to sources and cite it for the storage sentence in Cost and licensing: Indirect costs; retain the service-description citation for project storage. | Source: https://learn.microsoft.com/clipchamp/storage-quota
- [unsupported, minor] rationale: impact / behaviour: Only Windows 11 users who open the Widgets Board see the Clipchamp widget. | Found: Searched: '"Clipchamp" "widget" visibility taskbar lock screen Widgets Board' and '"Clipchamp Windows widget"'; read Widgets overview excerpts, widget-picker integration, Windows 11 overview and NewsAndInterests CSP. None establishes exclusive Clipchamp visibility on the board. | Fix: Replace the impact rationale with 'Low. The roadmap describes a shortcut for Windows 11 users; Microsoft has not stated whether the widget is added to their board automatically.'
-->
