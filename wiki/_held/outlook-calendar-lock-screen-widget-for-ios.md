---
title: "Outlook for iOS: calendar widget on the iPhone and iPad lock screen"
slug: "outlook-calendar-lock-screen-widget-for-ios"
roadmapId: 582705
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS is to gain a lock screen widget showing the next meeting, its time and place. Intune admins should decide whether work calendar data may appear on locked devices before the January 2027 target."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["iOS"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Outlook for iOS needs a Microsoft 365 or Office 365 subscription for commercial use, as Microsoft's Outlook for iOS and Android requirements state. The Intune controls need users licensed for Intune. No licence specific to the widget is published."
audiences: ["m365-admin","security","end-user"]
tags: ["outlook","ios","mobile","intune-app-protection","intune","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 582705"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582705"
    kind: "roadmap"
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
  - title: "Whether Outlook for iOS may sync work data to native apps and widgets under an app protection policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devices.corporatemanagement/update-mgbetadeviceappmanagementiosmanagedappprotection?view=graph-powershell-beta"
    kind: "learn"
videos: []
related: ["outlook-work-week-view-for-outlook-ios-and-ipad","microsoft-intune-ios-app-multiple-managed-accounts","outlook-purview-data-loss-prevention-support-for-calendar-events-in-outlook-mobile-apps","m365-copilot-meeting-prepare-from-up-next"]
controls:
  - governs: "Whether Outlook for iOS may sync work data to native apps and widgets under an app protection policy"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Data protection > Sync policy managed app data with native apps or add-ins"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "powershell"
      call: "Update-MgBetaDeviceAppManagementiOSManagedAppProtection -IosManagedAppProtectionId <string> -AllowWidgetContentSync:$false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devices.corporatemanagement/update-mgbetadeviceappmanagementiosmanagedappprotection?view=graph-powershell-beta"
    note: "Block also disables Save Contacts, Sync Calendars and add-ins. The beta cmdlet describes AllowWidgetContentSync as whether content sync for widgets is allowed for iOS on App Protection Policies."
  - governs: "Whether Outlook widgets sync work data, independently of contacts, calendar sync and add-ins"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Configuration > Create > Managed apps > Select public apps > app > Settings > General configuration settings"
      docs: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps"
    api:
      kind: "graph"
      call: "PATCH /v1.0/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfigurationId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-update?view=graph-rest-1.0"
    note: "Name com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly, value false; takes effect when the app protection setting is Allow. The request body sets customSettings."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-12-04"
    note: "New briefing: planned Outlook for iOS lock screen calendar widget, with the Intune app protection and Outlook widget configuration controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 49
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "a449edddd38ac0ba19e7236b0db23258"
---

## What's changing

Microsoft plans a calendar widget for the iPhone and iPad lock screen in Outlook for iOS. According to the roadmap item, it shows the user's next meeting, when it starts and where it is, without opening Outlook, and tapping it opens the meeting or the calendar.

Microsoft Learn does not describe the lock screen widget yet, so what is said here about its behaviour is the roadmap's description. Microsoft has not stated whether it is available to every user as soon as the app updates, or what it shows for private or sensitivity-labelled meetings.

The roadmap item is **In development**, targeted for **January CY2027**, for general availability on iOS in Worldwide, GCC and GCC High.

## Why it matters

The widget moves work calendar details onto a screen anyone holding the device can read. For most organisations a meeting title and room are harmless; for boards, HR, legal and deal teams the title alone can be sensitive. Organisations that already strip organisation data from Outlook's lock screen notifications should expect the same question to come up for this widget.

Intune already has two widget controls for Outlook for iOS: an app protection policy setting that covers native apps and widgets, and an Outlook configuration key that blocks widget sync on its own. Microsoft has not stated what happens on arrival, so decide before January which groups may show work calendar data on a locked device, and test the controls on the new widget when it ships.

## Risk assessment

**Data exposure**
- Meeting title, start time and location are shown on the lock screen, per the roadmap description. The Intune setting **Sync policy managed app data with native apps or add-ins** set to **Block** stops policy-managed apps saving data to widgets, and Outlook's key com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly set to false blocks widget sync alone.
- The **Org Data Notifications** setting is documented as a way to remove sensitive data from mail and calendar notifications; the Outlook configuration page documents widget sync under the separate key above.

**Security & identity**
- No change described: the roadmap item names no new sign-in, permission or account.

**Autonomy & actions**
- No change: the widget displays calendar data; the roadmap describes no actions taken from it.

**Change & support**
- Blocking through the app protection setting also disables Save Contacts, Sync Calendars and add-ins for the work account. Users who lose those will call the help desk; the Outlook key avoids that side effect.

## Cost and licensing

- **Licence.** Commercial use of Outlook for iOS needs a Microsoft 365 or Office 365 subscription; devices with screens of 10.1 inches diagonal or less can also use certain lower plans, Exchange Online alone included (Outlook for iOS and Android hybrid Modern Authentication requirements page). Microsoft publishes no separate licence for the widget.
- **Intune.** All users must be licensed to use the Intune app protection policies described on the Securing Outlook for iOS and Android page. The Microsoft Graph API for Intune requires an active Intune licence for the tenant.
- **Meter.** None is documented for this feature.
- **Indirect cost.** Intune admin time to set and test policies, and help desk time if the broad app protection block removes contact sync or add-ins.

## Scope

- **Users:** Outlook for iOS users on iPhone and iPad, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap record lists them.
- **Platform:** iOS, as the roadmap record lists it; the record lists no other platform.
- **Controls:** apply to work or school accounts in Outlook for iOS when the app is managed by an Intune app protection policy. The Outlook configuration keys marked Managed apps are delivered through the App Protection Policy channel, so they reach enrolled and unenrolled devices.
- **Graph automation:** needs the DeviceManagementApps.ReadWrite.All permission.
- **Status:** In development, targeted for January CY2027.

## Governance guidance

### Before rollout
- Decide with security and records owners which groups may show work meeting details on a locked iPhone or iPad.
- Check the current value of **Sync policy managed app data with native apps or add-ins** in the iOS/iPadOS app protection policies that target Outlook.
- Prepare a Managed apps app configuration policy for Outlook with com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly set to false for groups that must not use widgets, keeping contact sync and add-ins available.

### At rollout
- Test the new lock screen widget on a managed test device with each policy value before relying on it, because Learn does not yet describe this widget.
- Tell users in restricted groups that the widget will not show work meetings, so the help desk is not asked why it is empty.

### After rollout
- Watch the Outlook for iOS and Android configuration page and the Outlook mobile release notes for a key or behaviour specific to the lock screen widget.
- Recheck the app protection and app configuration assignments when new groups get access to sensitive calendars.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook for iOS may sync work data to native apps and widgets under an app protection policy</strong><br><small>Group</small><br><small class="controls__note">Block also disables Save Contacts, Sync Calendars and add-ins. The beta cmdlet describes AllowWidgetContentSync as whether content sync for widgets is allowed for iOS on App Protection Policies.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Data protection › Sync policy managed app data with native apps or add-ins <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgBetaDeviceAppManagementiOSManagedAppProtection -IosManagedAppProtectionId &lt;string&gt; -AllowWidgetContentSync:$false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devices.corporatemanagement/update-mgbetadeviceappmanagementiosmanagedappprotection?view=graph-powershell-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Outlook widgets sync work data, independently of contacts, calendar sync and add-ins</strong><br><small>Group</small><br><small class="controls__note">Name com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly, value false; takes effect when the app protection setting is Allow. The request body sets customSettings.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Configuration › Create › Managed apps › Select public apps › app › Settings › General configuration settings <a href="https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfigurationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two controls interact. The app protection setting decides first: when it is **Block**, Save Contacts, Sync Calendars and add-ins are disabled for the work account and their app configuration settings are ignored. When it is **Allow** (the default), the Outlook key com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly can block widget sync on its own. App configuration keys are case sensitive.

The reference page for the app protection setting says apps might not honour it, and the Outlook configuration page documents the widget key without naming the lock screen widget. Test both once the widget ships. Managed apps check in for app configuration status every 30 minutes when an app protection policy is also assigned. Both controls need users licensed for Intune.

## Open questions

- Will the lock screen widget honour **Sync policy managed app data with native apps or add-ins** and com.microsoft.outlook.WidgetsAvailable.IntuneMAMOnly, or get a key of its own? Watch the Outlook for iOS and Android configuration page.
- What does the widget show for private meetings or meetings with a sensitivity label?
- Is the widget available to every Outlook for iOS user as soon as the app updates? Watch Message center and the Outlook mobile release notes.
- Does a selective wipe of the work account clear the widget's content?

<!-- rationale
risk: Medium. Meeting titles, times and locations would be readable on a locked iPhone or iPad; Intune app protection and Outlook app configuration already govern widget sync, but need setting before users add the widget.
cost: Low. The widget is part of Outlook for iOS, which the user's Microsoft 365 or Office 365 subscription already covers; the cost is Intune admin time. Microsoft publishes no separate licence for the widget.
impact: Medium. Outlook users on iPhone and iPad notice it if they add the widget; admins and help desks field questions about what shows on locked devices.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].ui / admin-path: The linked create-policy reference documents the route through Data protection to Sync policy managed app data with native apps or add-ins. | Found: Searched: setting label in create-policy and ref-settings-ios. Opened both: create-policy reaches Data protection and links to the settings reference, but does not contain the control's own label or final steps; ref-settings-ios contains the setting. | Fix: Set controls[0].ui.docs and the corresponding rendered UI Learn link to https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios#data-protection. Keep create-policy in sources for the route into the wizard; the route itself is supported by the two pages together.
- [unsupported, blocker] controls[0].api / command: Update-MgBetaDeviceAppManagementiOSManagedAppProtection -IosManagedAppProtectionId <string> -AllowWidgetContentSync:$false automates the row's broad native-app, widget and add-in control. | Found: Searched: "Sync policy managed app data" "contactSyncBlocked"; "AllowWidgetContentSync" "native". Read Update/New cmdlet references and Outlook configuration. The parameter is documented for widget sync, not the broad UI setting or its native-app/add-in effects. | Fix: Retain the valid widget-sync call, but narrow controls[0].governs to 'Whether Outlook for iOS may sync work data to widgets under an app protection policy'. Replace its note with 'The UI Block setting also disables Save Contacts, Sync Calendars and add-ins. The PowerShell parameter controls widget content sync; it is not documented as equivalent to the broader UI setting.' Apply the same changes to the rendered row. Reference: https://learn.microsoft.com/powershell/module/microsoft.graph.beta.devices.corporatemanagement/update-mgbetadeviceappmanagementiosmanagedappprotection?view=graph-powershell-beta.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence; rationale: cost / licensing: The commercial Outlook licensing requirement is a Microsoft 365 or Office 365 subscription, without stating that it must include desktop applications outside the small-screen exceptions. | Found: commercial users require a Microsoft 365 or Office 365 subscription that includes the Office desktop applications | Fix: In licensing.notes and the Licence bullet, qualify the general requirement as 'Commercial use requires a Microsoft 365 or Office 365 subscription that includes the Office desktop applications, subject to the documented exceptions for devices with screens of 10.1 inches diagonally or less.' Retain the existing small-screen exception text. In the cost rationale, replace 'the user's Microsoft 365 or Office 365 subscription already covers' with 'a qualifying Outlook mobile subscription covers'. Source: https://learn.microsoft.com/exchange/clients/outlook-for-ios-and-android/use-hybrid-modern-auth#technical-and-licensing-requirements. | Source: https://learn.microsoft.com/exchange/clients/outlook-for-ios-and-android/use-hybrid-modern-auth
- [unsupported, blocker] Governance guidance: At rollout / applicability: Users in restricted groups will not see work meetings in the new lock screen widget. | Found: Searched: "Outlook" "lock screen widget" "WidgetsAvailable". Read roadmap, Outlook configuration and iOS protection references; none confirms these controls suppress this new widget. The briefing itself lists that applicability as an open question. | Fix: Replace 'Tell users in restricted groups that the widget will not show work meetings, so the help desk is not asked why it is empty.' with 'After testing confirms how the controls affect the new lock screen widget, tell users in restricted groups what they will see.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: A Managed apps configuration policy is reached through Apps > Configuration > Create > Managed apps > Select public apps > app > Settings > General configuration settings. | Found: Choose the **Apps** > **Configuration** > **Create** > **Managed apps**. ... On the **Basics** page ... Choose either **Select public apps** or **Select custom apps** ... Click **Next** to display the **Settings** page. | Fix: Include the omitted Basics heading: 'Apps > Configuration > Create > Managed apps > Basics > Select public apps > app > Settings > General configuration settings', in both the front matter and rendered row. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps
-->
