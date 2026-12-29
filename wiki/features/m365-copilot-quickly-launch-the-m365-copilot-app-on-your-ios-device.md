---
title: "Microsoft Copilot app on iOS: open the app with the Action button or Siri"
slug: "m365-copilot-quickly-launch-the-m365-copilot-app-on-your-ios-device"
roadmapId: 485724
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "iPhone users can open the Microsoft Copilot app by long-pressing the Action button or asking Siri. Users choose to use it; no Copilot setting for these shortcuts is documented, and Intune's Block Siri covers all of Siri."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Learn says Copilot Chat (Basic) is included with eligible Microsoft 365 licences and reachable through the Microsoft Copilot app on mobile, and that users with a Copilot licence get the full app experience. Nothing specific to these shortcuts is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["microsoft-copilot-app","copilot-chat","ios","mobile","intune"]
sources:
  - title: "Microsoft 365 Roadmap 485724"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485724"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Get started with the Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Configure device restriction settings in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/templates/configure-device-restrictions"
    kind: "learn"
  - title: "Microsoft Intune Protected Apps"
    url: "https://learn.microsoft.com/intune/app-management/ref-protected-apps"
    kind: "learn"
  - title: "Whether Siri, and with it the Siri route into Copilot, can be used on managed iOS devices (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/device-configuration/templates/ref-device-restrictions-apple"
    kind: "learn"
  - title: "Whether Siri, and with it the Siri route into Copilot, can be used on managed iOS devices (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfig-iosgeneraldeviceconfiguration-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-initiate-copilot-chat-by-sharing-files-to-the-m365-copilot-app-on-iphone-and","m365-copilot-capture-voice-notes-in-the-m365-copilot-mobile-app","m365-copilot-press-and-hold-win-c-or-copilot-key-to-activate-voice-on-the-m365-copilot-app"]
controls:
  - governs: "Whether Siri, and with it the Siri route into Copilot, can be used on managed iOS devices"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > iOS/iPadOS > Templates > Device restrictions > Create > Configuration settings > Built-in Apps > Block Siri"
      docs: "https://learn.microsoft.com/intune/device-configuration/templates/ref-device-restrictions-apple"
    api:
      kind: "graph"
      call: "PATCH /v1.0/deviceManagement/deviceConfigurations/{deviceConfigurationId}"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfig-iosgeneraldeviceconfiguration-update?view=graph-rest-1.0"
    note: "Blocks Siri for the whole device, not Copilot alone. Request body sets siriBlocked (siriBlockedWhenLocked for locked devices) on an iosGeneralDeviceConfiguration."
  - governs: "A Copilot setting that turns off opening the app from the Action button or Siri"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026). The Copilot app features admins can control do not include these shortcuts."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-11T23:15:28"
changes:
  - date: "2026-12-03"
    note: "New briefing: the Copilot app on iOS opens from the Action button or Siri; launched per the roadmap, with Intune’s Block Siri restriction as the related documented control."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 47
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "f354b5d53004001c3dba9cd7719fc7a3"
---

## What's changing

Users on iOS devices can open the Microsoft Copilot app by long-pressing the device's Action button or by asking Siri. The roadmap item states: "Press the Action button or ask Siri to launch Copilot on your iOS device."

Microsoft's Microsoft 365 Copilot release notes describe the same change: "You can now launch the Microsoft 365 Copilot app on iOS by long pressing the device's Action button or by asking Siri." They suggest long-pressing the Action button or saying "Hey Siri, open Copilot", and then chatting as usual once the app opens. The release notes add that the update enables hands-free access "while maintaining device security controls", without naming those controls. Learn now says the Microsoft 365 Copilot app is called Microsoft Copilot; the roadmap item and release notes still use the older name.

The roadmap item lists status Launched, a target date of May CY2025 and General Availability as the release phase, with iOS as the platform and Worldwide (Standard Multi-Tenant) as the only cloud. The release notes list the feature in their July 01, 2026 entry, later than the roadmap target. No Message Center post was supplied for this item.

## Why it matters

This is a convenience change: it shortens the way into the Copilot app on iPhone and iPad but, on Microsoft's description, opens the same app with the same chat. The questions for a service owner are narrow: whether voice launch through Siri fits your policy for managed devices, and whether help desk staff can answer users who ask how to set it up.

The user chooses to press the button or ask Siri, so this briefing treats the default as user-opt-in. No source says existing behaviour changes for users who keep opening the app from the home screen. Microsoft Learn documents no Copilot setting that turns these shortcuts off at the time of writing (December 2026); the nearest control is Intune's device restriction that blocks Siri altogether.

## Risk assessment

**Data exposure**
- No change described: the release notes describe opening the app, after which the user chats as before. The app keeps work and personal accounts apart; Learn says data entered in one experience does not flow into the other.

**Security & identity**
- Microsoft says the shortcuts maintain "device security controls" but does not say how a launch from Siri or the Action button interacts with an Intune app protection PIN or with a locked device. Test this on a managed device before telling users it is safe to use.
- Where Siri is unwanted on managed devices, Intune's **Block Siri** and **Block Siri while device is locked** device restrictions apply to Siri as a whole, not to Copilot alone.

**Autonomy & actions**
- No change: the shortcuts open the app; Microsoft describes no action Copilot takes on its own.

**Change & support**
- Expect a few questions from iPhone users about setting up the Action button or Siri phrase. Microsoft's release notes link to support articles on adding the Copilot action button and using Siri with the app.

## Cost and licensing

**Licence.** The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Copilot Chat (Basic) is "the standalone baseline experience included with eligible Microsoft 365 licenses" and can be reached through the Microsoft Copilot app on web, desktop and mobile. [Get started with the Microsoft Copilot app](https://learn.microsoft.com/copilot/plan/copilot-app-overview) says the work features available depend on the Microsoft 365 licences assigned to the user, and that users with a Copilot licence get the full app experience.

**Meter.** A licence, meter or charge specific to the Action button or Siri shortcut is not yet published. The only cost the sources show is admin time to brief users and test the shortcut on managed devices.

**Indirect.** Using the Intune Siri restriction needs Intune in place; the Graph reference for that setting says the Microsoft Graph API for Intune requires an active Intune licence for the tenant.

## Scope

**Users.** Users of the Microsoft Copilot app on iOS devices who choose to use the Action button or Siri to open it.

**Cloud and platform.** The roadmap item lists Worldwide (Standard Multi-Tenant) as the only cloud and iOS as the only platform. Other clouds are not listed on the item, which is a record fact, not a statement that the feature is unavailable there.

**Admin roles.** The roadmap item names no admin role or prerequisite for the feature. Setting the Siri restriction is an Intune device configuration task in the Microsoft Intune admin center.

## Governance guidance

### Before rollout
- Decide with your mobile device team whether Siri may be used on managed iPhones and iPads; if not, plan an Intune device restrictions profile with **Block Siri** or **Block Siri while device is locked**.
- Test on a managed iPhone whether a Siri or Action button launch still asks for the Copilot app's Intune app protection PIN, before you tell users the shortcut is approved.

### At rollout
- Add the two launch methods to your Copilot user guidance, with a reminder to sign in with the work or school account so chats stay in the work experience.
- Brief the help desk on where users set up the Action button and Siri phrase, using Microsoft's support articles linked from the release notes.

### After rollout
- Watch help desk tickets for reports that a shortcut opens the personal account or skips an expected PIN prompt, and raise them with Microsoft.
- Check the Microsoft Copilot app settings page in Learn for a future control over these shortcuts.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Siri, and with it the Siri route into Copilot, can be used on managed iOS devices</strong><br><small>Group</small><br><small class="controls__note">Blocks Siri for the whole device, not Copilot alone. Request body sets siriBlocked (siriBlockedWhenLocked for locked devices) on an iosGeneralDeviceConfiguration.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › iOS/iPadOS › Templates › Device restrictions › Create › Configuration settings › Built-in Apps › Block Siri <a href="https://learn.microsoft.com/intune/device-configuration/templates/ref-device-restrictions-apple" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/deviceManagement/deviceConfigurations/{deviceConfigurationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfig-iosgeneraldeviceconfiguration-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A Copilot setting that turns off opening the app from the Action button or Siri</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026). The Copilot app features admins can control do not include these shortcuts.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Block Siri** is a whole-device setting. It stops the Siri route into Copilot only because it blocks Siri for everything, and the Intune page says nothing about the Action button. **Block Siri while device is locked** is the narrower choice if the concern is voice access on a locked phone. Both are set in an Intune device restrictions profile assigned to users or groups, and apply to the settings group the page labels "All enrollment types". The Graph update call needs the DeviceManagementConfiguration.ReadWrite.All permission and an active Intune licence for the tenant.

The Copilot admin settings page lists app features that admins can control (Search, Chat, Agents, Pages and Notebooks, Create and the Windows Copilot key), and none covers launching the iOS app from the Action button or Siri.

## Open questions

- Which "device security controls" does Microsoft mean when it says the shortcuts maintain them, and does a launch from Siri or the Action button still enforce the Intune app protection PIN? Watch the release notes and the Intune protected apps page.
- When a user has both a work and a personal account in the app, which account does a Siri or Action button launch open?
- Will Microsoft add a Copilot app setting or app configuration key to turn these shortcuts off on managed devices? Watch the Configure Microsoft Copilot settings page.
- Which iOS versions and iPhone models does the Copilot app support for these shortcuts?

<!-- rationale
risk: Low. The change is a faster way to open an app users already have; Microsoft describes no new data access, and the user starts each launch.
cost: Low. The app comes with the Microsoft 365 and Copilot licences users already hold; no licence or meter specific to the shortcuts is published, so the only cost is admin time to brief users.
impact: Low. Only iOS users of the Copilot app who choose to use the Action button or Siri shortcut notice it.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Microsoft Intune admin center path reaches Built-in Apps > Block Siri. | Found: ## Built-in Apps ### Settings apply to: All enrollment types Block Siri: Yes blocks access to Siri. | Fix: In both path copies use 'Devices > Manage devices > Configuration > Create > New policy > iOS/iPadOS > Templates > Device restrictions > Create > Configuration settings > Built-in Apps > Settings apply to: All enrollment types > Block Siri'. Earlier steps are supported by the already-cited https://learn.microsoft.com/intune/device-configuration/templates/configure-device-restrictions; the pre-check's missing words are not incorrect navigation. | Source: https://learn.microsoft.com/intune/device-configuration/templates/ref-device-restrictions-apple
- [supported, minor] Risk assessment: Security & identity; Governance guidance: Before rollout; Open questions / applicability: The Copilot iOS app supports Intune app protection access requirements, including an app PIN. | Found: PIN for access | Select Require to require a PIN to use this app. The user is prompted to set up this PIN the first time they run the app in a work or school context. | Fix: Add https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios#access-requirements to sources for the app PIN background. The already-cited protected apps page lists Microsoft Copilot on iOS as supporting core app protection settings, including access requirements; neither reference explains shortcut-specific PIN interaction. | Source: https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios#access-requirements
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: Every control the governance checklist asks the reader to check appears in the controls table. | Found: Test on a managed iPhone whether a Siri or Action button launch still asks for the Copilot app's Intune app protection PIN. Controls table: Siri device restriction; Copilot shortcut-specific setting. | Fix: Replace the PIN-specific Before rollout testing bullet with 'Test the Siri and Action button launch methods on a managed iPhone before approving the shortcuts.' This removes the checklist control absent from the table without adding a row.
-->
