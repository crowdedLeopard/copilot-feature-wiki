---
title: "SharePoint: create and edit pages by prompting an AI chat pane"
slug: "sharepoint-plan-and-create-pages-with-ai"
roadmapId: 558441
topic: "modern-work"
products: ["SharePoint"]
summary: "Page authors with a Microsoft 365 Copilot licence can add web parts, grounding documents and text to SharePoint pages from a chat pane. It is launched with no opt-in step; admins should check site restrictions and spending policies."
status: "launched"
releasePhase: ["General Availability","Preview","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: "March CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Creating and editing pages is an everyday Copilot in SharePoint capability included with the Microsoft 365 Copilot licence. Page work at scale and image generation in pages are advanced work billed in Copilot Credits through a spending policy."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["sharepoint","copilot-in-sharepoint","m365-copilot","copilot-credits","spending-policies","usage-based-billing","restricted-content-discovery","sharepoint-advanced-management","auditing","licensing"]
sources:
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 558441"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558441"
    kind: "roadmap"
  - title: "Which users hold the Microsoft 365 Copilot licence that AI page authoring needs (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence that AI page authoring needs (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Monthly credit limits on a spending policy that covers advanced work in SharePoint (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Audit records of Copilot interactions in SharePoint (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Audit records of Copilot interactions in SharePoint (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries"
    kind: "learn"
videos: []
related: ["sharepoint-page-agent","m365-copilot-copilot-in-sharepoint","restricted-content-discovery","spending-policies","sharepoint-create-charts-on-pages-with-ai"]
controls:
  - governs: "Whether Create pages with AI and other AI entry points appear on a site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Needs a Copilot licence and SharePoint Advanced Management. Affects discoverability and AI entry points, not permissions. SharePoint administrators by default."
  - governs: "Tenant-wide switch for AI page creation separate from the rest of Copilot in SharePoint"
    scope: "tenant"
    ui: null
    api: null
    note: "Preview-era KnowledgeAgentScope settings were honoured until November 1, 2026."
  - governs: "Which users hold the Microsoft 365 Copilot licence that AI page authoring needs"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License or User Administrator."
  - governs: "Monthly credit limits on a spending policy that covers advanced work in SharePoint"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Access scope > Agents and services > Advanced work in SharePoint > Limits and alerts"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Covers at-scale page work and image generation, not everyday page editing. The request body sets periodLimit and perUserLimit. Usage-based features pause at the limit."
  - governs: "Audit records of Copilot interactions in SharePoint"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "graph"
      call: "POST /v1.0/security/auditLog/queries"
      docs: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries"
    note: "Copilot interaction records with AppHost SharePoint cover drafting content for a SharePoint page."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:13:49"
changes:
  - date: "2026-12-05"
    note: "New briefing: AI page authoring in SharePoint, its licence and Copilot Credits split, and the site and spending controls that govern it."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 65 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 63
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "e8521400213f4571adca3dffd9f8ec0c"
---

## What's changing

Page authors in SharePoint can create new pages and edit existing ones by typing prompts into an AI chat pane. The roadmap item states that, with prompts alone, authors can add web parts, add grounding documents (files the AI draws on) and refine the visuals and text of the page.

Microsoft Learn has no page dedicated to this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Learn does place page work inside Copilot in SharePoint. [Get started with Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) lists "Create and edit pages, libraries, or lists" among the capabilities included with the Microsoft 365 Copilot licence, and lists creating and editing pages at scale, and generating or editing images in pages, among the advanced work that uses Copilot Credits. The [Restricted Content Discovery](https://learn.microsoft.com/sharepoint/restricted-content-discovery) page names **Create pages with AI** as one of the AI entry points it removes from a site.

The get-started page says users need an active Microsoft 365 Copilot licence and that no opt-in step is required for everyday capabilities. It also says the PowerShell settings used during preview to opt tenants and sites in or out remained in effect until November 1, 2026, and that after that date availability is managed with Site AI settings and Restricted Content Discovery.

The roadmap record lists the item as Launched, with a preview date of March CY2026 and a target of August CY2026, for Worldwide (Standard Multi-Tenant) on the web, in General Availability, Preview and Targeted Release. Learn gives a different date for Copilot in SharePoint as a whole: general availability begins rolling out on September 30, 2026.

## Why it matters

Page authors with a Microsoft 365 Copilot licence can have Copilot rewrite pages, add web parts and draw on grounding documents without an administrator switching anything on. Tenants that kept Copilot in SharePoint off with the preview-era `KnowledgeAgentScope` setting should not assume it still does: Microsoft's page says those settings were honoured until November 1, 2026.

The exposure is in what ends up on a published page. Text Copilot drafts from a grounding document becomes page content, so the page's readers see it whether or not they can open the source file. Spend is the smaller concern: everyday page editing is included in the licence, and Copilot Credits are spent where a spending policy covers advanced work in SharePoint and the user confirms.

## Risk assessment

**Data exposure**
- The roadmap says authors can add grounding documents to a page. Text drafted from them is published to everyone who can read the page, which may be a wider audience than the document's. Restricted Content Discovery removes **Create pages with AI** from a site, but it does not change permissions.

**Security & identity**
- Restricted Content Discovery hides the AI entry points without changing access: users who already have access to content keep it, so it stops AI-assisted authoring on a site, not manual editing.

**Autonomy & actions**
- The roadmap describes Copilot changing page content and adding web parts in response to the author's prompts. For advanced work, users with credits are asked to confirm before Copilot spends Copilot Credits.

**Change & support**
- Site owners can hide the Copilot button on site pages for site visitors only, from **Settings > Site AI**; expect questions from owners who want more than that.
- Daily service protection limits may still apply; when a user reaches one, Copilot features in SharePoint are temporarily unavailable until the limit resets.
- Copilot in SharePoint supports only languages on both the SharePoint and Microsoft Copilot supported language lists.

## Cost and licensing

**Licence.** Users must have an active Microsoft 365 Copilot licence. The [get-started page](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) lists "Create and edit pages, libraries, or lists" as included with that licence at no extra cost.

**Meter.** Advanced work uses Copilot Credits through usage-based billing. For pages, the same page lists creating and editing pages at scale, and generating new images in pages and editing existing ones. Microsoft says credit consumption varies with the type and complexity of the task and the nature and volume of the content, and points to the Copilot Credits Guide for examples. Users with credits are asked to confirm before advanced work spends them.

**Limits.** Advanced work needs a spending policy in the Microsoft 365 admin center with **Advanced work in SharePoint** selected under **Agents and services**, plus available Copilot Credits (see the spending policy row). When 20% of the monthly credit limit remains, Copilot warns the user that usage-based features pause until the next month once the limit is reached, and users can request more credits from that prompt.

**Indirect costs.** Existing cost management policies might automatically include newly available services if **Allow new agents and services as they become available** is turned on. Restricted Content Discovery needs a Copilot licence and SharePoint Advanced Management.

## Scope

- **Users:** holders of a Microsoft 365 Copilot licence, in the languages Copilot in SharePoint supports.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The get-started page says GCC, GCC High, DoD, Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Platform:** web.
- **Roles:** by default only SharePoint administrators manage Restricted Content Discovery; licence assignment needs at least a License or User Administrator. Site owners manage Site AI settings.
- **Rollout:** the record lists General Availability, Preview and Targeted Release.

## Governance guidance

### Before rollout
- Apply Restricted Content Discovery to sites whose content should not be drafted into pages while permissions are reviewed (SharePoint admin center > Sites > Active sites > site > Settings).
- Check each spending policy under Copilot > Cost management for **Allow new agents and services as they become available** and for **Advanced work in SharePoint**, so at-scale page work does not start spending credits unplanned.
- Confirm which users hold a Microsoft 365 Copilot licence (Billing > Licenses), since that decides who gets AI page authoring.
- Retire runbooks that rely on `Set-SPOTenant -KnowledgeAgentScope`, which the page says was honoured until November 1, 2026.

### At rollout
- Tell page authors that text drafted from a grounding document is visible to everyone who can read the page.
- Tell site owners that **Settings > Site AI** hides the Copilot button on site pages for site visitors only.
- Set **Limits and alerts** on the spending policy that covers Advanced work in SharePoint, with a per-user limit for content creators who publish at volume.

### After rollout
- Search the audit log (Microsoft Purview portal > Audit > Search) for Copilot interaction records from SharePoint, and use **AccessedResources** to see which files Copilot read, created or modified.
- Revisit spending policy limits when authors report that usage-based features have paused until the next month.
- Remove Restricted Content Discovery from sites once their reviews finish; Microsoft describes it as a temporary governance control.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Create pages with AI and other AI entry points appear on a site</strong><br><small>Site</small><br><small class="controls__note">Needs a Copilot licence and SharePoint Advanced Management. Affects discoverability and AI entry points, not permissions. SharePoint administrators by default.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for AI page creation separate from the rest of Copilot in SharePoint</strong><br><small>Tenant</small><br><small class="controls__note">Preview-era KnowledgeAgentScope settings were honoured until November 1, 2026.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that AI page authoring needs</strong><br><small>User</small><br><small class="controls__note">At least License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly credit limits on a spending policy that covers advanced work in SharePoint</strong><br><small>Tenant</small><br><small class="controls__note">Covers at-scale page work and image generation, not everyday page editing. The request body sets periodLimit and perUserLimit. Usage-based features pause at the limit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Access scope › Agents and services › Advanced work in SharePoint › Limits and alerts <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit records of Copilot interactions in SharePoint</strong><br><small>Tenant</small><br><small class="controls__note">Copilot interaction records with AppHost SharePoint cover drafting content for a SharePoint page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/auditLog/queries</code> <a href="https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Availability is managed per site, not with a feature switch: after November 1, 2026 the get-started page directs admins to Site AI settings and Restricted Content Discovery. Microsoft Learn documents no tenant-wide switch for AI page creation separate from the rest of Copilot in SharePoint at the time of writing (December 2026).
- Restricted Content Discovery removes the Copilot button, AI actions menus and **Create pages with AI** from a site, without changing permissions. Updates take time to propagate; for sites with more than 500,000 items an update could take more than a week. Site administrators can manage it for their own sites once a SharePoint administrator runs `Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true`, and must give a justification for each change.
- Site AI settings (**Settings > Site AI**) let site owners choose the agent on the global header, hide the Copilot button on site pages for site visitors only, and enable advanced document processing.
- The spending policy governs advanced work; everyday page editing is included in the licence. The Graph update call is a `/beta` API, and its request body sets `periodLimit` and `perUserLimit`.
- See [Restricted Content Discovery](/concepts/restricted-content-discovery/) and [Spending policies](/concepts/spending-policies/).

## Open questions

- Which files can an author add as grounding documents: only files they can open, files from other sites, or uploaded files? Watch the get-started page.
- At what point does page work count as working at scale, so that Copilot asks a user with credits to spend Copilot Credits?
- Does hiding the Copilot button for site visitors in Site AI settings change what site members see in the page chat pane?
- Which web parts can the chat pane add, and are custom SharePoint Framework web parts included?
- Do page versions record which edits Copilot made, so editors can roll back an AI change?

<!-- rationale
risk: Medium. Copilot can draft page text from grounding documents, and anyone who can read the published page reads it; Restricted Content Discovery and licence assignment cover most of the exposure.
cost: Variable. Everyday page editing is included with the Microsoft 365 Copilot licence, but page work at scale and image generation in pages use Copilot Credits under a spending policy.
impact: Medium. Page authors and site owners with a Microsoft 365 Copilot licence notice it first, and page readers see what it produces.
-->

<!-- verifier-findings (2026-12-05, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure; Governance guidance: At rollout; rationale: risk / behaviour: Text drafted from grounding documents becomes published page content visible to every page reader regardless of their access to the source file. | Found: Searched: SharePoint Copilot pages grounding documents generated text published source permissions readers; "SharePoint" "page" "grounding" "publish". Read get-started, RCD, and permission results; explicit source-permission rules concern KB/Loop, not this feature. | Fix: Replace the asserted source-permission mechanism in Why it matters and Risk assessment with 'Review grounding-document sensitivity and the intended page audience before publishing AI-drafted content.' Replace the At rollout instruction with 'Ask page authors to review grounding-document sensitivity and the intended page audience before publishing.' In the risk rationale replace the same premise with 'Copilot can refine page text and accept grounding documents, so reviewing content before publication is important.' These are editorial risk-management advice, not an unverified claim about permission inheritance or automatic publication.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; What's changing; Cost and licensing / licensing: Copilot in SharePoint has a mixed model combining included everyday work with credit-consuming advanced work. | Found: Copilot in SharePoint is currently in public preview. [...] Copilot in SharePoint uses a hybrid business model. Everyday individual productivity is included with the Microsoft 365 Copilot license. Advanced work requires usage-based billing and consumes Copilot Credits. | Fix: Add to What's changing: 'The get-started page still labels Copilot in SharePoint as public preview, while describing its general-availability licensing and availability changes; the roadmap lists this page-authoring item as Launched.' Keep the published licensing split rather than presenting the surrounding documentation as unqualified final documentation. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] controls[0].ui; Governance guidance: Before rollout / admin-path: Restricted Content Discovery is at SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot. | Found: In the SharePoint admin center, expand Sites and select Active sites. [...] Select the site you want to configure. [...] Open the Settings tab, and then turn Restrict content from Microsoft Copilot on. | Fix: Keep the path supported by the cited setting page. Add to its note: 'Microsoft's readiness guidance instead labels this setting Restrict content discovery > On.' Cite https://learn.microsoft.com/microsoft-365/copilot/get-ready-copilot-sharepoint-advanced-management, whose Step 3 gives that alternate label. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The governance checklist names the Site AI visitor-button control, but that control has no corresponding controls-table row. | Found: Tell site owners that Settings > Site AI hides the Copilot button on site pages for site visitors only. [...] Controls: Whether Create pages with AI and other AI entry points appear on a site; Tenant-wide switch for AI page creation [...] No Site AI row is present. | Fix: Remove the At rollout checklist bullet that tells site owners to use Settings > Site AI. Keep the documented Site AI explanation in the notes; do not add a control row as part of this correction.
-->
