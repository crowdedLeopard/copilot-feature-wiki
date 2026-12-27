---
title: "Microsoft 365 Copilot: SharePoint Server connector brings on-premises documents into Copilot"
slug: "m365-copilot-enable-m365-copilot-integration-with-sharepoint-server"
roadmapId: 513284
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Copilot connector indexes documents and site pages from SharePoint Server 2016, 2019 and Subscription Edition farms for Copilot Chat, Copilot Search and declarative agents. Nothing is indexed until an administrator creates a connection."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft Search over synced connectors works with any Microsoft 365 plan; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7; Copilot Studio licences and Copilot pay-as-you-go cover agents only (prerequisites page)."
audiences: ["m365-admin","security","compliance","service-owner"]
tags: ["m365-copilot","copilot-connectors","sharepoint-server","copilot-chat","copilot-search","declarative-agents","hybrid-identity","oversharing","licensing"]
sources:
  - title: "SharePoint Server connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-overview"
    kind: "learn"
  - title: "Deploy the SharePoint Server connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-deployment"
    kind: "learn"
  - title: "Set up the SharePoint Server service for connector ingestion"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-admin-setup"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Copilot connectors overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/overview"
    kind: "learn"
  - title: "Work with the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/connecting-external-content-connectors-api-overview"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 513284"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513284"
    kind: "roadmap"
  - title: "Which users hold a Microsoft 365 Copilot licence, which Copilot grounding on connector content needs (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which Copilot grounding on connector content needs (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","declarative-agents","licensing"]
controls:
  - governs: "Whether a SharePoint Server connection is created and starts indexing"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > SharePoint Server > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-deployment"
    api: null
    note: "AI administrator. Each SharePoint web application needs its own connection; indexing starts when Create is selected."
  - governs: "Whether indexed content is permission-trimmed or visible to everyone"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > SharePoint Server > Custom setup > Users > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-deployment"
    api: null
    note: "Per connection. Default: Only people with access to the content in the data source. Editing an existing connection opens in Custom setup."
  - governs: "Which sites in the selected site collections are excluded from indexing"
    scope: "site"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > SharePoint Server > Custom setup > Content > Exclude sites from indexing"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-deployment"
    api: null
    note: "Site or subsite level only; a trailing /* excludes everything under a URL. Exclusions of libraries or documents aren't honoured."
  - governs: "Whether a connection's data appears in Copilot Search and Copilot Chat"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Documented for partner connectors; not stated whether it shows for SharePoint Server connections. Crawling continues when off."
  - governs: "Which users hold a Microsoft 365 Copilot licence, which Copilot grounding on connector content needs"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Per the connectors prerequisites page, Copilot grounding on synced connector content needs the Microsoft 365 Copilot add-on or Microsoft 365 E7."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-10-24T22:00:49"
changes:
  - date: "2026-12-02"
    note: "New briefing: SharePoint Server connector deployment, permission options, licensing by plan and the controls an AI administrator sets at connection time."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 89 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: Entra ID OIDC is now qualified as Subscription Edition only (November 2024 build or later, connector agent 3.1.2.0 or later, HTTPS); added the setup page's full-control instruction for the indexing account; connection path now ends at Create."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 115 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 115
  confirmed: 114
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "253ede03fa5268fe9d8b1c3c459b491f"
---

## What's changing

Microsoft 365 Copilot can answer from documents held in an on-premises SharePoint Server farm, through a Microsoft-built Copilot connector. The roadmap item states that customers can connect Microsoft 365 Copilot to SharePoint Server with Copilot connectors "to query and manage enterprise documents". Microsoft Learn documents the [SharePoint Server connector](https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-overview), which crawls documents and site pages from SharePoint Server 2016, 2019 and Subscription Edition (SPSE) farms so users can "search for and reason over" them in Microsoft Search, Copilot Search, Copilot Chat and declarative agents.

An administrator adds the connector in the Microsoft 365 admin center, points it at a site URL, picks the site collections to index and selects **Create**; the deployment page says indexing starts right away. The crawl runs through the Microsoft Graph connector agent, which Microsoft describes as running inside your network with outbound-only connections to Microsoft 365. Each SharePoint web application needs its own connection. The defaults are: only people with access to the content in SharePoint Server see it; all selected site collections, with no exclusion rules; a full crawl every day and an incremental crawl every 15 minutes.

The connector indexes documents and site pages only. Its content can ground declarative agents built in Agent Builder or the Microsoft 365 Agents Toolkit, but Learn says it isn't yet supported as a knowledge source in Copilot Studio, and staged rollout isn't supported for these connections.

The roadmap record lists the item as **In development**, targeted for **December CY2025**, release phase General Availability, Worldwide (Standard Multi-Tenant) cloud, Web platform. That target month has passed, and Microsoft Learn already documents the connector and its deployment steps, while the record still says In development.

## Why it matters

This connector copies the text and permissions of on-premises content into the Microsoft 365 index, where Copilot can summarise and combine it. Oversharing that went unnoticed in SharePoint Server, such as a broadly shared library or a nested distribution list in a permission, becomes something Copilot can surface in an answer. Permission trimming also depends on Active Directory identities being synced to Microsoft Entra ID, so hybrid identity hygiene becomes a Copilot data boundary.

If nobody acts, nothing changes: the connector indexes nothing until an AI administrator creates a connection in the Microsoft 365 admin center. The decisions that matter are made at that moment: which web applications and site collections, which sites to exclude, which authentication method, and whether to keep the permission-trimmed default.

## Risk assessment

**Data exposure**
- The **Everyone** access option makes indexed content visible to any user in the organisation irrespective of SharePoint Server permissions. The default is **Only people with access to the content in the data source**; keep it (Access permissions row).
- Permission trimming works correctly only when Active Directory identities are synced with Entra ID. Microsoft asks you to confirm Microsoft Entra Connect Sync where UPN suffixes differ between Active Directory and Entra ID.
- SharePoint Server doesn't support distribution lists as access control lists; Microsoft warns that members of nested distribution lists might gain unintended access through the connector.
- Exclusion rules work at site or subsite level only; they can't exclude individual lists, libraries or content types. A sensitive library inside an indexed site is indexed unless the whole site is excluded.

**Security & identity**
- The deployment page requires at least **Full Read** at the Web Application level in SharePoint Server for authentication, whatever the authentication type; the [service setup page](https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-admin-setup) additionally instructs administrators to grant the indexing account full control at Web Application level or make it a farm administrator. Treat it as a high-value credential.
- Authentication options are Basic (deprecated, to be removed), Windows (NTLM, Kerberos isn't supported) and Entra ID OIDC, which Microsoft recommends as the most secure. Entra ID OIDC requires SharePoint Server Subscription Edition patched to the November 2024 build (16.0.17928.20238) or later, Microsoft Graph connector agent 3.1.2.0 or later, and HTTPS web applications; it is not an option for SharePoint Server 2016 or 2019. ADFS authentication isn't supported.
- With Entra ID OIDC, a Conditional Access sign-in frequency shorter than twice the full crawl interval can let the refresh token expire, and the connection loses access to SharePoint Server.

**Autonomy & actions**
- The Learn pages describe crawling, indexing, search and reasoning over content. They describe no action that changes documents in SharePoint Server; what the roadmap's "manage enterprise documents" covers is an open question.

**Change & support**
- Staged rollout isn't supported, so once a connection is ready its content is available to every user who has access.
- Permanent crawl failures mark the connection **Failed** and raise a service health notification. If failures stop delete detection, Microsoft says items not rediscovered for 28 days are removed from the Microsoft 365 index.

## Cost and licensing

**Licence.** The [Copilot connectors prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) sets out entitlement by licence for synced connectors such as this one:

| Licence | Microsoft Search | Copilot grounding and agents |
| --- | --- | --- |
| Microsoft 365 (any plan) | Yes | No |
| Microsoft 365 + Microsoft 365 Copilot add-on | Yes | Yes |
| Microsoft 365 E7 | Yes | Yes |
| Microsoft 365 + Copilot Studio license | Yes | Agents only (no Copilot grounding) |
| Microsoft 365 Copilot pay-as-you-go | Yes | Agents only (no Copilot grounding) |

**Charges.** The same page says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences, and that with Microsoft 365 Copilot licences connector grounding in Copilot is included with no extra charges. For agents used under Copilot Studio licences or pay-as-you-go, it points to Copilot Studio's billing rates page for usage rates.

**Indirect costs.** A machine inside the network for the Microsoft Graph connector agent (Microsoft advises no more than three connections per agent, so large farms need several), Entra app registration work for OIDC, directory sync, and SharePoint Server and Entra administrator time. A rate or charge specific to the SharePoint Server connector is not published beyond the general connector terms above.

## Scope

- **Sources:** SharePoint Server 2016, 2019 and Subscription Edition (SPSE) farms; documents and site pages only.
- **Surfaces:** Microsoft Search, Copilot Search, Copilot Chat and declarative agents. Not supported: Copilot Studio knowledge sources and custom engine agents in Copilot Studio.
- **Roles:** the deployment page's prerequisites name the **AI administrator** to deploy connectors, while its role table lists "Microsoft 365 admin" for the deploy step; the manage page requires an AI administrator to manage connections. SharePoint Server farm administrators configure the farm; an Entra ID admin handles directory sync and OIDC; an Azure App admin registers the Entra app.
- **Prerequisites:** the Microsoft Graph connector agent installed and registered to the tenant; Active Directory synced to Entra ID for permission trimming; OIDC configured if used. Entra ID OIDC requires SharePoint Server Subscription Edition patched to the November 2024 build (16.0.17928.20238) or later, Microsoft Graph connector agent 3.1.2.0 or later, and HTTPS web applications; it is not an option for SharePoint Server 2016 or 2019.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant), Web, as the roadmap record lists them.

## Governance guidance

### Before rollout
- Decide which SharePoint Server web applications and site collections to index, and list the sites to exclude, with the farm owners.
- Confirm Microsoft Entra Connect Sync maps every SharePoint Server user to an Entra ID account, including users with different UPN suffixes.
- Check SharePoint Server permissions on candidate sites for nested distribution lists and broad groups before they are indexed.
- Choose Windows (NTLM), or Entra ID OIDC where the farm meets its requirements, for the crawl account, and avoid Basic, which is deprecated. Entra ID OIDC requires SharePoint Server Subscription Edition patched to the November 2024 build (16.0.17928.20238) or later, Microsoft Graph connector agent 3.1.2.0 or later, and HTTPS web applications; it is not an option for SharePoint Server 2016 or 2019. The deployment page requires at least Full Read for authentication; the service setup page additionally instructs administrators to grant the indexing account full control at Web Application level or make it a farm administrator.
- Confirm which users hold a Microsoft 365 Copilot licence or Microsoft 365 E7, which Copilot grounding on connector content needs.

### At rollout
- Open **Custom setup** when creating the connection and keep **Access permissions** at **Only people with access to the content in the data source**.
- Add site-level exclusion rules for sensitive sites on the **Content** tab.
- Write a connection description that tells Copilot and agent makers what the content is.
- Check sample items on the **Index browser** tab with **Check user access** before announcing the content to users.

### After rollout
- Review the connection's **Detail** and **Error** tabs for item, user and group errors after each full crawl.
- Use **Copilot Visibility** to hide a connection from Copilot Search and Copilot Chat while a permission problem is fixed, once you have confirmed the toggle shows for this connection.
- Re-run the user access check when SharePoint Server permissions on indexed sites change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a SharePoint Server connection is created and starts indexing</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator. Each SharePoint web application needs its own connection; indexing starts when Create is selected.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › SharePoint Server › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether indexed content is permission-trimmed or visible to everyone</strong><br><small class="controls__note">Per connection. Default: Only people with access to the content in the data source. Editing an existing connection opens in Custom setup.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › SharePoint Server › Custom setup › Users › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which sites in the selected site collections are excluded from indexing</strong><br><small>Site</small><br><small class="controls__note">Site or subsite level only; a trailing /* excludes everything under a URL. Exclusions of libraries or documents aren't honoured.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › SharePoint Server › Custom setup › Content › Exclude sites from indexing <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a connection's data appears in Copilot Search and Copilot Chat</strong><br><small class="controls__note">Documented for partner connectors; not stated whether it shows for SharePoint Server connections. Crawling continues when off.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which Copilot grounding on connector content needs</strong><br><small>User</small><br><small class="controls__note">Per the connectors prerequisites page, Copilot grounding on synced connector content needs the Microsoft 365 Copilot add-on or Microsoft 365 E7.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The connection settings (access permissions, exclusions, sync schedule) live in the connection's Custom setup in the Microsoft 365 admin center. Microsoft Graph documents an externalConnection API for building custom connectors; Learn does not describe creating or configuring a SharePoint Server connection through it.
- The manage page says the admin center supports deleting connections built by Microsoft, and that editing a connection might trigger a full crawl.
- The **Copilot Visibility** toggle is documented under "Manage visibility of partner data sources in Copilot". Learn does not say whether it appears for Microsoft-built connections such as SharePoint Server. When off, the page says the connector is excluded from Copilot Search and Copilot Chat results but can still crawl; allow up to 30 minutes for changes to propagate.
- With Entra ID OIDC, set any Conditional Access sign-in frequency policy on the authorising account to at least twice the full crawl interval (48 hours for the default daily crawl), as the deployment page advises.
- Failure notifications appear in service health under **Issues**; up to two email addresses can subscribe through service health's customise settings.

## Open questions

- The roadmap item still says In development with a December CY2025 target, while Learn documents the connector: has it reached general availability? Watch the roadmap item and Message center.
- Does "manage enterprise documents" in the roadmap item mean anything beyond search and reasoning, such as changes written back to SharePoint Server? Watch the connector overview page.
- Does the Copilot Visibility toggle apply to SharePoint Server connections, which are built by Microsoft rather than partners? Watch the manage connections page.
- When will Basic authentication be removed from the connector, and what happens to connections that use it? Watch the deployment page.
- When will SharePoint Server connector content be supported as a Copilot Studio knowledge source? Watch the connector overview page.

<!-- rationale
risk: Medium. Once a connection is created, on-premises content is indexed into Microsoft 365, and an 'Everyone' permission option would show it to every user regardless of SharePoint Server permissions.
cost: Low. Microsoft says synced connector indexing costs nothing extra with Microsoft 365 licences and Copilot grounding is included with Microsoft 365 Copilot; the cost is a server for the connector agent and admin time.
impact: Low. Nobody notices until an administrator deploys a connection; after that, users who can see SharePoint Server content find it in Copilot and Microsoft Search.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Governance controls / behaviour: SharePoint Server is a Microsoft-built connector deployed in the Microsoft 365 admin center. | Found: The articles in this section provide information about how to deploy connectors published by Microsoft in the Microsoft 365 admin center. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/prebuilt-connectors-overview to sources for the Microsoft-published connector classification. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/prebuilt-connectors-overview
- [supported, minor] Risk assessment: Security & identity; Governance guidance; Open questions / behaviour: The connector offers Basic authentication, marked deprecated and to be removed. | Found: Basic (deprecated) — Enter a username and password. This option is deprecated and will be removed. | Fix: Keep the connector-specific wording and add: 'Separately, SharePoint Server Subscription Edition documentation says Basic authentication support ended July 14, 2026, and it will eventually be removed for all scenarios.' Cite https://learn.microsoft.com/sharepoint/what-s-new/what-s-deprecated-or-removed-from-sharepoint-server-subscription-edition#basic-authentication. Do not present that as the connector's removal date. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-deployment
- [supported, minor] Scope: Roles / role: An Azure App admin registers the Entra app. | Found: Install and configure the Microsoft Graph connector agent | AI administrator (agent installation), Azure App admin (app registration in Entra ID) | Fix: Replace the app-registration clause with: 'The SharePoint Server setup page calls the app-registration role Azure App admin; the connector-agent page instead specifies Application Administrator or Cloud Application Administrator for app registration and Privileged Role Administrator for tenant-wide Microsoft Graph application-permission consent.' Add https://learn.microsoft.com/microsoft-365/copilot/connectors/connector-agent to sources. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/sharepoint-server-admin-setup
- [contradicted, minor] Governance guidance versus Governance controls table / consistency: Every control the governance checklist asks readers to configure or check has a corresponding controls-table row. | Found: Checklist: Confirm Microsoft Entra Connect Sync; Check SharePoint Server permissions; Choose Windows (NTLM), or Entra ID OIDC; Write a connection description; Index browser; Detail and Error. Table: creation, access, exclusions, visibility, licences. | Fix: Remove the Before rollout directory-sync, source-permission-review and authentication/indexing-account bullets, the At rollout connection-description and Index browser/Check user access bullets, and the After rollout Detail/Error and user-access-recheck bullets from Governance guidance: those controls have no table rows. Retain their verified factual explanations elsewhere. Do not add rows.
-->
