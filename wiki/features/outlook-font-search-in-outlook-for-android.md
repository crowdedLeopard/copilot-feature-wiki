---
title: "Outlook for Android: search for a font by name when composing email"
slug: "outlook-font-search-in-outlook-for-android"
roadmapId: 541834
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Android users can type a font's name to find it while composing email. The roadmap lists it as launched. Microsoft documents no admin setting for it, and nothing has to be configured."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Included with the Outlook for Android app licence: the Outlook for iOS and Android FAQ names the Microsoft 365 and Office 365 subscriptions commercial users need. Microsoft publishes no separate licence or charge for font search."
audiences: ["m365-admin","end-user"]
tags: ["outlook","android","mobile","user-experience","intune"]
sources:
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Create targetedManagedAppConfiguration"
    url: "https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Outlook: Font Search in Outlook for Android"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=541834"
    kind: "roadmap"
videos: []
related: ["outlook-font-improvements-in-outlook-for-android"]
controls:
  - governs: "Whether font search is available in Outlook for Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre or app configuration setting for this feature at the time of writing (December 2026)."
  - governs: "Default font for reading and composing in Outlook for Android (existing control)"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App configuration policies > Add > Managed apps"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/targetedManagedAppConfigurations"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-create?view=graph-rest-1.0"
    note: "The policy carries the key com.microsoft.outlook.Settings.defaultFontName; in Graph the request body sets customSettings. Users can still change the font while composing."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-10"
    note: "New briefing on searching for a font by name while composing in Outlook for Android, with the existing Intune default font setting."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 47
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7a74ce3a76fb7bc51e622ff4ac6ee390"
---

## What's changing

Outlook for Android lets people type the name of a font to find it while composing an email. The roadmap item states: "Users can now search for the name of font they want to use when composing an email on Outlook for Android." Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description: each user chooses whether to search for a font, and Microsoft Learn documents no administrator setting for it at the time of writing (December 2026).

The roadmap record lists the item as Launched, in General Availability, on Android, for the Worldwide (Standard Multi-Tenant) cloud, with a target of January CY2026. The Release notes for Outlook mobile on Microsoft Learn do not mention font search at the time of writing, so the app build that introduced it is not published.

The feature sits beside an existing administrator setting. Outlook for iOS and Android supports a **Default Font** app configuration which, in Microsoft's words, "updates the default font for both the reading pane and for composing", while "Users can still change the font from the default while composing."

## Why it matters

For most tenants this is a convenience for people who format email on their phones. The roadmap describes no new data access, sign-in or cost, and Microsoft documents no switch to turn it off, so there is nothing to decide before users meet it.

The practical effect is on house style. Expect users who can find any font by name to move away from the organisation's standard font more often. Where that matters, the **Default Font** app configuration sets the font new messages start with, but Microsoft's page states that users can still change the font while composing: it sets a default rather than enforcing one.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes searching for a font name while composing, and names no new data the app reads or sends.

**Security & identity**
- No change described: the roadmap item mentions no new sign-in, permission or account.

**Autonomy & actions**
- No change: the roadmap describes a search the user starts while composing; nothing is described as running on its own.

**Change & support**
- The Default Font app configuration does not hold users to one font: Microsoft's page states users can still change the font from the default while composing. The app configuration keys it lists set a default font name and size, and none restricts which font a user picks for a message.

## Cost and licensing

Font search is part of the Outlook for Android app, so the app's licence applies. The Outlook for iOS and Android FAQ on Microsoft Learn states that commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding Government or Education plans). The same page allows users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or an Exchange Online licence without Office, to use the app on devices with integrated screens 10.1" diagonally or less.

Microsoft publishes no separate licence, meter or charge for font search. Expect indirect cost to be limited to answering user questions. Setting a default font through Intune uses an Intune app configuration policy, and the Microsoft Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Users:** people using Outlook for Android with a work or school account, licensed as described under Cost and licensing.
- **Platforms:** Android, per the roadmap record. The record does not list iOS, Windows, Mac or the web.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Status:** Launched, General Availability, target January CY2026.
- **Rollout:** Outlook for Android is updated through the app store. Microsoft's release notes say updates are available on a weekly basis and that features are often rolled out over a period of time, so not every user may see a new feature at once.

## Governance guidance

### Before rollout
- Note that the roadmap record lists this item as Launched, so Android users may already have font search.
- Decide whether the organisation needs a standard email font on Outlook for Android, accepting that users can still change it while composing.

### At rollout
- Set com.microsoft.outlook.Settings.defaultFontName in a Managed apps app configuration policy for Outlook in the Microsoft Intune admin center, if you chose a standard font (see the controls table).
- Set com.microsoft.outlook.Settings.defaultFontName.UserChangeAllowed to true in the same policy if users may change their own default font.
- Tell the helpdesk that Android users can now find a font by typing its name while composing.

### After rollout
- Check on a test Android device that new messages start in the font the policy sets.
- Watch the Release notes for Outlook mobile for changes to font handling on Android.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether font search is available in Outlook for Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin centre or app configuration setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Default font for reading and composing in Outlook for Android (existing control)</strong><br><small>Group</small><br><small class="controls__note">The policy carries the key com.microsoft.outlook.Settings.defaultFontName; in Graph the request body sets customSettings. Users can still change the font while composing.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App configuration policies › Add › Managed apps <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/targetedManagedAppConfigurations</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-targetedmanagedappconfiguration-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The **Default Font** keys are an existing control and do not govern font search. Microsoft's page states that when configured, the default font applies to the reading pane and to composing, and that users can still change the font from the default while composing. com.microsoft.outlook.Settings.defaultFontName takes a font name that must be in the list of fonts supported by Office; once it is configured, users cannot change their default font name unless com.microsoft.outlook.Settings.defaultFontName.UserChangeAllowed is true. The page lists both keys for Managed Devices and Managed Apps, and the policy is assigned to Microsoft Entra groups. For Managed devices, Microsoft notes that a separate policy is needed for each platform and that Outlook must be installed from the Company Portal for the settings to take effect.

## Open questions

- Which Outlook for Android build introduced font search, and has it reached every user? Watch the Release notes for Outlook mobile.
- Does font search offer only the fonts supported by Office, the list the defaultFontName key draws on, or other fonts as well? Watch the Outlook for iOS and Android app configuration page on Microsoft Learn.
- Will Microsoft add an app configuration key that restricts which fonts users can pick while composing? Watch the same app configuration page.

<!-- rationale
risk: Low. A formatting convenience in the compose window: the roadmap describes no new data access, sign-in or automated action.
cost: None. Font search is part of Outlook for Android, which the Outlook for iOS and Android FAQ licenses through listed Microsoft 365 and Office 365 subscriptions; no separate licence or meter is published.
impact: Low. Only Outlook for Android users who change fonts while composing will notice it.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The cited Exchange page gives Microsoft Intune admin center > Apps > App configuration policies > Add > Managed apps for creating the existing font policy. | Found: Select **Apps** and then select **App configuration policies**. ... On the **App Configuration policies** blade, choose **Add** and select **Managed apps**. | Fix: The cited Exchange page supports the printed steps, but the route stops early and Intune's own instructions use newer labels. Replace the path with 'Apps > Configuration > Create > Managed apps > Select public apps > Outlook > Settings > General configuration settings'. Set the UI docs link to https://learn.microsoft.com/intune/intune-service/apps/app-configuration-policies-managed-app and add that URL to sources. Add to the note: 'Under General configuration settings, enter com.microsoft.outlook.Settings.defaultFontName as Name and the chosen supported font name as Value.' | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune
-->
