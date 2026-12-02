---
title: "Microsoft Intune: multiple managed work accounts in Teams and Outlook for iOS"
slug: "microsoft-intune-ios-app-multiple-managed-accounts"
roadmapId: 109560
topic: "governance"
products: ["Microsoft Intune"]
summary: "Teams for iOS, and Outlook for iOS after it, let one user sign in with several Intune-managed work accounts, each under its own app protection policy. No admin switch exists; iOS admins can restrict it on enrolled devices."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "March CY2026"
previewDate: "November CY2025"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Covered by the Intune licence: Microsoft Learn says users who receive an app protection policy need an Intune licence, which most organisations get in a Microsoft 365 bundle such as Microsoft 365 E3 or E5. No separate licence for multiple managed accounts is published."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["intune","intune-app-protection","ios","teams","outlook","mobile"]
sources:
  - title: "Multiple managed accounts for app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/multiple-managed-accounts"
    kind: "learn"
  - title: "Manage Collaboration Experiences in Teams for iOS and Android With Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile"
    kind: "learn"
  - title: "Add app configuration policies for managed iOS/iPadOS devices"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios"
    kind: "learn"
  - title: "How to wipe only corporate data from Intune-managed apps"
    url: "https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Assign licenses to users so they can enroll devices in Intune"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing/assign-licenses"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 109560"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=109560"
    kind: "roadmap"
  - title: "Whether an iOS app on an enrolled device accepts only one managed account (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-apps-iosmobileappconfiguration-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "PIN, conditional launch and data transfer rules for each managed account in Teams for iOS (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Removal of one user's organisational data from protected apps (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-user-wipemanagedappregistrationsbydevicetag?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-edge-cross-tenant-support-using-intune-mam","microsoft-purview-data-loss-prevention-collection-and-dlp-policies-for-intune-policy-manag","microsoft-teams-activity-in-other-accounts-and-orgs-improvements"]
controls:
  - governs: "Tenant-wide switch to enable or disable multiple managed accounts"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn states MMA does not currently provide first-class admin controls to enable or disable it."
  - governs: "Whether an iOS app on an enrolled device accepts only one managed account"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Configuration > Create > Managed devices > Basics > Platform > Targeted app > Settings > Configuration settings format > Use configuration designer"
      docs: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/mobileAppConfigurations"
      docs: "https://learn.microsoft.com/graph/api/intune-apps-iosmobileappconfiguration-create?view=graph-rest-1.0"
    note: "Key IntuneMAMAllowedAccountsOnly = Enabled; managed devices only. Learn says this effectively disables MMA. The request body sets settings."
  - governs: "PIN, conditional launch and data transfer rules for each managed account in Teams for iOS"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create Policy > iOS/iPadOS > Basics > Apps > Select public apps > Data Protection"
      docs: "https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/iosManagedAppProtections"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    note: "Each managed account gets the policy targeted to its own user; Outlook mixed views apply full lockdown regardless."
  - governs: "Removal of one user's organisational data from protected apps"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > App selective wipe > Create wipe request"
      docs: "https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data"
    api:
      kind: "graph"
      call: "POST /v1.0/users/{usersId}/wipeManagedAppRegistrationsByDeviceTag"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-user-wipemanagedappregistrationsbydevicetag?view=graph-rest-1.0"
    note: "The request body sets deviceTag. Learn says admins can selectively wipe one managed account without affecting other accounts."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-07-23T23:00:18"
changes:
  - date: "2026-12-02"
    note: "New briefing: multiple managed accounts in Teams and Outlook for iOS, with the single-account restriction, app protection and selective wipe controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 54 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 52
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "10bb0715c85a13f281976babe8494305"
---

## What's changing

Multiple managed accounts (MMA) lets a person sign in to Teams for iOS with more than one work or school account that Intune mobile application management (MAM, the Intune app protection layer) manages, with the app protection policy for each account enforced separately. The roadmap item names Teams for iOS first, with Outlook to follow.

Microsoft Learn describes the behaviour. Each managed account has its own PIN, conditional launch and data transfer restrictions, an administrator can selectively wipe one managed account without affecting the others, and personal accounts stay unmanaged. It applies on enrolled and unenrolled devices. Teams is a segmented view app: it shows one account at a time and the policy of the active account applies. Outlook is a mixed view app, and in a mixed view such as a combined inbox or calendar Intune enforces full lockdown: cut, copy and paste and screenshots are blocked, even when a single managed account sits beside unmanaged accounts. One account may be MDM+MAM managed and the rest MAM-only; more than one MDM account is not supported, and Intune-wrapped apps are out of scope.

Learn lists Teams for iOS/iPadOS v8.10.0 or later and Outlook for iOS/iPadOS v5.2626.0 or later as supported, and says the feature is rolling out gradually and may not yet be in every tenant. The roadmap record still shows **In development**, with a preview target of November CY2025 and a general availability target of March CY2026, for Worldwide (Standard Multi-Tenant) on iOS. The two sources disagree on status, so check app versions and behaviour on a test device rather than relying on the roadmap.

## Why it matters

This changes who can sign in to Teams and Outlook on devices you manage. Learn states that on MDM-enrolled devices, MMA-enabled apps can sign in with managed accounts that do not match the enrolment account, so a corporate iPhone can carry a partner or acquired company's account governed by that organisation's policy, not yours. Microsoft documents no switch to turn the capability on or off: it is available to users of supported app versions, and each user chooses whether to add a second account.

The Outlook side matters for support. Mixed views apply the most restrictive behaviour regardless of each account's policy, so Outlook for iOS users who combine a managed account with others in one inbox or calendar will find copy, paste and screenshots blocked. Expect help desk calls that look like a policy fault. Organisations that want one work account per app on enrolled iPhones should deploy the existing `IntuneMAMAllowedAccountsOnly` app configuration key, which Learn says effectively disables MMA.

## Risk assessment

**Data exposure**
- Organisational data stays under the app protection policy of the account it belongs to; Learn states each account's data transfer restrictions are enforced independently, so existing Data Protection settings in your iOS app protection policies still govern your accounts.
- Another organisation's account on your enrolled device is governed by that organisation's policy, not yours; your policy does not reach its data.

**Security & identity**
- On MDM-enrolled devices, MMA-enabled apps accept managed accounts that do not match the enrolment account. `IntuneMAMAllowedAccountsOnly` set to Enabled in a Managed devices app configuration policy limits an app to a single managed account on managed devices (control row 2).
- Mobile Threat Defense threat level is evaluated per device, not per account: accounts from the same tenant may share one threat level, and Learn asks admins to confirm MMA handling with their MTD vendor before relying on it.

**Autonomy & actions**
- No change: the feature adds sign-in options; it takes no action on its own.

**Change & support**
- Outlook mixed views enforce full lockdown, which users may report as broken copy and paste or screenshots.
- For issues on a managed device, Learn says support tickets must be logged from the tenant that manages the device, which matters when a guest organisation's account misbehaves on your device.

## Cost and licensing

The licence is the Intune licence. The [Microsoft Intune licensing](https://learn.microsoft.com/intune/fundamentals/licensing) page says an Intune licence is required for any user or device that benefits directly or indirectly from Intune, and that most organisations get Intune in a Microsoft 365 bundle such as Microsoft 365 E3, E5 or E7. The [Assign licenses](https://learn.microsoft.com/intune/fundamentals/licensing/assign-licenses) page adds that users assigned an app protection policy without enrolling their devices also need an Intune licence to receive the policy.

No meter applies. A separate licence or price for multiple managed accounts is not yet published. The indirect cost is admin time to decide on the single-account restriction and to prepare the help desk for Outlook mixed-view lockdown.

## Scope

- **Apps and versions:** Teams for iOS/iPadOS v8.10.0 or later and Outlook for iOS/iPadOS v5.2626.0 or later, per Learn; the roadmap lists Teams first with Outlook to follow.
- **Accounts:** one MDM+MAM account plus MAM-only accounts, or all MAM-only; accounts can be in one tenant or in several.
- **Devices:** enrolled and unenrolled devices.
- **Out of scope:** apps that do not support multiple identities (Learn gives PowerApps as an example) and Intune-wrapped apps.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap record.
- **Rollout:** Learn says it is rolling out gradually; the roadmap shows In development with a March CY2026 target.

## Governance guidance

### Before rollout
- Decide whether enrolled iPhones and iPads may carry more than one managed account in Teams and Outlook; if not, deploy `IntuneMAMAllowedAccountsOnly` = Enabled in a Managed devices app configuration policy for both apps.
- Check that your iOS app protection policies target Microsoft Teams and Microsoft Outlook, because each managed account gets the policy targeted to its own user.
- Ask your Mobile Threat Defense vendor how it reports threat level when several managed accounts share a device.

### At rollout
- Brief the help desk that Outlook mixed views block cut, copy, paste and screenshots by design, and that an existing Allow org accounts only setting can stop users adding a second account.
- Confirm on a test device which Teams and Outlook versions your users run against the minimum versions Learn lists.

### After rollout
- Use Apps > App selective wipe to remove one account's organisational data when a contractor or partner engagement ends.
- Review troubleshooting calls for policy conflicts between your accounts and other organisations' accounts on managed devices, and route device issues through the managing tenant.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch to enable or disable multiple managed accounts</strong><br><small>Tenant</small><br><small class="controls__note">Learn states MMA does not currently provide first-class admin controls to enable or disable it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an iOS app on an enrolled device accepts only one managed account</strong><br><small>App</small><br><small class="controls__note">Key IntuneMAMAllowedAccountsOnly = Enabled; managed devices only. Learn says this effectively disables MMA. The request body sets settings.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Configuration › Create › Managed devices › Basics › Platform › Targeted app › Settings › Configuration settings format › Use configuration designer <a href="https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/mobileAppConfigurations</code> <a href="https://learn.microsoft.com/graph/api/intune-apps-iosmobileappconfiguration-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>PIN, conditional launch and data transfer rules for each managed account in Teams for iOS</strong><br><small>User</small><br><small class="controls__note">Each managed account gets the policy targeted to its own user; Outlook mixed views apply full lockdown regardless.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create Policy › iOS/iPadOS › Basics › Apps › Select public apps › Data Protection <a href="https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/iosManagedAppProtections</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of one user's organisational data from protected apps</strong><br><small>User</small><br><small class="controls__note">The request body sets deviceTag. Learn says admins can selectively wipe one managed account without affecting other accounts.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › App selective wipe › Create wipe request <a href="https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/users/{usersId}/wipeManagedAppRegistrationsByDeviceTag</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-user-wipemanagedappregistrationsbydevicetag?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Learn states that MMA has no first-class admin control to enable or disable it at the time of writing (December 2026); the first row records that gap. The app configuration key in the second row was not designed for MMA, applies only to managed (enrolled) devices and limits the app to the account named by `IntuneMAMUPN`, which also blocks personal accounts in apps that support it. App protection policies are set per user, so a second account from another tenant is governed by that tenant's policy, not by yours. Selective wipe removes organisational data the next time the app runs.

## Open questions

- Will Microsoft add a dedicated admin setting to allow or block multiple managed accounts, and in which part of the Microsoft Intune admin center? Watch the Learn page for multiple managed accounts.
- Is there a way to restrict a second managed account on unenrolled (MAM-only) iPhones, given that `IntuneMAMAllowedAccountsOnly` works on managed devices?
- When will the roadmap status move from In development, given Learn already describes the feature as rolling out?
- Will Microsoft offer any relief from full lockdown in Outlook mixed views for tenants whose policies allow copy and paste?

<!-- rationale
risk: Medium. Users can add managed accounts from other organisations, including on your MDM-enrolled devices, and no admin switch exists; each account keeps its own app protection policy, and an existing app configuration key restricts it on enrolled iOS devices.
cost: Low. It works under the Intune licence that app protection policies already need; the cost is admin time to decide on the restriction and to brief Outlook users about mixed-view lockdown. No feature-specific licence is published.
impact: Medium. Users with more than one work account (consultants, staff in mergers, shared mailbox users) notice it first; Outlook for iOS users with mixed views also see stricter copy, paste and screenshot blocks.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on its own. | Found: Searched: 'Intune multiple managed accounts automatic actions sign in user adds accounts' and '"multiple managed accounts" "autonomous"'. Opened the MMA and Teams configuration pages; neither states the blanket absence of autonomous actions. | Fix: Replace the bullet with 'The feature enables users to add and manage more than one managed account within a supported app.'
- [unsupported, blocker] Cost and licensing / cost: No meter applies. | Found: Searched: 'Intune multiple managed accounts licensing price meter billing' and '"multiple managed accounts" "meter" Intune'. Opened MMA, Intune licensing and Microsoft Intune pricing; none explicitly states that no meter applies to MMA. | Fix: Replace 'No meter applies.' with 'Microsoft documents no feature-specific meter for multiple managed accounts at the time of writing (December 2026).'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The printed Intune configuration-policy path reaches the configuration designer for the single-account restriction. | Found: Select Apps > Configuration > Create > Managed devices. | Fix: Keep the path and extend its ending to 'Use configuration designer > Configuration key > Value type > Configuration value'. In the note, specify 'Configuration key IntuneMAMAllowedAccountsOnly; Configuration value Enabled' and explicitly say to select iOS/iPadOS for Platform and the target app at Targeted app, as documented at https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios
- [supported, minor] controls[2].ui / admin-path: The printed Intune app-protection path reaches the policy's Data Protection page. | Found: On the Apps page, click Select public apps, then find and select the Microsoft Teams apps. Click Next. On the Data Protection page, find the Org data notifications setting | Fix: Keep the cited route to Data Protection, but add to the note: 'Data protection settings are on Data protection; PIN requirements are on Access requirements; sign-in security requirements are on Conditional launch.' Cite https://learn.microsoft.com/intune/app-management/protection/create-policy for those later pages. That page also specifies selecting Selected apps in Target policy to before Select public apps; report this difference from the Teams instructions rather than silently choosing one. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-teams-mobile
- [supported, minor] controls[2].api / command: POST /v1.0/deviceAppManagement/iosManagedAppProtections can create a policy containing PIN, conditional-access checks and data-transfer restrictions. | Found: POST https://graph.microsoft.com/v1.0/deviceAppManagement/iosManagedAppProtections pinRequired | Boolean | Indicates whether an app-level pin is required. | Fix: Add to controls[2].note: 'The request body sets pinRequired, minimumRequiredOsVersion and allowedOutboundDataTransferDestinations for PIN, minimum-OS access and outbound data-transfer rules respectively.' These properties are documented at https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0
- [supported, minor] controls[3].ui; Governance guidance: After rollout / admin-path: Apps > App selective wipe > Create wipe request reaches the selective-wipe request pane. | Found: Select Apps > App selective wipe > Create wipe request. The Create wipe request pane is displayed. | Fix: Keep the path and add to the note: 'In the request pane, use Select user to choose the account and Select the device to choose the device, then select Create.' The cited page documents these target-selection steps. | Source: https://learn.microsoft.com/intune/app-management/protection/wipe-corporate-data
-->
