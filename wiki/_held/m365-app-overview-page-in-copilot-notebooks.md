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
  notes: "Part of Copilot Notebooks, for which Microsoft's requirements page says users need the Microsoft Copilot or Copilot Chat licence. No licence, price or meter specific to the overview page is published."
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
videos: []
related: ["copilot-notebooks","cloud-policy","m365-copilot-recommended-notebooks-in-copilot-notebooks","onenote-suggested-artifact-creation-in-copilot-notebooks","m365-copilot-audio-overview-updates-in-copilot-notebooks"]
controls:
  - governs: "Whether users can create and view Copilot Notebooks, and so reach the overview page"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Default Enabled; Not configured also leaves Notebooks available. Disabling hides the Notebooks module in the Microsoft Copilot app. Office Apps Administrator recommended."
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
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 45
  unconfirmed: 1
  contradicted: 5
  attempts: 1
  hash: "273944f1b1c814d7d5665749f6834d49"
---

## What's changing

Copilot Notebooks in the Microsoft 365 app (now the Microsoft Copilot app) open on an overview page. The roadmap item states that users will find Copilot-powered summaries and insights of the notebook as a landing page within their Copilot Notebook.

Microsoft Learn has no page about this overview in the Microsoft 365 app at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft's release notes for 29 July 2026 describe a later redesign of the Overview experience in Copilot notebooks in OneNote (Windows, Mac and web): "crisper AI-generated summaries, key insights, and one-click artifacts", reached by opening a Copilot Notebook and navigating to the Overview Page. That redesign is a separate change on a different surface.

The roadmap item is **Launched**, with a preview date of November CY2025 and a target date of February CY2026, for the Web platform in the Worldwide (Standard Multi-Tenant) cloud. The record lists both General Availability and Preview release phases.

## Why it matters

The overview changes what people see first when they open a notebook: a Copilot-written summary rather than their own references and pages. The roadmap describes it as the landing page users will find, and the Notebooks Cloud Policy setting makes Notebooks available when it is not configured, so in a tenant that has not restricted Notebooks the overview reaches every notebook user without admin action.

For the service owner this is mainly a support and expectations change. A summary of a notebook can be wrong or out of date, and users may treat it as the notebook's content. The data the overview draws on is the notebook's own content, which already sits in Copilot Notebooks storage, so the governance position for Notebooks (storage, retention, eDiscovery, the Information Barriers gap) is unchanged by this feature. Microsoft documents no setting that turns the overview off while keeping Notebooks.

## Risk assessment

**Data exposure**
- The overview summarises notebook content for the person viewing it. Microsoft has not described whether the summary is stored as content in the notebook or regenerated on view, or what collaborators on a shared notebook see.
- Copilot Notebooks content is stored in a user-owned SharePoint Embedded container, and Microsoft states that Information Barriers are not supported for content stored in SharePoint Embedded containers. Tenants that rely on Information Barriers carry that gap for Notebooks already; Microsoft suggests that organisations requiring Information Barriers consider disabling Copilot Pages and Copilot Notebooks through the admin policies.

**Security & identity**
- No change documented. Conditional Access applies to Copilot Notebooks only at the level of the whole Microsoft Copilot app.

**Autonomy & actions**
- The roadmap describes summaries and insights only. No source describes the overview taking actions or creating content without the user.

**Change & support**
- Every notebook user lands on a new page. Expect questions about where notebook content went, and about summaries that misstate a reference.

## Cost and licensing

- **Licence:** the overview is part of Copilot Notebooks. The [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) says users need the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks; its summary table gives the Copilot Notebooks licence as "Microsoft Copilot license".
- **Meter:** Microsoft publishes no separate meter or charge for the overview page.
- **Indirect costs:** Copilot Notebooks storage counts toward the organisation's overall SharePoint quota, according to the [admin policies page](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration). Whether the overview itself adds stored content is not stated.
- **Not yet published:** any licence or limit specific to the overview page.

## Scope

- **Users:** people who use Copilot Notebooks, which require the Microsoft Copilot or Copilot Chat licence.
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
- Brief the service desk that Microsoft documents no setting to hide the overview on its own; the documented Notebooks setting hides Notebooks as a whole.

### After rollout
- Search the Purview audit log for Copilot Notebooks activity, which Microsoft says uses .pod files, if you need to see notebook use.
- Watch the Microsoft 365 Copilot release notes and Message center for changes to the Overview, such as the July 2026 redesign in OneNote.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks, and so reach the overview page</strong><br><small>User</small><br><small class="controls__note">Default Enabled; Not configured also leaves Notebooks available. Disabling hides the Notebooks module in the Microsoft Copilot app. Office Apps Administrator recommended.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the notebook overview page</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents only two Cloud Policy settings for Copilot Pages and Copilot Notebooks, neither specific to the overview.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The Notebooks Cloud Policy setting is all or nothing for Notebooks: when it is disabled, users cannot create notebooks and the Notebooks module is hidden in the Microsoft Copilot app, so they lose the overview along with every other part of Notebooks. Existing notebooks are not deleted.
- Policy changes take up to 90 minutes to apply where policy configurations already existed, and up to 24 hours where none did.
- To target a subset of users, Microsoft documents a two-group pattern with priority ordering in Cloud Policy; lower priority numbers are evaluated first.
- Cloud Policy is managed by the Office Apps Administrator (recommended), Security Administrator or Global Administrator role.
- Microsoft Learn documents no PowerShell or Microsoft Graph operation for setting Cloud Policy at the time of writing (December 2026); changes to policy configurations are recorded in the Purview audit log.

## Open questions

- Is the overview's summary stored in the notebook, and so subject to retention, eDiscovery and the user-owned container's quota, or generated each time the notebook opens? Watch the Copilot Pages and Copilot Notebooks storage page.
- When a notebook is shared, do collaborators see the same summary, built from references they may not be able to open? Watch the Learn pages for Copilot Notebooks.
- Will Microsoft add a setting to turn the overview off while keeping Notebooks? Watch Message center and the admin policies page for Copilot Pages and Copilot Notebooks.
- Does the July 2026 Overview redesign announced for OneNote also reach the overview in the Microsoft Copilot app on the web? Watch the Microsoft 365 Copilot release notes.

<!-- rationale
risk: Low. The overview summarises a notebook the user already has open, and its content sits in the same Copilot Notebooks storage, with the same Purview coverage and gaps, that the tenant already has.
cost: Low. Microsoft lists the Microsoft Copilot or Copilot Chat licence as the Copilot Notebooks requirement; no separate licence or meter for the overview page is published, so the known cost is user communication and admin time.
impact: Medium. Everyone who opens a Copilot Notebook on the web now lands on the overview instead of going straight to the notebook's content; people who do not use Notebooks see no change.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / absence: Microsoft Learn has no page describing this overview in the Microsoft Copilot app. | Found: The notebook opens in a new browser tab in the Microsoft Copilot app. | Overview content (Key Insights, Summary) | SharePoint Embedded container | Select and copy the text manually, then paste it into a suitable destination | Fix: Replace the absence sentence with: 'Microsoft Learn documents Overview content (Key Insights, Summary) in the Microsoft Copilot app and lists it as stored in a SharePoint Embedded container.' Cite https://learn.microsoft.com/microsoft-365/loop/grant-access#preserve-copilot-notebook-content. | Source: https://learn.microsoft.com/microsoft-365/loop/grant-access
- [unsupported, major] Why it matters; rationale: impact / behaviour: Before this change, notebooks opened directly on users' references and pages. | Found: Searched: '"Copilot Notebooks" "overview" "landing" "previously"'; read roadmap record, July 2026 Overview release note and grant-access preservation guidance. None states the previous landing experience. | Fix: Remove 'rather than their own references and pages' and 'instead of going straight to the notebook's content'. Describe only the landing page stated in the roadmap.
- [contradicted, blocker] controls[0].api; Governance controls / absence: Microsoft documents no PowerShell or Microsoft Graph operation for configuring this Cloud Policy setting. | Found: The 20 Copilot resources are Office Cloud Policy Service (OCPS) settings. TCM supports these settings only in tenant-level policies ... These resources also support remediation and applyOnce. | Fix: Replace the automation absence with Graph preview support: PATCH /beta/admin/configurationManagement/configurationMonitors/{configurationMonitorId}, documented at https://learn.microsoft.com/graph/api/configurationmonitor-update?view=graph-rest-beta. The note must say that mode=applyOnce queues application of the baseline; an inactive monitor also needs status=active. The baseline uses resourceType microsoft.copilot.copilotpagesnotebooks, resourceVersion 1 and properties.value as string '0' to disable or '1' to enable. Cite https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type. Qualify this as tenant-level only: a group-level policy configuring the target setting causes TCM operations to fail. The calling app needs delegated ConfigurationMonitoring.ReadWrite.All; the TCM service principal needs delegated CopilotPolicySettings.ReadWrite, and the signed-in user needs AI Administrator. Do not describe this as an API for group-targeted policy configurations. | Source: https://learn.microsoft.com/graph/utcm-copilot-resources
- [contradicted, blocker] Governance controls / applicability: Disabling the policy is all or nothing and removes every part of Notebooks. | Found: Existing Copilot Pages and Notebooks aren't deleted. Users can still view and edit existing items if they have permission. ... Existing items are also discoverable through search, Purview, and admins can export them. | Fix: Replace the first Governance controls bullet with: 'When the policy is disabled, users cannot create new notebooks and the Notebooks module is hidden in the Microsoft Copilot app. Existing notebooks are not deleted; Microsoft says users with permission can still view and edit existing items, which remain discoverable through search and Purview and exportable by admins.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration#user-experience-when-copilot-pages-and-copilot-notebooks-are-disabled. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [contradicted, blocker] Risk assessment: Data exposure; Cost and licensing; Open questions / absence: Microsoft has not described whether the overview summary is stored as notebook content. | Found: Overview content (Key Insights, Summary) | SharePoint Embedded container | Select and copy the text manually, then paste it into a suitable destination | Fix: Replace the storage absence and the stored-versus-generated open question with: 'Microsoft's preservation guidance lists Overview content (Key Insights, Summary) as stored in the SharePoint Embedded container.' Cite https://learn.microsoft.com/microsoft-365/loop/grant-access#preserve-copilot-notebook-content. Do not infer the regeneration frequency from that passage. | Source: https://learn.microsoft.com/microsoft-365/loop/grant-access#preserve-copilot-notebook-content
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: The former Microsoft 365 app is now called the Microsoft Copilot app. | Found: The Microsoft 365 Copilot app is now called Microsoft Copilot. | Fix: Cite https://learn.microsoft.com/copilot/plan/copilot-app-overview and https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes#february-4,-2025; the latter calls Microsoft 365 Copilot app the former Microsoft 365 app. | Source: https://learn.microsoft.com/copilot/plan/copilot-app-overview
- [supported, minor] Risk assessment: Data exposure; Why it matters; rationale: risk / behaviour: Copilot Notebooks content is stored in a user-owned SharePoint Embedded container. | Found: Copilot Pages and Copilot Notebooks are stored in a user-owned SharePoint Embedded container that's also used by Loop My workspace. | Fix: Acknowledge the disagreement with https://learn.microsoft.com/microsoft-365/loop/cpcn-storage: 'The requirements and compliance pages describe SharePoint Embedded storage, but the storage page says current Pages and Notebooks use OneDrive for Business and only those created before November 2025 remain in SharePoint Embedded.' Cite that storage page rather than presenting one account as universal. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Cost and licensing: Indirect costs / cost: Notebooks storage counts toward the organisation's SharePoint quota. | Found: Storage counts toward your organization's overall SharePoint quota. | Fix: Add: 'The storage page differs: it places current notebooks against the user's OneDrive storage limit and applies the organisation's SharePoint quota to legacy notebooks created before November 2025.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] front matter: licensing.notes; Cost and licensing; Scope; rationale: cost / licensing: The requirements page says users need the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks. | Found: Users need the Microsoft Copilot or Copilot Chat license. | Fix: Retain the attribution, but add: 'The Graph TCM resource documentation instead states that Copilot Notebooks also require a Microsoft 365 Copilot license.' Cite https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type rather than silently resolving the discrepancy. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The checklist directs readers to search Purview audit logs, but the controls table contains no audit-search row. | Found: Search the Purview audit log for Copilot Notebooks activity ... Controls: Whether users can create and view Copilot Notebooks; Separate switch for the notebook overview page. | Fix: Remove the audit-search checklist bullet: it names a control absent from the table. Do not add a control row as part of this correction.
-->
