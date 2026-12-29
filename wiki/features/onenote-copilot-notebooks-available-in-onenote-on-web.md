---
title: "OneNote on the web: open and create Copilot Notebooks in the browser"
slug: "onenote-copilot-notebooks-available-in-onenote-on-web"
roadmapId: 511797
topic: "modern-work"
products: ["OneNote"]
summary: "Copilot Notebooks now open in OneNote on the web for users licensed for them. The existing Cloud Policy setting for Copilot Pages and Copilot Notebooks is on by default; tell users, and set it for anyone who should not have notebooks."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "add-on"
  notes: "The Copilot Notebooks requirements page names the Microsoft Copilot licence, which Microsoft sells as an add-on or with Microsoft 365 E7. The same page's text also lists the Copilot Chat licence, while the Graph settings page says notebooks require a Microsoft 365 Copilot licence."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["onenote","copilot-notebooks","cloud-policy","m365-copilot","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 511797"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=511797"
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
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence Copilot Notebooks require (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence Copilot Notebooks require (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["copilot-notebooks","cloud-policy","m365-copilot-updated-copilot-notebooks-ux","onenote-multimodal-capture-in-copilot-notebooks-windows","licensing"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Default Enabled. Graph (preview): resourceType microsoft.copilot.copilotpagesnotebooks. TCM supports only tenant-level policies; if this setting is in any group-level Cloud Policy, monitoring, snapshots, remediation and applyOnce fail."
  - governs: "Which users hold the Microsoft Copilot licence Copilot Notebooks require"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License or User Administrator. Microsoft's pages disagree on whether a Copilot Chat licence also suffices."
  - governs: "Switch for Copilot Notebooks in OneNote on the web alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Use the Cloud Policy setting above, which governs Copilot Notebooks creation and integration for the users in its scope."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-05"
roadmapModified: "2026-11-11T00:53:22"
changes:
  - date: "2026-12-04"
    note: "New briefing: Copilot Notebooks in OneNote on the web, with the Cloud Policy setting, its Graph equivalent and the licence Microsoft's pages name."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected the Graph monitoring guidance: Tenant Configuration Management works only with tenant-level policies and fails for this setting if it is configured in any group-level Cloud Policy."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 71 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 64 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 67 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 66
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "4749902d6d2f79b54342f444aa2e32e8"
---

## What's changing

Copilot Notebooks (persistent workspaces of chats, created content and references that Copilot uses to ground its responses) can now be opened and created in OneNote on the web. The Microsoft 365 Copilot release notes say users can now open and use Copilot Notebooks in OneNote on the web, and that the feature was previously limited to desktop experiences. Users start from OneNote in the browser (onenote.cloud.microsoft) and select **Create Copilot Notebook** in the left pane or the centre of the screen.

No Microsoft Learn page describes the web version on its own. What follows about its behaviour comes from the roadmap item and the release notes; the admin, licensing and storage facts come from Microsoft's pages for Copilot Pages and Copilot Notebooks in general.

The roadmap item is **Launched** for **General Availability** in the Worldwide (Standard Multi-Tenant) cloud on the Web platform, with a target of March CY2026. The release notes list it in the update dated July 01, 2026.

## Why it matters

Copilot Notebooks reach a browser surface that many users open from devices the organisation does not manage. The admin policies page lists the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting as **Enabled** by default, and **Not configured** leaves creation and integration available, so licensed users get notebooks in OneNote on the web unless an administrator has already disabled the setting for them.

Expect questions from users who have seen notebooks on the desktop and now find them in the browser, and from compliance teams who have not yet reviewed what Copilot Notebooks do and do not support. The decision to take is the one Copilot Notebooks already needed: who should have them.

## Risk assessment

**Data exposure**
- Notebook content is Copilot-grounded material that users gather from their own work. The storage page says Copilot Notebooks are stored in OneDrive for Business, while those created before November 2025 stay in a user-owned SharePoint Embedded container; the compliance summary and the admin policies page still describe SharePoint Embedded storage. Check both pages when planning retention and eDiscovery.
- The compliance summary marks Information Barriers as not supported for Copilot Notebooks and advises using the admin policy to disable them where Information Barriers are required.

**Security & identity**
- The compliance summary describes Conditional Access for Copilot Notebooks as app-level only, applying to the entire Microsoft Copilot app at m365.cloud.microsoft. How Conditional Access applies when notebooks are opened from OneNote on the web (onenote.cloud.microsoft) is not yet documented.

**Autonomy & actions**
- No change documented: the release notes describe users asking Copilot to generate insights and content from notebook material, not actions taken without the user.

**Change & support**
- Disabling the Cloud Policy setting stops new notebooks, but existing items aren't deleted, and sharing links to Copilot Notebooks don't work while creation is disabled. What OneNote on the web shows a user for whom the setting is disabled is not yet documented.

## Cost and licensing

**Licence.** The requirements page for Copilot Pages and Copilot Notebooks lists the Microsoft Copilot licence for Copilot Notebooks in its summary table, and its text says users need the Microsoft Copilot or Copilot Chat licence. The Microsoft Graph page for Copilot settings says Copilot Notebooks also require a Microsoft 365 Copilot licence. The licence options page says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans. The pages disagree on whether a Copilot Chat licence is enough; budget on the Copilot licence until Microsoft aligns them.

**Meter.** The requirements page names no meter for Copilot Notebooks, and Microsoft publishes no licence or charge specific to the web version at the time of writing (December 2026).

**Indirect costs.** The storage page says Copilot Notebooks count against the user's OneDrive storage limit; those created before November 2025 count against the organisation's SharePoint storage quota. Add communication and helpdesk time for the new entry point.

## Scope

- **Users:** people with the licence named under Cost and licensing, for whom the Cloud Policy setting is Enabled or Not configured. The admin policies page says people for whom OneDrive creation is disabled can't create Copilot Pages or Copilot Notebooks, whatever the setting.
- **Platform and cloud:** OneNote on the web, Worldwide (Standard Multi-Tenant), as the roadmap record lists them.
- **Configuration:** Cloud Policy in the Microsoft 365 Apps admin center, scoped to all users or to a group.
- **Prerequisites:** the requirements page asks for connections per the Office 365 URLs and IP address ranges, WebSocket traffic to *.svc.ms and *.office.com, and an Exchange Online mailbox for full functionality including @mentions.

## Governance guidance

### Before rollout
- Decide which users should have Copilot Notebooks and set **Create and view Copilot Pages and Copilot Notebooks** to **Disabled** in Cloud Policy for any group that should not.
- Disable the setting for users covered by Information Barriers, as the compliance summary advises, since Information Barriers are not supported for Copilot Notebooks.
- Confirm which users hold the Microsoft Copilot licence on the Billing > Licenses page.

### At rollout
- Tell licensed users that Copilot Notebooks open from **Create Copilot Notebook** in OneNote on the web, and which data they should not add.
- Allow for the Cloud Policy delay: up to 90 minutes where policy configurations already existed, up to 24 hours where none did.
- Test with a user in a disabled group what OneNote on the web shows, before telling the helpdesk what to expect.

### After rollout
- Create a monitorOnly configuration monitor in Microsoft Graph for the Copilot Pages and Notebooks setting if you need to detect drift from your chosen value, only if this setting is not configured in any group-level Cloud Policy.
- Recheck the requirements page and the release notes for a single statement of the licence Copilot Notebooks need.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Tenant</small><br><small class="controls__note">Default Enabled. Graph (preview): resourceType microsoft.copilot.copilotpagesnotebooks. TCM supports only tenant-level policies; if this setting is in any group-level Cloud Policy, monitoring, snapshots, remediation and applyOnce fail.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence Copilot Notebooks require</strong><br><small>User</small><br><small class="controls__note">At least License or User Administrator. Microsoft's pages disagree on whether a Copilot Chat licence also suffices.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for Copilot Notebooks in OneNote on the web alone</strong><br><small>Tenant</small><br><small class="controls__note">Use the Cloud Policy setting above, which governs Copilot Notebooks creation and integration for the users in its scope.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy setting governs Copilot Notebooks creation and integration for the users in its scope; it is not specific to OneNote on the web, and Microsoft documents no switch for the web surface alone at the time of writing (December 2026). Legacy notebooks share a SharePoint Embedded container with Loop My workspace, so preventing that container needs both the Copilot Pages and Copilot Notebooks policy and **Create Loop workspaces in Loop** disabled for the same user. The Graph route is a preview Tenant Configuration Management API whose Copilot resources are singletons, one per tenant; group scoping is done in Cloud Policy. TCM supports only tenant-level policies. If this setting is configured in any group-level Cloud Policy, monitoring, snapshots, remediation and applyOnce fail for this resource. Licence assignment needs at least the License or User Administrator role. The compliance summary says audit logs are available for all events and that Copilot Notebooks create and update .pod files.

## Open questions

- Does a Copilot Chat licence alone give access to Copilot Notebooks in OneNote on the web, or is the Microsoft Copilot licence required? Watch the requirements page.
- What does OneNote on the web show a user for whom **Create and view Copilot Pages and Copilot Notebooks** is disabled?
- How does Conditional Access apply to Copilot Notebooks opened at onenote.cloud.microsoft rather than in the Microsoft Copilot app?
- Where are notebooks created in OneNote on the web stored: OneDrive for Business, as the storage page says, or SharePoint Embedded, as the compliance summary says?

<!-- rationale
risk: Low. The browser adds a new place to open the Copilot Notebooks users already have, and the existing Cloud Policy setting that governs Copilot Notebooks creation and integration still applies to them.
cost: Low. Copilot Notebooks need the Microsoft Copilot licence; Microsoft publishes no separate licence or meter for the web version, so the cost is communication, support time and notebook storage in OneDrive.
impact: Medium. Users who hold the Copilot licence and work in OneNote in the browser notice a new Create Copilot Notebook entry; other users see no change.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; rendered Governance controls table / admin-path: The setting is in the Microsoft 365 Apps admin center under Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks. | Found: Select **Customization** from the left pane. Select **Policy Management**. Create a new policy configuration or edit an existing one. From the **Choose the scope** dropdown list In **Configure Settings** For **Create and view Copilot Pages and Copilot Notebooks** | Fix: Keep the path. Add https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy to sources; its Steps for creating a policy configuration section identifies config.office.com as the Microsoft 365 Apps admin center and confirms the route into Cloud Policy. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] controls[0].api; controls[0].note; rendered Governance controls table / command: POST /beta/admin/configurationManagement/configurationMonitors can apply the Copilot Pages and Notebooks policy. | Found: Create a new configurationMonitor object that runs periodically in the background at a scheduled frequency to detect configuration drift in `monitorOnly` mode, or applies a desired-state baseline once in `applyOnce` mode. | Fix: Keep the call. Add to controls[0].note and the rendered note: 'To set the policy, set mode to applyOnce and baseline.resources[].properties.value to "0" (disabled) or "1" (enabled), using resourceType microsoft.copilot.copilotpagesnotebooks.' The mode is documented in the cited API reference and the value in https://learn.microsoft.com/graph/utcm-copilot-resources. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [unsupported, minor] rationale: impact / behaviour: Everyone other than Copilot-licensed users working in OneNote in the browser sees no change. | Found: Searched: "OneNote" "Copilot Notebooks" "unlicensed". Read release-notes excerpts, cpcn-requirements and licensing pages; none guarantees that every other user's interface or experience remains unchanged. | Fix: Remove '; other users see no change' from the impact rationale. Keep: 'Medium. Users who hold the Copilot licence and work in OneNote in the browser notice a new Create Copilot Notebook entry.'
-->
