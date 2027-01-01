---
title: "Microsoft 365 Copilot Search: chat with Copilot about search results without leaving Search"
slug: "m365-copilot-seamless-search-and-chat-integration"
roadmapId: 512429
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Search now has a chat pane for follow-up questions and content based on search results. It reaches users with a Microsoft Copilot licence, at no extra cost. Check site exclusions and web search policy, and tell users."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "March CY2026"
previewDate: "January CY2026"
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with the Microsoft Copilot licence, which is available with Microsoft 365 E7 or as an add-on for eligible plans. Microsoft's FAQ says Copilot Search is not included with Microsoft Copilot Chat. No separate price for the chat integration is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-search","m365-copilot","copilot-chat","microsoft-copilot-app","restricted-content-discovery","web-search","oversharing","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 512429"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=512429"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot Search"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-overview"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Manage Microsoft Copilot Search"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-manage"
    kind: "learn"
  - title: "Microsoft Copilot Search admin experience"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-admin-experience"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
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
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Which users get Copilot Search and its chat pane, through a Microsoft Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users get Copilot Search and its chat pane, through a Microsoft Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot can ground responses on public web content, for users or groups (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search"
    kind: "learn"
  - title: "Whether Copilot can ground responses on public web content, for users or groups (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["restricted-content-discovery","oversharing","web-search","m365-copilot-copilot-chats-conversations","m365-admin-center-authoritative-content-management-for-m365-copilot-search"]
controls:
  - governs: "Which users get Copilot Search and its chat pane, through a Microsoft Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Users without an assigned eligible Microsoft Copilot licence receive the classic Microsoft Search experience instead of Copilot Search."
  - governs: "Which SharePoint sites Copilot Search results and Microsoft Copilot answers can draw on"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Content the user owns or recently interacted with can still appear. By default only SharePoint administrators manage this setting."
  - governs: "Whether Copilot can ground responses on public web content, for users or groups"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Applies to Microsoft Copilot and Copilot Chat. Graph route is preview and tenant-level only, not group-targeted: request body mode applyOnce, resource microsoft.copilot.allowwebsearch. See notes."
  - governs: "Separate admin switch for the chat pane in Copilot Search"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the chat integration on its own at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-05"
roadmapModified: "2026-07-21T22:37:32"
changes:
  - date: "2026-12-03"
    note: "New briefing: chat pane inside Copilot Search, listed in the October 2026 Copilot release notes, with licence, site-exclusion and web search controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 50 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the licence note (unlicensed users get classic Microsoft Search), added the preview Graph route for the web search policy, re-linked its path, reworded the chat-pane switch gap and noted differing Restricted Content Discovery documentation."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 63 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 65 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the Restricted Content Discovery scope (it does not affect content already in use, such as an open document) and worded the chat capabilities as the release notes give them."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 70 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 69
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "18f61440fe913eff5db1763d2d2c785d"
---

## What's changing

Copilot Search, the AI search module in the Microsoft Copilot app, now has a chat pane built into the search results. A user runs a search, reviews the results, and then asks Copilot follow-up questions or asks it to generate content from those results without switching to a separate Chat screen. Microsoft's release notes describe the change as: "Microsoft 365 Copilot Search now embeds conversational AI chat directly within search results."

The chat sits on top of what Copilot Search already did. Microsoft describes a Copilot Answer in Copilot Search as a concise AI-generated response "powered by Microsoft Copilot Chat", whose grounding is consistent with the grounding the organisation enables for Copilot Chat. Copilot Search itself needs no setup: Microsoft states that admins and users don't need to take any action, and that it appears as a tab in the Microsoft Copilot app for users with an eligible Microsoft Copilot licence. Microsoft Learn documents no separate setting for the chat pane, so it reaches those users with Copilot Search.

The roadmap item is **Launched**, with a preview date of January CY2026 and a target date of March CY2026, for Desktop and Web, and lists the Worldwide (Standard Multi-Tenant) cloud only. The [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) list it, as roadmap ID 512429, among updates released between September 22, 2026 and October 06, 2026, for Windows and Web.

## Why it matters

This changes how licensed users act on search results rather than what they can reach. The release notes describe follow-up questions, insight synthesis and content generation based on search context in one interface. The exposure is the one Copilot already has; the new screen makes it quicker to use.

If nobody acts, licensed users get the chat pane with Copilot Search and it follows the tenant's existing Copilot configuration: the same site exclusions, the same web search policy and the same licence boundary. The work for the service owner is to confirm those settings are where they should be, and to tell users and the service desk that chat is now part of Search.

## Risk assessment

**Data exposure**
- The chat builds on what Copilot Search returns, and Copilot Search follows the same security configurations as Microsoft Copilot. Overshared sites are therefore as reachable here as in Copilot Chat. Restricted Content Discovery keeps chosen SharePoint sites out of organisation-wide search results and Microsoft Copilot answers, except where the user owns or recently used the content (row 2). Microsoft documentation differs: the [Restricted Content Discovery page](https://learn.microsoft.com/sharepoint/restricted-content-discovery) says the restriction includes recently interacted files, while the [Manage Microsoft Copilot Search](https://learn.microsoft.com/copilot/manage/copilot-search-manage) page describes an ownership or recent-interaction exception.
- Copilot Answers can draw on the web as well as organisational data, consistent with the grounding enabled for Copilot Chat. Web grounding is governed by the **Allow web search in Copilot** policy (row 3); left unconfigured, web search is available in Microsoft Copilot and Copilot Chat unless optional connected experiences are disabled.

**Security & identity**
- No change: Microsoft states Copilot Search follows the same data protection, privacy standards and security configurations as Microsoft Copilot.

**Autonomy & actions**
- No change: the release notes describe follow-up questions, synthesis and content generation in the chat pane, each prompted by the user.

**Change & support**
- Users with a Microsoft Copilot licence see a new chat pane in Search; users without one keep the classic Microsoft Search experience. Expect questions about why colleagues see different Search screens, and about the absence of a documented switch for the chat pane alone at the time of writing (December 2026; row 4).

## Cost and licensing

**Licence.** Microsoft's [Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq) says there is no additional cost for Microsoft Copilot Search itself and that it is included as part of the Microsoft Copilot licence. The [Copilot Search overview](https://learn.microsoft.com/copilot/manage/copilot-search-overview) says it is available to users with an eligible Microsoft Copilot licence at no extra cost. The same FAQ says Copilot Search is not included with Microsoft Copilot Chat. Per [License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options), Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans.

**Meter.** Microsoft publishes no meter or separate price for the chat integration in Copilot Search at the time of writing (December 2026).

**Indirect costs.** The FAQ notes that Microsoft 365 Copilot connectors, which bring third-party content into Copilot Search, are licensed separately and may require Microsoft 365 E5, Microsoft Viva, or additional capacity units depending on the volume and type of data indexed. Otherwise the cost is admin time to check site exclusions and web search policy, and user communication.

## Scope

- **Users:** those with an eligible Microsoft Copilot licence, in the Search module of the Microsoft Copilot app. Users without one see the classic Microsoft Search experience.
- **Platforms:** Desktop and Web, as the roadmap record lists them; the release notes give Windows and Web.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only.
- **Setup:** Microsoft states no admin action is needed to set up Copilot Search. The Copilot Search admin pages are reached in the Microsoft 365 admin center under **Copilot** > **Search**.
- **Roles:** by default only SharePoint administrators can manage Restricted Content Discovery; site administrators can manage it for their own sites once delegation is turned on.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft Copilot licence (Microsoft 365 admin center > Users > Active users), since that licence decides who gets Copilot Search and its chat pane.
- Mark SharePoint sites that should not feed Copilot answers with **Restrict content from Microsoft Copilot** in the SharePoint admin center, or with `Set-SPOSite -RestrictContentOrgWideSearch $true`.
- Decide whether Copilot should ground answers on the web, and set the **Allow web search in Copilot** policy in the Microsoft 365 Apps admin center if the unconfigured behaviour does not suit.

### At rollout
- Tell licensed users that Search now opens a chat pane for follow-up questions and drafting, and that the chat builds on the same results Copilot Search returns to them.
- Brief the service desk that users without a Microsoft Copilot licence keep the classic Microsoft Search screen, so differing Search experiences are expected.

### After rollout
- Review sites flagged as overshared and add Restricted Content Discovery where chat answers surface content that should stay out of Copilot. See [/concepts/oversharing/](/concepts/oversharing/) and [/concepts/restricted-content-discovery/](/concepts/restricted-content-discovery/).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users get Copilot Search and its chat pane, through a Microsoft Copilot licence</strong><br><small>User</small><br><small class="controls__note">Users without an assigned eligible Microsoft Copilot licence receive the classic Microsoft Search experience instead of Copilot Search.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites Copilot Search results and Microsoft Copilot answers can draw on</strong><br><small>Site</small><br><small class="controls__note">Content the user owns or recently interacted with can still appear. By default only SharePoint administrators manage this setting.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot can ground responses on public web content, for users or groups</strong><br><small>Group</small><br><small class="controls__note">Applies to Microsoft Copilot and Copilot Chat. Graph route is preview and tenant-level only, not group-targeted: request body mode applyOnce, resource microsoft.copilot.allowwebsearch. See notes.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access#controls-available-to-manage-web-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate admin switch for the chat pane in Copilot Search</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the chat integration on its own at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

None of these rows switches off the chat pane alone. Users without an assigned eligible Microsoft Copilot licence receive classic Microsoft Search instead of Copilot Search. Restricted Content Discovery limits organisation-wide search and Copilot discovery scenarios, but does not affect experiences working on content already in use, such as summarising an open document. The web search policy governs web grounding in Microsoft Copilot and Copilot Chat. Restricted Content Discovery updates can take time to propagate through search and Copilot. Microsoft's [Manage Microsoft Copilot Search](https://learn.microsoft.com/copilot/manage/copilot-search-manage) page also describes Restricted SharePoint Search, an allowed list of sites for organisation-wide search and Copilot, which is off by default. Users can turn off web content for themselves in the Microsoft Copilot app when the admin policy allows web search.

The Microsoft Graph route for the web search policy is a preview Tenant Configuration Management (TCM) call in the beta API, and it is tenant-level only, not group-targeted. The request uses mode `applyOnce`, which applies the baseline once, with a baseline resource of resourceType `microsoft.copilot.allowwebsearch`, resourceVersion 1 and properties.value `"0"` to enable web search in both experiences, `"1"` to disable it in both, or `"2"` to disable it in Work mode only. TCM fails for this resource if the setting is configured in any group-level policy in the Microsoft 365 Apps admin center. The calling app needs delegated `ConfigurationMonitoring.ReadWrite.All`, the TCM service principal needs delegated `CopilotPolicySettings.ReadWrite`, and AI Administrator is the least-privileged role for the signed-in user ([Copilot resources for TCM](https://learn.microsoft.com/graph/utcm-copilot-resources), [remediation and applyOnce resources](https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources)).

## Open questions

- Will Microsoft add an admin setting to turn off the chat pane in Copilot Search separately from the Microsoft Copilot licence? Watch the Copilot Search admin experience page on Microsoft Learn.
- Does removing a user's access to Copilot Chat in the Microsoft 365 admin center also remove the chat pane in Copilot Search? Watch the Manage Microsoft Copilot Chat page.
- Are conversations started from Copilot Search kept in the user's Copilot chat history, and do they fall under the same retention and audit as other Copilot Chat conversations? Watch the Microsoft Purview pages for Copilot.
- When will the chat integration reach the US Government clouds, which the roadmap record does not list? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. The chat works inside Copilot Search, which Microsoft says follows the same data protection and security configurations as Microsoft Copilot, so it reaches no data that licensed users' Copilot Chat could not already reach.
cost: None. Microsoft's Copilot Search FAQ says there is no additional cost for Copilot Search itself and that it is included as part of the Microsoft Copilot licence.
impact: Medium. Every user with a Microsoft Copilot licence who uses the Search module in the Microsoft Copilot app sees the new chat pane; users without that licence keep the classic Microsoft Search experience.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Web search policy is reached in Microsoft 365 Apps admin center through Customization > Policy Management > Create > Choose the scope > Configure Settings > Allow web search in Copilot. | Found: Under Customization, select Policy Management. On the Policy configurations page, select Create. On the Start with the basics page, enter a name ... On the Choose the scope page ... On the Configure Settings page, select the policies | Fix: Use 'Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow web search in Copilot' in controls[2].ui.path and its rendered table. The existing Cloud Policy source gives the route, and the existing web-search docs link gives the setting. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [supported, minor] controls[2].api and note; Governance controls table and following notes / command: POST /beta/admin/configurationManagement/configurationMonitors applies the web-search setting through an applyOnce baseline. | Found: Create a new configurationMonitor object that runs periodically in the background at a scheduled frequency to detect configuration drift in monitorOnly mode, or applies a desired-state baseline once in applyOnce mode. | Fix: Append to controls[2].note and its rendered table note: 'Set baseline.resources[].properties.value to "0" to enable both experiences, "1" to disable both, or "2" to disable Work mode only.' These values are documented at https://learn.microsoft.com/graph/utcm-copilot-resources#allowwebsearch-resource-type and already appear in the prose. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
-->
