---
title: "Microsoft 365 Copilot app: Copilot Chat in a side pane while using Copilot Search"
slug: "m365-copilot-copilot-search-copilot-search-copilot-chat-available-when-using-copilot-searc"
roadmapId: 537281
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Users with a Microsoft Copilot licence can open Copilot Chat in a right-hand pane beside their Copilot Search results. It has launched and needs no admin setup; Microsoft documents no separate switch for the pane."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Included with the Microsoft Copilot licence: the Copilot Search FAQ says Copilot Search is included as part of the Microsoft Copilot license, and the release notes describe the pane for users with the AI SKU. Copilot Search is not included with Microsoft Copilot Chat alone."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-search","copilot-chat","m365-copilot","microsoft-copilot-app","restricted-content-discovery","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 537281"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537281"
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
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence, and so see Copilot Search and its chat pane (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence, and so see Copilot Search and its chat pane (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which SharePoint sites are kept out of organisation-wide search and Microsoft Copilot responses (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
videos: []
related: ["restricted-content-discovery","oversharing","web-search","m365-copilot-copilot-chats-conversations","m365-admin-center-authoritative-content-management-for-m365-copilot-search"]
controls:
  - governs: "Separate switch for the Copilot Chat side pane in Copilot Search"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026); the pane follows the user's Copilot licence."
  - governs: "Which users hold a Microsoft Copilot licence, and so see Copilot Search and its chat pane"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Requires at least License Administrator or User Administrator. Users without an eligible licence get the classic Microsoft Search experience."
  - governs: "Which SharePoint sites are kept out of organisation-wide search and Microsoft Copilot responses"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Needs a Copilot licence and SharePoint Advanced Management. Changes discoverability, not permissions."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-07-21T22:37:32"
changes:
  - date: "2026-12-03"
    note: "New briefing: Copilot Chat side pane in Copilot Search, launched for Microsoft Copilot licence holders."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "5d0d418aca276051fcb18911290a9cfe"
---

## What's changing

Copilot Chat now opens in a side pane on the right-hand side of Copilot Search in the Microsoft 365 Copilot app, so a user can ask Copilot questions while still looking at their search results. The roadmap item describes it as a way to "engage with Copilot while browsing universal search without switching pages or losing context".

Microsoft's release notes describe the behaviour: Copilot chat "is now accessible from the right-hand side pane during Copilot Search for users with the AI SKU". A user opens the pane by engaging with search results or by asking a question in the search box. Copilot Search itself needs no setup: Microsoft says admins and users don't need to take any action, and a licensed user sees Copilot Search as a tab in the app.

The roadmap item is **Launched** with a target of April CY2026, release phase General Availability, on Desktop and Web, and lists only the Worldwide (Standard Multi-Tenant) cloud. The Microsoft 365 Copilot release notes list the change in the update dated August 25, 2026.

## Why it matters

Nothing is switched on by an administrator here: licensed users already have the pane. The practical effect is that more Copilot Chat conversations will start from a search, so what Copilot Search can find, and what Copilot Chat can ground on, matters more. Copilot answers draw on content the user already has permission to see, which means overshared SharePoint sites surface here exactly as they do in Copilot Chat elsewhere.

For most tenants this is a user-experience change for Copilot licence holders, not a new exposure. The help desk should expect questions about why chat now opens beside search results, and adoption teams may want to show the pattern.

## Risk assessment

**Data exposure**
- The pane is Copilot Chat, which can draw on Microsoft Graph, third-party connectors and the web. Microsoft says Copilot only returns information the user already has access to, so the exposure is existing oversharing. Restricted Content Discovery keeps chosen SharePoint sites out of organisation-wide search and Copilot responses (see the controls table).
- Web grounding follows the **Allow web search in Copilot** cloud policy, which Microsoft says applies to both Microsoft Copilot and Microsoft Copilot Chat; if it is not configured, web search is available to users. See [Data, privacy, and security for web search](https://learn.microsoft.com/copilot/plan/manage-public-web-access).

**Security & identity**
- No change: Microsoft says Copilot Search follows the same data protection, privacy standards and security configurations as Microsoft Copilot.

**Autonomy & actions**
- No change: the pane answers prompts the user types; the sources describe no new actions.

**Change & support**
- Licensed users see a new pane in a familiar screen. Microsoft documents no setting to turn the pane off on its own, so support teams explain it rather than hide it.

## Cost and licensing

**Licence.** Copilot Search is available to users with an eligible Microsoft Copilot licence at no extra cost, and the FAQ says it is included as part of the Microsoft Copilot license ([Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq)). The release notes describe the side pane for users with the AI SKU. Microsoft also states that Copilot Search is not included with Microsoft Copilot Chat, so users who have only Copilot Chat do not get this pane.

**Meter.** Microsoft publishes no separate price or meter for the side pane.

**Indirect costs.** The same FAQ notes that Microsoft 365 Copilot connectors, which widen what Copilot Search finds, are licensed separately and may need additional capacity. Expect admin time only for user communication.

## Scope

- **Users:** those with an eligible Microsoft Copilot licence. Users without one keep the classic Microsoft Search experience.
- **App:** Copilot Search in the Microsoft 365 Copilot app; the FAQ says Copilot Search is limited to the Microsoft Copilot app.
- **Platforms:** Desktop and Web on the roadmap item; the release notes list Windows and Web.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Setup:** none; Microsoft says admins and users don't need to take any action to set up Copilot Search.

## Governance guidance

### Before rollout
- Take stock of who holds a Microsoft Copilot licence in the Microsoft 365 admin center (Users > Active users), since these are the users who see the pane.
- Apply Restricted Content Discovery to SharePoint sites still under permissions review, so their content stays out of organisation-wide search and Copilot responses.

### At rollout
- Tell Copilot licence holders that asking a question in Copilot Search can open Copilot Chat beside the results, and that answers use only content they can already open.
- Brief the help desk that Microsoft documents no setting to remove the pane on its own.

### After rollout
- Review which sites carry Restricted Content Discovery with Start-SPORestrictedContentDiscoverabilityReport, and lift it once a site's permissions are fixed.
- Watch the Microsoft 365 Copilot release notes for a setting that governs the pane.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate switch for the Copilot Chat side pane in Copilot Search</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026); the pane follows the user's Copilot licence.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence, and so see Copilot Search and its chat pane</strong><br><small>User</small><br><small class="controls__note">Requires at least License Administrator or User Administrator. Users without an eligible licence get the classic Microsoft Search experience.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites are kept out of organisation-wide search and Microsoft Copilot responses</strong><br><small>Site</small><br><small class="controls__note">Needs a Copilot licence and SharePoint Advanced Management. Changes discoverability, not permissions.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the Copilot Chat side pane in Copilot Search off on its own at the time of writing (December 2026). Who sees it follows licence assignment, and what it can surface follows the controls that apply to Copilot Chat generally.

- Assigning licences needs at least the License Administrator or User Administrator role.
- By default only SharePoint administrators manage Restricted Content Discovery; it needs a Copilot licence and SharePoint Advanced Management. It changes discoverability, not permissions, and can take more than a week to take effect on sites with more than 500,000 items.
- Web grounding is governed by the **Allow web search in Copilot** cloud policy, described on [Data, privacy, and security for web search](https://learn.microsoft.com/copilot/plan/manage-public-web-access).

## Open questions

- Will Microsoft add a tenant or per-user setting to hide the Copilot Chat side pane in Copilot Search? Watch the Microsoft 365 Copilot release notes and Message center.
- Are conversations started from the Copilot Search pane reported separately in Copilot usage reports, or counted as ordinary Copilot Chat use?
- Will the side pane reach GCC, where Microsoft says Copilot Search is available, given that this roadmap item lists only the worldwide cloud?

<!-- rationale
risk: Low. The pane is Copilot Chat, which licensed users already have, and Microsoft says Copilot returns only information the user already has access to.
cost: None. Microsoft's Copilot Search FAQ says Copilot Search has no additional cost and is included as part of the Microsoft Copilot licence, which is the licence these users already hold.
impact: Medium. Only users with an eligible Microsoft Copilot licence who use Copilot Search see the pane; unlicensed users keep the classic Microsoft Search experience.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / default: If Allow web search in Copilot is not configured, web search is available to users. | Found: unless the IT admin has set the Allow the use of additional optional connected experiences in Office policy to Disabled. | Fix: Replace the default clause with: 'For the worldwide cloud listed by this roadmap item, if Allow web search in Copilot is unconfigured, web search is available unless Allow the use of additional optional connected experiences in Office is set to Disabled.' Keep the existing web-search documentation link. | Source: https://learn.microsoft.com/copilot/plan/manage-public-web-access
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].governs; Risk assessment: Data exposure; Governance guidance: Before rollout / applicability: Restricted Content Discovery keeps selected SharePoint sites out of organisation-wide search and Copilot responses. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses while those reviews are taking place. | Fix: Narrow 'Copilot responses' to 'Copilot tenant-wide discovery scenarios' in the control label and prose. Add: 'It does not affect experiences using content already in use, such as summarizing an open document.' The cited Restricted Content Discovery page gives this qualification. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] Risk assessment: Data exposure; controls[2].governs / applicability: The Restricted Content Discovery description relies on the control's documentation without noting the FAQ's different recent-interaction exception. | Found: Enabling Restricted Content Discovery for each site prevents the sites from surfacing in organization-wide search and Microsoft Copilot Business Chat, unless a user had a recent interaction. | Fix: Add: 'Microsoft documentation differs on recently interacted files: the Copilot Search FAQ describes a recent-interaction exception, while the Restricted Content Discovery page explicitly includes recently interacted files in the restriction.' Both pages are already cited. | Source: https://learn.microsoft.com/copilot/manage/copilot-search-faq
-->
