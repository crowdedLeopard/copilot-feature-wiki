---
title: "Microsoft 365 Copilot: AI in SharePoint for DoD tenants, building sites, pages, lists and libraries from natural language"
slug: "m365-copilot-ai-in-sharepoint-dod"
roadmapId: 583088
topic: "m365-copilot"
products: ["SharePoint","SharePoint Syntex","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans AI in SharePoint for US Government DoD tenants, targeted for February CY2027. Microsoft's pages disagree on DoD support, and the DoD default and licensing are not yet published; review site and spending controls."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["DoD"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Learn's Copilot in SharePoint page includes everyday capabilities with the Microsoft 365 Copilot licence and bills advanced work in Copilot Credits, but says DoD does not currently support the feature. Licensing for this DoD item is not yet published."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["copilot-in-sharepoint","sharepoint","m365-copilot","copilot-credits","spending-policies","usage-based-billing","restricted-content-discovery","sharepoint-advanced-management","dod"]
sources:
  - title: "Microsoft 365 Roadmap 583088"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583088"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "SharePoint Advanced Management features in Microsoft Copilot licenses"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-features-copilot-license"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Set up usage-based billing for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Create spendingPolicyServiceSetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["m365-copilot-ai-in-sharepoint-gcc","m365-copilot-ai-in-sharepoint","restricted-content-discovery","spending-policies","copilot-credits"]
controls:
  - governs: "Whether Copilot in SharePoint and AI actions appear on a site, and its content's discovery by Microsoft Copilot"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Needs a Copilot licence and SharePoint Advanced Management; listed as included with Microsoft Copilot (DoD). SharePoint administrators by default. Affects discoverability, not permissions."
  - governs: "Which agent opens from the site header, and whether site visitors see the Copilot button"
    scope: "site"
    ui:
      surface: "SharePoint site (site owner)"
      path: "Settings > Site AI"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api: null
    note: "Site owner setting. Hiding the Copilot button applies to site visitors only. The panel also enables advanced document processing for the site."
  - governs: "Whether a spending policy funds advanced work in SharePoint with Copilot Credits"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "Beta. The request body sets serviceId and state. DoD availability of usage-based billing for this item is not yet published."
  - governs: "Monthly policy limit and per-user limit for Copilot Credits"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Beta. The request body sets periodLimit and perUserLimit. Usage-based features pause for the month when the limit is reached."
  - governs: "Tenant-wide switch for Copilot in SharePoint after the preview cmdlets retired"
    scope: "tenant"
    ui: null
    api: null
    note: "The preview Set-SPOTenant KnowledgeAgentScope settings were honoured until November 1, 2026; Learn now points to Site AI settings and Restricted Content Discovery."
confidence: "medium"
created: "2026-12-15"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-12-15"
    note: "New briefing for the DoD roadmap item for AI in SharePoint, targeted for February CY2027; notes that two Microsoft pages disagree on DoD support."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-24"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 75
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "0fa33763eac2dacbcd8329d7bbed8368"
---

## What's changing

Microsoft plans to bring AI in SharePoint to US Government Department of Defense (DoD) tenants. The roadmap item describes a multi-turn experience in which a user describes what they want in natural language and SharePoint builds it, spanning site, page, list and library creation, configuration and consumption.

For worldwide tenants, Microsoft Learn documents a matching experience as [Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started): ask questions, run workflows, and create sites, pages, interactive reports and Office files from SharePoint content. That page says general availability begins rolling out on September 30, 2026, still labels the experience public preview, and states that Microsoft 365 Government (GCC, GCC High, DoD) does not currently support Copilot in SharePoint. The [Microsoft Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot) disagrees: its feature table lists Copilot in SharePoint as available in DoD. This briefing reports both. Microsoft has not stated what this item changes for DoD users on arrival, so the worldwide behaviour below is background, not a description of the DoD release.

The roadmap item is **In development**, release phase General Availability, on the web, targeted for **February CY2027**. Microsoft lists the same feature for GCC under roadmap item 583086 (targeted January CY2027) and for GCC High under 583087 (targeted February CY2027). No Message center post has been supplied for this item.

## Why it matters

Worldwide, users with a Microsoft 365 Copilot licence get everyday Copilot in SharePoint capabilities with no opt-in step, and the preview tenant cmdlets (`Set-SPOTenant -KnowledgeAgentScope`) that staged the rollout were honoured only until November 1, 2026. What Learn now documents for availability is per site: Restricted Content Discovery, set by SharePoint administrators, and Site AI settings, set by site owners. If DoD follows that design, an administrator who wants to hold sites back has to do it site by site. Microsoft has not stated the DoD default, so plan the site review before the February target rather than after.

The spend side is a second decision. Worldwide, advanced work (whole sites and solutions, work at scale, real-time Autofill, image generation, site analytics) consumes Copilot Credits once a spending policy covers **Advanced work in SharePoint**, and existing policies can pick up new services automatically. Whether usage-based billing reaches DoD for this item is not yet published.

## Risk assessment

**Data exposure**
- Copilot in SharePoint works from SharePoint content users can already reach, so overshared sites become easier to summarise and rebuild into new pages and lists. Restricted Content Discovery hides the Copilot button and AI actions on a site and limits its content in organisation-wide search and Copilot responses; it does not change permissions.
- Learn says a Restricted Content Discovery update on a site with more than 500,000 items could take more than a week to process, so large sites need lead time before February CY2027.

**Security & identity**
- No change documented: Learn describes no new identity, connector or permission model for this feature. Users work under their own SharePoint permissions.

**Autonomy & actions**
- Worldwide, Copilot can create entire sites and solutions and create or edit files, pages, libraries and lists at scale under advanced work. Users with Copilot Credits are asked to confirm before advanced work spends credits.

**Change & support**
- Two Microsoft pages disagree on whether DoD supports Copilot in SharePoint today, so expect help desk questions about what users see before Microsoft confirms the DoD release.
- The preview `KnowledgeAgentScope` cmdlets are retired; scripts that relied on them no longer govern availability after November 1, 2026.

## Cost and licensing

- **Licence.** On [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started), users need an active Microsoft 365 Copilot licence, and everyday capabilities are included with it at no extra cost. The same page says DoD does not currently support the feature; licensing for this DoD item is not yet published.
- **Meter.** Worldwide, advanced work requires usage-based billing and consumes Copilot Credits; [Understand usage-based billing](https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits) lists **Advanced work in SharePoint (Copilot license required)** among the services it manages. Learn gives no per-task rate: consumption varies with the task and the content. Whether usage-based billing is available in DoD for this item is not yet published.
- **Limits.** A spending policy sets **Limits and alerts** (controls table, rows 3 and 4). Learn says that when the monthly limit is reached, usage-based features pause until the next month, and users can request more credits.
- **Indirect.** Restricted Content Discovery needs a Copilot licence and SharePoint Advanced Management; the [SAM features page](https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-features-copilot-license) lists it as included with Microsoft Copilot (DoD). Plan admin and site owner time for the site review.

## Scope

- **Cloud:** DoD, as the roadmap record lists it. GCC (583086) and GCC High (583087) have separate items.
- **Platform:** Web.
- **Users:** worldwide, users with a Microsoft 365 Copilot licence; the DoD user scope is not yet published.
- **Who configures:** SharePoint administrators manage Restricted Content Discovery by default and can delegate it to site administrators; site owners manage Site AI settings. Global administrators and Billing administrators can add, select and change billing methods; AI administrators and License administrators can edit spending policies and their limits but cannot create them.
- **Status:** In development, General Availability release phase, targeted February CY2027.

## Governance guidance

### Before rollout
- Identify overshared DoD sites and turn on **Restrict content from Microsoft Copilot** for those that need review first (SharePoint admin center, controls table row 1).
- Decide whether site administrators may manage Restricted Content Discovery themselves; Learn documents `Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true` for that.
- Open each existing spending policy in **Copilot > Cost management** and check whether **Advanced work in SharePoint** is selected under **Agents and services** (row 3), since policies can include new services automatically.
- Remove any reliance on the retired `KnowledgeAgentScope` cmdlets from runbooks.

### At rollout
- Watch Message center for a DoD post naming the default, the rollout window and the licensing.
- Brief site owners on **Settings > Site AI**, where they choose the header agent and can hide the Copilot button from site visitors (row 2).
- Set policy and per-user limits under **Limits and alerts** before funding advanced work (row 4).

### After rollout
- Review Copilot Credit consumption by user and service in **Copilot > Cost management** if a DoD spending policy covers the service.
- Search the Purview audit log for Restricted Content Discovery changes and site administrator justifications.
- Lift Restricted Content Discovery from sites once their permissions review is complete.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a site, and its content's discovery by Microsoft Copilot</strong><br><small>Site</small><br><small class="controls__note">Needs a Copilot licence and SharePoint Advanced Management; listed as included with Microsoft Copilot (DoD). SharePoint administrators by default. Affects discoverability, not permissions.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which agent opens from the site header, and whether site visitors see the Copilot button</strong><br><small>Site</small><br><small class="controls__note">Site owner setting. Hiding the Copilot button applies to site visitors only. The panel also enables advanced document processing for the site.</small></td><td data-label="Admin UI"><strong>SharePoint site (site owner)</strong><br>Settings › Site AI <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a spending policy funds advanced work in SharePoint with Copilot Credits</strong><br><small>Group</small><br><small class="controls__note">Beta. The request body sets serviceId and state. DoD availability of usage-based billing for this item is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly policy limit and per-user limit for Copilot Credits</strong><br><small>Group</small><br><small class="controls__note">Beta. The request body sets periodLimit and perUserLimit. Usage-based features pause for the month when the limit is reached.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for Copilot in SharePoint after the preview cmdlets retired</strong><br><small>Tenant</small><br><small class="controls__note">The preview Set-SPOTenant KnowledgeAgentScope settings were honoured until November 1, 2026; Learn now points to Site AI settings and Restricted Content Discovery.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn documents no tenant-wide switch for Copilot in SharePoint after the preview `Set-SPOTenant` KnowledgeAgent settings stopped being honoured on November 1, 2026; it points administrators to Site AI settings and Restricted Content Discovery. Restricted Content Discovery applies whatever the other availability settings say, and can be delegated to site administrators, who must give a justification for each change. Site AI settings are a site owner setting, and hiding the Copilot button applies to site visitors only. The spending policy Graph operations are beta; the request body sets `serviceId` and `state`, and the reference gives `cowork` and `workIQ` as example `serviceId` values and no value for advanced work in SharePoint at the time of writing (December 2026). Learn's Copilot in SharePoint page names the option that adds new services to existing policies **Allow new agents and services as they become available**; the usage-based billing overview calls it **Auto-apply new services** and says it is on by default.

## Open questions

- Does this DoD item bring Copilot in SharePoint to DoD for the first time, as the Get started page implies, or extend what the service description already lists as available in DoD? Watch the Learn page and Message center.
- Will DoD users with a Microsoft 365 Copilot licence get the experience with no opt-in, as worldwide users do?
- Will advanced work and usage-based billing with Copilot Credits be available in DoD, and at what credit rate?
- Which `serviceId` value does the Graph cost management API use for Advanced work in SharePoint?
- Will Microsoft add a tenant-wide control to replace the retired `KnowledgeAgentScope` cmdlets?

<!-- rationale
risk: Medium. Users could create and reorganise sites, pages, lists and libraries from SharePoint content they can reach; Restricted Content Discovery and Site AI settings work per site, and Learn documents no tenant-wide switch.
cost: Low. The only cost the sources show for DoD is admin time; licensing for this DoD item is not yet published. Worldwide, advanced work consumes Copilot Credits through usage-based billing.
impact: Medium. Site owners, content managers and Microsoft 365 Copilot users who build in SharePoint notice it; how many DoD users get it on arrival is not stated.
-->

<!-- verifier-findings (2026-12-24, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; summary; Cost and licensing; rationale: cost / licensing: Licensing specific to this planned DoD release is not published, so the briefing uses unknown. | Found: Microsoft Copilot is available as an add-on in Government Community Cloud (GCC), Government Community Cloud High (GCC High), and Department of Defense (DoD) environments for the following plans. | Fix: Set licensing.model to included to reflect the published product entitlement. Replace the licensing-gap sentence with: 'Microsoft Copilot is available as an add-on in DoD, and everyday Copilot in SharePoint capabilities are included with the Microsoft 365 Copilot licence. Microsoft has not clarified the licensing scope of this planned DoD release amid conflicting availability documentation.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options alongside the existing feature source, retain the worldwide advanced-work billing qualification, and use the same narrower gap in the summary and cost rationale. | Source: https://learn.microsoft.com/copilot/plan/copilot-license-options#microsoft-copilot-licenses
- [supported, minor] Why it matters; Risk assessment: Change & support; controls[4].note; Governance controls / behaviour: Microsoft's feature page retires the preview KnowledgeAgent PowerShell availability controls. | Found: Copilot in SharePoint is retiring the PowerShell commands used to opt tenants and sites in or out during preview—`KnowledgeAgentScope`, `KnowledgeAgentSelectedSitesList`, and `KnowledgeAgentSelectedSitesListOperation`. | Fix: After the retirement statement in Governance controls, add: 'The Set-SPOTenant reference still describes KnowledgeAgentScope as an availability control with NoSites as its default, while the feature guide says the preview settings stopped taking effect after November 1, 2026.' Cite https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps#-knowledgeagentscope; retain the feature guide's explicit retirement guidance. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[0].governs; Risk assessment: Data exposure / applicability: Restricted Content Discovery limits site-content discovery in organisation-wide search and Microsoft Copilot responses. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses | Fix: After the discovery statement in Risk assessment, add: 'The Restricted Content Discovery article includes recently interacted files, while the SAM feature summary still says sites may surface in Copilot Business Chat after a recent interaction.' Both https://learn.microsoft.com/sharepoint/restricted-content-discovery and https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-features-copilot-license are already cited. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] Risk assessment: Data exposure and Security & identity; rationale: risk / behaviour: Copilot operates within existing user permissions, so overshared content can affect its results. | Found: Microsoft Copilot operates within existing permissions and access controls. Overshared or poorly governed content can affect Copilot results and increase risk. | Fix: Add https://learn.microsoft.com/copilot/plan/security-microsoft-copilot to sources and cite it for the existing-permissions statements in Risk assessment. | Source: https://learn.microsoft.com/copilot/plan/security-microsoft-copilot
- [supported, minor] controls[2].ui; Governance guidance: Before rollout / admin-path: The feature guide gives Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint. | Found: go to **Copilot** > **Cost management** ... Select **Add spending policy** ... Under **Access scope**, choose whether the policy applies to all users or to specific security groups ... Under **Agents and services**, select **Advanced work in SharePoint**. | Fix: Retain the feature guide's supported path, but add to this row's note: 'The general spending-policy guide additionally includes the Configuration tab and choosing Identity as the scope before selecting users or groups.' Cite https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits#add-identity-based-spending-policy in sources. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[3].ui; Governance guidance: At rollout / admin-path: The feature guide continues the spending-policy path through Advanced work in SharePoint to Limits and alerts. | Found: Under **Agents and services**, select **Advanced work in SharePoint**. 5. Set **Limits and alerts** for the policy, choose a **Billing method**, then review and add the policy. | Fix: Add to this row's note: 'The general spending-policy guide additionally includes the Configuration tab and choosing Identity as the scope before selecting users or groups; its Limits and alerts step contains monthly policy and per-user limits.' Cite https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits#add-identity-based-spending-policy in sources. Retain the feature guide's path rather than silently choosing between the guides. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [contradicted, minor] Governance guidance versus Governance controls / consistency: Every control or monitoring surface named in the governance checklist appears in the controls table. | Found: Checklist: 'Decide whether site administrators may manage Restricted Content Discovery themselves'; 'Review Copilot Credit consumption'; 'Search the Purview audit log'. Rows cover discovery, Site AI, funding, limits and a tenant-switch gap. | Fix: Remove the three Governance guidance bullets beginning 'Decide whether site administrators may manage Restricted Content Discovery themselves', 'Review Copilot Credit consumption by user and service' and 'Search the Purview audit log'. This aligns the checklist with the existing table without adding unverified rows.
-->
