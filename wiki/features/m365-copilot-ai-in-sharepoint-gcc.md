---
title: "Microsoft 365 Copilot: AI in SharePoint for GCC, building sites, pages, lists and libraries from natural language"
slug: "m365-copilot-ai-in-sharepoint-gcc"
roadmapId: 583086
topic: "m365-copilot"
products: ["SharePoint","SharePoint Syntex","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans AI in SharePoint for GCC, targeted for January CY2027, to build sites, pages, lists and libraries from natural language. Review site governance; the GCC default and licensing are not yet published."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "For worldwide tenants, Learn's Copilot in SharePoint page requires a Microsoft 365 Copilot licence, includes everyday capabilities with it, and bills advanced work in Copilot Credits through usage-based billing. GCC-specific licensing for this item is not yet published."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["copilot-in-sharepoint","sharepoint","m365-copilot","copilot-credits","spending-policies","restricted-content-discovery","sharepoint-advanced-management","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 583086"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583086"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Create spendingPolicyServiceSetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Create spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-create"
    kind: "learn"
  - title: "Set-SPOSite"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite?view=sharepoint-ps"
    kind: "learn"
  - title: "What’s new in Copilot in SharePoint: October 2026"
    url: "https://techcommunity.microsoft.com/blog/spblog/what%E2%80%99s-new-in-copilot-in-sharepoint-october-2026/4535423"
    kind: "blog"
  - title: "Copilot in SharePoint"
    url: "https://adoption.microsoft.com/copilot-in-sharepoint/"
    kind: "docs"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","restricted-content-discovery","spending-policies","copilot-credits"]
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
    note: "Needs a Copilot licence and SharePoint Advanced Management. SharePoint administrators by default; can be delegated to site administrators. Affects discoverability, not permissions."
  - governs: "Which agent opens from the site header, and whether site visitors see the Copilot button"
    scope: "site"
    ui:
      surface: "SharePoint site (site owner)"
      path: "Settings > Site AI"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api: null
    note: "Site owner setting. Hiding the Copilot button applies to site visitors only. Also enables advanced document processing for the site."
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
    note: "Beta. The request body sets serviceId and state; Learn gives cowork and workIQ as example serviceId values and no value for advanced work in SharePoint (December 2026)."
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
    note: "Beta. The request body sets periodLimit and perUserLimit."
  - governs: "Tenant-wide switch for Copilot in SharePoint after the preview cmdlets retired"
    scope: "tenant"
    ui: null
    api: null
    note: "The preview Set-SPOTenant KnowledgeAgentScope settings were honoured until November 1, 2026; Learn now points to Site AI settings and Restricted Content Discovery."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:03:07"
changes:
  - date: "2026-12-11"
    note: "New briefing for the GCC roadmap item for AI in SharePoint, targeted for January CY2027."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 75 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected after the independent check: GCC default state and licensing now not stated or published, cost rated low, action set to review, summary and rationales narrowed, spending-policy paths include Access scope."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 91
  confirmed: 91
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "98c8201be1de6a95f7c3d963a352aa29"
---

## What's changing

Microsoft plans to bring AI in SharePoint to Government Community Cloud (GCC) tenants. The roadmap item describes a multi-turn experience in which a user describes what they want in natural language and SharePoint builds it, spanning site, page, list and library creation, configuration and consumption.

That description matches what Microsoft Learn documents for worldwide tenants as [Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started): ask questions, run workflows, and create sites, pages, interactive reports and Office files from SharePoint content using natural language. The same Learn page states that Microsoft 365 Government (GCC, GCC High, DoD) does not currently support Copilot in SharePoint, so this briefing reads the item as that experience arriving in GCC. Microsoft has not confirmed that reading on Learn at the time of writing (December 2026), and GCC may differ from what follows. Microsoft has not stated the GCC default for this item; the no-opt-in behaviour described below is the worldwide design. For worldwide tenants, Learn says everyday capabilities are included with the Microsoft 365 Copilot licence with no opt-in step, and that general availability began rolling out on September 30, 2026. The Learn page still labels the experience public preview.

The roadmap item is **In development**, release phase General Availability, on the web, targeted for **January CY2027**. Microsoft lists the same feature for GCC High under roadmap item 583087, targeted for February CY2027. No Message center post has been supplied for this item.

## Why it matters

If GCC follows the worldwide design, users with a Microsoft 365 Copilot licence get an assistant on SharePoint sites that can create and reorganise sites, pages, lists and libraries, without an administrator switching it on. The preview-era tenant cmdlets (`Set-SPOTenant -KnowledgeAgentScope`) that worldwide tenants used to stage the rollout were retired at general availability, with existing settings honoured only until November 1, 2026. What remains documented is per site: Restricted Content Discovery, which an administrator sets, and Site AI settings, which site owners set.

The spend side needs a decision too. Advanced work (large-scale processing, whole sites and solutions, real-time Autofill, image generation, site analytics) consumes Copilot Credits once a spending policy covers it, and an existing policy can pick up new services automatically. A GCC tenant that already funds Copilot Credits for another workload should check its policies before January.

## Risk assessment

**Data exposure**
- Copilot in SharePoint works from SharePoint content, so overshared sites become easier to summarise and reuse. Restricted Content Discovery removes the Copilot button and AI actions from a site and limits its content in organisation-wide search and Copilot responses; it does not change permissions, and users keep direct access to content they can already open.
- Microsoft documents that the setting can take more than a week to take effect on sites with more than 500,000 items, so apply it well before the January CY2027 target.

**Security & identity**
- The roadmap item describes no change to sign-in or identity. The worldwide experience requires a Microsoft 365 Copilot licence; the GCC requirement is not yet published.

**Autonomy & actions**
- For worldwide tenants, Microsoft's October 2026 update says Copilot in SharePoint can send email (showing the message before it sends) and use plugins that read and write in other systems, with human approval on bulk actions. Whether these arrive in GCC with this item is not stated on the roadmap.
- Advanced work asks the user to approve credit use before continuing; without a funded spending policy, Copilot stops and explains what it cannot complete.

**Change & support**
- Site owners get a **Site AI** panel and can hide the Copilot button for site visitors only; expect questions from owners who want it hidden for members too.
- The worldwide page notes daily service protection limits can make Copilot features in SharePoint temporarily unavailable, which will reach the help desk as outages.

## Cost and licensing

**Licence.** Learn's [Copilot in SharePoint page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) requires an active Microsoft 365 Copilot licence and describes a hybrid model: everyday capabilities (asking questions, creating pages, lists, libraries and Office files, simple workflows, Autofill) are included with that licence; advanced work requires usage-based billing and consumes Copilot Credits.

**Meter.** Advanced work is billed in [Copilot Credits](/concepts/copilot-credits/). Learn says consumption varies with the type and complexity of the task and the volume of content, and points to the Copilot Credits Guide for examples. It needs a [spending policy](/concepts/spending-policies/) in the Microsoft 365 admin center with **Advanced work in SharePoint** selected (third and fourth rows of the table below).

**Limits.** A spending policy's monthly limit stops usage-based features for a user until the next month once reached; Learn says Copilot warns users when 20% remains, and users can request more credits from that prompt.

**Indirect costs.** Restricted Content Discovery needs SharePoint Advanced Management as well as Copilot licensing. Expect admin time to review sites and policies.

**Not yet published.** GCC licensing and pricing, and whether advanced work in SharePoint and its Copilot Credits billing are available in GCC with this item.

## Scope

- **Users:** for worldwide tenants, users with a Microsoft 365 Copilot licence.
- **Cloud:** this roadmap item lists GCC. GCC High is roadmap item 583087 (February CY2027). Learn's page currently says GCC, GCC High and DoD do not support Copilot in SharePoint.
- **Platform:** web.
- **Roles:** site owners manage Site AI settings; by default only SharePoint administrators manage Restricted Content Discovery, and they can delegate it to site administrators. Creating a spending policy through Microsoft Graph needs the Billing Administrator or Global Administrator role for delegated calls.
- **Languages:** Learn supports only languages on both the SharePoint and Microsoft Copilot supported-language lists.

## Governance guidance

### Before rollout
- Identify GCC sites with permissions under review and turn on **Restrict content from Microsoft Copilot** for them in the SharePoint admin center, allowing over a week on very large sites.
- Open each spending policy under **Copilot > Cost management** and check whether **Advanced work in SharePoint** is selected.
- Set monthly and per-user limits on any policy that will fund advanced work in SharePoint.
- Brief site owners on **Settings > Site AI**, including that hiding the Copilot button applies to site visitors only.

### At rollout
- Watch Message center for a post on this item and compare its default and dates with the January CY2027 target.
- Confirm on a test site that Copilot in SharePoint and AI actions do not appear where Restricted Content Discovery is on.

### After rollout
- Compare Copilot Credit consumption for advanced work in SharePoint with each spending policy's monthly and per-user limits.
- Remove Restricted Content Discovery from sites once their permissions review is finished, since Microsoft describes it as a temporary control.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a site, and its content's discovery by Microsoft Copilot</strong><br><small>Site</small><br><small class="controls__note">Needs a Copilot licence and SharePoint Advanced Management. SharePoint administrators by default; can be delegated to site administrators. Affects discoverability, not permissions.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which agent opens from the site header, and whether site visitors see the Copilot button</strong><br><small>Site</small><br><small class="controls__note">Site owner setting. Hiding the Copilot button applies to site visitors only. Also enables advanced document processing for the site.</small></td><td data-label="Admin UI"><strong>SharePoint site (site owner)</strong><br>Settings › Site AI <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a spending policy funds advanced work in SharePoint with Copilot Credits</strong><br><small>Group</small><br><small class="controls__note">Beta. The request body sets serviceId and state; Learn gives cowork and workIQ as example serviceId values and no value for advanced work in SharePoint (December 2026).</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly policy limit and per-user limit for Copilot Credits</strong><br><small>Group</small><br><small class="controls__note">Beta. The request body sets periodLimit and perUserLimit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for Copilot in SharePoint after the preview cmdlets retired</strong><br><small>Tenant</small><br><small class="controls__note">The preview Set-SPOTenant KnowledgeAgentScope settings were honoured until November 1, 2026; Learn now points to Site AI settings and Restricted Content Discovery.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn documents Site AI settings and Restricted Content Discovery as the way to manage availability after November 1, 2026, when the preview `Set-SPOTenant` KnowledgeAgent settings stopped being honoured. Restricted Content Discovery applies regardless of other availability settings. Site AI settings are a site-owner choice, and Microsoft Learn documents no PowerShell parameter for them at the time of writing (December 2026). The spending-policy APIs are Microsoft Graph beta, which Microsoft says is not supported for production use. Restricted Content Discovery needs a Copilot licence and SharePoint Advanced Management; whether it is available in GCC for this item should be confirmed.

## Open questions

- Is this roadmap item the GCC release of Copilot in SharePoint as documented for worldwide tenants, and will the Learn page's GCC note be updated? Watch the [Copilot in SharePoint page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started).
- Will GCC users get it with no opt-in step, as worldwide users do, or will GCC administrators have a tenant-level switch? Watch Message center.
- Will advanced work and its Copilot Credits billing be available in GCC at launch, and through which spending-policy service?
- Which worldwide capabilities, such as sending email and plugins to other systems, are in scope for GCC?
- What `serviceId` does the Microsoft Graph spending-policy API use for advanced work in SharePoint?

<!-- rationale
risk: Medium. Learn documents Copilot in SharePoint as needing no opt-in step for licensed users, and after the preview cmdlets retired its documented availability controls are per site (Site AI settings and Restricted Content Discovery), not a tenant switch.
cost: Low. Site and policy review takes admin time. GCC licensing and whether advanced work uses Copilot Credits with this item are not yet published; worldwide billing is background, not a confirmed GCC charge.
impact: Medium. The planned experience spans GCC site, page, list and library work; assess the support needs of site and content owners. The GCC user entitlement is not yet published.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Cloud / record: Roadmap item 583087 describes the same AI in SharePoint feature. | Found: "id": 583087, "title": "Microsoft Copilot (Microsoft 365): AI in SharePoint" | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=583087 to sources for the GCC High feature and its February CY2027 target; its separate roadmap record was read in this check.
- [supported, minor] controls[2].ui; Governance controls table; Cost and licensing: Meter / admin-path: The SharePoint guide gives Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint. | Found: go to Copilot > Cost management. ... Select Add spending policy ... Under Access scope ... Under Agents and services, select Advanced work in SharePoint. | Fix: Retain the SharePoint-specific route. Add: 'Microsoft's general spending-policy guide instead shows Copilot > Cost Management > Configuration > + Add spending policy, then choosing Identity as the scope before selecting agents and services.' Cite https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[3].ui; Governance controls table / admin-path: The SharePoint spending-policy route continues from Advanced work in SharePoint to Limits and alerts. | Found: Under Agents and services, select Advanced work in SharePoint. ... Set Limits and alerts for the policy, choose a Billing method, then review and add the policy. | Fix: Retain the SharePoint-specific route. Extend the navigation note for the preceding row with: 'The general guide uses Configuration > + Add spending policy and an Identity scope choice before agents, services and limits.' Cite https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] Governance guidance: Before rollout; Governance controls: final sentence / applicability: Restricted Content Discovery is an existing control administrators can prepare in GCC, although the briefing asks readers to confirm availability for this item. | Found: | Feature | Microsoft Copilot (WW) | Microsoft Copilot (GCC) | Microsoft Copilot (GCC-H) | Microsoft Copilot (DoD) | ... Restricted content discovery (RCD) ... | Yes | Yes | Yes | Yes | | Fix: Cite https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-features-copilot-license for the GCC preparation advice. Replace 'whether it is available in GCC for this item should be confirmed' with 'Microsoft lists Restricted Content Discovery as available in GCC'. | Source: https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-features-copilot-license
-->
