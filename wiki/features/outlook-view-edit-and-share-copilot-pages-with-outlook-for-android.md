---
title: "Outlook for Android: view, edit and share Copilot Pages"
slug: "outlook-view-edit-and-share-copilot-pages-with-outlook-for-android"
roadmapId: 559389
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to let Outlook for Android users open, edit and share Copilot Pages from the app. Pages already have a Cloud Policy switch; Microsoft has not said whether the Android app honours it, so check it before the rollout."
status: "cancelled"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "July CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says users need a OneDrive licence and an active OneDrive site to use Copilot Pages. Nothing specific to Copilot Pages in Outlook for Android is published."
audiences: ["m365-admin","compliance","service-owner"]
tags: ["outlook","android","mobile","copilot-pages","microsoft-loop","cloud-policy","sharepoint-embedded","information-barriers","sensitivity-labels","dlp"]
sources:
  - title: "Microsoft 365 Roadmap 559389"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559389"
    kind: "roadmap"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "Admin policies for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Manage Messaging Collaboration Access by Using Outlook for iOS and Android With Microsoft Intune"
    url: "https://learn.microsoft.com/intune/app-management/configuration/configure-outlook"
    kind: "learn"
  - title: "Use sensitivity labels with Microsoft Loop"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-loop"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-notebooks","outlook-chat-for-outlook-ios-and-android","outlook-summarize-email-with-copilot-chat-in-outlook","m365-copilot-access-copilot-chat-in-your-m365-apps"]
controls:
  - governs: "Whether users can create and use Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Applies to All users or a chosen group. Existing pages stay viewable and editable. Microsoft has not said whether Outlook for Android checks this setting. Graph is preview and tenant-level only; body sets mode and properties.value."
  - governs: "Whether Loop components, including shared Copilot Pages, can be created and viewed in Outlook"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Loop files in Outlook"
      docs: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    api: null
    note: "Copilot Pages need Loop components to appear as interactive components in Outlook. Microsoft describes Pages as independent of Loop. Not stated for Outlook for Android."
  - governs: "Outlook for iOS and Android app configuration setting for Copilot Pages"
    scope: "app"
    ui: null
    api: null
    note: "The Outlook for iOS and Android app configuration reference lists no Copilot, Pages or Loop key at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-17"
roadmapModified: "2026-03-26T23:15:28"
changes:
  - date: "2026-12-09"
    note: "New briefing: Copilot Pages in Outlook for Android, with the Cloud Policy settings for Pages and Loop in Outlook and the compliance limits that apply."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected the default when the Copilot Pages policy is not configured (OneDrive creation exception), replaced the app protection gap with Intune's documented coverage of Outlook, added the scope step to both admin paths and removed the audit checklist step."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected the automation for the Copilot Pages Cloud Policy setting: replaced the claim that no Graph operation exists with Microsoft's preview Graph TCM applyOnce call, which works for tenant-level policies only."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Archived: Microsoft marked the roadmap item as cancelled. The briefing is kept for reference."
archived:
  reason: "cancelled"
  date: "2026-12-17"
  lastSeen: "2026-12-17"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-09"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 79
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "402ddbc08960e3c44d34ccc4f33c05e5"
---

## What's changing

Microsoft plans to let people view, edit and share Copilot Pages from Outlook for Android. Copilot Pages are `.page` files holding Copilot-generated content that people can edit and share. The roadmap item says the aim is to make it "easier to continue working with Copilot and colleagues while on the go".

Microsoft Learn does not describe this feature in Outlook yet. What follows about its behaviour comes from the roadmap's description. At the time of writing (December 2026), the Outlook mobile release notes list no Copilot Pages update for Android. Pages can already be opened on Android outside Outlook. The Microsoft 365 Copilot release notes for 19 March 2025 list "View, edit and share Copilot Pages on mobile" for Android and iOS in the Microsoft 365 Copilot app.

The roadmap item is **In development** for **General Availability**, with a target of **July CY2026**, for Worldwide (Standard Multi-Tenant) only. That target has passed while the status still reads In development. Treat the date as unconfirmed and watch the roadmap item and Message center.

## Why it matters

Outlook becomes another app where people open and share Copilot Pages, and it runs on phones. Pages hold Copilot-generated content, so the sharing step on a small screen matters. The tenant's existing Pages controls are Cloud Policy settings, which Microsoft says reach Android devices, "although not all policy settings are available for all operating systems". Microsoft has not said whether Outlook for Android checks the Copilot Pages setting.

Microsoft has not said what happens on arrival: whether the capability reaches every Outlook for Android user or needs a setting. If the [Copilot Pages policy](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration) is not configured, Pages creation and integration are available to users, except that users for whom the organisation has disabled OneDrive creation cannot create Copilot Pages. Organisations that turned Pages off, or that rely on Information Barriers, should test this feature before it reaches users.

## Risk assessment

**Data exposure**
- Sharing a page from a phone exposes whatever Copilot put on it. Sensitivity labels are available for Copilot Pages, and DLP rules are enforced with policy tips. Microsoft has not said how Outlook for Android shows either one.
- Microsoft's compliance summary says Copilot Pages content is stored in SharePoint Embedded and that Information Barriers are not supported for content stored there. Microsoft suggests considering the admin policies to disable Copilot Pages where Information Barriers are required.

**Security & identity**
- For Copilot Pages, Microsoft documents Conditional Access only at the app level, for the whole Microsoft Copilot app at m365.cloud.microsoft. It has not said whether Conditional Access set for Outlook applies to pages opened inside Outlook for Android.
- [Intune app protection policies](https://learn.microsoft.com/intune/app-management/configuration/configure-outlook) govern the actions Outlook for iOS and Android can take with organisational data. Test how those restrictions appear when opening and sharing a page in Outlook for Android.

**Autonomy & actions**
- No change: the roadmap describes viewing, editing and sharing by the user, with no new action taken without a person.

**Change & support**
- Turning off the Copilot Pages policy stops new pages but not access to existing ones: users can still view and edit existing items if they have permission. Expect questions from users who keep finding pages in Outlook after the switch is set.
- Pages shared into Outlook stay interactive only where Loop components are enabled. Otherwise they are interactive only in the Microsoft Copilot app and supported chat experiences. A tenant that disabled Loop in Outlook may see users receive plain links.

## Cost and licensing

- **Licence.** Microsoft's requirements page for Copilot Pages says users need a OneDrive licence and an active OneDrive site. If the licence is removed after the site exists, Pages continue to work. Full functionality, including @mentions, needs an Exchange Online mailbox.
- **Meter.** Microsoft has published no meter or separate price for Copilot Pages in Outlook for Android.
- **Storage.** Pages created from November 2025 are stored in OneDrive for Business and count against the user's OneDrive storage limit. Pages created before November 2025 stay in a user-owned SharePoint Embedded container that counts against the organisation's SharePoint storage quota. Microsoft's requirements and admin policy pages still describe Pages as stored in that SharePoint Embedded container, counting against the SharePoint quota, so the two pages disagree for newer pages.
- **Not yet published.** A licence or price specific to using Pages in Outlook for Android.

## Scope

- **Users:** Outlook for Android users with a OneDrive licence and an active OneDrive site, which Copilot Pages require.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. No government cloud is listed on the record.
- **Platforms:** Android, as the record lists. Outlook for iOS is not named on this roadmap item.
- **Release phase:** General Availability, target July CY2026, status In development.
- **Network:** Microsoft's requirements page asks for WebSocket traffic to `*.svc.ms` and `*.office.com` to be allowed for real-time collaboration.
- **Who configures it:** Cloud Policy is managed in the Microsoft 365 Apps admin center. Office Apps Administrator is the recommended role.

## Governance guidance

### Before rollout
- Check the **Create and view Copilot Pages and Copilot Notebooks** setting in each Cloud Policy configuration, so you know which groups have Pages enabled or disabled.
- Check the **Create and view Loop files in Outlook** setting, which decides whether shared pages can appear in Outlook as interactive Loop components.
- Confirm with Microsoft or a pilot device whether Outlook for Android honours a disabled Copilot Pages setting, before telling users that Pages are switched off.
- Decide whether groups under Information Barriers should have Copilot Pages disabled, since Microsoft does not support Information Barriers for SharePoint Embedded content.

### At rollout
- Test with a pilot group on Android how a page carrying a sensitivity label, and a page that trips a DLP rule, behave when opened and shared from Outlook.
- Tell Outlook for Android users that sharing a page shares the Copilot content on it, and that labels still apply.
- Allow up to 90 minutes, or 24 hours for a first policy configuration, before checking a Cloud Policy change on devices.

### After rollout
- Watch the roadmap item and Message center for the Learn page or notice that documents the Outlook for Android behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and use Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Applies to All users or a chosen group. Existing pages stay viewable and editable. Microsoft has not said whether Outlook for Android checks this setting. Graph is preview and tenant-level only; body sets mode and properties.value.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Loop components, including shared Copilot Pages, can be created and viewed in Outlook</strong><br><small>Group</small><br><small class="controls__note">Copilot Pages need Loop components to appear as interactive components in Outlook. Microsoft describes Pages as independent of Loop. Not stated for Outlook for Android.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Loop files in Outlook <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Outlook for iOS and Android app configuration setting for Copilot Pages</strong><br><small>App</small><br><small class="controls__note">The Outlook for iOS and Android app configuration reference lists no Copilot, Pages or Loop key at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both Cloud Policy settings are set in the Microsoft 365 Apps admin center (config.office.com, also reachable in the Microsoft Intune admin center). The recommended role is Office Apps Administrator; Security Administrator and Global Administrator can also manage them. A configuration applies to All users or chosen groups. Where several configurations apply, priority decides, and "0" is the highest.

Disabling the Copilot Pages setting stops new pages without deleting existing ones, which users can still view and edit if they have permission. Microsoft describes Copilot Pages as independent of Loop, enabled or disabled separately; without Loop components, pages are interactive only in the Microsoft Copilot app and supported chat experiences. For Outlook, the **Create and view Loop files in Microsoft apps that support Loop** setting is checked first, then **Create and view Loop files in Outlook**. Microsoft documents preview Graph Tenant Configuration Management (TCM) automation for the Copilot Pages setting in tenant-level policies only; it fails if the setting is configured in any group-level policy. An `applyOnce` configuration monitor sets it through a baseline resource with resourceType `microsoft.copilot.copilotpagesnotebooks`, resourceVersion 1, and properties.value as the string `0` (disable) or `1` (enable). The calling app needs delegated `ConfigurationMonitoring.ReadWrite.All`; the TCM service principal needs delegated `CopilotPolicySettings.ReadWrite`, and the signed-in user needs AI Administrator.

For data protection, Microsoft's compliance summary lists sensitivity labels for Copilot Pages, DLP rules with policy tips, and retention policies for all SharePoint sites as enforced for all Copilot Pages. See [Summary of governance, lifecycle, and compliance capabilities](https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary).

## Open questions

- Does Outlook for Android check the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting, and does it hide existing pages when the setting is disabled? Watch for a Learn page on Copilot Pages in Outlook.
- Does the capability reach every Outlook for Android user on arrival, or does it need a setting? Watch Message center for a notice for roadmap item 559389.
- What does a share from Outlook for Android create: a link, a Loop component or an email? Watch the Outlook mobile release notes.
- When will the item ship, given the July CY2026 target has passed with the status still In development?

<!-- rationale
risk: Medium. Copilot-generated pages become editable and shareable from a phone. Pages have a Cloud Policy switch, sensitivity labels and DLP, but Information Barriers do not apply to them and Microsoft has not said how Outlook for Android applies the switch.
cost: Low. Copilot Pages need a OneDrive licence and an active OneDrive site, and new pages count against the user's OneDrive storage. Microsoft has published no separate charge for using Pages in Outlook for Android.
impact: Medium. Users of Outlook for Android who work with Copilot Pages see a new way to open and share them. Other users and other clients are not affected.
-->

<!-- verifier-findings (2026-12-09, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support / behaviour: A tenant disabling Loop in Outlook may see hyperlinks instead of interactive components. | Found: Existing messages will no longer render as an interactive Loop component, instead they render as a hyperlink. No interactive content will be displayed within the app that Loop components are disabled. | Fix: Add https://learn.microsoft.com/microsoft-365/loop/loop-components-teams to sources for the hyperlink fallback statement. | Source: https://learn.microsoft.com/microsoft-365/loop/loop-components-teams
-->
