---
title: "OneDrive for iOS: Files app integration rebuilt, with Shared and Libraries locations removed"
slug: "onedrive-improved-onedrive-experience-in-ios-files-app"
roadmapId: 568761
topic: "modern-work"
products: ["OneDrive"]
summary: "OneDrive's integration with the iOS Files app moves to Apple's Replicated File Provider API, and the read-only Shared and Libraries locations go. No admin switch is documented; tell iOS users to use Add to OneDrive."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with OneDrive: the OneDrive service description says OneDrive comes with Microsoft 365, Office 365 and SharePoint plans, and lists Mobile features as available across its plan families. Nothing licensing-specific to this change is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["onedrive","ios","mobile","intune-app-protection","sharepoint","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap item 568761"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568761"
    kind: "roadmap"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "iOS App Protection Policy Settings"
    url: "https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios"
    kind: "learn"
  - title: "Stage 3: Intune SDK Integration Into Your iOS App"
    url: "https://learn.microsoft.com/intune/developer/app-sdk/ios-phase-3"
    kind: "learn"
  - title: "You can't sync a shared folder that's set as a shortcut in OneDrive sync app"
    url: "https://learn.microsoft.com/troubleshoot/sharepoint/sync/cannot-sync-shortcut-folder"
    kind: "learn"
  - title: "Sync in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-sync"
    kind: "learn"
  - title: "App Configuration Policies for Intune App SDK Managed Apps"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-managed-apps"
    kind: "learn"
  - title: "targetApps action"
    url: "https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["onedrive-improved-shared-file-experience-on-iphone-and-ipad","onedrive-improved-finding-and-browsing-document-libraries-on-iphone-and-ipad","onedrive-find-your-group-sites-faster-with-the-new-my-sites-tab-in-onedrive-for-ios"]
controls:
  - governs: "Whether the rebuilt Files app integration applies, or the Shared and Libraries locations stay"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin switch for this change is documented at the time of writing (December 2026)."
  - governs: "Whether users see the Add shortcut to My files option"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -DisableAddShortcutsToOneDrive $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Existing control. Its page describes the Add shortcut to My files option; whether it governs Add to OneDrive in the iOS app is not documented. SharePoint Online administrator."
  - governs: "Which apps an Intune app protection policy protects on iOS, including OneDrive"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Target policy to"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0"
    note: "Existing control over the OneDrive app, not this change. Core Microsoft Apps includes OneDrive. The request body sets apps."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-08-05T22:47:32"
changes:
  - date: "2026-12-09"
    note: "New briefing: OneDrive's iOS Files app integration moves to Apple's Replicated File Provider API and drops the read-only Shared and Libraries locations."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 44
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "277293f370cb1c0e33134c00206ec33a"
---

## What's changing

Microsoft plans to rebuild how OneDrive plugs into Apple's Files app on iOS, moving the integration to Apple's Replicated File Provider API. The roadmap item names better upload progress as one of the improvements users will see.

The change also takes something away. According to the roadmap item, the read-only **Shared** and **Libraries** locations will no longer appear in the Files app integration. Users who need shared content or SharePoint libraries are pointed to **Add to OneDrive**, which the roadmap says gives write access where permitted. The roadmap describes this as an update to the integration rather than an option, and names no admin setting.

Microsoft Learn does not describe this change at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. For background, Microsoft's Intune App SDK guidance defines a Replicated File Provider as one that implements Apple's NSFileProviderReplicatedExtension protocol, added in iOS 16.0.

The roadmap item is **In development** with a target of **August CY2026**, for General Availability in Worldwide (Standard Multi-Tenant) on iOS. That target has passed while the status still reads In development, so treat the release date as open and watch Message center.

## Why it matters

For most iOS users this is a quality improvement, but for anyone who reaches team content through the Files app it is a workflow change. Users who today open shared files or SharePoint libraries from the Files app lose that route, and the roadmap asks them to add each folder or library they need to OneDrive instead.

If nobody acts, expect helpdesk calls from iOS users who cannot find shared files in the Files app once the change reaches them. Before it does, check whether your tenant has removed the Add shortcut to My files option, confirm whether that also affects Add to OneDrive on iOS, and decide how you will explain the new route to users.

## Risk assessment

**Data exposure**
- No new data access is described. The roadmap says Add to OneDrive gives write access only "where permitted", so existing SharePoint and OneDrive permissions still bound what a user reaches.
- The Files app sits outside Intune's managed save locations: the iOS app protection settings reference says the Local Storage option "does NOT include saving files to the local unmanaged locations such as the Files app on the device". Test how your app protection policy treats files opened through the rebuilt integration before rollout.

**Security & identity**
- No change described: the roadmap mentions no change to sign-in, sharing or permissions.

**Autonomy & actions**
- No change: nothing acts on its own. Users choose which shared folders and libraries to add to OneDrive.

**Change & support**
- The read-only Shared and Libraries locations leave the Files app, per the roadmap. Users who relied on them need Add to OneDrive instead.
- `Set-SPOTenant -DisableAddShortcutsToOneDrive $true` removes the Add shortcut to My files option. Its reference page does not say whether it also removes Add to OneDrive in the iOS app; if it does, users in that tenant lose the replacement route the roadmap offers.
- With the OneDrive sync app, Microsoft documents that a SharePoint library cannot use both Sync and Add shortcut to My files. Microsoft has not said whether Add to OneDrive on iOS creates the same kind of shortcut, so confirm this before advising users who already sync a library on their computer.

## Cost and licensing

**Licence.** The OneDrive service description says OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can be bought as a standalone plan. Its feature table lists Mobile features as available in stand-alone, small business, enterprise, education, government and nonprofit plans. Nothing licensing-specific to this change is published.

**Meter.** No meter is documented for this change at the time of writing (December 2026).

**Indirect costs.** Admin and helpdesk time to tell iOS users where shared content went and how to add it to OneDrive, and to test the updated app on managed devices.

## Scope

- **Users:** OneDrive users on iOS who use the Files app integration, particularly those who browse its Shared and Libraries locations.
- **Platforms:** iOS, as the roadmap lists it. Android and the OneDrive apps for Windows and Mac are not part of this roadmap item.
- **Cloud:** Worldwide (Standard Multi-Tenant).
- **Release phase:** General Availability.
- **Licence:** OneDrive, whose mobile features the OneDrive service description lists across its plan families.
- **Admin roles:** running `Set-SPOTenant` requires a SharePoint Online administrator; changing app protection policies is done in the Microsoft Intune admin center.

## Governance guidance

### Before rollout
- Tell iOS users that the Shared and Libraries locations will leave the Files app, and show them how to use Add to OneDrive for the folders and libraries they need.
- Check whether your tenant has set `Set-SPOTenant -DisableAddShortcutsToOneDrive $true`, and confirm on a test device whether it also hides Add to OneDrive in the iOS app.
- Identify teams whose iOS work depends on opening SharePoint files through the Files app, and plan to pilot the updated app with them.
- Check that your iOS app protection policy targets OneDrive (Microsoft Intune admin center > Apps > Protection), so the app behind the integration stays under policy.

### At rollout
- Watch Message center for a OneDrive post about this change and its rollout dates.
- Test on a managed iOS device how files opened through the rebuilt Files app integration behave under your app protection policy.

### After rollout
- Track helpdesk tickets about missing shared files on iOS devices and point users to Add to OneDrive.
- Check whether users who sync a library with the OneDrive sync app hit sync errors after adding the same library from iOS.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the rebuilt Files app integration applies, or the Shared and Libraries locations stay</strong><br><small>Tenant</small><br><small class="controls__note">No admin switch for this change is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users see the Add shortcut to My files option</strong><br><small>Tenant</small><br><small class="controls__note">Existing control. Its page describes the Add shortcut to My files option; whether it governs Add to OneDrive in the iOS app is not documented. SharePoint Online administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -DisableAddShortcutsToOneDrive $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which apps an Intune app protection policy protects on iOS, including OneDrive</strong><br><small>Group</small><br><small class="controls__note">Existing control over the OneDrive app, not this change. Core Microsoft Apps includes OneDrive. The request body sets apps.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Basics › Apps › Target policy to <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the new Files app integration on or off, or keeps the Shared and Libraries locations, at the time of writing (December 2026). The first row records that gap.

The Add shortcut to My files switch is documented as a `Set-SPOTenant` parameter, which a SharePoint Online administrator runs; no admin centre setting for it is documented. Its reference page says folders already added remain on the user's computer, and does not mention the iOS app or Add to OneDrive.

Intune app protection policies govern the OneDrive app itself, not this change. The Graph targetApps action needs the DeviceManagementApps.ReadWrite.All permission, and the Microsoft Graph API for Intune requires an active Intune licence for the tenant.

## Open questions

- Which OneDrive app version and minimum iOS version bring the Replicated File Provider integration, and when will it reach users now that the August CY2026 target has passed? Watch Message center.
- Does `Set-SPOTenant -DisableAddShortcutsToOneDrive $true` also remove Add to OneDrive in the iOS app, leaving users no route to shared libraries in the Files app?
- Does Add to OneDrive on iOS create the same shortcut as Add shortcut to My files, with the same conflict for libraries already synced with the OneDrive sync app?
- How do Intune app protection settings apply to OneDrive files opened through the Files app after the move to the replicated provider?
- Can an administrator delay the change or keep the read-only locations during a pilot?

<!-- rationale
risk: Low. The roadmap describes no new data access: Add to OneDrive gives write access only where permitted, so existing SharePoint and OneDrive permissions still decide what users reach.
cost: Low. OneDrive mobile features come with the plans that include OneDrive; the only cost the sources show is the time to tell iOS users how to reach shared content again.
impact: Medium. iOS users who open shared files or SharePoint libraries through the Files app lose the read-only Shared and Libraries locations and must add that content to OneDrive.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; Governance guidance / record: The roadmap presents Add to OneDrive as the alternative for shared content and libraries. | Found: Users can use Add to OneDrive for shared content and libraries they need to access, including write access where permitted. | Fix: In Why it matters, replace 'the roadmap asks them to add each folder or library they need to OneDrive instead' with 'the roadmap says they can use Add to OneDrive for shared content and libraries they need to access'.
- [supported, minor] Risk assessment: Data exposure / applicability: The Intune Local Storage save option excludes local unmanaged locations such as the Files app. | Found: Local Storage: managed apps can save copies of org data locally. This does NOT include saving files to the local unmanaged locations such as the Files app on the device. | Fix: Replace 'The Files app sits outside Intune's managed save locations' with 'The Local Storage save option does not include local unmanaged locations such as the Files app'. Keep the existing quotation and advice to test the rebuilt integration. | Source: https://learn.microsoft.com/intune/app-management/protection/ref-settings-ios
- [supported, minor] Governance guidance: Before rollout, final bullet / admin-path: Microsoft Intune admin center > Apps > Protection reaches the policies used to review OneDrive app targeting. | Found: In the **Protection** pane, select the policy you want to change. ... In the **Intune App Protection** pane, select **Properties**. ... Next to the section titled **Apps**, select **Edit**. | Fix: Complete the existing-policy review path in the final Before rollout bullet as 'Microsoft Intune admin center > Apps > Protection > policy > Properties > Apps > Edit'. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
-->
