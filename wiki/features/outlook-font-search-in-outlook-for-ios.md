---
title: "Outlook for iOS: search for a font by name when composing email"
slug: "outlook-font-search-in-outlook-for-ios"
roadmapId: 541833
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS users can type a font's name to find it while composing an email. The roadmap names no admin step or setting; the only related control is the Intune default font for Outlook mobile."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Included with Outlook for iOS under the commercial-use subscriptions listed in Microsoft's FAQ, including eligible subscriptions for devices with integrated screens of 10.1 inches diagonally or less; nothing specific to font search is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","ios","mobile","intune"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Font Search in Outlook for iOS"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=541833"
    kind: "roadmap"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "App Configuration Policies for Intune App SDK Managed Apps"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps"
    kind: "learn"
  - title: "Create targetedManagedAppConfiguration"
    url: "https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-create?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["outlook-font-improvements-in-outlook-for-android"]
controls:
  - governs: "Whether font search is available in Outlook for iOS"
    scope: "tenant"
    ui: null
    api: null
    note: "The Outlook for iOS and Android app configuration keys list no font search setting at the time of writing (December 2026)."
  - governs: "Default font name for composing and reading in Outlook mobile (existing control)"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Configuration > Create > Managed apps > Select public apps > app > Settings > General configuration settings"
      docs: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/targetedManagedAppConfigurations"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-create?view=graph-rest-1.0"
    note: "Key com.microsoft.outlook.Settings.defaultFontName; the request body sets customSettings. Sets the starting font only: users can still change the font while composing."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-11"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-10"
    note: "New briefing: font search in Outlook for iOS, launched with a January CY2026 target, and the Intune default font setting that sits beside it."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: the default state is now user-opt-in rather than on, and the licensing notes and cost rationale now reflect the FAQ's small-screen subscriptions."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 46 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 45
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "dd6cc3e5d9f26fa3905e88071b928527"
---

## What's changing

Outlook for iOS gains a way to search for a font by name when composing an email, so a user can type the font they want rather than look through the list. The roadmap item describes it in one sentence: "Users can now search for the name of font they want to use when composing an email on Outlook for iOS."

Microsoft Learn does not describe this feature at the time of writing (December 2026), and the Outlook mobile release notes do not mention it, so what follows about its behaviour is the roadmap's description. The roadmap item presents the search as something users can do now and names no admin step, setting or prerequisite.

The roadmap item lists the status as Launched, with a target of January CY2026, for General Availability on iOS in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

For most tenants this is a small usability change in the compose screen with no new data, identity or spend exposure. The question it raises for a service owner is font consistency. Organisations that set a house font for Outlook mobile through Intune app configuration should know that Microsoft's configuration page says the Default Font setting updates the default for reading and composing, and that "Users can still change the font from the default while composing". Font search sits on the user's side of that line: it makes picking another font easier, and the default font setting does not govern it.

The roadmap describes a font search users can choose while composing; no feature-specific admin switch is documented at the time of writing (December 2026). Help desk staff who support Outlook for iOS are the people most likely to hear about it.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes searching font names in the compose screen and names no new data the app reads or sends.

**Security & identity**
- No change described: the roadmap item names no new sign-in, permission or account.

**Autonomy & actions**
- No change described: the roadmap describes a user searching for a font while composing, and nothing the app does on its own.

**Change & support**
- Users in organisations with a house font may pick other fonts more often once fonts are easier to find. The Intune Default Font setting sets the starting font, but Microsoft's page states users can still change the font while composing, and the Outlook for iOS and Android app configuration keys include no setting that restricts the fonts a user picks for a message at the time of writing (December 2026).

## Cost and licensing

Font search is part of the Outlook for iOS app. Microsoft's Outlook for iOS and Android FAQ states that the app "is free for consumer usage" and that "commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications": Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding versions of those plans for Government or Education. The same page lists further subscriptions that allow commercial use of the app on devices with integrated screens of 10.1 inches diagonally or less.

The roadmap item names no licence, add-on or meter for font search, and Microsoft publishes no separate charge for it at the time of writing (December 2026). The indirect cost is a note to help desk staff. Scripting the existing default font setting through the Microsoft Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Users:** people who compose email in Outlook for iOS. Commercial use needs one of the subscriptions under Cost and licensing.
- **Platforms:** iOS, as the roadmap record lists it. The record does not list Android; font changes in Outlook for Android are covered in [a separate briefing](/features/outlook-font-improvements-in-outlook-for-android/).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it. The record does not list GCC, GCC High or DoD.
- **Release phase and status:** General Availability; Launched, with a target of January CY2026.
- **Roles and prerequisites:** the roadmap item names none, as it describes no admin configuration.

## Governance guidance

### Before rollout
- Check whether your organisation sets a default font for Outlook mobile with the com.microsoft.outlook.Settings.defaultFontName key in an Intune app configuration policy (Microsoft Intune admin center > Apps > Configuration).
- Tell help desk staff who support Outlook for iOS that users can search for a font by name in the compose screen.

### At rollout
- Remind users of the organisation's house font, if it has one, in the same message that mentions font search.

### After rollout
- Review Outlook for iOS help desk tickets about fonts for confusion between the Intune default font and fonts picked while composing.
- Watch the Outlook mobile release notes and Message center for any admin setting Microsoft adds for font search.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether font search is available in Outlook for iOS</strong><br><small>Tenant</small><br><small class="controls__note">The Outlook for iOS and Android app configuration keys list no font search setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Default font name for composing and reading in Outlook mobile (existing control)</strong><br><small>Group</small><br><small class="controls__note">Key com.microsoft.outlook.Settings.defaultFontName; the request body sets customSettings. Sets the starting font only: users can still change the font while composing.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Configuration › Create › Managed apps › Select public apps › app › Settings › General configuration settings <a href="https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/targetedManagedAppConfigurations</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin switch for font search in Outlook for iOS at the time of writing (December 2026): the Outlook for iOS and Android app configuration keys include default font name and size settings, but none for font search or for which fonts users may pick while composing.

The Default Font setting is the nearest existing control, and it does not govern font search. Microsoft's page says it updates the default font for the reading pane and for composing, and that users can still change the font from the default while composing. When com.microsoft.outlook.Settings.defaultFontName is configured, users cannot change their default font name unless com.microsoft.outlook.Settings.defaultFontName.UserChangeAllowed is set to true (default false).

General app configuration is offered for enrolled devices through any UEM (unified endpoint management) provider, and for devices that are not enrolled when Outlook has an Intune App Protection Policy applied. The Microsoft Graph call requires the DeviceManagementApps.ReadWrite.All permission and an active Intune licence for the tenant.

## Open questions

- Will Microsoft add an app configuration key to turn font search off, or to limit the fonts it lists? Watch the Outlook for iOS and Android app configuration page on Microsoft Learn.
- Which fonts does the search cover: the Office cloud fonts that the defaultFontName key draws on, fonts installed on the device, or both? Watch the Outlook mobile release notes.
- Will font search reach Outlook for Android, which the roadmap record does not list? Watch the Microsoft 365 Roadmap and Message center.

<!-- rationale
risk: Low. The roadmap describes a change to how users pick a font in the compose screen, with no new data access, identity or automated action.
cost: None. Font search is part of Outlook for iOS under the app's existing licensing; Microsoft publishes no separate charge for it.
impact: Low. Only Outlook for iOS users who change the font of a message notice it, and the change is to how a font is found, not to what is sent.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The Intune route is Apps > Configuration > Create > Managed apps > Select public apps > app > Settings > General configuration settings. | Found: Choose the Apps > Configuration > Create > Managed apps. ... Choose either Select public apps or Select custom apps ... Settings page ... General configuration settings | Fix: Keep the path. Add this note: 'The Intune article documents Apps > Configuration > Create > Managed apps; the Exchange deployment article still gives Apps > App configuration policies > Add > Managed apps.' The differing route is at https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune#deploying-configuration-scenarios-with-microsoft-intune-for-unenrolled-devices. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps
-->
