---
title: "Outlook for Android: several Intune-managed work accounts in one app"
slug: "outlook-multiple-intune-accounts-in-outlook-for-android"
roadmapId: 576270
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Android is planned to accept more than one Intune app-protected (MAM) work account, each under its own policy, with one MDM account per device. No admin switch is documented; decide on account restrictions and test."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android"]
targetDate: "November CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Comes with Intune app protection: Learn says users who receive an Intune app protection policy without enrolling need an Intune licence. No separate licence for multiple managed accounts in Outlook for Android is published."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["outlook","intune","intune-app-protection","android","mobile","cross-tenant","gcc","gcc-high","dod"]
sources:
  - title: "Multiple managed accounts for app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/multiple-managed-accounts"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "How to wipe only corporate data from Intune-managed apps"
    url: "https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data"
    kind: "learn"
  - title: "Assign licenses to users so they can enroll devices in Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing/assign-licenses"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 576270"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576270"
    kind: "roadmap"
  - title: "Whether Outlook on enrolled Android Enterprise devices accepts only the corporate account (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-apps-androidmanagedstoreappconfiguration-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Data protection, PIN and conditional launch rules for each managed account in Outlook for Android (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Removal of a user's organisational data from protected apps (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-user-wipemanagedappregistrationsbydevicetag?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-intune-ios-app-multiple-managed-accounts","outlook-all-accounts-view-unified-inbox-brings-your-email-into-a-single-inbox-view"]
controls:
  - governs: "Tenant-wide switch to enable or disable multiple managed accounts"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn states MMA doesn't currently provide first-class admin controls to explicitly enable or disable it."
  - governs: "Whether Outlook on enrolled Android Enterprise devices accepts only the corporate account"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App configuration policies > Add > Managed devices > Basics > Platform > Profile Type > Targeted app > Settings > Use configuration designer > Configure email account settings > Allow only work or school accounts"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    api:
      kind: "graph"
      call: "POST /beta/deviceAppManagement/mobileAppConfigurations"
      docs: "https://learn.microsoft.com/graph/api/intune-apps-androidmanagedstoreappconfiguration-create?view=graph-rest-beta"
    note: "Set to Require. Android key: com.microsoft.intune.mam.AllowedAccountUPNs. Request body sets payloadJson. Effect on MMA documented for iOS only."
  - governs: "Data protection, PIN and conditional launch rules for each managed account in Outlook for Android"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > Android > Basics > Apps > Data protection"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/androidManagedAppProtections"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-create?view=graph-rest-1.0"
    note: "Learn says MMA enforces each account's app protection policy independently; mixed views apply full lockdown on supported apps."
  - governs: "Removal of a user's organisational data from protected apps"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App selective wipe > Create wipe request"
      docs: "https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{usersId}/wipeManagedAppRegistrationsByDeviceTag"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-user-wipemanagedappregistrationsbydevicetag?view=graph-rest-1.0"
    note: "Request body sets deviceTag. Learn does not describe how a wipe behaves when one app holds several managed accounts."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-26T23:15:50"
changes:
  - date: "2026-12-05"
    note: "New briefing: multiple Intune-managed accounts in Outlook for Android, with the allowed accounts restriction, app protection and selective wipe controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 49
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "0ba7907556f4e3376568ec8f2b5b294e"
---

## What's changing

The roadmap item states that Outlook for Android will support multiple Intune mobile application management (MAM, the Intune app protection layer) accounts, and that only one mobile device management (MDM, device enrolment) account will be supported at a time per device.

Microsoft Learn documents the underlying capability as Multiple Managed Accounts (MMA): users add more than one MAM-enabled account in a single app, and app protection policies are enforced independently for each account. One account can be MDM+MAM managed and the others MAM-only, or all can be MAM-only; multiple MDM isn't supported. Learn's list of supported apps names Teams and Outlook for iOS/iPadOS only, says support for additional apps and platforms is coming soon, and notes the feature is rolling out gradually. What follows about Outlook for Android therefore rests on the roadmap's description and on the general MMA page.

The MMA page describes Outlook as a mixed view app, which shows several accounts together in a combined inbox or calendar, and says mixed views always enforce full lockdown: cut, copy and paste and screen capture are blocked, including when a single managed account sits beside unmanaged accounts. Whether Outlook for Android behaves the same is to be confirmed when Learn lists it.

The roadmap record lists the item as **In development**, General Availability, with a target of **November CY2026**, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD on Android.

## Why it matters

Today the MMA page states that in apps that don't support MMA, users are limited to one managed account per app per app publisher, and adding another may prompt them to remove one. Once Outlook for Android supports MMA, a consultant or a user of a merged company can keep accounts from several tenants side by side, each protected by the policy its own tenant assigns. On enrolled devices, Learn says MMA-enabled apps can sign in with managed accounts that don't match the enrolment account, so a corporate Android device can carry another organisation's mail under that organisation's rules, not yours.

Learn says MMA has no first-class admin control to enable or disable it, so expect users to add accounts themselves once their Outlook for Android version supports it. The decision to take now is whether corporate Android Enterprise devices should accept only the enrolment account, and how the help desk will handle mixed-view restrictions and cross-tenant support tickets.

## Risk assessment

**Data exposure**
- Each managed account keeps its own app protection policy, so your data protection rules travel with your accounts; another tenant's account on the same device follows that tenant's policy.
- Learn says mixed views apply the most restrictive behaviour, which limits copying between accounts in a combined inbox on supported apps; whether Outlook for Android applies this is not yet documented.

**Security & identity**
- On MDM-enrolled devices, MMA-enabled apps accept managed accounts that don't match the enrolment account. The documented restriction on Android Enterprise devices is organization allowed accounts mode (see the controls table); Learn's MMA page names only the iOS setting as limiting MMA.
- Mobile Threat Defense (MTD) threat level is evaluated per device, not per managed account; Learn asks admins to validate MMA handling with their MTD vendor.

**Autonomy & actions**
- No change: the feature lets a person sign in to more accounts; it takes no action on its own.

**Change & support**
- Users may see separate PIN or biometric prompts where accounts have different requirements.
- Learn says support tickets for issues on a managed device must be logged from the tenant that manages the device.

## Cost and licensing

The licence is the Intune licence that app protection already needs: the Intune licence assignment page says users assigned an Intune app protection policy and not enrolling their devices also require an Intune license to receive the policy. Learn's MMA page does not say how accounts from other organisations are licensed.

Microsoft publishes no separate licence, price or meter for multiple managed accounts. Indirect costs are admin time to test policies on Android devices and help desk time for users who meet mixed-view restrictions.

## Scope

- **Users:** Outlook for Android users with more than one work or school account protected by Intune app protection, on enrolled or unenrolled devices.
- **Accounts:** one MDM account per device (roadmap); any further accounts MAM-only.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platform:** Android. A minimum Outlook for Android version is not yet published; Learn's supported apps table lists only iOS/iPadOS apps at the time of writing (December 2026).
- **Prerequisites for account restrictions:** Learn says configuration scenarios that need enrolment on Android require Android Enterprise enrolment and Outlook deployed through the managed Google Play store.

## Governance guidance

### Before rollout
- Decide whether corporate Android Enterprise devices should accept only the enrolment account, and if so set **Allow only work or school accounts** in an Outlook app configuration policy for managed devices.
- Review the Android app protection policies that target Outlook, since each managed account will be held to its own tenant's policy and yours applies only to your accounts.
- Ask your Mobile Threat Defense vendor how it reports device threat level when accounts from several tenants share one device.

### At rollout
- Test on an Android Enterprise device and an unenrolled device once Learn lists Outlook for Android: add two managed accounts and check copy, paste and screenshots in the combined inbox.
- Test whether the allowed accounts restriction stops a second managed account, as Learn documents for the iOS setting.
- Brief the help desk that issues on a managed device are logged from the tenant that manages it, and that users may see separate PIN prompts per account.

### After rollout
- Use App selective wipe when a user leaves, and confirm on a test device which accounts' data it removes.
- Watch the supported apps table on the MMA Learn page for the Outlook for Android minimum version.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch to enable or disable multiple managed accounts</strong><br><small>Tenant</small><br><small class="controls__note">Learn states MMA doesn't currently provide first-class admin controls to explicitly enable or disable it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Outlook on enrolled Android Enterprise devices accepts only the corporate account</strong><br><small>App</small><br><small class="controls__note">Set to Require. Android key: com.microsoft.intune.mam.AllowedAccountUPNs. Request body sets payloadJson. Effect on MMA documented for iOS only.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App configuration policies › Add › Managed devices › Basics › Platform › Profile Type › Targeted app › Settings › Use configuration designer › Configure email account settings › Allow only work or school accounts <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceAppManagement/mobileAppConfigurations</code> <a href="https://learn.microsoft.com/graph/api/intune-apps-androidmanagedstoreappconfiguration-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Data protection, PIN and conditional launch rules for each managed account in Outlook for Android</strong><br><small>User</small><br><small class="controls__note">Learn says MMA enforces each account's app protection policy independently; mixed views apply full lockdown on supported apps.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › Android › Basics › Apps › Data protection <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/androidManagedAppProtections</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of a user's organisational data from protected apps</strong><br><small>User</small><br><small class="controls__note">Request body sets deviceTag. Learn does not describe how a wipe behaves when one app holds several managed accounts.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App selective wipe › Create wipe request <a href="https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{usersId}/wipeManagedAppRegistrationsByDeviceTag</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-user-wipemanagedappregistrationsbydevicetag?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn states that MMA has no first-class admin control to enable or disable it, so the tenant-wide row is empty on both sides. The allowed accounts restriction works only on enrolled Android Enterprise devices with Outlook from the managed Google Play store, and Learn's MMA page documents its effect on MMA only for the iOS key; for Android, test before relying on it. App protection policies and selective wipe act on your own users' accounts; another organisation's account on the same device is governed by that organisation's policies. The Graph app configuration call is a beta API.

## Open questions

- Which Outlook for Android version will support multiple managed accounts, and when will Learn's supported apps table list it?
- Will Outlook for Android's combined inbox and calendar enforce full lockdown, including where one managed account sits beside personal accounts?
- Does the Android key com.microsoft.intune.mam.AllowedAccountUPNs restrict multiple managed accounts in the way IntuneMAMAllowedAccountsOnly does on iOS?
- Does an app selective wipe for one user remove only that account's data from Outlook for Android when other managed accounts are present?
- Will Microsoft add a tenant-level setting to turn multiple managed accounts on or off? Watch the MMA Learn page and Message center.

<!-- rationale
risk: Medium. Users will be able to bring work accounts from other organisations into Outlook on devices you manage, each governed by its own organisation's app protection policy, and Microsoft documents no switch to turn the capability off.
cost: Low. Intune app protection already needs an Intune licence for each user who receives a policy; no separate licence or meter for multiple managed accounts is published. The cost is admin testing and help desk time.
impact: Medium. Outlook for Android users who work across several organisations or mailboxes notice it; Learn describes stricter copy and screenshot behaviour in Outlook's combined views, which could reach more users if Android follows it.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: There is no change to autonomy and the feature takes no action on its own. | Found: Searched: Outlook Android Intune multiple managed accounts autonomous actions automatically sign in MMA. Read MMA, Intune in-development and Outlook account-setup excerpts; none states that MMA takes no action on its own or that autonomy is unchanged. | Fix: Remove 'No change' and 'it takes no action on its own'; retain 'The feature lets a person sign in to more accounts.'
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: The printed Platform > Profile Type > Targeted app route reaches the Android account restriction without specifying the wizard's platform and configuration-opening choices. | Found: For Platform, choose either iOS/iPadOS or Android Enterprise. If Android Enterprise is selected as the platform, for Profile Type, choose All Profile Types. | Fix: Replace controls[1].ui.path and its rendered copy with 'Apps > App configuration policies > Add > Managed devices > Basics > Platform > Android Enterprise > Profile Type > All Profile Types > Targeted app > Select app > Associated app > Microsoft Outlook > Settings > Configuration settings format > Use configuration designer > Configure email account settings > Yes > Allow only work or school accounts', as documented at https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune
- [contradicted, blocker] controls[3].note; Governance controls table / absence: Learn does not describe how a wipe behaves when one app holds several managed accounts. | Found: Teams for iOS supports the Multiple managed accounts (MMA) feature in Intune mobile application management (MAM). Admins can selectively wipe one managed account without affecting other accounts. | Fix: Replace this sentence in controls[3].note and its rendered copy with 'Outlook for Android selective-wipe behavior with several managed accounts is not yet documented.' The targeted search 'Intune selective wipe multiple managed accounts MMA Outlook Android one account other tenant data removal' found account-isolated wipes documented for Teams for iOS, not Outlook for Android; do not carry the Teams behavior over. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Apps > Protection > Create policy > Android > Basics > Apps > Data protection reaches the Android app protection policy settings. | Found: Select Apps > Protection. Select Create policy and select either iOS/iPadOS or Android. Select Next to display the Data protection page. Select Next to display the Access requirements page. Select Next to display the Conditional launch page. | Fix: Extend controls[2].ui.path and its rendered copy to 'Apps > Protection > Create policy > Android > Basics > Apps > Data protection > Access requirements > Conditional launch' so the route includes the PIN and conditional-launch pages named by the row; retain the existing docs URL. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
- [supported, minor] controls[2].api; controls[2].note / command: POST /v1.0/deviceAppManagement/androidManagedAppProtections configures Android data protection, PIN and access rules through the policy's request-body properties. | Found: POST https://graph.microsoft.com/v1.0/deviceAppManagement/androidManagedAppProtections pinRequired | Boolean | Indicates whether an app-level pin is required. | Fix: Keep the call. Append to controls[2].note and its rendered copy: 'The request body sets allowedOutboundClipboardSharingLevel, pinRequired and minimumRequiredOsVersion for clipboard sharing, PIN and minimum-OS access requirements respectively.' These properties are documented at the existing v1.0 reference URL. | Source: https://learn.microsoft.com/graph/api/intune-mam-androidmanagedappprotection-create?view=graph-rest-1.0
-->
