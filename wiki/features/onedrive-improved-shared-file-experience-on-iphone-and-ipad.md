---
title: "OneDrive for iPhone and iPad: Shared view split into With you and By you tabs"
slug: "onedrive-improved-shared-file-experience-on-iphone-and-ipad"
roadmapId: 560330
topic: "modern-work"
products: ["OneDrive"]
summary: "Microsoft plans a two-tab Shared view in the OneDrive iOS app, with sorting, file type filters and recent activity. No new sharing is described; expect user questions, and check external sharing settings before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans and as a standalone plan, and the OneDrive service description lists mobile features in every plan. Nothing specific to the new Shared view is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["onedrive","ios","mobile","sharing","user-experience"]
sources:
  - title: "OneDrive: Improved Shared file experience on iPhone and iPad"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560330"
    kind: "roadmap"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Manage sharing settings for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    kind: "learn"
  - title: "Change the external sharing setting for a user's OneDrive"
    url: "https://learn.microsoft.com/sharepoint/user-external-sharing-settings"
    kind: "learn"
  - title: "Update settings"
    url: "https://learn.microsoft.com/graph/api/sharepointsettings-update"
    kind: "learn"
  - title: "External sharing level for a specific user's OneDrive (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite"
    kind: "learn"
  - title: "Export Microsoft OneDrive experience settings"
    url: "https://learn.microsoft.com/sharepoint/export-odfb-lists"
    kind: "learn"
videos: []
related: ["onedrive-find-your-group-sites-faster-with-the-new-my-sites-tab-in-onedrive-for-ios","onedrive-presentation-mode-for-pdfs-in-the-ios-app-on-ipad","m365-the-next-generation-of-file-and-folder-sharing","guest-access"]
controls:
  - governs: "Whether the two-tab Shared view appears in OneDrive on iPhone and iPad"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre setting, Graph tenant property or app configuration key for this view at the time of writing (December 2026)."
  - governs: "Organisation-level external sharing level for SharePoint and OneDrive"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > External sharing"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/sharepoint/settings"
      docs: "https://learn.microsoft.com/graph/api/sharepointsettings-update"
    note: "Existing control over what can be shared, not over the view. The request body sets sharingCapability for the tenant. The OneDrive level cannot be more permissive than the SharePoint level."
  - governs: "External sharing level for a specific user's OneDrive"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > OneDrive > Sharing > Manage external sharing"
      docs: "https://learn.microsoft.com/sharepoint/user-external-sharing-settings"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -SharingCapability ExternalUserSharingOnly"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite"
    note: "Existing control that further restricts one user's OneDrive below the organisation-wide setting; -Identity takes the user's OneDrive URL."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-15T23:00:31"
changes:
  - date: "2026-12-01"
    note: "New briefing: two-tab Shared view planned for OneDrive on iPhone and iPad, with external sharing levels as the existing controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: Scope now states that Set-SPOSite also requires site collection administrator rights; removed the unsupported reference to a previous single-list Shared view; added the OneDrive experience settings page as a source."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 50
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "866447ee1e1cb1d58672a9baf671f50c"
---

## What's changing

Microsoft plans to reorganise the Shared view in the OneDrive app on iPhone and iPad into two tabs. According to the roadmap item, the **With you** tab shows files others have shared with the user, and the **By you** tab shows files the user has shared. The item also promises new sorting options, file type filters and a view of recent sharing and editing activity.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the new layout arrives for everyone automatically or needs to be enabled, and has not said what the activity view shows or how far back it goes.

The roadmap item lists the change as In development for General Availability on iOS in the Worldwide (Standard Multi-Tenant) cloud, with a target of June CY2026. That target has passed while the status still reads In development, so the date should be treated as stale until the item moves. No Message center post has been supplied for this item.

## Why it matters

This is a mobile user-interface change, not a change to who can share what. Its real effect for a service owner is support load: anyone who has learned where shared files sit on their iPhone or iPad will find them split across two tabs, and help desk scripts and training screenshots for the Shared view will go out of date. Microsoft has not stated whether the layout reaches users without admin action, so plan as though it may arrive with an app update.

A clearer **By you** list may also make people notice how much they have shared, including with guests. That is the moment to make sure the organisation's external sharing levels for OneDrive are the ones you intend, because the view lists the results of those settings rather than adding new controls of its own.

## Risk assessment

**Data exposure**
- No new access is described: the roadmap item presents a different layout, sorting and filters over files already shared with or by the user. What can be shared, and with whom, stays governed by the SharePoint and OneDrive external sharing settings in the table below.
- The activity view's content is not described. Confirm what it shows about other people's edits before staff rely on it.

**Security & identity**
- No change described: the roadmap item names no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- No change described: the item adds viewing, sorting and filtering, not actions taken on the user's behalf.

**Change & support**
- Prepare users to choose between the With you and By you tabs. Help desk articles and mobile training material for the Shared view need updating.
- Microsoft Learn documents no admin setting to keep the previous layout or to switch the new one on or off at the time of writing (December 2026), so plan communication rather than a switch.

## Cost and licensing

**Licence.** The OneDrive service description states that OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can be bought as a standalone plan, and its feature table lists mobile features as available in standalone, small business, enterprise, education, government and nonprofit plans. A redesigned view inside the OneDrive iOS app sits within those mobile features. Licensing specific to the new Shared view is not yet published.

**Meter.** None is described for this feature on the roadmap item or the service description.

**Indirect costs.** Admin and adoption time to update user guidance, help desk scripts and screenshots for OneDrive on iPhone and iPad.

## Scope

- **Users:** people who use the OneDrive app on iPhone or iPad with a work or school account; the roadmap item lists iOS as the only platform.
- **Licence:** OneDrive through a Microsoft 365, Office 365, SharePoint or standalone OneDrive plan (see Cost and licensing).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. US Government clouds are not listed on the item.
- **Release phase:** General Availability, In development, target June CY2026.
- **Admin roles:** none are named for the feature itself. The external sharing settings in the table are changed by a SharePoint Administrator. For the Set-SPOSite command in the table, Microsoft also requires the caller to be a site collection administrator.
- **Rollout mechanics and prerequisites:** not stated, including the minimum app version.

## Governance guidance

### Before rollout
- Confirm the organisation-level external sharing levels for SharePoint and OneDrive in the SharePoint admin center, so that what users see in the **By you** tab reflects settings you intend.
- Review any users whose OneDrive external sharing level should be stricter than the organisation's, and set it on their OneDrive in the Microsoft 365 admin center.
- Prepare a short note for iPhone and iPad users explaining the **With you** and **By you** tabs, and update help desk scripts that describe the Shared view.

### At rollout
- Watch Message center and the roadmap item for the rollout window and the app version that carries the new layout.
- Check the new Shared view on a test iPhone or iPad with a work account before answering user questions about it.

### After rollout
- Confirm what the activity view shows about other people's sharing and editing, and add it to user guidance if it surprises staff.
- Replace outdated screenshots of the Shared view in training material.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the two-tab Shared view appears in OneDrive on iPhone and iPad</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin centre setting, Graph tenant property or app configuration key for this view at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Organisation-level external sharing level for SharePoint and OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">Existing control over what can be shared, not over the view. The request body sets sharingCapability for the tenant. The OneDrive level cannot be more permissive than the SharePoint level.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › External sharing <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/sharepoint/settings</code> <a href="https://learn.microsoft.com/graph/api/sharepointsettings-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>External sharing level for a specific user's OneDrive</strong><br><small>User</small><br><small class="controls__note">Existing control that further restricts one user's OneDrive below the organisation-wide setting; -Identity takes the user's OneDrive URL.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › OneDrive › Sharing › Manage external sharing <a href="https://learn.microsoft.com/sharepoint/user-external-sharing-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -SharingCapability ExternalUserSharingOnly</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin centre setting, SharePoint or Graph tenant property, or app configuration key for the Shared view layout at the time of writing (December 2026). The two sharing rows are existing controls: they decide what can be shared with people outside the organisation, and so what can appear in the tabs, but they do not change the view itself.

The organisation-level OneDrive sharing level can be more restrictive than the SharePoint level, but not more permissive. A per-user OneDrive setting restricts sharing further than the organisation-wide settings. Updating the tenant settings through Microsoft Graph needs the SharePointTenantSettings.ReadWrite.All permission, and a signed-in caller must hold the SharePoint Administrator role.

## Open questions

- Does the new Shared view reach all iPhone and iPad users automatically with an app update, or can an administrator delay or control it? Watch Message center.
- What exactly does the recent sharing and editing activity view show, about whom, and over what period?
- Which version of the OneDrive iOS app carries the new layout, now that the June CY2026 target has passed with the item still In development?
- Will the same two-tab Shared view come to OneDrive on Android, the web or desktop, or is it limited to iOS?

<!-- rationale
risk: Low. The roadmap item describes a new layout, sorting and filters for files already shared with or by the user, not a new way to share or reach content.
cost: Low. OneDrive mobile features are listed in every OneDrive plan; the only cost the sources show is updating user guidance and help desk scripts.
impact: Medium. Everyone who uses the Shared view in OneDrive on iPhone or iPad sees a changed layout; desktop, web and Android users are not named in the roadmap item.
-->
