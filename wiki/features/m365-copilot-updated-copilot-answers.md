---
title: "Microsoft Copilot app: shorter Copilot Answers in Copilot Search, with a clearer route into Copilot Chat"
slug: "m365-copilot-updated-copilot-answers"
roadmapId: 562354
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Answers at the top of Copilot Search results become more concise and point more prominently to continuing in Copilot Chat. Microsoft has not stated whether this update requires admin action; brief help desks about the presentation change."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Copilot Search is available to users with an eligible Microsoft Copilot licence at no extra cost, and Microsoft's FAQ says it is not included with Microsoft Copilot Chat. The roadmap item names no separate licence for this update."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-search","copilot-chat","microsoft-copilot-app","web-search","restricted-content-discovery","user-experience"]
sources:
  - title: "Microsoft Copilot Search"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-overview"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Microsoft Copilot Search admin experience"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-admin-experience"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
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
  - title: "Microsoft 365 Roadmap item 562354"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=562354"
    kind: "roadmap"
  - title: "Which users hold the Microsoft Copilot licence that brings Copilot Search and its answers (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that brings Copilot Search and its answers (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which SharePoint sites Copilot Search and Copilot can discover content from (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
videos: []
related: ["web-search","restricted-content-discovery","sharepoint-copilot-search-in-sharepoint-and-onedrive","m365-admin-center-authoritative-content-management-for-m365-copilot-search","m365-copilot-copilot-chats-conversations"]
controls:
  - governs: "Whether AI-generated Copilot Answers appear in Copilot Search"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for Copilot Answers on either surface at the time of writing (December 2026)."
  - governs: "Which users hold the Microsoft Copilot licence that brings Copilot Search and its answers"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Users without an eligible Microsoft Copilot licence see Microsoft Search instead of Copilot Search."
  - governs: "Whether selected groups can use web search, which Copilot Answers grounding follows"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    api: null
    note: "Cloud Policy, for all users or chosen groups. No group-scoped API is documented. Preview Tenant Configuration Management automation supports tenant-level policies only and fails if this setting is in any group-level policy."
  - governs: "Which SharePoint sites Copilot Search and Copilot can discover content from"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Requires SharePoint Advanced Management and a Microsoft Copilot licence. Affects discovery, not permissions; large sites can take more than a week to update."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-07-29T23:07:26"
changes:
  - date: "2026-12-03"
    note: "New briefing: Copilot Answers in Copilot Search become more concise and point to Copilot Chat; rolling out, target July CY2026."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the summary on admin action, narrowed the web search control to groups with a note on tenant-level-only preview automation, added the Policy configurations step, corrected Cloud Policy roles and removed an unmatched usage step."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 60
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6f5cd78f86e82211e90a17ebbfa51d0f"
---

## What's changing

Copilot Answers, the AI-generated answer shown at the top of Copilot Search results in the Microsoft Copilot app, are being redesigned. The roadmap item states that answers will be more concise and will more prominently highlight the option to continue the conversation in Copilot Chat in the right-hand sidebar.

Microsoft Learn describes a Copilot Answer as "a concise, AI-generated response that's powered by Microsoft Copilot Chat" that appears at the top of the search results page for specific natural language queries, and says its grounding is consistent with the grounding enabled for Copilot Chat. Microsoft Learn does not yet describe the updated design, so what follows about the change itself is the roadmap's description. Microsoft has not stated whether the update needs any admin action or can be turned off.

The roadmap item lists the change as **Rolling out**, General Availability, with a target of July CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop, Mac and Web. No Message center post was supplied for this item.

## Why it matters

Shorter answers with a stronger prompt to carry on in Copilot Chat will move more searches into chat conversations. For service owners this is mainly a support and adoption change: users who relied on the fuller answer may report that detail is missing, and more of their follow-up work will happen in Copilot Chat, where the data sources include the web if web search is allowed. The data an answer can draw on is governed by the same controls as before, because Microsoft ties Copilot Answers' grounding to the grounding enabled for Copilot Chat.

Microsoft has not stated what happens on arrival. No source says existing controls or data access change; plan to brief the help desk and champions rather than to reconfigure anything.

## Risk assessment

**Data exposure**
- Copilot Answers "might include references and information from external sources, including optional connected cloud-backed services and the web", following the grounding enabled for Copilot Chat. The roadmap describes no new data source. Sites still being reviewed for oversharing can be kept out with **Restrict content from Microsoft Copilot** (see the controls table).

**Security & identity**
- No change described: Microsoft says Copilot Search follows the same data protection, privacy standards and security configurations as Microsoft Copilot.

**Autonomy & actions**
- No change: answers are generated in response to a user's query, and continuing in Copilot Chat is the user's choice.

**Change & support**
- The roadmap describes shorter answers and a more prominent link into the Copilot Chat sidebar. Microsoft Learn documents no admin setting to switch Copilot Answers off at the time of writing (December 2026), so expect questions to land with the help desk rather than in a policy.

## Cost and licensing

- **Licence:** Copilot Search is available to users with an eligible Microsoft Copilot licence at no extra cost ([Microsoft Copilot Search](https://learn.microsoft.com/copilot/manage/copilot-search-overview)). The [Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq) says it is included as part of the Microsoft Copilot licence and is not included with Microsoft Copilot Chat. Users without an eligible licence continue to see Microsoft Search.
- **Meter:** none is described for Copilot Search on those pages. The FAQ notes that Microsoft 365 Copilot connectors, which feed Copilot Search, are licensed separately and may need Microsoft 365 E5, Microsoft Viva or additional capacity units depending on the data indexed.
- **Indirect cost:** help desk and adoption time to explain the shorter answers.
- The roadmap item names no separate licence or charge for this update.

## Scope

- **Users:** those with an eligible Microsoft Copilot licence, who see Copilot Search as a tab in the Microsoft Copilot app. Others see Microsoft Search.
- **Platforms:** Desktop, Mac and Web, as the roadmap lists them. The roadmap description names the app on web and desktop.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Roles:** managing Copilot settings in the Microsoft 365 admin center uses a role such as AI Administrator; Cloud Policy supports several admin roles; Office Apps Administrator is recommended.
- **Rollout:** Rolling out, target July CY2026. Microsoft has not published a rollout schedule beyond the roadmap.

## Governance guidance

### Before rollout
- Check which users hold an eligible Microsoft Copilot licence (Microsoft 365 admin center > Users > Active users), since only they see Copilot Search and its answers.
- Check whether an **Allow web search in Copilot** cloud policy is configured in the Microsoft 365 Apps admin center, because Copilot Answers follow the grounding enabled for Copilot Chat.
- Brief the help desk and Copilot champions that answers will be shorter and will point users to continue in the Copilot Chat sidebar.

### At rollout
- Run a few natural language queries in Copilot Search with a licensed pilot account on web and desktop, and compare the answer and its references with what users saw before.
- Apply **Restrict content from Microsoft Copilot** to any SharePoint site still under permissions review before more searches turn into Copilot Chat conversations.

### After rollout
- Track help desk tickets about missing detail in answers and update user guidance on when to continue in Copilot Chat.
- Watch Message center and the Microsoft Copilot Search page for an admin setting for Copilot Answers.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether AI-generated Copilot Answers appear in Copilot Search</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for Copilot Answers on either surface at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that brings Copilot Search and its answers</strong><br><small>User</small><br><small class="controls__note">Users without an eligible Microsoft Copilot licence see Microsoft Search instead of Copilot Search.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether selected groups can use web search, which Copilot Answers grounding follows</strong><br><small>Group</small><br><small class="controls__note">Cloud Policy, for all users or chosen groups. No group-scoped API is documented. Preview Tenant Configuration Management automation supports tenant-level policies only and fails if this setting is in any group-level policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites Copilot Search and Copilot can discover content from</strong><br><small>Site</small><br><small class="controls__note">Requires SharePoint Advanced Management and a Microsoft Copilot licence. Affects discovery, not permissions; large sites can take more than a week to update.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch for Copilot Answers themselves at the time of writing (December 2026); the Copilot Search admin experience covers bookmarks, acronyms, results and filters, usage metrics and connectors. The other rows govern who gets Copilot Search and what its answers can draw on. The **Allow web search in Copilot** policy applies to both Microsoft Copilot and Microsoft Copilot Chat; if it is not configured, web search is available unless **Allow the use of additional optional connected experiences in Office** is set to **Disabled**. Restricted Content Discovery needs SharePoint Advanced Management and a Microsoft Copilot licence, and only SharePoint administrators manage it unless delegation to site administrators is turned on.

## Open questions

- Will Microsoft add an admin or user setting to hide Copilot Answers in Copilot Search? Watch the Microsoft Copilot Search admin experience page.
- Do the more concise answers show fewer references or citations than before? Watch the Microsoft Copilot Search page.
- When a user continues an answer in the Copilot Chat sidebar, is that conversation kept in their Copilot chat history like any other chat? Watch the Copilot Search FAQ.
- Will Microsoft publish a Message center post with rollout dates now the July CY2026 target has passed?

<!-- rationale
risk: Low. The roadmap describes a change to how answers are presented, and Microsoft says Copilot Answers follow the grounding already enabled for Copilot Chat, so existing web search and SharePoint controls still apply.
cost: None. Microsoft's Copilot Search FAQ says there is no additional cost for Copilot Search, which is included as part of the Microsoft Copilot licence; only communication time is needed.
impact: Medium. Users with an eligible Microsoft Copilot licence who search in the Microsoft Copilot app are the audience for the shorter answers and a stronger prompt to move into Copilot Chat.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].governs; Data exposure; governance: At rollout; rationale: risk / applicability: Restricted Content Discovery limits discovery of selected SharePoint sites in organization-wide search and Copilot responses during permissions review. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses while those reviews are taking place. | Fix: Add to the Restricted Content Discovery note: 'Microsoft documentation differs: the Copilot Search FAQ says recent interactions can still surface restricted site content, while the Restricted Content Discovery page says recently interacted files are included in the restriction.' Cite https://learn.microsoft.com/copilot/manage/copilot-search-faq and https://learn.microsoft.com/sharepoint/restricted-content-discovery. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
-->
