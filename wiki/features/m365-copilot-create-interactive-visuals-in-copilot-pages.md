---
title: "Microsoft Copilot: create interactive reports, visualisations and dashboards in Copilot Pages"
slug: "m365-copilot-create-interactive-visuals-in-copilot-pages"
roadmapId: 558940
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let users build interactive reports, visualisations and dashboards in Copilot Pages from web data and, optionally, work data. The existing Copilot Pages and web search Cloud Policy settings are the controls to check."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Learn's requirements page says Copilot Pages users need a OneDrive licence and an active OneDrive site. No licence, meter or price specific to interactive visuals in Pages is yet published."
audiences: ["m365-admin","service-owner","security","compliance"]
tags: ["copilot-pages","m365-copilot","copilot-chat","cloud-policy","web-search","web-grounding","sensitivity-labels","microsoft-graph"]
sources:
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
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
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 558940"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558940"
    kind: "roadmap"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["m365-copilot-build-interactive-reports-and-dashboards-with-pages","copilot-notebooks","web-search","m365-copilot-increased-efficiency-with-auto-generated-copilot-pages","cloud-policy"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Enabled by default; governs all Pages creation, not visuals alone. Graph: preview, tenant-level policies only; mode applyOnce with resource type microsoft.copilot.copilotpagesnotebooks."
  - governs: "Whether Copilot can use web search in Microsoft Copilot and Copilot Chat"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Allow web search in Copilot"
      docs: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Applies to Microsoft Copilot and Copilot Chat generally. Graph: preview, tenant-level only; mode applyOnce with resource type microsoft.copilot.allowwebsearch."
  - governs: "Whether Copilot runs AI-generated code previews in Copilot Chat and Copilot Pages"
    scope: "user"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Enable code previews for AI-generated content in Microsoft Copilot Chat and Copilot Pages"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Enabled by default. Covers code previews and lightweight apps; whether the new interactive visuals use code previews is not stated."
  - governs: "Tenant-wide switch for interactive reports, visualisations and dashboards in Pages"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no separate setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-03-23T23:15:39"
changes:
  - date: "2026-12-01"
    note: "New briefing: roadmap plan for interactive visuals in Copilot Pages, with the existing Pages, web search and code preview Cloud Policy controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 85
  unconfirmed: 0
  contradicted: 3
  attempts: 0
  hash: "32f3d064dcbdeb0edc378a742fd9b144"
---

## What's changing

Microsoft plans to let users create an interactive report, visualisation or dashboard using Copilot Pages. The roadmap item says Copilot uses web data and the latest large language models, and can also ground responses in the user's work data.

Microsoft Learn does not describe this capability yet, so what follows about its behaviour is the roadmap's description. Learn does document a related, earlier capability: the 2025 Microsoft 365 Copilot release notes (June 24, 2025) describe rich artifacts in Copilot Pages, including interactive charts, tables, complex diagrams and code created with Copilot from enterprise or web data. Microsoft has not stated whether this roadmap item extends that capability or replaces it.

Microsoft has not stated what happens on arrival: whether interactive visuals appear for every user who can already create Pages, or need an admin to enable them.

The roadmap record lists the item as In development, with a target of April CY2026 and General Availability as the release phase. That target month has passed while the record still shows In development (record last modified 23 March 2026), so treat the date as out of date. The record lists Worldwide (Standard Multi-Tenant) and the Web platform, under the Microsoft 365 app and Microsoft Copilot (Microsoft 365).

## Why it matters

A dashboard on a Page is more likely to be shared and relied on than a chat answer, and this one can mix public web results with organisational data in a single shareable file. That raises two questions for a service owner: whether users should be able to send web search queries while building these Pages, and whether the labelling, DLP and retention you apply to Copilot Pages are good enough for content that looks like a finished report.

Microsoft has not stated whether the feature arrives on by default. No source says existing behaviour changes, so the practical step is to check the two Cloud Policy settings that already govern Copilot Pages and web search. Learn says Copilot Pages creation is available to users when that policy is not configured, and web search is too unless optional connected experiences are disabled.

## Risk assessment

**Data exposure**

- The roadmap says Copilot can ground these visuals in work data and web data. Learn says sensitivity labels are available for Copilot Pages, DLP rules are enforced with policy tips, and retention policies configured for all SharePoint sites are enforced for all Copilot Pages and Copilot Notebooks.
- Web grounding sends generated search queries to the Bing search service. Learn says the Data Protection Addendum, HIPAA compliance and the EU Data Boundary don't apply to generated search queries. The **Allow web search in Copilot** policy turns web search on or off (see the controls table).

**Security & identity**

- Learn says Conditional Access applies to the entire Microsoft Copilot app, not to Pages on their own, and that Information Barriers are not supported for content stored in SharePoint Embedded containers, where Copilot Pages are stored. Organisations that depend on Information Barriers should treat shareable dashboards as outside them.

**Autonomy & actions**

- Learn documents a Cloud Policy setting that decides whether Copilot runs AI-generated code previews in Copilot Chat and Copilot Pages, including lightweight apps. Microsoft has not said whether the new interactive visuals depend on code previews, so disabling that setting may or may not remove them.

**Change & support**

- Learn says that without Loop components enabled, Copilot Pages are only interactive within the Microsoft Copilot app and supported chat experiences. A dashboard pasted into Teams or Outlook may arrive as a link rather than a live component.
- Learn says a Cloud Policy change takes up to 90 minutes to be reflected when policy configurations already exist, and up to 24 hours when none did.

## Cost and licensing

**Licence.** The Learn requirements page for Copilot Pages says users need a OneDrive licence and an active OneDrive site, and that if a OneDrive site exists and the licence is later removed, Copilot Pages continue to work. No licence specific to interactive reports, visualisations or dashboards in Pages is yet published.

**Storage.** The admin policies page says Copilot Pages are stored in a user-owned SharePoint Embedded container shared with Loop My workspace, and that storage counts toward the organisation's overall SharePoint quota. Learn's compliance summary says there is no admin control to set quota limits on individual containers.

**Meter.** A Copilot Credits rate or other meter for this feature is not yet published.

**Indirect cost.** Admin time to review the Cloud Policy settings and to brief users on what web grounding means for report content.

## Scope

- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). GCC, GCC High and DoD are not listed on the roadmap item; that is a record fact, not a statement that the feature is unavailable there.
- **Platforms:** Web, per the record.
- **Users:** not stated for this feature. For Copilot Pages generally, Learn says people whose OneDrive creation is disabled can't create Copilot Pages, whatever the Cloud Policy setting, and that @mentions need an Exchange Online mailbox.
- **Roles:** Learn recommends the Office Apps Administrator role for Cloud Policy. For scripting Copilot Cloud Policy settings through Tenant Configuration Management, AI Administrator is the least-privileged role for the signed-in user.
- **Rollout:** Microsoft has not published a rollout window; the April CY2026 target has passed.

## Governance guidance

### Before rollout

- Check the **Create and view Copilot Pages and Copilot Notebooks** policy in the Microsoft 365 Apps admin center and decide which users or groups should keep the ability to create Pages.
- Decide whether web search should be available when users build Pages, and set **Allow web search in Copilot** accordingly; Learn says that, if not configured, web search is available unless optional connected experiences are disabled.
- Check the **Enable code previews for AI-generated content in Microsoft Copilot Chat and Copilot Pages** policy, which governs AI-generated code previews and lightweight apps in Pages today.
- Confirm that your sensitivity labels and the retention policy for all SharePoint sites reach Copilot Pages, so dashboards carry the same protection as other Pages.

### At rollout

- Tell report authors that dashboards may combine web results with work data, and that Bing search queries fall outside the Data Protection Addendum.
- Allow up to 24 hours for any new Cloud Policy configuration to be reflected before relying on it.

### After rollout

- Search the Purview audit log for Copilot Pages activity to see who is creating and sharing Pages.
- Re-check the Cloud Policy settings if Microsoft publishes a separate setting for interactive visuals.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>User</small><br><small class="controls__note">Enabled by default; governs all Pages creation, not visuals alone. Graph: preview, tenant-level policies only; mode applyOnce with resource type microsoft.copilot.copilotpagesnotebooks.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot can use web search in Microsoft Copilot and Copilot Chat</strong><br><small>User</small><br><small class="controls__note">Applies to Microsoft Copilot and Copilot Chat generally. Graph: preview, tenant-level only; mode applyOnce with resource type microsoft.copilot.allowwebsearch.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Allow web search in Copilot <a href="https://learn.microsoft.com/copilot/plan/manage-public-web-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot runs AI-generated code previews in Copilot Chat and Copilot Pages</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Covers code previews and lightweight apps; whether the new interactive visuals use code previews is not stated.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Enable code previews for AI-generated content in Microsoft Copilot Chat and Copilot Pages <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for interactive reports, visualisations and dashboards in Pages</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no separate setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **No feature-specific switch.** Microsoft Learn documents no setting specific to interactive reports, visualisations or dashboards at the time of writing (December 2026). The Copilot Pages policy governs creation and integration of Pages and Notebooks as a whole; disabling it does not delete existing Pages, which users can still view and edit if they have permission.
- **Cloud Policy priority.** When several policy configurations apply to the same users, the one with the higher priority wins; lower numbers are evaluated first. Learn recommends the Office Apps Administrator role for Cloud Policy.
- **Graph rows.** The Tenant Configuration Management APIs are in preview under Microsoft Graph beta, and support these Copilot settings only in tenant-level policies: if the setting is also configured in a group-level policy, the operation fails for that resource. AI Administrator is the least-privileged role for the signed-in user for applyOnce.
- **Web search user toggle.** When an admin allows web search, users can still turn it off for themselves with the **Web content** toggle; when an admin turns it off, users can't turn it on.
- **Audit.** Learn's compliance summary says audit logs are available for all Copilot Pages events and can be searched in Purview.

## Open questions

- Will interactive visuals in Pages arrive for every user who can already create Copilot Pages, or need an admin to enable them? Watch Message center and the Copilot Pages admin policies page.
- Do the interactive elements rely on AI-generated code previews, so that the code previews policy also turns them off?
- What is the new target date, given that the April CY2026 target has passed while the item is still In development? How does this item relate to the separate roadmap item for interactive reports and dashboards with Pages?
- When a dashboard is grounded in work data, does a sensitivity label from the source files carry over to the Page?
- Will Microsoft publish a separate licence or Copilot Credits charge for interactive visuals?

<!-- rationale
risk: Medium. Pages built from work data and web results can be shared, but the existing Copilot Pages and web search Cloud Policy settings, sensitivity labels and DLP cover Copilot Pages today.
cost: Low. Learn lists a OneDrive licence and an active OneDrive site as the Copilot Pages requirement; no licence or charge specific to interactive visuals is published. Expect admin and communication time.
impact: Medium. Users who build reports and dashboards in Copilot Pages notice it first, along with the colleagues they share those Pages with.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; controls[0].note; Governance controls table / command: POST /beta/admin/configurationManagement/configurationMonitors in applyOnce mode applies microsoft.copilot.copilotpagesnotebooks. | Found: applies a desired-state baseline once in applyOnce mode. ... POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors | Fix: Keep the call. Add to controls[0].note: 'In baseline.resources, set resourceType to microsoft.copilot.copilotpagesnotebooks and properties.value to "0" to disable or "1" to enable; set mode to applyOnce.' The deciding property is documented at https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [supported, minor] controls[1].api; controls[1].note; Governance controls table / command: POST /beta/admin/configurationManagement/configurationMonitors in applyOnce mode applies microsoft.copilot.allowwebsearch. | Found: applies a desired-state baseline once in applyOnce mode. ... POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors | Fix: Keep the call. Add to controls[1].note: 'In baseline.resources, set resourceType to microsoft.copilot.allowwebsearch; properties.value "0" enables web search in both products, "1" disables it in both, and "2" disables it in Microsoft Copilot Work mode while enabling it in Microsoft Copilot Web mode and Copilot Chat; set mode to applyOnce.' See https://learn.microsoft.com/graph/utcm-copilot-resources#allowwebsearch-resource-type. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [supported, minor] Risk assessment: Security & identity; Cost and licensing: Storage / behaviour: Copilot Pages are stored in user-owned SharePoint Embedded containers. | Found: Copilot Pages (.page files) and Copilot Notebooks are stored in the same user-owned SharePoint Embedded container used by Loop My workspace. | Fix: Replace the storage assertion with: 'The admin policies and compliance summary describe Pages in SharePoint Embedded, but Microsoft's storage page says Pages created from November 2025 are stored in OneDrive for Business; only earlier Pages remain in user-owned SharePoint Embedded containers.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. In Security & identity, replace the last sentence with: 'For dashboards stored in SharePoint Embedded, treat Information Barriers as unsupported.' | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] Cost and licensing: Storage / cost: Copilot Pages storage counts toward the organisation's overall SharePoint quota. | Found: Storage counts toward your organization's overall SharePoint quota. | Fix: Replace the quota sentence with: 'The admin policies page says storage counts toward the organisation's SharePoint quota; Microsoft's storage page instead says current Pages count against the user's OneDrive storage limit, while Pages created before November 2025 count against the organisation's SharePoint quota.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist's instruction to confirm sensitivity labels has no corresponding controls-table row. | Found: Checklist: 'Confirm that your sensitivity labels ... reach Copilot Pages'. Table rows: Pages creation, web search, code previews and the absent visuals switch. | Fix: Remove the Before rollout bullet beginning 'Confirm that your sensitivity labels'; the sensitivity-label checklist control has no corresponding row. Retain the supported explanatory prose about labels.
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist's instruction to confirm retention policy has no corresponding controls-table row. | Found: Checklist: 'Confirm that ... the retention policy for all SharePoint sites reach Copilot Pages'. Table rows: Pages creation, web search, code previews and the absent visuals switch. | Fix: Remove the Before rollout bullet beginning 'Confirm that your sensitivity labels'; the retention-policy checklist control has no corresponding row. Retain the supported explanatory prose about retention.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist's Purview audit-log instruction has no corresponding controls-table row. | Found: Checklist: 'Search the Purview audit log for Copilot Pages activity'. Table rows: Pages creation, web search, code previews and the absent visuals switch. | Fix: Remove the After rollout bullet beginning 'Search the Purview audit log'; that checklist control has no corresponding row. Keep the supported explanatory Audit paragraph.
- [supported, minor] Cost and licensing: Storage / behaviour: The Pages storage container is shared with Loop My workspace. | Found: Copilot Pages (.page files) and Copilot Notebooks are stored in the same user-owned SharePoint Embedded container used by Loop My workspace. | Fix: Narrow the shared-container statement to 'Pages created before November 2025 share their user-owned SharePoint Embedded container with Loop My workspace', and acknowledge that the admin policies page describes this more generally whereas https://learn.microsoft.com/microsoft-365/loop/cpcn-storage limits it to legacy Pages. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
-->
