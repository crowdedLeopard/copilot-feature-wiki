---
title: "SharePoint: AI in SharePoint (Copilot in SharePoint) for GCC High tenants"
slug: "m365-copilot-ai-in-sharepoint"
roadmapId: 583087
topic: "m365-copilot"
products: ["SharePoint","SharePoint Syntex","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans AI in SharePoint for GCC High, targeted February CY2027: Copilot-licensed users build sites, pages, lists and libraries from natural language. Admins should set site-level controls before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Microsoft Learn says everyday Copilot in SharePoint capabilities are included with the Microsoft 365 Copilot licence and advanced work consumes Copilot Credits through usage-based billing. Licensing specific to GCC High is not yet published."
audiences: ["m365-admin","service-owner","security","finops"]
tags: ["sharepoint","copilot-in-sharepoint","m365-copilot","restricted-content-discovery","sharepoint-advanced-management","copilot-credits","spending-policies","usage-based-billing","oversharing","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 583087"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583087"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Create sites with AI"
    url: "https://learn.microsoft.com/sharepoint/create-sites-with-ai"
    kind: "learn"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Understand Microsoft U.S. government cloud environments for Microsoft 365 and Microsoft Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/gov-overview"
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
  - title: "Manage site creation in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/manage-site-creation"
    kind: "learn"
  - title: "Whether users can create SharePoint sites, which Create sites with AI requires (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Who may use advanced work in SharePoint, and its Copilot Credit limits (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-create"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","restricted-content-discovery","m365-copilot-sharepoint-site-builder","copilot-credits","spending-policies"]
controls:
  - governs: "Tenant-wide on or off switch for Copilot in SharePoint"
    scope: "tenant"
    ui: null
    api: null
    note: "The preview Set-SPOTenant KnowledgeAgentScope parameters are retiring; the Learn page says settings were honoured until November 1, 2026, then availability is managed per site."
  - governs: "Whether Copilot in SharePoint and AI actions appear on a site, and whether its content is discoverable by Copilot"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Needs a Copilot licence and SharePoint Advanced Management; listed for Microsoft Copilot (GCC-H). Affects discoverability, not permissions."
  - governs: "Which agent opens from the global header, and whether site visitors see the Copilot button"
    scope: "site"
    ui:
      surface: "SharePoint site (site owner)"
      path: "Settings > Site AI"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api: null
    note: "Site-owner panel. Owners can also enable advanced document processing for the site."
  - governs: "Whether users can create SharePoint sites, which Create sites with AI requires"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Site creation > Control site creation from tools"
      docs: "https://learn.microsoft.com/sharepoint/manage-site-creation"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -SelfServiceSiteCreationDisabled $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "SharePoint Administrator or above. Does not stop users creating teams or Microsoft 365 groups, each of which comes with a team site."
  - governs: "Who may use advanced work in SharePoint, and its Copilot Credit limits"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management > Add spending policy > Agents and services > Advanced work in SharePoint"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-create"
    note: "Request body sets serviceSettings, periodLimit and perUserLimit; the reference does not show the serviceId for SharePoint. Availability in GCC High not yet published."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:03:07"
changes:
  - date: "2026-12-11"
    note: "New briefing: AI in SharePoint (Copilot in SharePoint) planned for GCC High, targeted February CY2027, with the site-level controls Microsoft documents today."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 99 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 99
  confirmed: 97
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "92efbc21f44ad4d170bfdaf1700cdf8f"
---

## What's changing

Microsoft plans to bring AI in SharePoint to GCC High tenants. The roadmap item describes a multi-turn experience in which users describe what they want in natural language and move to working solutions, covering site, page, list and library creation, configuration and consumption.

The roadmap item links to no documentation. The matching Microsoft Learn documentation is for Copilot in SharePoint, which "brings agentic capabilities into SharePoint so teams can ask questions, run workflows, and create sites, pages, interactive reports, and Office files from their SharePoint content by using natural language". This briefing reads the item against those pages; Microsoft has not said which Copilot in SharePoint capabilities the GCC High release includes. Worldwide, the [Create sites with AI](https://learn.microsoft.com/sharepoint/create-sites-with-ai) page (still marked preview) describes Copilot proposing a plan of pages, lists and libraries, creating nothing until the user selects **Confirm**, then building the site with sample data in up to 15 minutes.

The roadmap item is **In development**, release phase General Availability, on the web, for GCC High, with a target of **February CY2027**. Microsoft lists the same feature under roadmap item 583086 for GCC, targeted January CY2027. Two Learn pages say Copilot in SharePoint is not yet in GCC High: the Microsoft Copilot service description marks it "Not currently available" for GCCH, and the get-started page says GCC High doesn't currently support it.

## Why it matters

GCC High is the cloud Microsoft describes for organisations that handle Controlled Unclassified Information (CUI), so a tool that reads SharePoint content and builds sites from it will need a decision about which sites it may touch. Microsoft says Copilot in government clouds keeps prompts, responses and generated content in the government cloud and inherits the environment's security and compliance controls; it does not change who can see what.

Microsoft has not stated what happens on arrival in GCC High. Worldwide, the Learn page says Copilot-licensed users need no opt-in step for everyday capabilities, and that availability is managed through Site AI settings and Restricted Content Discovery once the preview PowerShell controls retire. Plan on site-level controls being the levers, and put them on sensitive sites before February CY2027.

## Risk assessment

**Data exposure**

- Copilot in SharePoint works from SharePoint content the user can open. Restricted Content Discovery removes the Copilot button, AI actions menus and **Create pages with AI** from a site, and the get-started page says Copilot in SharePoint and AI actions don't appear on such a site. It does not change permissions: people with access keep it.
- Restricted Content Discovery takes time to propagate; for sites with more than 500,000 items an update could take more than a week. Apply it well before the target date.

**Security & identity**

- Create sites with AI requires users to be allowed to create SharePoint sites; if they are not, SharePoint administrators can create sites with AI on their behalf. The tenant's site creation setting therefore decides who can build sites this way.
- Site owners hold part of the decision: in Site AI settings they can hide the Copilot button from site visitors and choose which agent opens from the global header.

**Autonomy & actions**

- Worldwide, after the user confirms the plan, Copilot creates the site, configures navigation and settings, and creates lists, libraries and pages with sample content and sample documents. Expect sites carrying placeholder content unless owners tidy them.
- Worldwide advanced work includes creating entire sites and solutions and editing files, pages, libraries and lists at scale; Copilot asks users with credits to approve credit use first.

**Change & support**

- The Create sites with AI page still lists preview prerequisites (a tenant opt-in through PowerShell) that the get-started page says are retiring. Expect documentation to change before the GCC High release.
- Copilot in SharePoint supports only languages on both the SharePoint Online and Microsoft Copilot supported-language lists.

## Cost and licensing

**Licence.** The get-started page says users must have an active Microsoft 365 Copilot licence, and that everyday Copilot in SharePoint capabilities are included with it at no extra cost.

**Meter.** Worldwide, advanced work requires usage-based billing and consumes Copilot Credits; users need a spending policy in the Microsoft 365 admin center and available credits. The page says consumption varies with the type and complexity of the task and the volume of content, and gives no per-task rate. See [Copilot Credits](/concepts/copilot-credits/).

**Spend controls.** A spending policy selects **Advanced work in SharePoint** and sets **Limits and alerts** (controls table). When a user's monthly limit is reached, the Learn page says usage-based features pause until the next month. Microsoft says the **Auto-apply new services** setting is enabled by default, so existing policies can pick up new services; see [spending policies](/concepts/spending-policies/).

**GCC High.** Whether advanced work, and usage-based billing for it, will be offered in GCC High is not yet published. Restricted Content Discovery needs a Copilot licence and SharePoint Advanced Management; Microsoft lists it among the SharePoint Advanced Management features included in Microsoft Copilot (GCC-H) licences.

**Indirect cost.** Admin time to apply site controls and brief site owners, and owner time to clean up sample content.

## Scope

**Users.** Microsoft 365 Copilot licence holders, according to the get-started page.

**Clouds and platform.** The roadmap item lists GCC High and the web. GCC is covered by roadmap item 583086.

**Rollout.** Target February CY2027, status In development.

**Roles.** SharePoint Administrator or above manages site creation settings. Only SharePoint administrators manage Restricted Content Discovery by default, unless delegation to site administrators is turned on. Site owners use Site AI settings. Creating a spending policy through Microsoft Graph with delegated access needs the Billing Administrator or Global Administrator role.

**Prerequisite.** Users must be allowed to create SharePoint sites to create sites with AI.

## Governance guidance

### Before rollout

- Turn on **Restrict content from Microsoft Copilot** for sites holding CUI or under permissions review, in SharePoint admin center > Sites > Active sites, allowing over a week for very large sites.
- Decide who should create sites with AI, and check **Control site creation from tools** in SharePoint admin center > Settings > Site creation.
- Brief site owners on Settings > Site AI, where they can hide the Copilot button from visitors.
- Review spending policies in Microsoft 365 admin center > Copilot > Cost management for automatic inclusion of new services, if usage-based billing is in use in the tenant.

### At rollout

- Test with a Copilot-licensed pilot user whether the Copilot button and site creation from prompts appear, and that restricted sites show neither.
- Create a spending policy that selects **Advanced work in SharePoint** for a named security group only if Microsoft offers advanced work in GCC High.
- Tell content managers that Copilot asks for approval before spending credits.

### After rollout

- Run `Start-SPORestrictedContentDiscoverabilityReport` to list restricted sites and confirm the list still matches the sites under review.
- Review new sites built with AI for leftover sample documents and list items.
- Remove Restricted Content Discovery from sites once their permissions review is complete.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide on or off switch for Copilot in SharePoint</strong><br><small>Tenant</small><br><small class="controls__note">The preview Set-SPOTenant KnowledgeAgentScope parameters are retiring; the Learn page says settings were honoured until November 1, 2026, then availability is managed per site.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a site, and whether its content is discoverable by Copilot</strong><br><small>Site</small><br><small class="controls__note">Needs a Copilot licence and SharePoint Advanced Management; listed for Microsoft Copilot (GCC-H). Affects discoverability, not permissions.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which agent opens from the global header, and whether site visitors see the Copilot button</strong><br><small>Site</small><br><small class="controls__note">Site-owner panel. Owners can also enable advanced document processing for the site.</small></td><td data-label="Admin UI"><strong>SharePoint site (site owner)</strong><br>Settings › Site AI <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can create SharePoint sites, which Create sites with AI requires</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or above. Does not stop users creating teams or Microsoft 365 groups, each of which comes with a team site.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Site creation › Control site creation from tools <a href="https://learn.microsoft.com/sharepoint/manage-site-creation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -SelfServiceSiteCreationDisabled $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who may use advanced work in SharePoint, and its Copilot Credit limits</strong><br><small>User</small><br><small class="controls__note">Request body sets serviceSettings, periodLimit and perUserLimit; the reference does not show the serviceId for SharePoint. Availability in GCC High not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management › Add spending policy › Agents and services › Advanced work in SharePoint <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide on or off setting for Copilot in SharePoint after the preview PowerShell controls retire (December 2026); the get-started page names Site AI settings and Restricted Content Discovery as the way to manage availability. Site AI settings are a site-owner panel, so a central administrator cannot assume they have been set.

Restricted Content Discovery is a SharePoint administrator control by default. `Set-SPOTenant -DelegateRestrictedContentDiscoverabilityManagement $true` lets site administrators manage it for their own sites, and they must then give a justification for each change. Enabling, disabling and justifications are recorded in Microsoft Purview audit.

The spending-policy rows govern credit spend for advanced work only; they are not an availability switch for everyday capabilities. The Graph API is beta, and Microsoft says beta use in production applications is not supported.

## Open questions

- Which Copilot in SharePoint capabilities will the GCC High release include: everyday capabilities only, or also advanced work billed in Copilot Credits? Watch the roadmap item and Message center.
- Will Copilot in SharePoint reach Copilot-licensed users in GCC High with no admin action, as the worldwide Learn page describes, or need an admin to enable it?
- Will spending policies and usage-based billing for **Advanced work in SharePoint** be available in GCC High tenants?
- When will the Microsoft Copilot service description's Feature availability table change from "Not currently available" for GCCH?
- Will Microsoft publish PowerShell or an API for Site AI settings, so administrators can set them across many sites?

<!-- rationale
risk: Medium. Users can create sites, pages, lists and libraries from prompts over SharePoint content; Restricted Content Discovery and Site AI settings cover it site by site, but Microsoft Learn documents no tenant-wide switch.
cost: Variable. Everyday use is included with the Microsoft 365 Copilot licence; advanced work is billed in Copilot Credits. Whether advanced work is offered in GCC High is not yet published.
impact: Medium. Copilot-licensed SharePoint users in GCC High tenants notice it, and site owners and content managers are the people most likely to use it.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: paragraph after table / date: The paragraph after the controls table dates retirement of the preview PowerShell controls to December 2026. | Found: Existing PowerShell settings remain in effect until **November 1, 2026**. - After November 1, 2026, manage availability by using Site AI settings and Restricted Content Discovery. | Fix: Replace the first sentence after the table with: 'Microsoft Learn documents no replacement tenant-wide on or off setting for Copilot in SharePoint after November 1, 2026, when existing preview PowerShell settings ceased to be honored; the get-started page names Site AI settings and Restricted Content Discovery as the way to manage availability.' | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: matching Learn documentation / behaviour: Copilot in SharePoint supports natural-language questions about SharePoint content. | Found: teams can ask questions ... from their SharePoint content by using natural language. ... Copilot in SharePoint is currently in public preview. General availability begins rolling out on September 30, 2026. | Fix: After introducing the matching Learn documentation, add: 'The get-started page still labels Copilot in SharePoint as public preview and says general availability begins rolling out on September 30, 2026.' The current preview qualification names only Create sites with AI. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Copilot respects users' existing SharePoint permissions rather than granting broader content access. | Found: Copilot respects existing SharePoint and OneDrive permissions. If content is already overshared, Copilot can surface it to anyone who has access. | Fix: Add https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing to sources for the existing-permissions statement. | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing
- [supported, minor] controls[4].ui; Governance controls table; Cost and licensing: Spend controls / admin-path: The advanced-work spending-policy path is Microsoft 365 admin center > Copilot > Cost management > Add spending policy > Agents and services > Advanced work in SharePoint. | Found: Under **Access scope**, choose whether the policy applies to all users or to specific security groups. ... Under **Agents and services**, select **Advanced work in SharePoint**. ... Set **Limits and alerts** for the policy | Fix: Complete the path as 'Copilot > Cost management > Add spending policy > Access scope > all users or specific security groups > Agents and services > Advanced work in SharePoint > Limits and alerts'. The printed steps are correct but omit audience selection and stop before the limits control. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The reporting instruction in the governance checklist has a corresponding controls-table row. | Found: Checklist: 'Run `Start-SPORestrictedContentDiscoverabilityReport` to list restricted sites'. The five rows cover the tenant switch, site restriction, Site AI, site creation and advanced-work spending; none covers reporting. | Fix: Remove the After rollout bullet beginning 'Run `Start-SPORestrictedContentDiscoverabilityReport`' so the checklist agrees with the existing controls table. Do not add a control row.
-->
