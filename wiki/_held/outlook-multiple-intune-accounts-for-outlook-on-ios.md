---
title: "Outlook for iOS: several Intune-managed work accounts in one app"
slug: "outlook-multiple-intune-accounts-for-outlook-on-ios"
roadmapId: 558252
topic: "modern-work"
products: ["Microsoft 365 app","Outlook"]
summary: "Outlook for iOS is to accept more than one Intune app-protected (MAM) work account, each under its own policy, with one MDM account per device. No admin on/off switch exists; decide whether to restrict it on enrolled iPhones and test mixed views."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["iOS"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Comes with Intune app protection: Learn says a user must have a licence for Microsoft Intune assigned to their Microsoft Entra account to use app protection policies. No separate licence for multiple managed accounts is published."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["outlook","intune","intune-app-protection","ios","mobile","cross-tenant","gcc","gcc-high"]
sources:
  - title: "Multiple managed accounts for app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/multiple-managed-accounts"
    kind: "learn"
  - title: "Add app configuration policies for managed iOS/iPadOS devices"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "App Protection Policies Overview"
    url: "https://learn.microsoft.com/intune/app-management/protection/overview"
    kind: "learn"
  - title: "How to wipe only corporate data from Intune-managed apps"
    url: "https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data"
    kind: "learn"
  - title: "Manage Collaboration Experiences in Teams for iOS and Android With Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 558252"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558252"
    kind: "roadmap"
  - title: "Whether Outlook for iOS on an enrolled device accepts only one managed account (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-apps-iosmobileappconfiguration-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Data protection, PIN and conditional launch rules for each managed account in Outlook for iOS (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Removal of a user's organisational data from protected apps (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-user-wipemanagedappregistrationsbydevicetag?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-intune-ios-app-multiple-managed-accounts","outlook-multiple-intune-accounts-in-outlook-for-android","outlook-all-accounts-view-unified-inbox-brings-your-email-into-a-single-inbox-view","microsoft-edge-cross-tenant-support-using-intune-mam"]
controls:
  - governs: "Tenant-wide switch to enable or disable multiple managed accounts"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn states MMA doesn't currently provide first-class admin controls to explicitly enable or disable it."
  - governs: "Whether Outlook for iOS on an enrolled device accepts only one managed account"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Configuration > Create > Managed devices > Basics > Platform > Targeted app > Settings > Configuration settings format > Use configuration designer"
      docs: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/mobileAppConfigurations"
      docs: "https://learn.microsoft.com/graph/api/intune-apps-iosmobileappconfiguration-create?view=graph-rest-1.0"
    note: "Key IntuneMAMAllowedAccountsOnly = Enabled, with IntuneMAMUPN; managed devices only. Learn says this effectively disables MMA. The request body sets settings."
  - governs: "Data protection, PIN and conditional launch rules for each managed account in Outlook for iOS"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Data protection > Access requirements > Conditional launch"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/iosManagedAppProtections"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    note: "Learn says MMA enforces each account's policy independently; Outlook's mixed views apply full lockdown regardless."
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
    note: "The request body sets deviceTag. Per-account wipe with several managed accounts is documented for Teams, not yet for Outlook for iOS."
confidence: "high"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-03-30T23:00:38"
changes:
  - date: "2026-12-09"
    note: "New briefing: multiple Intune-managed accounts in Outlook for iOS, with the allowed-accounts restriction, app protection, selective wipe and mixed view lockdown."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "24669fa68e0a85880c95e444e21476d7"
---

## What's changing

The roadmap item states that Outlook for iOS will support multiple Intune mobile application management (MAM, the Intune app protection layer) accounts, and that only one mobile device management (MDM, device enrolment) account will be supported at a time per device.

Microsoft Learn documents this as Multiple Managed Accounts (MMA): users add and manage more than one MAM-enabled account in a single app, and app protection policies are enforced independently for each account. One account can be MDM+MAM managed and the others MAM-only, or all can be MAM-only; multiple MDM isn't supported. Learn describes MMA as a capability rather than a policy setting, and says it is not supported for Intune-wrapped apps.

Outlook is what Learn calls a mixed view app: it shows data from several accounts together, such as a combined inbox or calendar. Mixed views always enforce full lockdown, whatever each account's policy says: cut, copy and paste are blocked (including within the app), screen capture is blocked, and other data protection controls take their most restrictive behaviour. Learn states that this also applies where a single managed account sits beside unmanaged accounts in an Outlook inbox or calendar.

The roadmap record lists the item as **In development**, General Availability, with a target of **May CY2026**, for Worldwide (Standard Multi-Tenant), GCC and GCC High on iOS. Learn already lists Microsoft Outlook for iOS/iPadOS v5.2626.0 or later as a supported app and says the feature is rolling out gradually and may not yet be in every tenant. The two sources disagree on status, so check app versions and behaviour on a test device rather than relying on the roadmap.

## Why it matters

This changes which accounts can sit in Outlook on iPhones and iPads you manage. Learn states that on MDM-enrolled devices, MMA-enabled apps can sign in with managed accounts that don't match the MDM enrolment account, so a corporate iPhone can carry a partner's or acquired company's mailbox under that organisation's app protection policy, not yours. For consultants, mergers and shared mailbox users that removes a common workaround; for organisations that expect corporate devices to carry only their own account, it is a policy decision to take now.

Users can add accounts themselves once their Outlook version supports MMA; Learn documents no admin setting to turn MMA on or off. The visible change for users is the mixed view lockdown: a user who reads a work account and a personal account in Outlook's combined inbox will find copy, paste and screenshots blocked there. Expect help desk calls about this, and brief users before it reaches them.

## Risk assessment

**Data exposure**
- Each managed account's app protection policy is evaluated independently, so organisational data stays under its own tenant's data transfer rules; mixed views apply full lockdown on top.
- On enrolled devices, a second managed account from another tenant can be added to Outlook. The iOS app configuration key IntuneMAMAllowedAccountsOnly, set to Enabled, restricts Outlook to the account named by IntuneMAMUPN and, per Learn, effectively disables MMA (controls table).

**Security & identity**
- Mobile Threat Defense (MTD) threat level is evaluated per device, not per managed account; Learn advises validating MMA scenarios with your MTD vendor before relying on MTD enforcement.
- Where accounts have different PIN or biometric requirements, users may see a separate prompt for each method.

**Autonomy & actions**
- No change: the feature lets users add accounts; it takes no action on mail by itself.

**Change & support**
- Full lockdown in Outlook's combined inbox and calendar blocks copy, paste and screenshots for users who mix managed and unmanaged accounts.
- Learn states that for issues on a managed device, support tickets must be logged from the tenant that manages the device, which matters when a guest tenant's account misbehaves on your device.

## Cost and licensing

**Licence.** The App Protection Policies Overview page says the user must have a licence for Microsoft Intune assigned to their Microsoft Entra account to use app protection policies.

**Meter.** Microsoft publishes no meter or separate licence for multiple managed accounts at the time of writing (December 2026).

**Indirect costs.** Admin time to decide on the allowed-accounts restriction, test mixed views on a supported Outlook build, and brief help desk and users.

## Scope

- **Users:** Outlook for iOS users with Intune app protection policies; Learn lists Microsoft Outlook for iOS/iPadOS v5.2626.0 or later.
- **Accounts:** one MDM+MAM account plus MAM-only accounts, or all MAM-only; more than one MDM account isn't supported.
- **Out of scope:** Intune-wrapped apps.
- **Clouds (roadmap):** Worldwide (Standard Multi-Tenant), GCC, GCC High.
- **Platform:** iOS.
- **Rollout:** Learn says the feature is rolling out gradually; the roadmap target is May CY2026 with status In development.

## Governance guidance

### Before rollout
- Decide whether enrolled corporate iPhones may hold Outlook accounts from other tenants, and if not, set IntuneMAMAllowedAccountsOnly to Enabled in a Managed devices app configuration policy for Outlook in the Microsoft Intune admin center.
- Check that the Outlook for iOS app protection policy's data protection and access requirement settings suit an app that may hold other organisations' accounts beside yours.
- Confirm with your Mobile Threat Defense vendor how it reports device threat level when several managed accounts share a device.
- Brief the help desk that copy, paste and screenshots are blocked in Outlook's combined inbox and calendar when managed and unmanaged accounts are mixed.

### At rollout
- Test on an enrolled and an unenrolled iPhone running Outlook v5.2626.0 or later: add a second managed account and check which policy applies in single-account and combined views.
- Tell Outlook for iOS users which account combinations are allowed on corporate devices.

### After rollout
- Review support cases about blocked copy, paste or screenshots and point users to single-account views.
- Use app selective wipe for a leaver's account in Outlook, and confirm on a test device what it removes when other managed accounts remain.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch to enable or disable multiple managed accounts</strong><br><small>Tenant</small><br><small class="controls__note">Learn states MMA doesn't currently provide first-class admin controls to explicitly enable or disable it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Outlook for iOS on an enrolled device accepts only one managed account</strong><br><small>App</small><br><small class="controls__note">Key IntuneMAMAllowedAccountsOnly = Enabled, with IntuneMAMUPN; managed devices only. Learn says this effectively disables MMA. The request body sets settings.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Configuration › Create › Managed devices › Basics › Platform › Targeted app › Settings › Configuration settings format › Use configuration designer <a href="https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/mobileAppConfigurations</code> <a href="https://learn.microsoft.com/graph/api/intune-apps-iosmobileappconfiguration-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Data protection, PIN and conditional launch rules for each managed account in Outlook for iOS</strong><br><small>User</small><br><small class="controls__note">Learn says MMA enforces each account's policy independently; Outlook's mixed views apply full lockdown regardless.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Basics › Apps › Data protection › Access requirements › Conditional launch <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/iosManagedAppProtections</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of a user's organisational data from protected apps</strong><br><small>User</small><br><small class="controls__note">The request body sets deviceTag. Per-account wipe with several managed accounts is documented for Teams, not yet for Outlook for iOS.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App selective wipe › Create wipe request <a href="https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{usersId}/wipeManagedAppRegistrationsByDeviceTag</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-user-wipemanagedappregistrationsbydevicetag?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn states that MMA doesn't currently provide first-class admin controls to enable or disable it. For iOS, the MMA page names IntuneMAMAllowedAccountsOnly as the setting that restricts an app to a single managed account on managed devices; it applies through a Managed devices app configuration policy, so it reaches enrolled devices only. The Exchange Online page on Outlook app configuration offers the equivalent **Allow only work or school accounts** option, which allows a single corporate account in Outlook for iOS and Android. App protection policies are assigned to users, so each managed account in Outlook receives the policy its own tenant targets at that user.

## Open questions

- Does app selective wipe remove only the targeted account's data from Outlook for iOS when other managed accounts stay signed in? Learn states this for Teams but not for Outlook; watch the MMA page.
- Will Microsoft add a first-class Intune setting to allow or block MMA per app, including on unenrolled devices?
- When will the roadmap status move from In development, given that Learn already lists Outlook for iOS v5.2626.0 as supported? Watch Message center.
- Can users turn off Outlook's combined inbox and calendar views to avoid full lockdown, and can admins set that?

<!-- rationale
risk: Medium. Users can add managed accounts from other organisations without an admin switch, and on enrolled devices those accounts need not match the enrolment account; existing app protection and app configuration policies cover most of it.
cost: Low. App protection already requires a Microsoft Intune licence per user; Microsoft publishes no separate licence or meter for multiple managed accounts, so the cost is admin testing and user communication.
impact: Medium. Outlook for iOS users who hold several work accounts, or a work account beside personal ones, notice it: Outlook's combined inbox and calendar enforce full lockdown, blocking copy, paste and screenshots.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on mail by itself. | Found: Searched: Outlook multiple managed accounts automatically mail actions. Opened Multiple managed accounts for app protection policies and Outlook app configuration; neither states this blanket negative about mail actions. | Fix: Replace the bullet with 'The documented capability lets users add and manage multiple MAM-enabled accounts in a single app.' Remove 'No change' and 'it takes no action on mail by itself'.
- [contradicted, blocker] front matter: defaultState / default: The change's default state is user-opt-in. | Found: This behavior change also affects scenarios when there's a single managed account with unmanaged accounts in a mixed view (for example, an Outlook inbox or calendar). | Fix: Set defaultState to 'on'. Add to Why it matters: 'Adding another managed account is a user choice, but the mixed-view lockdown change also reaches existing single-managed-account and unmanaged-account combinations when the supported app rollout reaches them.' | Source: https://learn.microsoft.com/intune/app-management/protection/multiple-managed-accounts
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; Why it matters; rationale: risk / absence: No admin on/off switch exists for MMA. | Found: MMA doesn't currently provide first-class admin controls to explicitly enable or disable multiple managed accounts. However, some existing platform or MAM settings can indirectly restrict MMA behavior | Fix: Qualify the summary and repeated prose as 'No dedicated MMA on/off switch is documented; existing allowed-account configuration can effectively disable MMA on enrolled iOS devices.' Keep the existing restriction details. | Source: https://learn.microsoft.com/intune/app-management/protection/multiple-managed-accounts
- [supported, minor] controls[1].ui / admin-path: The printed Intune Apps > Configuration > Create > Managed devices route reaches the configuration designer for the restriction. | Found: Select Apps > Configuration > Create > Managed devices. ... For Platform, select iOS/iPadOS. ... Next to Targeted app, select Select app. ... Use configuration designer | Fix: Use 'Apps > Configuration > Create > Managed devices > Basics > Platform > iOS/iPadOS > Targeted app > Select app > app > Settings > Configuration settings format > Use configuration designer'. Retain the note specifying IntuneMAMAllowedAccountsOnly = Enabled and IntuneMAMUPN; the path stops on the page where those keys are entered. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios
- [supported, minor] controls[2].api / command: POST /v1.0/deviceAppManagement/iosManagedAppProtections creates a policy with data protection, PIN and conditional access requirements. | Found: POST https://graph.microsoft.com/v1.0/deviceAppManagement/iosManagedAppProtections "allowedOutboundDataTransferDestinations": "managedApps", "pinRequired": true, "minimumRequiredOsVersion": "Minimum Required Os Version value" | Fix: Append to controls[2].note: 'The request body sets allowedOutboundDataTransferDestinations for outgoing data transfer, pinRequired for the app PIN, and minimumRequiredOsVersion for the minimum OS access requirement.' Keep the existing method and versioned path. | Source: https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0
- [supported, minor] controls[3].ui / admin-path: Apps > App selective wipe > Create wipe request is the Intune route for creating the selective-wipe request. | Found: Select Apps > App selective wipe > Create wipe request. ... Select Select user, choose the user whose app data you want to wipe ... Select Select the device, choose the device | Fix: Extend the route to 'Apps > App selective wipe > Create wipe request > Select user > user > Select the device > device'. These are the remaining target-selection steps on the cited page; final confirmation need not be included. | Source: https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data
-->
