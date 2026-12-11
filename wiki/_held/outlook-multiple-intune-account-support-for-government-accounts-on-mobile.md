---
title: "Outlook mobile: several Intune-managed government accounts in one app on iOS and Android"
slug: "outlook-multiple-intune-account-support-for-government-accounts-on-mobile"
roadmapId: 583170
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android is to let government-tenant users add more than one Intune-managed account in one app. Intune documents no dedicated switch for this; review allowed-accounts and app protection settings before the January CY2027 target."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Intune licensing page requires an Intune licence for any user who benefits from the Intune service, which covers Intune-managed accounts. No licence specific to multiple managed government accounts is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["outlook","intune","intune-app-protection","ios","android","mobile","exchange","gcc","gcc-high","dod"]
sources:
  - title: "Multiple managed accounts for app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/multiple-managed-accounts"
    kind: "learn"
  - title: "Using Outlook for iOS and Android in the Government Community Cloud in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-in-the-government-cloud"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Microsoft Intune licensing"
    url: "https://learn.microsoft.com/intune/fundamentals/licensing"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 583170"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583170"
    kind: "roadmap"
  - title: "Whether Outlook for iOS on enrolled devices accepts only the managed account named by IntuneMAMUPN (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios"
    kind: "learn"
  - title: "Whether Outlook for iOS on enrolled devices accepts only the managed account named by IntuneMAMUPN (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-apps-iosmobileappconfiguration-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Data protection rules such as cut, copy, paste and save-as for each managed account in Outlook for iOS (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "Data protection rules such as cut, copy, paste and save-as for each managed account in Outlook for iOS (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether non-FedRAMP Outlook mobile features, multi-account support included, stay disabled in GCC (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-multiple-intune-accounts-for-outlook-on-ios","outlook-multiple-intune-accounts-in-outlook-for-android","microsoft-intune-ios-app-multiple-managed-accounts"]
controls:
  - governs: "Tenant-wide switch to allow or block multiple managed accounts in Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Intune states MMA has no first-class admin control to enable or disable it. On iOS managed devices, row 2 restricts Outlook to one managed account."
  - governs: "Whether Outlook for iOS on enrolled devices accepts only the managed account named by IntuneMAMUPN"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Configuration > Create > Managed devices > iOS/iPadOS > Select app > Settings > Configuration settings format > Use configuration designer"
      docs: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/mobileAppConfigurations"
      docs: "https://learn.microsoft.com/graph/api/intune-apps-iosmobileappconfiguration-create?view=graph-rest-1.0"
    note: "Set key IntuneMAMAllowedAccountsOnly to Enabled. Managed (enrolled) iOS devices only. The request body sets settings (appConfigKey, appConfigKeyValue)."
  - governs: "Data protection rules such as cut, copy, paste and save-as for each managed account in Outlook for iOS"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Data protection"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/iosManagedAppProtections"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0"
    note: "Each tenant's policy applies to its own account. The request body sets allowedOutboundClipboardSharingLevel and saveAsBlocked. Mixed views apply the most restrictive behaviour regardless."
  - governs: "Whether non-FedRAMP Outlook mobile features, multi-account support included, stay disabled in GCC"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationConfig -OutlookMobileGCCRestrictionsEnabled $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig?view=exchange-ps"
    note: "Existing control; $true is the default for GCC. Microsoft has not said whether it governs this feature. $false also sends in-app support data outside the GCC compliance boundary."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:15:29"
changes:
  - date: "2026-12-11"
    note: "New briefing: multiple Intune-managed government accounts in Outlook for iOS and Android, targeted for January CY2027."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 54
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "d2c552a2faaec0f93c579d95adb98a42"
---

## What's changing

The roadmap item states that Outlook for iOS and Android will support multiple Intune-managed government accounts in a single app, removing the previous single-account limitation for government tenants, while existing Intune and mailbox policy protections continue to be enforced. Microsoft Learn does not yet describe the government version. What follows about behaviour comes from Intune's [Multiple managed accounts](https://learn.microsoft.com/intune/app-management/protection/multiple-managed-accounts) (MMA) page, which describes the capability in Outlook for iOS without mentioning government clouds.

The limitation being removed is documented. Microsoft's page on [Outlook for iOS and Android in the Government Community Cloud](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-in-the-government-cloud) lists "Multiple accounts" among features disabled by default for GCC: only the user's Office 365 GCC account and OneDrive account can be added to a single device. The Set-OrganizationConfig reference lists multi-account support among the Outlook for iOS and Android features governed by `OutlookMobileGCCRestrictionsEnabled`, whose value `$true` is the default for all GCC customers. Microsoft has not said whether the new support depends on that setting.

Intune's MMA page says app protection policies are enforced independently for each account, that one account can be MDM+MAM managed while additional accounts are MAM-only, and that Outlook is a "mixed view" app: in a combined inbox or calendar, cut, copy and paste and screenshots are blocked and other data protection controls take their most restrictive behaviour. The page lists Microsoft Outlook for iOS/iPadOS v5.2626.0 or later as supported and, at the time of writing (December 2026), no Android version, although the roadmap lists both platforms.

The roadmap status is In development, with General Availability targeted for January CY2027, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. No Message center post was supplied, and Microsoft has not stated what happens on arrival.

## Why it matters

For government tenants this relaxes a restriction Microsoft documents as part of Outlook mobile's GCC defaults. Once a user can hold several managed accounts, mail and calendars from each sit in the same app and, in Outlook's combined views, side by side. Intune's page says each account's own policy is evaluated, so a tenant's controls still apply to its account, but the tenant no longer decides alone what else is in the app.

Microsoft has not stated whether the capability reaches users without admin action, and no source says existing behaviour changes before the update arrives. Plan for help desk questions either way: Intune's page says mixed views lock down copy, paste and screenshots even where a single account's policy would allow them, and that this also applies when one managed account sits beside unmanaged accounts. On iOS, tenants that deploy `IntuneMAMAllowedAccountsOnly` keep Outlook to a single managed account on managed devices.

## Risk assessment

**Data exposure**
- A second managed account puts another tenant's or mailbox's mail in the same app. Intune's page says app protection policies are enforced independently for each account, and mixed views apply the most restrictive data protection; the per-account policy is row 3 of the table.

**Security & identity**
- On MDM-enrolled devices, Intune's page says MMA-enabled apps can sign in with managed accounts that don't match the MDM enrolment account. Where only the enrolled user's account should be present on iOS, `IntuneMAMAllowedAccountsOnly` (row 2) restricts the app to one managed account.
- Mobile Threat Defense threat level is evaluated per device, not per managed account, so accounts from the same tenant can share a threat level. Intune's page tells admins to validate MMA scenarios with their MTD vendor.

**Autonomy & actions**
- No change: the feature adds accounts to a mail client and takes no action on its own.

**Change & support**
- Users who add a second account will find copy, paste and screenshots blocked in combined views. Intune's page says support tickets for issues on a managed device must be logged from the tenant that manages the device.
- In GCC, setting `OutlookMobileGCCRestrictionsEnabled` to `$false` (row 4) also lets in-app support and diagnostic data go to Microsoft systems outside the Office 365 GCC compliance boundary, so do not change it to enable this feature before Microsoft says the two are linked.

## Cost and licensing

The [Microsoft Intune licensing](https://learn.microsoft.com/intune/fundamentals/licensing) page says an Intune licence is required for any user or device that benefits directly or indirectly from the Intune service, so each Intune-managed account in scope already needs one. The page also lists Intune app protection policies among functions not supported on devices enrolled with a device-only licence.

No meter applies. Microsoft publishes no separate licence, price or add-on for multiple managed government accounts on the roadmap item or on Intune's MMA page at the time of writing (December 2026). The indirect costs are policy review across the tenants whose accounts may share a device, and help desk time for the mixed-view restrictions.

## Scope

- **Users:** government-tenant users of Outlook for iOS and Android with Intune-managed (MAM) accounts. Intune's page supports one MDM+MAM account plus MAM-only accounts, or all MAM-only accounts; multiple MDM isn't supported.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.
- **Platforms:** the roadmap lists iOS and Android. Intune's supported-apps list names Outlook for iOS/iPadOS v5.2626.0 or later only, and says MMA is rolling out gradually.
- **Out of scope:** apps without MMA integration, where users are limited to one managed account per app per app publisher.
- **Rollout:** In development, targeted for January CY2027.

## Governance guidance

### Before rollout
- Decide whether government users may hold more than one managed account in Outlook for iOS; where not, deploy a Managed devices app configuration policy for Outlook with `IntuneMAMAllowedAccountsOnly` set to Enabled (row 2), knowing it applies to enrolled iOS devices.
- Review the Outlook app protection policies (Microsoft Intune admin center > Apps > Protection) that users with several accounts will carry, since each account's policy is enforced on its own (row 3).
- Record whether `OutlookMobileGCCRestrictionsEnabled` has been changed from its default `$true` in your GCC organisation, and leave it unchanged until Microsoft documents whether this feature depends on it (row 4).
- Confirm with your Mobile Threat Defense vendor how it reports device threat level when several managed accounts share a device.

### At rollout
- Brief the help desk that combined inbox and calendar views block cut, copy, paste and screenshots for every account once a second account is added.
- Check that affected iOS users run Outlook v5.2626.0 or later before troubleshooting a missing second account, and check whether an allowed-accounts policy is blocking it.
- Tell support staff that tickets for a managed device must be logged from the tenant that manages the device.

### After rollout
- Watch Message center and Intune's MMA page for Outlook for Android support and any government-specific notes.
- Revisit the allowed-accounts and app protection policies once Microsoft states the default for government tenants.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch to allow or block multiple managed accounts in Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Intune states MMA has no first-class admin control to enable or disable it. On iOS managed devices, row 2 restricts Outlook to one managed account.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Outlook for iOS on enrolled devices accepts only the managed account named by IntuneMAMUPN</strong><br><small>Group</small><br><small class="controls__note">Set key IntuneMAMAllowedAccountsOnly to Enabled. Managed (enrolled) iOS devices only. The request body sets settings (appConfigKey, appConfigKeyValue).</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Configuration › Create › Managed devices › iOS/iPadOS › Select app › Settings › Configuration settings format › Use configuration designer <a href="https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/mobileAppConfigurations</code> <a href="https://learn.microsoft.com/graph/api/intune-apps-iosmobileappconfiguration-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Data protection rules such as cut, copy, paste and save-as for each managed account in Outlook for iOS</strong><br><small>Group</small><br><small class="controls__note">Each tenant's policy applies to its own account. The request body sets allowedOutboundClipboardSharingLevel and saveAsBlocked. Mixed views apply the most restrictive behaviour regardless.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Data protection <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/iosManagedAppProtections</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-iosmanagedappprotection-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether non-FedRAMP Outlook mobile features, multi-account support included, stay disabled in GCC</strong><br><small>Tenant</small><br><small class="controls__note">Existing control; $true is the default for GCC. Microsoft has not said whether it governs this feature. $false also sends in-app support data outside the GCC compliance boundary.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationConfig -OutlookMobileGCCRestrictionsEnabled $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-organizationconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Intune states that MMA has no first-class admin control to enable or disable it (row 1). The nearest control on iOS is organisation allowed accounts mode, which Intune says effectively disables MMA on managed devices; it does not reach unenrolled devices. For Android managed devices, the Outlook app configuration page documents the separate key `com.microsoft.intune.mam.AllowedAccountUPNs` for organisation allowed accounts mode. `OutlookMobileGCCRestrictionsEnabled` is a tenant-wide Exchange Online setting that typically takes effect within 48 hours and affects every Outlook for iOS and Android user in the GCC organisation. The Graph calls in rows 2 and 3 need the permissions their reference pages list, and an active Intune licence for the tenant.

## Open questions

- Does multiple-account support for government accounts require `OutlookMobileGCCRestrictionsEnabled` to be `$false`, or does it work with the default `$true`? Watch the GCC page for Outlook for iOS and Android.
- Will the capability be available to government users without admin action, or will government tenants get a switch? Watch Message center.
- Which Outlook for Android version will support multiple managed accounts? Watch Intune's MMA supported-apps list.
- Can a government account share the app with a managed account from a Worldwide tenant, or only with accounts in the same cloud?
- Does the mixed-view full lockdown apply to government accounts as Intune's MMA page describes it for other tenants?

<!-- rationale
risk: Medium. Mail from more than one managed account sits in one app; Intune enforces each account's app protection policy separately, and Outlook's combined views apply the most restrictive behaviour, which needs communicating.
cost: Low. Intune-managed accounts already need an Intune licence; Microsoft publishes no separate licence or charge for this feature. Expect admin and help desk time.
impact: Medium. Noticed by government mobile users who hold more than one managed account, such as staff working across organisations or handling several mailboxes.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Cost and licensing: second paragraph / cost: No meter applies. | Found: Searched: "Outlook" "multiple managed accounts" "meter"; Intune Outlook multiple managed accounts government licensing additional license price metering charge. Read Intune licensing, MMA and the roadmap; none states that no meter applies. | Fix: Replace 'No meter applies.' with 'No feature-specific meter is documented in the roadmap item or Intune MMA page at the time of writing (December 2026).'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The Intune Apps > Configuration > Create > Managed devices > iOS/iPadOS > Select app > Settings > Configuration settings format > Use configuration designer route reaches the allowed-accounts configuration. | Found: On the Targeted app pane, choose the managed app to associate with the configuration policy and select OK. | Fix: Make the omitted target-app selection explicit: 'Apps > Configuration > Create > Managed devices > iOS/iPadOS > Select app > app > Settings > Configuration settings format > Use configuration designer'. Here 'app' is the managed Outlook app selected on the Targeted app pane. Keep the existing key and value in the note. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-managed-ios
- [supported, minor] controls[2].ui; Governance guidance: Before rollout / admin-path: The Intune Apps > Protection > Create policy > iOS/iPadOS > Data protection route reaches cut, copy, paste and save-as controls. | Found: Select Next to display the Apps page. The Apps page allows you to choose which apps this policy targets. You must add at least one app. | Fix: Include the omitted app-targeting page and selection: 'Apps > Protection > Create policy > iOS/iPadOS > Apps > Target policy to > Selected apps > Select public apps > app > Data protection'. Here 'app' is the Outlook app selected for protection. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
- [contradicted, minor] front matter: action; Why it matters / consistency: The prepare action rating fits a capability whose default is unknown and for which no source says existing behaviour changes. | Found: action: "prepare" Microsoft has not stated whether the capability reaches users without admin action, and no source says existing behaviour changes before the update arrives. | Fix: Set action to 'review'. The assessment scale assigns review to a new optional capability whose default is not stated when no source says existing behaviour will change; retain the practical policy-review advice.
-->
