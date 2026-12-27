---
title: "Microsoft Copilot on Android: create Copilot Pages from Copilot Chat on your phone"
slug: "m365-copilot-create-copilot-pages-on-your-mobile-phone"
roadmapId: 485720
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Android users of Copilot Chat are to be able to turn chat responses into Copilot Pages on their phone. Pages creation is on unless a Cloud Policy setting turns it off; admins mainly need to decide whether to leave it on and tell users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's requirements page states that users need a OneDrive license and an active OneDrive site for Copilot Pages. Nothing specific to creating Pages on Android is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["copilot-pages","copilot-chat","mobile","android","cloud-policy","onedrive"]
sources:
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks permissions"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-permission"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes-archive"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 485720"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485720"
    kind: "roadmap"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["m365-copilot-edit-a-page-using-copilot-chat-on-mobile","m365-copilot-copilot-shortcuts-for-pages-on-mobile","m365-copilot-increased-efficiency-with-auto-generated-copilot-pages","cloud-policy","copilot-notebooks"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Enabled or Not configured: creation available. Disabled: no new Pages or Notebooks; existing items stay. All users or chosen groups. Graph call is preview, tenant-level only, mode applyOnce; fails if set in a group policy."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-20"
roadmapModified: "2025-04-14T23:15:33"
changes:
  - date: "2026-12-03"
    note: "New briefing: Android Pages creation from Copilot Chat, with the Cloud Policy creation setting, OneDrive licence and storage, and the iOS and August 2026 release-note entries."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-20"
    note: "Corrected the controls table: the Pages and Notebooks setting has a preview Microsoft Graph (beta) applyOnce automation, tenant-level only; reworded page sharing and removed an audit-log step with no control row."
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 62
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "c6ae337014b6eedc2fcc01eff572325b"
---

## What's changing

Microsoft plans to let users create Copilot Pages from Copilot Chat on an Android phone. The roadmap item states the aim as letting people "continue working on the go". Microsoft's release notes describe Pages as Copilot Chat responses transformed into editable and shareable pages. Microsoft Learn has no page for the Android capability itself, so what follows about its behaviour is the roadmap's description, set against Microsoft's general documentation for Copilot Pages.

Creation of Copilot Pages is governed by the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks**. Microsoft's admin page states that when the setting is **Not configured**, Copilot Pages and Copilot Notebooks creation and integration are available to the users. Microsoft's storage page states that Pages are stored in OneDrive for Business and count against the user's OneDrive storage limit; Pages created before November 2025 stay in a user-owned SharePoint Embedded container. The admin policy page still describes Pages as stored in the SharePoint Embedded container used by Loop My workspace, so the two Microsoft pages differ on where Pages are stored.

The roadmap item is **In development**, with a target of **May CY2025**, for General Availability on Android in the Worldwide (Standard Multi-Tenant) cloud. That target has passed and the record has not been modified since April 2025. The Microsoft 365 Copilot release notes for June 10, 2025 list "Create Copilot Pages from Copilot Chat on your mobile phone" for iOS only. The release notes for August 25, 2026 list "Page steering and auto-triggering of pages on mobile" for Android and iOS, which lets users prompt Copilot to create pages from chat. Microsoft has not said whether that release delivers this roadmap item.

## Why it matters

This adds an Android entry point to a feature that already exists on other platforms, rather than a new data path. Content a user turns into a Page on Android lands in the same storage, under the same Cloud Policy setting, as a Page created on the web or desktop. If nobody acts, Android users get Pages creation wherever the Cloud Policy setting is enabled or not configured, which is the documented default.

The practical effects are on storage and support. New Pages count against each user's OneDrive storage limit, and users on phones will ask where their Pages went and how to share them. A tenant that has deliberately turned Pages off through Cloud Policy keeps that position: the setting governs Pages creation, and Microsoft documents no separate setting for the phone.

## Risk assessment

**Data exposure**
- A Page holds whatever Copilot Chat returned, saved as a file in the user's OneDrive. Users choose sharing links and edit or read-only access within the organisation's sharing settings; the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** is the documented control over creation.
- Without Loop components enabled, Microsoft states that Copilot Pages are only interactive within the Microsoft Copilot app and supported chat experiences, which limits where a shared Page appears as a live component.

**Security & identity**
- No change described: the roadmap item adds no new sign-in, identity or permission model.

**Autonomy & actions**
- No autonomous behaviour is described for this item: the user creates the Page. The separate August 2026 release-note item lets users prompt Copilot to create pages from chat on Android and iOS.

**Change & support**
- Users on Android get a new action in Copilot Chat. Expect questions on where Pages are kept (OneDrive for Business) and why older Pages sit elsewhere (the pre-November 2025 SharePoint Embedded container).
- Policy changes are not instant: Microsoft states a change takes up to 90 minutes where policy configurations already existed, and up to 24 hours where none existed before.

## Cost and licensing

**Licence.** Microsoft's [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) states that users need a OneDrive license and an active OneDrive site for Copilot Pages, and that if the licence is later removed from a user whose OneDrive site exists, Copilot Pages continue to work. Microsoft has published nothing specific to creating Pages on Android.

**Meter.** Microsoft's Copilot Pages pages publish no meter or charge for creating a Page at the time of writing (December 2026).

**Indirect costs.** Microsoft's [storage page](https://learn.microsoft.com/microsoft-365/loop/cpcn-storage) states that Pages count against the user's OneDrive storage limit; legacy Pages created before November 2025 count against the organisation's SharePoint storage quota. Plan for communication to Android users and support questions.

## Scope

- **Users:** Android phone users of Copilot Chat, according to the roadmap item. Users need a OneDrive licence and an active OneDrive site for Copilot Pages.
- **Platforms:** Android, as the record lists. The release notes record the same-titled capability for iOS in June 2025.
- **Clouds:** Worldwide (Standard Multi-Tenant) only on the roadmap record. Other clouds are not listed.
- **Policy reach:** Microsoft states that Cloud Policy settings are available for devices running Windows, macOS, iOS and Android, although not all settings are available for all operating systems.
- **Prerequisite noted by Microsoft:** if the organisation disabled the creation of OneDrive for some people, those people can't create Copilot Pages or Copilot Notebooks, whatever the Cloud Policy setting says.
- **Rollout:** target May CY2025, status In development. No Message Center post was supplied for this item.

## Governance guidance

### Before rollout
- Check the **Create and view Copilot Pages and Copilot Notebooks** setting in your Cloud Policy configurations, and decide whether Android users should create Pages.
- Confirm that users who will create Pages have a OneDrive licence and an active OneDrive site.
- Tell Android users that Pages are saved to their OneDrive for Business and count against its storage limit.

### At rollout
- Test Page creation from Copilot Chat on an Android device for a user in each Cloud Policy scope you use.
- Allow up to 90 minutes, or up to 24 hours where no policy configurations existed before, after changing the setting before testing.

### After rollout
- Watch the Microsoft 365 Copilot release notes and Message center for Android Pages creation, since the roadmap record has not changed since April 2025.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Enabled or Not configured: creation available. Disabled: no new Pages or Notebooks; existing items stay. All users or chosen groups. Graph call is preview, tenant-level only, mode applyOnce; fails if set in a group policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Cloud Policy setting also governs Copilot Notebooks, so turning it off for Android users turns off Notebooks creation for them too. Microsoft documents it as a per-user setting scoped to all users or to groups, with no separate option for mobile. When creation is disabled, existing Pages are not deleted and users can still view and edit them if they have permission.

The Microsoft Graph automation is a preview (beta) Tenant Configuration Management call and is tenant-level only: create a configuration monitor with mode `applyOnce` and a baseline resource of type `microsoft.copilot.copilotpagesnotebooks`, resourceVersion 1 and properties.value "0" to disable or "1" to enable. It fails if this setting is configured in any group-level policy in the Microsoft 365 Apps admin center; it does not configure group policies. See [Supported Copilot resources](https://learn.microsoft.com/graph/utcm-copilot-resources) and [Supported resources for remediation and applyOnce](https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources).

Two other settings affect Pages: Loop components (see [Loop admin policies](https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration)) decide whether shared Pages are interactive outside the Microsoft Copilot app, and disabling OneDrive creation for a user stops that user creating Pages. To edit Cloud Policy configurations, sign in to the Microsoft 365 Apps admin center; Microsoft states it can also be reached in the Microsoft Intune admin center under Apps > Policy > Policies for Office apps.

## Open questions

- Has Android Pages creation from Copilot Chat already shipped as part of the August 25, 2026 release-note item, and will the roadmap record be updated? Watch the roadmap item and the release notes.
- Does the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** take effect in the Android Copilot app in the same way as on other platforms? Watch the Copilot Pages admin page.
- Where does Microsoft now store Pages created on Android: OneDrive for Business, as the storage page says, or the SharePoint Embedded container, as the admin policy page says?
- Will this item reach clouds other than Worldwide (Standard Multi-Tenant)? Watch the roadmap record.

<!-- rationale
risk: Low. Pages created on a phone are the same Copilot Pages users can already create elsewhere, stored in their OneDrive and governed by the existing Cloud Policy setting for Pages creation.
cost: Low. Microsoft's requirements page names a OneDrive licence for Copilot Pages, and new Pages count against each user's OneDrive storage limit; the visible cost is storage and communication.
impact: Medium. Android phone users of Copilot Chat notice a new way to create Pages; desktop and web users see no change from this item.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; controls[0].note; Governance controls table / command: POST /beta/admin/configurationManagement/configurationMonitors can apply a baseline to change the Pages and Notebooks setting. | Found: POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors Create a new configurationMonitor object ... applies a desired-state baseline once in applyOnce mode. | Fix: Keep the call unchanged. Add to controls[0].note and the rendered row note: 'The baseline uses resourceType microsoft.copilot.copilotpagesnotebooks, resourceVersion 1 and properties.value "0" to disable or "1" to enable.' These are documented at https://learn.microsoft.com/graph/utcm-copilot-resources and already stated correctly in the prose. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
-->
