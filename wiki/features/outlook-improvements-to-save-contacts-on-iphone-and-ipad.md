---
title: "Outlook for iOS: Outlook contacts in caller ID, Phone, Messages and Siri without copying them to the device"
slug: "outlook-improvements-to-save-contacts-on-iphone-and-ipad"
roadmapId: 567006
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iPhone and iPad is planned to make Outlook contacts available to caller ID, Phone, Messages and Siri through Apple's Contact Provider framework. Admins who block contact sync with Intune should test whether that block still applies."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Outlook for iOS commercial use requires an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, or a plan such as E1, F1, Business Basic or Exchange Online on devices with screens of 10.1 inches or less (Outlook FAQ). No separate licence for this change is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["outlook","ios","mobile","intune","intune-app-protection"]
sources:
  - title: "Microsoft 365 Roadmap 567006"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567006"
    kind: "roadmap"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "iOS App Protection Policy Settings"
    url: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "Update iosManagedAppProtection"
    url: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-update?view=graph-rest-1.0"
    kind: "docs"
  - title: "Update targetedManagedAppConfiguration"
    url: "https://learn.microsoft.com/graph/api/intune-shared-targetedmanagedappconfiguration-update?view=graph-rest-beta"
    kind: "docs"
videos: []
related: ["outlook-contact-improvements-on-outlook-mobile","microsoft-intune-ios-app-multiple-managed-accounts"]
controls:
  - governs: "Whether Outlook for iOS may save work contacts to the device's native apps (existing control)"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Data protection > Functionality > Sync policy managed app data with native apps or add-ins"
      docs: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios"
    api:
      kind: "graph"
      call: "PATCH /v1.0/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtectionId}"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-update?view=graph-rest-1.0"
    note: "Default Allow. Documented for today's Save Contacts; not documented for the Contact Provider method. The request body sets contactSyncBlocked."
  - governs: "Default and user choice for Outlook's Save Contacts on managed apps (existing control)"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App configuration policies > Add > Managed apps > Select public apps > Outlook > Settings > Outlook configuration settings > Save Contacts"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    api:
      kind: "graph"
      call: "PATCH /beta/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfigurationId}"
      docs: "https://learn.microsoft.com/graph/api/intune-shared-targetedmanagedappconfiguration-update?view=graph-rest-beta"
    note: "The request body sets customSettings; the Exchange page gives the key com.microsoft.outlook.Contacts.LocalSyncEnabled. Ignored when the app protection setting is Block."
  - governs: "Separate setting for Outlook contacts in caller ID, Phone, Messages and Siri via Contact Provider"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to the Contact Provider method at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-07-02T23:12:48"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned Contact Provider integration for Outlook contacts on iPhone and iPad, with today's Intune contact-sync controls."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 63 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 60 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 57
  unconfirmed: 1
  contradicted: 2
  attempts: 0
  hash: "7059b76b46764337491d55f7248fdf78"
---

## What's changing

Microsoft plans to change how Outlook for iOS shares a user's Outlook contacts with the rest of an iPhone or iPad. The roadmap item states that Outlook contacts become available system-wide (caller ID, Phone, Messages, Siri) using Apple's Contact Provider framework, "without full address-book access or copying contacts onto your device".

Today, Microsoft documents **Save Contacts** as an Outlook setting that saves contacts to the device's native address book, so that new calls and text messages are linked with the user's Outlook contacts. The user must grant Outlook access to the native Contacts app for it to work, and the app default is Off. On iOS, Microsoft's FAQ lists this as an export of Outlook contacts to the native Contacts app rather than a two-way sync. Microsoft Learn does not describe the Contact Provider version yet (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether it replaces the current export, whether it is on by default, or what happens to contacts already exported.

The roadmap item is In development for General Availability, targeted for January CY2027, on iOS, in Worldwide (Standard Multi-Tenant).

## Why it matters

Keeping organisational contacts inside the Outlook app is something many tenants enforce with Intune app protection, and this change alters the route contacts take out of the app. Today's Save Contacts copies contacts into the iOS Contacts app, where the Intune setting **Sync policy managed app data with native apps or add-ins** can block it and a selective wipe removes what was copied. The roadmap describes the new route as not copying contacts onto the device while still exposing them to caller ID, Phone, Messages and Siri. Whether the existing block and wipe apply to that route is what tenants relying on them need to establish before January.

Microsoft has not stated what happens on arrival: whether users who already save contacts move to the new method, or whether anyone gets it without turning it on. No source says existing Intune configuration stops applying, so the practical step is to test it on a pilot device as soon as a build carries the change.

## Risk assessment

**Data exposure**
- The roadmap states that Outlook contacts become visible to caller ID, Phone, Messages and Siri. The Intune block is described as preventing apps "from saving data to the device's native apps", while the roadmap says the new method does not copy contacts onto the device, so whether a **Block** setting stops this route is not documented.
- Today a managed apps app configuration policy can choose which contact fields (notes, home phone, address and others) sync to the native Contacts app. Whether those field settings shape what caller ID and Siri see under the new method is an open question.

**Security & identity**
- The roadmap says the new method works without full address-book access. Today's Save Contacts needs the user to grant Outlook access to the native Contacts app; confirm on a test device what iOS asks the user to allow.

**Autonomy & actions**
- No change: the roadmap item describes no action the app takes on its own.

**Change & support**
- Microsoft's FAQ advises that only Outlook for iOS should be used to manage contact data, not the native iOS Contacts app. If contacts stop appearing as copies in the Contacts app, expect questions from users who look for them there.
- A selective wipe today removes data synced directly from the policy managed app to the native app. Whether a wipe also removes contacts exposed through Contact Provider is not documented.

## Cost and licensing

The change is part of Outlook for iOS. Microsoft's Outlook for iOS and Android FAQ states that commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 or E5, or the Government or Education versions), and that Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online licence alone allow use on devices with integrated screens 10.1" diagonally or less. Microsoft has published no separate licence or charge for this change at the time of writing (December 2026).

The controls in the table are Intune app protection and app configuration policies. The Microsoft Graph reference states that the Graph API for Intune requires an active Intune licence for the tenant. The cost the sources show is admin time to retest contact-sync policies and to brief users.

## Scope

- **Users:** Outlook for iOS users on iPhone and iPad, per the roadmap title and platform (iOS).
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant) only.
- **Release:** General Availability; In development, targeted for January CY2027.
- **Accounts governed today:** the Intune app protection setting decides whether Save Contacts is available within the work or school account; Intune app protection policies target the user, so they can apply on enrolled and unenrolled devices.
- **Prerequisites:** the Outlook and iOS versions that carry the change are not yet published.

## Governance guidance

### Before rollout
- Check whether any iOS app protection policy that targets Outlook sets **Sync policy managed app data with native apps or add-ins** to **Block**, and list the user groups it covers.
- Check whether a managed apps app configuration policy for Outlook sets **Save Contacts** or restricts contact fields, and whether it lets users change the setting.
- Decide with data protection owners whether work contacts appearing in caller ID, Phone, Messages and Siri is acceptable for each user group.
- Prepare a short note for iPhone and iPad users on where Outlook contacts will appear and that Outlook remains the place to edit them.
### At rollout
- Test on a pilot iPhone with a Block policy and with an Allow policy, and record whether Outlook contacts appear in caller ID, Phone, Messages and Siri under each.
- Confirm what iOS asks the user to grant when the feature is turned on, and update helpdesk scripts to match.
### After rollout
- Run a selective wipe on a test device and check whether Outlook contacts still appear in caller ID or Siri afterwards.
- Watch the Outlook for iOS and Android app configuration page for a new key or setting for the Contact Provider method, and add it to the Outlook app configuration policy.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook for iOS may save work contacts to the device's native apps (existing control)</strong><br><small>User</small><br><small class="controls__note">Default Allow. Documented for today's Save Contacts; not documented for the Contact Provider method. The request body sets contactSyncBlocked.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Data protection › Functionality › Sync policy managed app data with native apps or add-ins <a href="https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtectionId}</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default and user choice for Outlook's Save Contacts on managed apps (existing control)</strong><br><small>User</small><br><small class="controls__note">The request body sets customSettings; the Exchange page gives the key com.microsoft.outlook.Contacts.LocalSyncEnabled. Ignored when the app protection setting is Block.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App configuration policies › Add › Managed apps › Select public apps › Outlook › Settings › Outlook configuration settings › Save Contacts <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfigurationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-shared-targetedmanagedappconfiguration-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate setting for Outlook contacts in caller ID, Phone, Messages and Siri via Contact Provider</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to the Contact Provider method at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The app protection setting is the stronger of the two documented controls: when it is set to **Block**, Save Contacts is disabled for the work or school account and the related app configuration settings are ignored. With it at **Allow**, the default, the app configuration **Save Contacts** setting sets the default, and when the administrator disables user choice Outlook always enforces the admin-defined configuration. Both are documented for today's Save Contacts, which saves contacts to the native address book; Microsoft has not documented whether either governs the Contact Provider method. The Graph update operations for both policies list DeviceManagementApps.ReadWrite.All as the required permission.

## Open questions

- Does **Sync policy managed app data with native apps or add-ins** set to **Block** also stop Outlook contacts reaching caller ID, Phone, Messages and Siri through the Contact Provider framework? Watch the iOS app protection policy settings page.
- Will users who already use Save Contacts move to the new method automatically, and what happens to contacts already exported to the iOS Contacts app? Watch Message center.
- Do the Save Contacts key (com.microsoft.outlook.Contacts.LocalSyncEnabled) and the contact field keys apply to the new method, or will a new key be published? Watch the Outlook app configuration page.
- Does a selective wipe or removal of the work account stop Outlook contacts appearing in caller ID and Siri?
- Which Outlook and iOS versions carry the change?

<!-- rationale
risk: Medium. Work contacts reach caller ID, Phone, Messages and Siri by a new route, and Microsoft has not said whether the Intune setting that blocks today's contact sync also covers it.
cost: Low. The feature is part of Outlook for iOS, which the user's existing Microsoft 365 or Office 365 subscription licenses; the only cost the sources show is admin time to retest contact-sync policies and brief users.
impact: Medium. iPhone and iPad users of Outlook see their work contacts in system apps, and administrators who restrict contact sync need to retest; Microsoft has not said whether it is on by default.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: opening sentence / behaviour: Many tenants enforce keeping organisational contacts inside Outlook through Intune app protection. | Found: Searched: Outlook iOS Intune many tenants organizations block native contacts sync. Read iOS app protection settings, Outlook FAQ and app configuration; these document the capability, not its prevalence among tenants. | Fix: Replace the opening sentence with: 'Tenants can use Intune app protection to block today's Save Contacts export, and this change introduces a different route for Outlook contacts to appear in system apps.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Intune Protection policy route reaches the native-app sync control. | Found: Select **Apps** > **Protection**. ... Select **Create policy** and select either **iOS/iPadOS** or **Android**. ... On the **Basics** page ... Select **Next** to display the **Apps** page. ... Select **Next** to display the **Data protection** page. | Fix: In controls[0].ui and the rendered table, use 'Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Data protection > Functionality > Sync policy managed app data with native apps or add-ins'. The already-cited create-policy page supplies the wizard route; the cited ref-settings-ios page supplies the final section and control. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed managed-apps configuration route reaches Outlook's Save Contacts setting. | Found: On the **Basics** section, enter a **Name**, and optional **Description** ... For **Public apps**, choose **Select public apps** ... choose **Outlook** ... On the **Settings** section, expand the **Outlook configuration settings**. | Fix: In controls[1].ui and the rendered table, use 'Apps > App configuration policies > Add > Managed apps > Basics > Public apps > Select public apps > Targeted apps > Outlook > Settings > Outlook configuration settings > Save Contacts'. These additions supply the omitted section headings and app-selection pane from the cited page. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune
- [contradicted, minor] Governance guidance: Before rollout, contact-field checklist item / consistency: The checklist's contact-field restriction control is represented in the controls table as required by the standard. | Found: Checklist: 'sets Save Contacts or restricts contact fields'. Table: 'Default and user choice for Outlook's Save Contacts on managed apps'; the other rows cover native-app sync blocking and the Contact Provider setting gap, not field restrictions. | Fix: Replace the checklist item with: 'Check whether a managed apps app configuration policy for Outlook sets Save Contacts, and whether it lets users change the setting.'
- [contradicted, minor] Governance guidance: After rollout, selective-wipe checklist item / consistency: The checklist's selective-wipe control is represented in the controls table as required by the standard. | Found: Checklist: 'Run a selective wipe on a test device'. The controls table contains native-app sync blocking, Save Contacts configuration and the Contact Provider setting gap, but no selective-wipe control. | Fix: Remove the selective-wipe checklist bullet. Retain the existing sourced discussion of selective-wipe behaviour and the open question.
-->
