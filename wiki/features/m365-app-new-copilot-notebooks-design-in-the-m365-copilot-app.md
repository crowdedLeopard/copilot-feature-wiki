---
title: "Microsoft 365 Copilot app on the web: new Copilot Notebooks design"
slug: "m365-app-new-copilot-notebooks-design-in-the-m365-copilot-app"
roadmapId: 562662
topic: "modern-work"
products: ["Microsoft 365 app"]
summary: "Copilot Notebooks in the Microsoft 365 Copilot app on the web have a lighter design that gathers chats, creations and references in one workspace. It has launched; users get it unless Notebooks are disabled in Cloud Policy. Brief users and help desk."
status: "launched"
releasePhase: ["General Availability","Preview","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: "July CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says users need the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks; the Graph TCM reference says Copilot Notebooks also require a Microsoft 365 Copilot license. Nothing specific to the new design is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-notebooks","microsoft-copilot-app","cloud-policy","onenote","m365-copilot","sharepoint-embedded","information-barriers"]
sources:
  - title: "Microsoft 365 Roadmap 562662"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=562662"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Whether users can create and view Copilot Notebooks, including in the Microsoft Copilot app (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    kind: "learn"
videos: []
related: ["copilot-notebooks","m365-app-new-copilot-notebooks-design-in-the-m365-copilot-app-ios","m365-app-new-copilot-notebooks-design-in-the-m365-copilot-app-android","cloud-policy","onenote-new-copilot-notebooks-design-in-the-m365-copilot-app-dod-gcc-gcc-high"]
controls:
  - governs: "Whether users can create and view Copilot Notebooks, including in the Microsoft Copilot app"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    note: "Default Enabled. Also governs Copilot Pages. Graph side is TCM preview, tenant-level policies only; the request body sets mode (applyOnce) and the copilotpagesnotebooks baseline."
  - governs: "Separate switch for the new Notebooks design in the Copilot app"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-17T22:52:47"
changes:
  - date: "2026-12-08"
    note: "New briefing on the launched web Copilot Notebooks redesign, with the Notebooks Cloud Policy switch, the licence Notebooks need and Microsoft's conflicting storage statements."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 68
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "fa9d4e80cd7e1a14d6e96a168c60e734"
---

## What's changing

Copilot Notebooks in the Microsoft 365 Copilot app on the web have a new design. The roadmap item states that users can organise related chats, output creations and references into a persistent AI workspace, and that Copilot uses the Notebook's accumulated context to ground its responses, so work carries on across sessions instead of starting over each time.

Microsoft's Microsoft 365 Copilot release notes for 23 September 2026 list the change as **New Copilot Notebooks design in the Microsoft 365 Copilot App** for the web. They say that in the Copilot app users can quickly chat with Copilot, explore references and create artifacts, that the full-featured Notebooks experience remains available in OneNote, and that the app offers a lighter, faster version.

On arrival, Notebooks are available unless an administrator has turned them off: Microsoft documents the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** as Enabled by default, and when it is not configured, Copilot Pages and Copilot Notebooks creation and integration are available to users. Neither the roadmap item nor the release notes name an admin step for the new design.

The roadmap record shows the item as Launched for the web in the Worldwide (Standard Multi-Tenant) cloud, with release phases of Preview, Targeted Release and General Availability, a preview date of July CY2026 and a target of August CY2026. The release notes place it in the 23 September 2026 batch.

## Why it matters

This is a change users notice rather than a new exposure. People who already work in Copilot Notebooks get a lighter, chat-first view of them in the Copilot app, while OneNote keeps the fuller workspace. Expect questions about why a Notebook looks different in the app than in OneNote, and give the help desk and champions a short note.

If nobody acts, users for whom Notebooks are enabled get the new design, because the Cloud Policy setting that governs Notebooks is Enabled by default. Where that setting is Disabled, the Notebooks module stays hidden in the Copilot app. The real decision is therefore not about the redesign but about whether Notebooks suit the tenant at all, which turns on where Notebooks are stored and whether Information Barriers matter.

## Risk assessment

**Data exposure**
- Notebooks ground Copilot on the Notebook's accumulated context; the roadmap item describes no new data source. Microsoft's pages disagree on where Notebooks live: the admin policies and requirements pages say Copilot Notebooks are stored in the user-owned SharePoint Embedded container used by Loop My workspace, while the storage page says Pages and Notebooks are stored in OneDrive for Business and only those created before November 2025 stay in that container.
- The governance summary page says Information Barriers are not supported for content stored in SharePoint Embedded containers, that Copilot Pages and Copilot Notebooks use SharePoint Embedded for storage, and that organisations requiring Information Barriers should consider the admin policies to disable Copilot Pages and Copilot Notebooks.

**Security & identity**
- No change from the redesign. The governance summary page says Conditional Access applies to the entire Microsoft Copilot app at m365.cloud.microsoft, not to Notebooks on their own.

**Autonomy & actions**
- No change: Copilot answers inside the Notebook a user opens; neither the roadmap item nor the release notes describe actions taken on the user's behalf.

**Change & support**
- The layout changes for existing Notebook users in the app, and the release notes point to OneNote for the full-featured experience, so expect some users to look in the app for OneNote features.
- Disabling the Cloud Policy setting hides the Notebooks module in the Microsoft Copilot app and stops sharing links to Copilot Notebooks working; existing Notebooks are not deleted. It governs Notebooks as a whole, not the new design.

## Cost and licensing

- **Licence.** The requirements page for Copilot Pages and Copilot Notebooks says users need the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks, and its summary table lists the Copilot Notebooks licence as Microsoft Copilot license. The Tenant Configuration Management (TCM) reference for the copilotpagesnotebooks setting says Copilot Notebooks also require a Microsoft 365 Copilot license, so Microsoft's pages are not consistent. Nothing specific to the new design is published.
- **Meter.** Microsoft publishes no meter or charge specific to the new Notebooks design at the time of writing (December 2026).
- **Storage.** The storage page says Pages and Notebooks count against the user's OneDrive storage limit, and those created before November 2025 count against the organisation's SharePoint storage quota. The admin policies page says storage counts toward the organisation's overall SharePoint quota.
- **Indirect costs.** Help desk and adoption time to explain the new layout.

## Scope

- **Users:** people who use Copilot Notebooks in the Microsoft 365 Copilot app on the web and hold the licence the requirements page names; see Cost and licensing for the conflicting TCM wording.
- **Platform:** Web, per the roadmap record. Separate roadmap items cover iOS and Android.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** Preview, Targeted Release and General Availability; status Launched; preview July CY2026, target August CY2026.
- **Prerequisites:** the requirements page says users need an Exchange Online mailbox for full functionality, including @mentions. Where an organisation has disabled OneDrive creation for some people, the admin policies page says they can't create Copilot Pages or Copilot Notebooks, whatever the Cloud Policy setting says.
- **Admin roles:** Office Apps Administrator (recommended), Security Administrator or Global Administrator for Cloud Policy; AI Administrator for the signed-in user when the setting is applied through TCM.

## Governance guidance

### Before rollout
- Check the **Create and view Copilot Pages and Copilot Notebooks** setting in the Microsoft 365 Apps admin center and note which groups have it Enabled, Disabled or Not configured.
- Decide, if the tenant relies on Information Barriers, whether to disable Notebooks for the affected groups through the Cloud Policy setting, as the governance summary page suggests.

### At rollout
- Send users and the help desk a short note: Notebooks in the Copilot app on the web are now a lighter view for chatting, exploring references and creating artifacts, and the full-featured experience remains in OneNote.
- Open a Notebook in the Copilot app on the web with a test work account and check that chats, references and created content appear together as the release notes describe.

### After rollout
- Allow up to 90 minutes, or 24 hours where no policy configuration existed before, for a change to the Cloud Policy setting to reach users.
- Watch the Microsoft 365 Copilot release notes and Message center for further changes to Notebooks in the Copilot app.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks, including in the Microsoft Copilot app</strong><br><small>Group</small><br><small class="controls__note">Default Enabled. Also governs Copilot Pages. Graph side is TCM preview, tenant-level policies only; the request body sets mode (applyOnce) and the copilotpagesnotebooks baseline.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&amp;preserve-view=true" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the new Notebooks design in the Copilot app</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy setting governs Copilot Pages and Copilot Notebooks as a whole, not the new design. Where two or more policy configurations apply to the same users, the one with the higher priority is applied, and lower priority numbers are evaluated first. Disabling the setting does not delete existing Notebooks; files added to them remain in OneDrive and SharePoint. To stop the shared user-owned container being created, the admin policies page says to disable both this setting and the Loop **Create Loop workspaces in Loop** policy for the same user.

The Graph call is Tenant Configuration Management, in preview through Microsoft Graph beta. TCM supports this setting only in tenant-level policies in the Microsoft 365 Apps admin center, and fails if the setting is configured in any group-level policy. The request body sets mode to applyOnce and a baseline with resourceType microsoft.copilot.copilotpagesnotebooks, whose value is 0 to disable or 1 to enable. It needs the delegated CopilotPolicySettings.ReadWrite permission on the TCM service principal, and AI Administrator is the least-privileged role for the signed-in user.

## Open questions

- Where are Notebooks created in the new web design stored: in OneDrive for Business, as the storage page says, or in the user-owned SharePoint Embedded container, as the admin policies and requirements pages say? Watch the storage page.
- Does the Information Barriers limitation on the governance summary page apply to Notebooks stored in OneDrive for Business? Watch the governance summary page.
- Which licence do Copilot Notebooks need in the Copilot app: the Microsoft Copilot or Copilot Chat licence, or also Microsoft 365 Copilot as the TCM reference says? Watch the requirements page.
- Will Microsoft offer a setting to keep the previous Notebooks design or to manage the app and OneNote experiences separately? Watch the admin policies page and Message center.

<!-- rationale
risk: Low. The redesign changes how existing Copilot Notebooks look and work in the Copilot app on the web; the roadmap item and release notes describe no new data source or action, and the existing Cloud Policy setting still governs Notebooks.
cost: Low. Microsoft's requirements page says Notebooks need the Microsoft Copilot or Copilot Chat licence, and no charge specific to the new design is published, so the known cost is help desk and communication time.
impact: Medium. People who use Copilot Notebooks in the Copilot app on the web see a new, lighter layout, while the fuller Notebooks experience stays in OneNote.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; controls[0].note; Governance controls table and prose / command: POST /beta/admin/configurationManagement/configurationMonitors applies the Notebooks baseline when mode is applyOnce. | Found: POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors An active `applyOnce` monitor runs in the background on behalf of the signed-in administrator and then becomes inactive. | Fix: Append to controls[0].note and the rendered table note: 'Within baseline.resources, resourceType microsoft.copilot.copilotpagesnotebooks uses properties.value: "0" disables the setting and "1" enables it.' The deciding property is documented at https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true
-->
