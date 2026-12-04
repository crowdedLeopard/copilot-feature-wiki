---
title: "Microsoft 365 app: Copilot Notebooks open on an overview page of AI summaries and insights"
slug: "m365-app-overview-page-in-copilot-notebooks"
roadmapId: 512430
topic: "m365-copilot"
products: ["Microsoft 365","Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Notebooks on the web open on an overview page with Copilot-generated summaries and insights of the notebook. Launched; no separate switch is documented, so the Notebooks Cloud Policy setting is the control."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Copilot Notebooks, for which Microsoft's requirements page says users need the Microsoft Copilot or Copilot Chat licence; the Graph TCM resource documentation instead states that Copilot Notebooks also require a Microsoft 365 Copilot license. No licence, price or meter specific to the overview page is published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["copilot-notebooks","microsoft-copilot-app","copilot-chat","cloud-policy","sharepoint-embedded","m365-copilot"]
sources:
  - title: "Microsoft 365 Roadmap 512430"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=512430"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Grant access to Copilot Pages, Copilot Notebooks, and Loop containers"
    url: "https://learn.microsoft.com/microsoft-365/loop/grant-access"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Get started with the Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "Whether users can create and view Copilot Notebooks, and so reach the overview page (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmonitor-update?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-notebooks","cloud-policy","m365-copilot-recommended-notebooks-in-copilot-notebooks","onenote-suggested-artifact-creation-in-copilot-notebooks","m365-copilot-audio-overview-updates-in-copilot-notebooks"]
controls:
  - governs: "Whether users can create and view Copilot Notebooks, and so reach the overview page"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "PATCH /beta/admin/configurationManagement/configurationMonitors/{configurationMonitorId}"
      docs: "https://learn.microsoft.com/graph/api/configurationmonitor-update?view=graph-rest-beta"
    note: "Default Enabled. Graph (preview): body mode applyOnce queues the copilotpagesnotebooks baseline; an inactive monitor also needs status active. Tenant-level policies only; AI Administrator signs in."
  - governs: "Separate switch for the notebook overview page"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents only two Cloud Policy settings for Copilot Pages and Copilot Notebooks, neither specific to the overview."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-04-03T22:15:57"
changes:
  - date: "2026-12-04"
    note: "New briefing: launched overview landing page in Copilot Notebooks on the web, with the Notebooks Cloud Policy setting as the only documented control."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: Overview content is documented and stored in the SharePoint Embedded container; added the Graph TCM (beta) call for the Notebooks setting; disabling keeps existing notebooks; noted storage and licence discrepancies."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-04"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 68
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "8697bfb92d006169a5d86535012e707e"
---

## What's changing

Copilot Notebooks in the Microsoft 365 app (now the Microsoft Copilot app) open on an overview page. The roadmap item states that users will find Copilot-powered summaries and insights of the notebook as a landing page within their Copilot Notebook.

Microsoft Learn documents Overview content (Key Insights, Summary) in the Microsoft Copilot app and lists it as stored in a SharePoint Embedded container ([preservation guidance](https://learn.microsoft.com/microsoft-365/loop/grant-access#preserve-copilot-notebook-content)). Microsoft's release notes for 29 July 2026 describe a later redesign of the Overview experience in Copilot notebooks in OneNote (Windows, Mac and web): "crisper AI-generated summaries, key insights, and one-click artifacts", reached by opening a Copilot Notebook and navigating to the Overview Page. That redesign is a separate change on a different surface.

The roadmap item is **Launched**, with a preview date of November CY2025 and a target date of February CY2026, for the Web platform in the Worldwide (Standard Multi-Tenant) cloud. The record lists both General Availability and Preview release phases.

## Why it matters

The overview changes what people see first when they open a notebook: a Copilot-written summary. The roadmap describes it as the landing page users will find, and the Notebooks Cloud Policy setting makes Notebooks available when it is not configured, so in a tenant that has not restricted Notebooks the overview reaches every notebook user without admin action.

For the service owner this is mainly a support and expectations change. A summary of a notebook can be wrong or out of date, and users may treat it as the notebook's content. The data the overview draws on is the notebook's own content, which already sits in Copilot Notebooks storage, so the governance position for Notebooks (storage, retention, eDiscovery, the Information Barriers gap) is unchanged by this feature. Microsoft documents no setting that turns the overview off while keeping Notebooks.

## Risk assessment

**Data exposure**
- The overview summarises notebook content for the person viewing it. Microsoft's preservation guidance lists Overview content (Key Insights, Summary) as stored in the SharePoint Embedded container ([grant access page](https://learn.microsoft.com/microsoft-365/loop/grant-access#preserve-copilot-notebook-content)). Microsoft has not described what collaborators on a shared notebook see.
- Copilot Notebooks content is stored in a user-owned SharePoint Embedded container, and Microsoft states that Information Barriers are not supported for content stored in SharePoint Embedded containers. Tenants that rely on Information Barriers carry that gap for Notebooks already; Microsoft suggests that organisations requiring Information Barriers consider disabling Copilot Pages and Copilot Notebooks through the admin policies. The requirements and compliance pages describe SharePoint Embedded storage, but the [storage page](https://learn.microsoft.com/microsoft-365/loop/cpcn-storage) says current Pages and Notebooks use OneDrive for Business and only those created before November 2025 remain in SharePoint Embedded.

**Security & identity**
- No change documented. Conditional Access applies to Copilot Notebooks only at the level of the whole Microsoft Copilot app.

**Autonomy & actions**
- The roadmap describes summaries and insights only. No source describes the overview taking actions or creating content without the user.

**Change & support**
- Every notebook user lands on a new page. Expect questions about where notebook content went, and about summaries that misstate a reference.

## Cost and licensing

- **Licence:** the overview is part of Copilot Notebooks. The [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) says users need the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks; its summary table gives the Copilot Notebooks licence as "Microsoft Copilot license". The [Graph TCM resource documentation](https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type) instead states that Copilot Notebooks also require a Microsoft 365 Copilot license.
- **Meter:** Microsoft publishes no separate meter or charge for the overview page.
- **Indirect costs:** Copilot Notebooks storage counts toward the organisation's overall SharePoint quota, according to the [admin policies page](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration). The [storage page](https://learn.microsoft.com/microsoft-365/loop/cpcn-storage) differs: it places current notebooks against the user's OneDrive storage limit and applies the organisation's SharePoint quota to legacy notebooks created before November 2025. Microsoft's preservation guidance lists Overview content (Key Insights, Summary) as stored in the SharePoint Embedded container.
- **Not yet published:** any licence or limit specific to the overview page.

## Scope

- **Users:** people who use Copilot Notebooks, which require the Microsoft Copilot or Copilot Chat licence (the Graph TCM resource documentation states a Microsoft 365 Copilot license).
- **Platform:** Web, per the roadmap record.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Status:** Launched; preview date November CY2025, target date February CY2026.
- **Prerequisite:** the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** must not be Disabled for the user; when it is disabled, the Notebooks module is hidden in the Microsoft Copilot app.
- **Configuration roles:** Cloud Policy supports the Office Apps Administrator (recommended), Security Administrator and Global Administrator roles.

## Governance guidance

### Before rollout
- Check the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** in the Microsoft 365 Apps admin center to confirm which users can reach Notebooks, and so the overview.
- Decide, for groups covered by Information Barriers, whether Copilot Notebooks should stay enabled, given Microsoft states Information Barriers are not supported for SharePoint Embedded content.

### At rollout
- Tell Notebooks users that the notebook now opens on a Copilot-generated summary, and that the references and pages remain the source to check.
- Brief the service desk that Microsoft documents no setting to hide the overview on its own; the documented Notebooks setting hides the Notebooks module in the Microsoft Copilot app.

### After rollout
- Watch the Microsoft 365 Copilot release notes and Message center for changes to the Overview, such as the July 2026 redesign in OneNote.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks, and so reach the overview page</strong><br><small>User</small><br><small class="controls__note">Default Enabled. Graph (preview): body mode applyOnce queues the copilotpagesnotebooks baseline; an inactive monitor also needs status active. Tenant-level policies only; AI Administrator signs in.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/admin/configurationManagement/configurationMonitors/{configurationMonitorId}</code> <a href="https://learn.microsoft.com/graph/api/configurationmonitor-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the notebook overview page</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents only two Cloud Policy settings for Copilot Pages and Copilot Notebooks, neither specific to the overview.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- When the policy is disabled, users cannot create new notebooks and the Notebooks module is hidden in the Microsoft Copilot app. Existing notebooks are not deleted; Microsoft says users with permission can still view and edit existing items, which remain discoverable through search and Purview and exportable by admins ([admin policies page](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration#user-experience-when-copilot-pages-and-copilot-notebooks-are-disabled)).
- Policy changes take up to 90 minutes to apply where policy configurations already existed, and up to 24 hours where none did.
- To target a subset of users, Microsoft documents a two-group pattern with priority ordering in Cloud Policy; lower priority numbers are evaluated first.
- Cloud Policy is managed by the Office Apps Administrator (recommended), Security Administrator or Global Administrator role.
- The Graph call uses Tenant Configuration Management (TCM), documented as a preview in Microsoft Graph beta. The baseline resource is copilotpagesnotebooks (resourceType `microsoft.copilot.copilotpagesnotebooks`, resourceVersion 1), with properties.value `"0"` to disable or `"1"` to enable ([TCM Copilot resources](https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type)). TCM supports these settings only in tenant-level policies: if the setting is configured in any group-level policy in the Microsoft 365 Apps admin center, applyOnce fails for it, so this is not an API for group-targeted policy configurations. The calling app needs the delegated ConfigurationMonitoring.ReadWrite.All permission, the TCM service principal needs the delegated CopilotPolicySettings.ReadWrite permission, and the signed-in user needs the AI Administrator role. Changes to policy configurations are recorded in the Purview audit log.

## Open questions

- When a notebook is shared, do collaborators see the same summary, built from references they may not be able to open? Watch the Learn pages for Copilot Notebooks.
- Will Microsoft add a setting to turn the overview off while keeping Notebooks? Watch Message center and the admin policies page for Copilot Pages and Copilot Notebooks.
- Does the July 2026 Overview redesign announced for OneNote also reach the overview in the Microsoft Copilot app on the web? Watch the Microsoft 365 Copilot release notes.

<!-- rationale
risk: Low. The overview summarises a notebook the user already has open, and its content sits in the same Copilot Notebooks storage, with the same Purview coverage and gaps, that the tenant already has.
cost: Low. Microsoft lists the Microsoft Copilot or Copilot Chat licence as the Copilot Notebooks requirement (the Graph TCM page states a Microsoft 365 Copilot license); no separate licence or meter for the overview page is published, so the known cost is user communication and admin time.
impact: Medium. Everyone who opens a Copilot Notebook on the web now lands on the overview; people who do not use Notebooks see no change.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters / behaviour: The notebook content the overview draws on already sits in Copilot Notebooks storage. | Found: Referenced files (items with a hyperlink overlay in the References section) are stored in their original location and aren't deleted when the container is deleted. Only the organized collection of links in the notebook is lost. | Fix: Replace 'The data the overview draws on is the notebook’s own content, which already sits in Copilot Notebooks storage, so the governance position for Notebooks (storage, retention, eDiscovery, the Information Barriers gap) is unchanged by this feature.' with 'The overview summarises notebook content. Microsoft’s preservation guidance places the Overview’s Key Insights and Summary in the SharePoint Embedded container, but referenced files remain in their original source locations.' Cite https://learn.microsoft.com/microsoft-365/loop/grant-access#preserve-copilot-notebook-content. | Source: https://learn.microsoft.com/microsoft-365/loop/grant-access
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls / applicability: Changes to policy configurations are recorded in the Purview audit log. | Found: When auditing is enabled, events such as the creation, deletion, modification of policy configurations, changes to configured policy settings, and adjustments to priority order are tracked. | Fix: Replace the final sentence with 'When auditing is enabled, changes to policy configurations are recorded in the Purview audit log.' | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
-->
