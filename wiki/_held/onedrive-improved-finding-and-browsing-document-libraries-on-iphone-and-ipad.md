---
title: "OneDrive for iPhone and iPad: search and browse SharePoint document libraries in an updated Libraries view"
slug: "onedrive-improved-finding-and-browsing-document-libraries-on-iphone-and-ipad"
roadmapId: 560329
topic: "modern-work"
products: ["OneDrive"]
summary: "Microsoft plans library search by name, an updated Libraries view with recent and alphabetical sorting, and direct links to a site's default library in OneDrive for iOS. No admin switch is documented; tell iOS users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The OneDrive service description states OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans and as a standalone plan, and lists mobile features in every plan. Nothing specific to this change is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["onedrive","sharepoint","ios","mobile","user-experience","intune-app-protection"]
sources:
  - title: "OneDrive: Improved finding and browsing document libraries on iPhone and iPad"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560329"
    kind: "roadmap"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "targetApps action"
    url: "https://learn.microsoft.com/graph/api/intune-mam-managedappprotection-targetapps"
    kind: "learn"
videos: []
related: ["onedrive-find-your-group-sites-faster-with-the-new-my-sites-tab-in-onedrive-for-ios","onedrive-refreshed-libraries-view-in-onedrive-web","onedrive-presentation-mode-for-pdfs-in-the-ios-app-on-ipad"]
controls:
  - governs: "Whether the updated Libraries view and library search appear in OneDrive for iOS"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre setting, SharePoint PowerShell parameter or app configuration key for this feature at the time of writing (December 2026)."
  - governs: "Which apps an Intune app protection policy protects on iOS, including OneDrive"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Target policy to"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-managedappprotection-targetapps"
    note: "Existing control over organisation data in the app, not over this view; Core Microsoft Apps includes OneDrive. The request body sets apps. The Graph API for Intune requires an active Intune licence."
confidence: "low"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-16T23:15:53"
changes:
  - date: "2026-12-01"
    note: "New briefing: library search and an updated Libraries view planned for OneDrive on iPhone and iPad, with Intune app protection as the existing control."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 38 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 34
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "7da5a5f9e86627f5fbfdf210a03367db"
---

## What's changing

Microsoft plans to make SharePoint document libraries easier to find in the OneDrive app on iPhone and iPad. According to the roadmap item, users will be able to search for libraries by name, browse an updated **Libraries** view sorted by recent use or alphabetically, and go straight to a site's default document library.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say whether the updated view replaces the current one automatically after an app update, or whether it can be turned off. Microsoft has not stated what happens on arrival.

The roadmap item is **In development**, in the General Availability release phase, for iOS in the Worldwide (Standard Multi-Tenant) cloud. Its target is **June CY2026**, which has passed while the status still reads In development, so expect the date to move. No Message center post for this item was supplied.

## Why it matters

This is a navigation change in a familiar app. The roadmap describes an **updated** Libraries view, so users who already browse libraries in OneDrive on iPhone or iPad should expect the screen to look and sort differently once it arrives. The roadmap describes finding and opening organisational content; it describes no change to permissions or sharing.

Microsoft has not stated how it is enabled, and no source says existing access changes. The practical preparation is a short note to iOS users and the service desk once Microsoft confirms a rollout, and a check that the OneDrive app on iOS sits under your Intune app protection policy if you restrict organisation data on phones.

## Risk assessment

**Data exposure**
- The roadmap describes search and browsing of SharePoint document libraries, not new access. It does not say whether library search lists only libraries the user can open; see Open questions.

**Security & identity**
- No change described: the roadmap describes navigation, not a new sign-in or permission. Intune app protection policies can target OneDrive on iOS through the **Core Microsoft Apps** group (row 2 of the table).

**Autonomy & actions**
- No change: the feature finds and opens libraries; nothing acts on the user's behalf.

**Change & support**
- A redesigned Libraries view with new sorting changes where users look for familiar libraries, so expect some "where did my library go?" questions. Microsoft Learn documents no setting to keep the current view at the time of writing (December 2026).

## Cost and licensing

- **Licence:** the [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) states that OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can be purchased as a standalone plan, and its feature table lists **Mobile features** as available in every plan column. This change is part of the OneDrive mobile app, so it comes under that licence. Microsoft has published nothing specific to it.
- **Meter:** Microsoft publishes no meter or charge for this feature.
- **Indirect costs:** a user communication for iOS users and some service desk time while people adjust to the updated view.
- **Intune:** the existing app protection control (row 2) is configured in Intune; the Microsoft Graph reference states that the Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Users:** people using the OneDrive app on iPhone or iPad; the roadmap lists iOS as the only platform.
- **Content:** SharePoint document libraries, including each site's default document library, per the roadmap.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap item. The US Government clouds are not listed.
- **Rollout:** In development, General Availability phase, target June CY2026. The app version and rollout mechanics are not yet published.

## Governance guidance

### Before rollout
- Check that an Intune app protection policy targets OneDrive on iOS (Microsoft Intune admin center > Apps > Protection) if your organisation restricts saving or sharing organisation data on phones.
- Watch Message center for a post on this item giving the rollout date and whether the updated view can be held back.
- Prepare a short note for iOS users describing library search, the recent and alphabetical sorting and the link to a site's default library.
### At rollout
- Send the note to OneDrive users on iPhone and iPad when the updated Libraries view appears.
- Brief the service desk that the roadmap describes a navigation change, so a library a user cannot find is a search or sorting question, and a library they cannot open is a SharePoint permissions question.
### After rollout
- Revisit this page when Microsoft Learn documents the feature, to check for a setting that controls it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the updated Libraries view and library search appear in OneDrive for iOS</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin centre setting, SharePoint PowerShell parameter or app configuration key for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which apps an Intune app protection policy protects on iOS, including OneDrive</strong><br><small>App</small><br><small class="controls__note">Existing control over organisation data in the app, not over this view; Core Microsoft Apps includes OneDrive. The request body sets apps. The Graph API for Intune requires an active Intune licence.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Basics › Apps › Target policy to <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-managedappprotection-targetapps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no SharePoint admin center setting, `Set-SPOTenant` parameter or Intune app configuration key for the updated Libraries view or library search at the time of writing (December 2026).
- The Intune app protection policy is an existing control over organisation data in the OneDrive app. It does not decide whether the updated view appears. On the **Apps** page of the policy, **Core Microsoft Apps** includes OneDrive. Microsoft recommends using Conditional Access together with Intune app protection policies so that policies are enforced.

## Open questions

- Does library search list only libraries the user has permission to open, and does it cover libraries other than each site's default library? Watch the OneDrive documentation on Microsoft Learn.
- Does the updated Libraries view arrive automatically with an app update, and from which OneDrive for iOS version?
- Will Microsoft provide a tenant setting or Intune app configuration key to keep the current view? Watch Message center.
- What is the new target date, given that June CY2026 has passed while the roadmap status is still In development?

<!-- rationale
risk: Low. The roadmap describes new ways to find and open SharePoint document libraries in the OneDrive iOS app, not new access, sharing or actions on the user's behalf.
cost: None. The OneDrive service description lists mobile features in every OneDrive plan, and Microsoft publishes no separate licence or charge for this change.
impact: Medium. People who use OneDrive on iPhone or iPad see an updated Libraries view and library search; other platforms and administrators see no change.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing acts on the user's behalf. | Found: Searched: OneDrive iOS updated Libraries view library search autonomous actions other platforms administrators change permissions cannot open libraries. Read roadmap and OneDrive overview excerpts; they describe navigation but do not state this categorical absence. | Fix: Replace the Autonomy & actions bullet with: 'The roadmap describes finding and opening libraries; it describes no actions on the user's behalf.'
- [unsupported, major] Governance guidance: At rollout, second bullet / behaviour: A library a user cannot find is a search or sorting question. | Found: Searched: SharePoint document library access permissions users open library permissions OneDrive iOS. Read roadmap, permission-level search excerpts and SharePoint Online inaccessible guide; none establishes that every missing library is a search or sorting issue. | Fix: Replace the complete second At rollout bullet with: 'Brief the service desk that the roadmap describes a navigation change.'
- [contradicted, blocker] Governance guidance: At rollout, second bullet / behaviour: A library a user cannot open is a SharePoint permissions question. | Found: There are several reasons why Microsoft SharePoint or Microsoft OneDrive might become inaccessible. ... If the SharePoint or OneDrive site is slow or delayed for multiple users, a temporary service issue may be occurring. | Fix: Replace the complete second At rollout bullet with: 'Brief the service desk that the roadmap describes a navigation change.' Do not diagnose all library-opening failures as permissions problems. | Source: https://learn.microsoft.com/troubleshoot/sharepoint/administration/sharepoint-online-inaccessible
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Administrators see no change from this update. | Found: Searched: OneDrive iOS updated Libraries view library search autonomous actions other platforms administrators change permissions cannot open libraries. Read roadmap and OneDrive overview excerpts; no statement rules out administrative changes. | Fix: Replace 'other platforms and administrators see no change' with 'the roadmap lists only iOS'.
- [supported, minor] Governance guidance: Before rollout, first bullet / admin-path: Microsoft Intune admin center > Apps > Protection is where an administrator checks the app protection policy targeting OneDrive. | Found: In the Protection pane, select the policy you want to change. In the Intune App Protection pane, select Properties. Next to the section titled Apps, select Edit. | Fix: Extend the parenthetical route to 'Microsoft Intune admin center > Apps > Protection > policy > Properties > Apps > Edit', following https://learn.microsoft.com/intune/app-management/protection/create-policy. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
-->
