---
title: "Outlook for iOS: calendar widget on the iPhone and iPad lock screen"
slug: "outlook-calendar-lock-screen-widget-for-ios"
roadmapId: 582705
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS users will be able to add a lock screen widget showing their next meeting, its time and place. MC1596385 asks admins who do not allow this to disable Outlook widgets in Intune by 2027-01-13."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["iOS"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Commercial use requires a Microsoft 365 or Office 365 subscription that includes the Office desktop applications, subject to the documented exceptions for devices with screens of 10.1 inches diagonally or less, as Microsoft's Outlook for iOS and Android requirements state. The Intune controls need users licensed for Intune. No licence specific to the widget is published."
audiences: ["m365-admin","security","end-user"]
tags: ["outlook","ios","mobile","intune-app-protection","intune","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 582705"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582705"
    kind: "roadmap"
  - title: "MC1596385: Microsoft Outlook for iOS and iPadOS: View meeting details with the new calendar lock screen widget"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1596385"
    kind: "message-center"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "iOS App Protection Policy Settings"
    url: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "App Configuration Policies for Intune App SDK Managed Apps"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps"
    kind: "learn"
  - title: "Update targetedManagedAppConfiguration"
    url: "https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "New-MgBetaDeviceAppManagementiOSManagedAppProtection"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devices.corporatemanagement/new-mgbetadeviceappmanagementiosmanagedappprotection?view=graph-powershell-beta"
    kind: "learn"
  - title: "Using hybrid Modern Authentication with Outlook for iOS and Android"
    url: "https://learn.microsoft.com/exchange/clients/outlook-for-ios-and-android/use-hybrid-modern-auth"
    kind: "learn"
  - title: "Securing Outlook for iOS and Android in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android"
    kind: "learn"
  - title: "Update-MgBetaDeviceAppManagementiOSManagedAppProtection"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devices.corporatemanagement/update-mgbetadeviceappmanagementiosmanagedappprotection?view=graph-powershell-beta"
    kind: "learn"
  - title: "Whether Outlook for iOS may sync work data to widgets under an app protection policy (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios#data-protection"
    kind: "learn"
videos: []
related: ["outlook-work-week-view-for-outlook-ios-and-ipad","microsoft-intune-ios-app-multiple-managed-accounts","outlook-purview-data-loss-prevention-support-for-calendar-events-in-outlook-mobile-apps"]
controls:
  - governs: "Whether Outlook for iOS may sync work data to widgets under an app protection policy"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Target policy to > Selected apps > Select public apps > app > Data protection > Sync policy managed app data with native apps or add-ins"
      docs: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios#data-protection"
    api:
      kind: "powershell"
      call: "Update-MgBetaDeviceAppManagementiOSManagedAppProtection -IosManagedAppProtectionId <string> -AllowWidgetContentSync:$false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devices.corporatemanagement/update-mgbetadeviceappmanagementiosmanagedappprotection?view=graph-powershell-beta"
    note: "The UI Block setting also disables Save Contacts, Sync Calendars and add-ins. The PowerShell parameter controls widget content sync; it is not documented as equivalent to the broader UI setting."
  - governs: "Whether Outlook widgets sync work data, independently of contacts, calendar sync and add-ins"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Configuration > Create > Managed apps > Basics > Select public apps > app > Settings > General configuration settings"
      docs: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps"
    api:
      kind: "graph"
      call: "PATCH /v1.0/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfigurationId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-update?view=graph-rest-1.0"
    note: "Name com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly, value false; takes effect when the app protection setting is Allow. The request body sets customSettings."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-17"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-12-04"
    note: "New briefing: planned Outlook for iOS lock screen calendar widget, with the Intune app protection and Outlook widget configuration controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: app protection row narrowed to widget sync with its docs link moved to the settings reference; licence qualified as a subscription with Office desktop apps; user communication step now follows testing; Basics added to the app configuration path."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Corrected the app protection path to include the Basics, Apps and app selection steps; added MC1596385: users add the widget themselves, it follows existing Outlook widget policies, rollout from mid-January 2027, act by 2027-01-13."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 61
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "de40a9a691cd122e6fc52520583fb1bc"
---

## What's changing

Microsoft plans a calendar widget for the iPhone and iPad lock screen in Outlook for iOS. According to the roadmap item, it shows the user's next meeting, when it starts and where it is, without opening Outlook, and tapping it opens the meeting or the calendar.

Microsoft Learn does not describe the lock screen widget yet, so what is said here about its behaviour comes from the roadmap item and Microsoft's notice MC1596385. The notice says users add the widget themselves from the lock screen customisation menu and that it is not added automatically; once added, meeting details such as title, time and location are visible while the device is locked. It also says the lock screen widget follows the same Intune policies as existing Outlook widgets, so where Outlook widgets are disabled through app configuration (com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly) or Intune App Protection Policies, the widget will not show calendar data. Microsoft has not stated what it shows for private or sensitivity-labelled meetings.

The roadmap item is **In development**, targeted for **January CY2027**, for general availability on iOS in Worldwide, GCC and GCC High. MC1596385 gives the rollout as beginning in mid-January 2027 and expected to complete by early February 2027, with an act-by date of 2027-01-13: organisations that do not allow calendar details on locked devices should disable Outlook widgets before rollout begins.

## Why it matters

The widget moves work calendar details onto a screen anyone holding the device can read. For most organisations a meeting title and room are harmless; for boards, HR, legal and deal teams the title alone can be sensitive. Organisations that already strip organisation data from Outlook's lock screen notifications should expect the same question to come up for this widget.

Intune already has two widget controls for Outlook for iOS: an app protection policy setting that covers native apps and widgets, and an Outlook configuration key that blocks widget sync on its own. Per MC1596385, nothing appears on a lock screen until a user adds the widget, but any user whose Outlook widgets are allowed can add it once the app updates. Decide before 2027-01-13 which groups may show work calendar data on a locked device, and test the controls on the new widget when it ships.

## Risk assessment

**Data exposure**
- Meeting title, start time and location are shown on the lock screen once a user adds the widget, per the roadmap description and MC1596385. The Intune setting **Sync policy managed app data with native apps or add-ins** set to **Block** stops policy-managed apps saving data to widgets, and Outlook's key com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly set to false blocks widget sync alone. MC1596385 states the lock screen widget follows these same policies.
- The **Org Data Notifications** setting is documented as a way to remove sensitive data from mail and calendar notifications; the Outlook configuration page documents widget sync under the separate key above.

**Security & identity**
- No change described: the roadmap item names no new sign-in, permission or account.

**Autonomy & actions**
- No change: the widget displays calendar data; the roadmap describes no actions taken from it.

**Change & support**
- Blocking through the app protection setting also disables Save Contacts, Sync Calendars and add-ins for the work account. Users who lose those will call the help desk; the Outlook key avoids that side effect. MC1596385 notes that both settings apply to all Outlook widgets, including home screen widgets.

## Cost and licensing

- **Licence.** Commercial use requires a Microsoft 365 or Office 365 subscription that includes the Office desktop applications, subject to the documented exceptions for devices with screens of 10.1 inches diagonally or less: devices with screens of 10.1 inches diagonal or less can also use certain lower plans, Exchange Online alone included (Outlook for iOS and Android hybrid Modern Authentication requirements page). Microsoft publishes no separate licence for the widget.
- **Intune.** All users must be licensed to use the Intune app protection policies described on the Securing Outlook for iOS and Android page. The Microsoft Graph API for Intune requires an active Intune licence for the tenant.
- **Meter.** None is documented for this feature.
- **Indirect cost.** Intune admin time to set and test policies, and help desk time if the broad app protection block removes contact sync or add-ins.

## Scope

- **Users:** Outlook for iOS and iPadOS users on iPhone and iPad, per the roadmap item and MC1596385; each user chooses whether to add the widget.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap record lists them.
- **Platform:** iOS, as the roadmap record lists it; the record lists no other platform.
- **Rollout:** MC1596385 gives mid-January 2027 to early February 2027 for Worldwide, GCC and GCC High.
- **Controls:** apply to work or school accounts in Outlook for iOS when the app is managed by an Intune app protection policy. The Outlook configuration keys marked Managed apps are delivered through the App Protection Policy channel, so they reach enrolled and unenrolled devices.
- **Graph automation:** needs the DeviceManagementApps.ReadWrite.All permission.
- **Status:** In development, targeted for January CY2027.

## Governance guidance

### Before rollout
- Act by 2027-01-13, the date in MC1596385: if your organisation does not allow calendar details on locked devices, disable Outlook widgets through app configuration or Intune App Protection Policies before rollout begins in mid-January 2027.
- Decide with security and records owners which groups may show work meeting details on a locked iPhone or iPad.
- Check the current value of **Sync policy managed app data with native apps or add-ins** in the iOS/iPadOS app protection policies that target Outlook.
- Prepare a Managed apps app configuration policy for Outlook with com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly set to false for groups that must not use widgets, keeping contact sync and add-ins available.

### At rollout
- Test the new lock screen widget on a managed test device with each policy value before relying on it, because Learn does not yet describe this widget.
- After testing confirms how the controls affect the new lock screen widget, tell users in restricted groups and help desk staff what they will see.

### After rollout
- Watch the Outlook for iOS and Android configuration page and the Outlook mobile release notes for a key or behaviour specific to the lock screen widget.
- Recheck the app protection and app configuration assignments when new groups get access to sensitive calendars.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook for iOS may sync work data to widgets under an app protection policy</strong><br><small>Group</small><br><small class="controls__note">The UI Block setting also disables Save Contacts, Sync Calendars and add-ins. The PowerShell parameter controls widget content sync; it is not documented as equivalent to the broader UI setting.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Basics › Apps › Target policy to › Selected apps › Select public apps › app › Data protection › Sync policy managed app data with native apps or add-ins <a href="https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios#data-protection" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgBetaDeviceAppManagementiOSManagedAppProtection -IosManagedAppProtectionId &lt;string&gt; -AllowWidgetContentSync:$false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devices.corporatemanagement/update-mgbetadeviceappmanagementiosmanagedappprotection?view=graph-powershell-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Outlook widgets sync work data, independently of contacts, calendar sync and add-ins</strong><br><small>Group</small><br><small class="controls__note">Name com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly, value false; takes effect when the app protection setting is Allow. The request body sets customSettings.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Configuration › Create › Managed apps › Basics › Select public apps › app › Settings › General configuration settings <a href="https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfigurationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two controls interact. The app protection setting decides first: when it is **Block**, Save Contacts, Sync Calendars and add-ins are disabled for the work account and their app configuration settings are ignored. When it is **Allow** (the default), the Outlook key com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly can block widget sync on its own. App configuration keys are case sensitive.

The reference page for the app protection setting says apps might not honour it, and the Outlook configuration page documents the widget key without naming the lock screen widget; MC1596385 states the lock screen widget follows the same Intune policies as existing Outlook widgets. Test both once the widget ships. Managed apps check in for app configuration status every 30 minutes when an app protection policy is also assigned. Both controls need users licensed for Intune.

## Open questions

- Will the Outlook for iOS and Android configuration page name the lock screen widget under com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly, as MC1596385 describes? Watch that page.
- What does the widget show for private meetings or meetings with a sensitivity label?
- Does a selective wipe of the work account clear the widget's content?

<!-- rationale
risk: Medium. Meeting titles, times and locations would be readable on a locked iPhone or iPad; Intune app protection and Outlook app configuration already govern widget sync, but need setting before users add the widget.
cost: Low. The widget is part of Outlook for iOS, which a qualifying Outlook mobile subscription covers; the cost is Intune admin time. Microsoft publishes no separate licence for the widget.
impact: Medium. Outlook users on iPhone and iPad notice it if they add the widget; admins and help desks field questions about what shows on locked devices.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The Intune route for the configuration key is Apps > Configuration > Create > Managed apps > Basics > Select public apps > app > Settings > General configuration settings. | Found: Choose the Apps > Configuration > Create > Managed apps. ... On the Basics page ... Select public apps ... Select the app ... Settings page ... General configuration settings | Fix: Keep the path. Add to controls[1].note: 'The Intune managed-apps article gives Apps > Configuration > Create > Managed apps; the Outlook configuration article still gives Apps > App configuration policies > Add > Managed apps.' The differing source is https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps
- [supported, minor] front matter: licensing.notes; Cost and licensing: Intune; Governance controls / licensing: Users benefiting from the two Intune controls need Intune licensing. | Found: An Intune license is required for any user or device that benefits directly or indirectly from the Microsoft Intune service, including access through a Microsoft API. | Fix: Add https://learn.microsoft.com/intune/fundamentals/licensing to sources with the title 'Microsoft Intune licensing', and cite it for 'Both controls need users licensed for Intune.' | Source: https://learn.microsoft.com/intune/fundamentals/licensing
-->
