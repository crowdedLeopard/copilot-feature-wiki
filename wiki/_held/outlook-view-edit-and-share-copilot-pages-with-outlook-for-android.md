---
title: "Outlook for Android: view, edit and share Copilot Pages"
slug: "outlook-view-edit-and-share-copilot-pages-with-outlook-for-android"
roadmapId: 559389
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to let Outlook for Android users open, edit and share Copilot Pages from the app. Pages already have a Cloud Policy switch; Microsoft has not said whether the Android app honours it, so check it before the rollout."
status: "in-development"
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
videos: []
related: ["copilot-notebooks","outlook-chat-for-outlook-ios-and-android","outlook-summarize-email-with-copilot-chat-in-outlook","m365-copilot-access-copilot-chat-in-your-m365-apps"]
controls:
  - governs: "Whether users can create and use Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Applies to All users or a chosen group. Existing pages stay viewable and editable. Microsoft has not said whether Outlook for Android checks this setting."
  - governs: "Whether Loop components, including shared Copilot Pages, can be created and viewed in Outlook"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Configure Settings > Create and view Loop files in Outlook"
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
updated: "2026-12-09"
roadmapModified: "2026-03-26T23:15:28"
changes:
  - date: "2026-12-09"
    note: "New briefing: Copilot Pages in Outlook for Android, with the Cloud Policy settings for Pages and Loop in Outlook and the compliance limits that apply."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 62
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "064fea1e8415b25303167c65f7a8053f"
---

## What's changing

Microsoft plans to let people view, edit and share Copilot Pages from Outlook for Android. Copilot Pages are `.page` files holding Copilot-generated content that people can edit and share. The roadmap item says the aim is to make it "easier to continue working with Copilot and colleagues while on the go".

Microsoft Learn does not describe this feature in Outlook yet. What follows about its behaviour comes from the roadmap's description. At the time of writing (December 2026), the Outlook mobile release notes list no Copilot Pages update for Android. Pages can already be opened on Android outside Outlook. The Microsoft 365 Copilot release notes for 19 March 2025 list "View, edit and share Copilot Pages on mobile" for Android and iOS in the Microsoft 365 Copilot app.

The roadmap item is **In development** for **General Availability**, with a target of **July CY2026**, for Worldwide (Standard Multi-Tenant) only. That target has passed while the status still reads In development. Treat the date as unconfirmed and watch the roadmap item and Message center.

## Why it matters

Outlook becomes another app where people open and share Copilot Pages, and it runs on phones. Pages hold Copilot-generated content, so the sharing step on a small screen matters. The tenant's existing Pages controls are Cloud Policy settings, which Microsoft says reach Android devices, "although not all policy settings are available for all operating systems". Microsoft has not said whether Outlook for Android checks the Copilot Pages setting.

Microsoft has not said what happens on arrival: whether the capability reaches every Outlook for Android user or needs a setting. If the tenant has never configured the Copilot Pages policy, Pages creation and integration are already available to users. Organisations that turned Pages off, or that rely on Information Barriers, should test this feature before it reaches users.

## Risk assessment

**Data exposure**
- Sharing a page from a phone exposes whatever Copilot put on it. Sensitivity labels are available for Copilot Pages, and DLP rules are enforced with policy tips. Microsoft has not said how Outlook for Android shows either one.
- Microsoft's compliance summary says Copilot Pages content is stored in SharePoint Embedded and that Information Barriers are not supported for content stored there. Microsoft suggests considering the admin policies to disable Copilot Pages where Information Barriers are required.

**Security & identity**
- For Copilot Pages, Microsoft documents Conditional Access only at the app level, for the whole Microsoft Copilot app at m365.cloud.microsoft. It has not said whether Conditional Access or app protection set for Outlook applies to pages opened inside Outlook for Android.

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
- Search the Purview audit log for page activity with the `"SourceFileExtension":"page"` filter Microsoft documents, and check sharing activity from mobile users.
- Watch the roadmap item and Message center for the Learn page or notice that documents the Outlook for Android behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and use Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Applies to All users or a chosen group. Existing pages stay viewable and editable. Microsoft has not said whether Outlook for Android checks this setting.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Loop components, including shared Copilot Pages, can be created and viewed in Outlook</strong><br><small>Group</small><br><small class="controls__note">Copilot Pages need Loop components to appear as interactive components in Outlook. Microsoft describes Pages as independent of Loop. Not stated for Outlook for Android.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Configure Settings › Create and view Loop files in Outlook <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Outlook for iOS and Android app configuration setting for Copilot Pages</strong><br><small>App</small><br><small class="controls__note">The Outlook for iOS and Android app configuration reference lists no Copilot, Pages or Loop key at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both Cloud Policy settings are set in the Microsoft 365 Apps admin center (config.office.com, also reachable in the Microsoft Intune admin center). The recommended role is Office Apps Administrator; Security Administrator and Global Administrator can also manage them. A configuration applies to All users or chosen groups. Where several configurations apply, priority decides, and "0" is the highest.

Disabling the Copilot Pages setting stops new pages without deleting existing ones, which users can still view and edit if they have permission. Microsoft describes Copilot Pages as independent of Loop, enabled or disabled separately; without Loop components, pages are interactive only in the Microsoft Copilot app and supported chat experiences. For Outlook, the **Create and view Loop files in Microsoft apps that support Loop** setting is checked first, then **Create and view Loop files in Outlook**. Microsoft Learn documents no PowerShell or Graph operation for Cloud Policy settings at the time of writing (December 2026).

For data protection, Microsoft's compliance summary lists sensitivity labels for Copilot Pages, DLP rules with policy tips, and retention policies for all SharePoint sites as enforced for all Copilot Pages. See [Summary of governance, lifecycle, and compliance capabilities](https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary).

## Open questions

- Does Outlook for Android check the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting, and does it hide existing pages when the setting is disabled? Watch for a Learn page on Copilot Pages in Outlook.
- Does the capability reach every Outlook for Android user on arrival, or does it need a setting? Watch Message center for a notice for roadmap item 559389.
- Do Intune app protection policies for Outlook for Android apply to pages opened inside Outlook? Microsoft's compliance summary names only the Microsoft 365 app and Teams app for device management support.
- What does a share from Outlook for Android create: a link, a Loop component or an email? Watch the Outlook mobile release notes.
- When will the item ship, given the July CY2026 target has passed with the status still In development?

<!-- rationale
risk: Medium. Copilot-generated pages become editable and shareable from a phone. Pages have a Cloud Policy switch, sensitivity labels and DLP, but Information Barriers do not apply to them and Microsoft has not said how Outlook for Android applies the switch.
cost: Low. Copilot Pages need a OneDrive licence and an active OneDrive site, and new pages count against the user's OneDrive storage. Microsoft has published no separate charge for using Pages in Outlook for Android.
impact: Medium. Users of Outlook for Android who work with Copilot Pages see a new way to open and share them. Other users and other clients are not affected.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters / availability: If the tenant has never configured the Pages policy, Pages creation and integration are available to users. | Found: If your organization disabled the creation of OneDrive, regardless of the setting noted here, these people in your organization can't create Copilot Pages or Copilot Notebooks. | Fix: Replace the sentence with: 'If the Copilot Pages policy is not configured, Pages creation and integration are available to users, except that users for whom the organisation has disabled OneDrive creation cannot create Copilot Pages.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [contradicted, blocker] Risk assessment: Security & identity; Open questions / absence: Microsoft has not said whether Outlook app protection policies apply to Pages opened within Outlook for Android. | Found: They include all Microsoft 365 mobile applications, such as Edge, Outlook, OneDrive, Office, or Teams, as this ensures that users can access and manipulate work or school data within any Microsoft app in a secure fashion. | Fix: Replace the app-protection absence in Risk assessment and the corresponding Open questions bullet with: 'Intune app protection policies govern the actions Outlook for iOS and Android can take with organisational data. Test how those restrictions appear when opening and sharing a Page in Outlook for Android.' Cite https://learn.microsoft.com/intune/app-management/configuration/configure-outlook. Keep the separate question about this integration's Conditional Access behavior. | Source: https://learn.microsoft.com/intune/app-management/configuration/configure-outlook
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Pages control is in Microsoft 365 Apps admin center under Customization > Policy Management > policy configuration > Configure Settings > Create and view Copilot Pages and Copilot Notebooks. | Found: Select **Customization** from the left pane. Select **Policy Management**. Create a new policy configuration or edit an existing one. From the **Choose the scope** dropdown list, choose either **All users** or select the group | Fix: Include the omitted scope step: 'Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks'. The cited page documents the setting under Configure Settings. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The Outlook Loop control is in Microsoft 365 Apps admin center under Customization > Policy Management > policy configuration > Configure Settings > Create and view Loop files in Outlook. | Found: From the **Choose the scope** dropdown list, choose either **All users** or select the group for which you want to apply the policy. In **Configure Settings**, choose one of the following settings: | Fix: Include the omitted scope step: 'Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Loop files in Outlook'. All printed steps and the final control are documented on the cited page. | Source: https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration
- [supported, minor] Governance guidance: At rollout / applicability: Sensitivity labels continue to protect Pages when used in Outlook mobile. | Found: Loop supports sensitivity labels at the file level, to help protect components and pages: Then, you can apply sensitivity labels to loop components and pages in the following apps: - Loop in Outlook (desktop, mobile, web) | Fix: Add https://learn.microsoft.com/purview/sensitivity-labels-loop to sources to support the advice that labels still apply in Outlook mobile. | Source: https://learn.microsoft.com/purview/sensitivity-labels-loop
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The audit monitoring step in the governance checklist has a corresponding control row. | Found: Checklist: 'Search the Purview audit log for page activity'. The three control rows cover Pages Cloud Policy, Outlook Loop Cloud Policy and the missing Outlook app configuration setting; none covers audit. | Fix: Remove the audit-search bullet from Governance guidance: After rollout so the checklist names only controls represented in the existing table.
-->
