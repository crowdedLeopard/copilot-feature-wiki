---
title: "Outlook for iOS: view, edit and share Copilot Pages"
slug: "outlook-copilot-pages-view-edit-and-share-in-outlook-mobile"
roadmapId: 481821
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS users can view, edit and share Copilot Pages from the app. Pages already have a Cloud Policy switch; Microsoft has not said whether Outlook for iOS honours it, so test it before relying on it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says Copilot Pages users need a OneDrive licence and an active OneDrive site. Nothing specific to using Copilot Pages in Outlook for iOS is published."
audiences: ["m365-admin","compliance","service-owner"]
tags: ["outlook","ios","mobile","copilot-pages","microsoft-loop","cloud-policy","information-barriers","dlp","onedrive","conditional-access"]
sources:
  - title: "Microsoft 365 Roadmap 481821"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=481821"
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
    url: "https://learn.microsoft.com/copilot/improve/previous-year-release-notes"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Whether users can create and use Copilot Pages and Copilot Notebooks (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["outlook-view-edit-and-share-copilot-pages-with-outlook-for-android","copilot-notebooks","outlook-chat-for-outlook-ios-and-android"]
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
    note: "Not stated whether Outlook for iOS checks it. Existing pages stay viewable. Graph is preview, tenant-level policies only; body sets mode applyOnce and resource microsoft.copilot.copilotpagesnotebooks."
  - governs: "Whether Loop components, including shared Copilot Pages, can be created and viewed in Outlook"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Loop files in Outlook"
      docs: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    api: null
    note: "Copilot Pages need Loop components enabled to appear as interactive components in Outlook. Microsoft describes Pages as independent of Loop."
  - governs: "Outlook for iOS and Android app configuration key for Copilot Pages"
    scope: "app"
    ui: null
    api: null
    note: "The Outlook for iOS and Android app configuration reference lists no Copilot, Pages or Loop key at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-24T23:15:57"
changes:
  - date: "2026-12-11"
    note: "New briefing: Copilot Pages in Outlook for iOS, with the Cloud Policy settings for Pages and Loop in Outlook, the preview Graph automation and the compliance limits that apply."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 80
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "9c0fd8fc8c3e0e1d8c37487722121315"
---

## What's changing

Microsoft's roadmap item brings viewing, editing and sharing of Copilot Pages to Outlook for iOS. Copilot Pages are `.page` files holding Copilot-generated content that people can edit and share with colleagues. The roadmap item describes the aim as letting people "continue working with Copilot and colleagues while on the go".

Microsoft Learn does not describe this feature in Outlook yet, so what follows about its behaviour is the roadmap's description. At the time of writing (December 2026), the Outlook mobile release notes list no Copilot Pages update. Pages could already be opened on phones outside Outlook: the Microsoft 365 Copilot release notes for March 19, 2025 list "View, edit and share Copilot Pages on mobile" for Android and iOS under the Microsoft 365 Copilot app.

The roadmap item is **Launched** for **General Availability**, with a target of **March CY2026**, on iOS, for Worldwide (Standard Multi-Tenant) only. A separate roadmap item covers Outlook for Android ([Outlook for Android: view, edit and share Copilot Pages](/features/outlook-view-edit-and-share-copilot-pages-with-outlook-for-android/)).

## Why it matters

Outlook becomes one more app, on a phone, where people open, edit and pass on Copilot-generated content. The tenant's existing control for Pages is a Cloud Policy setting, and Microsoft says Cloud Policy settings are available for devices running iOS, "although not all policy settings are available for all operating systems". Microsoft has not said whether Outlook for iOS checks the Copilot Pages setting.

Microsoft has not stated what this feature does on arrival or whether it needs a setting. For Copilot Pages in general, if the [Copilot Pages policy](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration) is not configured, creation and integration are available to users, except that people for whom the organisation has disabled OneDrive creation cannot create Copilot Pages. Organisations that turned Pages off, or that rely on Information Barriers, should test Outlook for iOS against their configuration rather than assume the switch reaches it.

## Risk assessment

**Data exposure**
- Sharing a page from a phone shares whatever Copilot put on it. Microsoft's compliance summary lists sensitivity labels as available for Copilot Pages and DLP rules as enforced with policy tips. Microsoft has not said how Outlook for iOS shows either one.
- Microsoft's compliance summary says Information Barriers are not supported for content stored in SharePoint Embedded containers, which Copilot Pages use, and suggests considering the admin policies to disable Copilot Pages where Information Barriers are required.

**Security & identity**
- For Copilot Pages, Microsoft documents Conditional Access only at the app level, for the whole Microsoft Copilot app at m365.cloud.microsoft. Microsoft has not said whether a Conditional Access policy aimed at Outlook governs pages opened inside Outlook for iOS.

**Autonomy & actions**
- No change: the roadmap describes viewing, editing and sharing by the user, with no new action taken without a person.

**Change & support**
- Disabling the Copilot Pages policy stops new pages but does not delete existing ones: users can still view and edit existing items if they have permission. Expect questions from users who keep seeing pages after the switch is set.
- Pages shared into Outlook are interactive components only where Loop components are enabled; otherwise they are interactive only in the Microsoft Copilot app and supported chat experiences. A tenant that disabled Loop in Outlook should expect shared pages to behave differently from what users see elsewhere.

## Cost and licensing

- **Licence.** Microsoft's [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) says Copilot Pages users need a OneDrive licence and an active OneDrive site. If the site exists and the licence is later removed, Pages continue to work. Full functionality, including @mentions, needs an Exchange Online mailbox.
- **Meter.** Microsoft publishes no meter or separate price for Copilot Pages in Outlook for iOS.
- **Storage.** Microsoft's [storage page](https://learn.microsoft.com/microsoft-365/loop/cpcn-storage) says pages are stored in OneDrive for Business and count against the user's OneDrive storage limit; pages created before November 2025 stay in a user-owned SharePoint Embedded container that counts against the organisation's SharePoint storage quota. The requirements and admin policy pages still describe Pages as stored in that SharePoint Embedded container, counting against the SharePoint quota, so the pages disagree for newer pages.
- **Not yet published.** A licence or price specific to using Pages in Outlook for iOS.

## Scope

- **Users:** Outlook for iOS users who use Copilot Pages, which need a OneDrive licence and an active OneDrive site.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. No government cloud is listed on the record.
- **Platforms:** iOS, as the record lists. Android is covered by a separate roadmap item.
- **Release phase:** General Availability, target March CY2026, status Launched.
- **Network:** Microsoft's requirements page asks for WebSocket traffic to `*.svc.ms` and `*.office.com` to be allowed for real-time collaboration.
- **Who configures it:** the Cloud Policy settings are managed in the Microsoft 365 Apps admin center (config.office.com).

## Governance guidance

### Before rollout
- Check the **Create and view Copilot Pages and Copilot Notebooks** setting in each Cloud Policy configuration, so you know which groups have Pages enabled or disabled.
- Check the **Create and view Loop files in Outlook** setting, which decides whether shared pages can appear in Outlook as interactive Loop components.
- Decide whether groups under Information Barriers should have Copilot Pages disabled, since Microsoft does not support Information Barriers for SharePoint Embedded content.

### At rollout
- Test on a pilot iPhone whether Outlook for iOS honours a disabled Copilot Pages setting before telling users that Pages are switched off.
- Test how a page carrying a sensitivity label, and a page that trips a DLP rule, behave when opened and shared from Outlook for iOS.
- Allow up to 90 minutes, or up to 24 hours where no policy configuration existed before, before checking a Cloud Policy change on devices.

### After rollout
- Watch the Outlook mobile release notes and Message center for the page that documents the Outlook for iOS behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and use Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Not stated whether Outlook for iOS checks it. Existing pages stay viewable. Graph is preview, tenant-level policies only; body sets mode applyOnce and resource microsoft.copilot.copilotpagesnotebooks.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Loop components, including shared Copilot Pages, can be created and viewed in Outlook</strong><br><small>Group</small><br><small class="controls__note">Copilot Pages need Loop components enabled to appear as interactive components in Outlook. Microsoft describes Pages as independent of Loop.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Loop files in Outlook <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Outlook for iOS and Android app configuration key for Copilot Pages</strong><br><small>App</small><br><small class="controls__note">The Outlook for iOS and Android app configuration reference lists no Copilot, Pages or Loop key at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both Cloud Policy settings are set at config.office.com, choosing **All users** or a group as the scope. Where two or more policy configurations apply to the same users, the one with the higher priority is applied. Microsoft says Copilot Pages and Copilot Notebooks are independent of Loop and are enabled or disabled separately; the **Create and view Loop files in Microsoft apps that support Loop** setting does not apply to Copilot Pages. For Outlook, that setting is checked first, then **Create and view Loop files in Outlook**.

The Graph automation for the Copilot Pages setting is Tenant Configuration Management (TCM), in preview through Microsoft Graph beta. An `applyOnce` configuration monitor sets it through the resource type `microsoft.copilot.copilotpagesnotebooks`, whose `value` is `0` (disable) or `1` (enable). TCM supports these settings only in tenant-level policies; if the setting is configured in any group-level policy, `applyOnce` fails for it. The signed-in user needs AI Administrator, and the TCM service principal needs delegated `CopilotPolicySettings.ReadWrite`.

For monitoring, Microsoft's compliance summary says audit logs are available for all Copilot Pages events: search the Purview audit log for "page" and filter by `"SourceFileExtension":"page"`.

## Open questions

- Does Outlook for iOS check the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting, and does it still show existing pages when the setting is disabled? Watch for a Learn page on Copilot Pages in Outlook.
- Does the capability reach every Outlook for iOS user on arrival, or does it need a setting? Watch Message center for a notice about roadmap item 481821.
- What does sharing a page from Outlook for iOS send: a link, a Loop component or an email?
- Does a Conditional Access or Intune app protection policy aimed at Outlook apply to pages opened inside Outlook for iOS?

<!-- rationale
risk: Medium. Copilot-generated pages become editable and shareable from a phone. Pages have a Cloud Policy switch, sensitivity labels and DLP, but Information Barriers do not apply to them and Microsoft has not said how Outlook for iOS applies the switch.
cost: Low. Copilot Pages need a OneDrive licence and an active OneDrive site, and new pages count against the user's OneDrive storage. Microsoft has published no separate charge for using Pages in Outlook for iOS.
impact: Medium. Outlook for iOS users who work with Copilot Pages get another place to open and share them. Users on other Outlook clients are not affected by this item.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; controls[0].note; Governance controls table and prose / command: POST /beta/admin/configurationManagement/configurationMonitors can apply the Pages policy through an applyOnce baseline. | Found: POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors An active `applyOnce` monitor runs in the background on behalf of the signed-in administrator and then becomes inactive. | Fix: Keep the method and path. Append to controls[0].note and the rendered table note: "The baseline resource's properties.value is the string '0' to disable or '1' to enable." This property is documented at https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The governance checklist's sensitivity-label test is represented in the controls table as required by the standard. | Found: Checklist: "Test how a page carrying a sensitivity label ... behave". The table contains the Pages policy, Outlook Loop policy and missing mobile app-configuration key, but no sensitivity-label control. | Fix: Remove "a page carrying a sensitivity label, and " from the At rollout test bullet. If the DLP-test clause is also removed, remove the entire bullet. Do not add a control row.
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The governance checklist's DLP-rule test is represented in the controls table as required by the standard. | Found: Checklist: "a page that trips a DLP rule". The table contains the Pages policy, Outlook Loop policy and missing mobile app-configuration key, but no DLP control. | Fix: Remove the DLP-test clause from the At rollout test bullet. If the sensitivity-label clause is also removed, remove the entire bullet. Do not add a control row.
-->
