---
title: "Microsoft 365 Copilot app on Android: new Copilot Notebooks design"
slug: "m365-app-new-copilot-notebooks-design-in-the-m365-copilot-app-android"
roadmapId: 566704
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans a redesigned Copilot Notebooks experience in the Copilot app on Android, grouping chats, creations and references into one workspace. Licensed users get it; admins mainly need to tell users and check the Notebooks Cloud Policy setting."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Copilot Pages and Copilot Notebooks requirements page says users need the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks. Microsoft documentation is inconsistent: the TCM copilotpagesnotebooks reference says Copilot Notebooks also require a Microsoft 365 Copilot license. Nothing specific to the Android design is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-notebooks","m365-copilot","mobile","cloud-policy","onedrive","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 566704"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566704"
    kind: "roadmap"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Get started with the Microsoft Copilot app"
    url: "https://learn.microsoft.com/copilot/plan/copilot-app-overview"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Whether users can create and view Copilot Notebooks, including in the Microsoft Copilot app (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Which users hold the licence Copilot Notebooks require (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the licence Copilot Notebooks require (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["copilot-notebooks","cloud-policy","onenote-multimodal-capture-in-copilot-notebooks-android","m365-copilot-app-navigation-pane-update","licensing"]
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
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Default Enabled. Also governs Copilot Pages; Android-specific applicability is not separately documented. API is TCM preview, tenant-level policies only, mode applyOnce, AI Administrator; see notes below."
  - governs: "Which users hold the licence Copilot Notebooks require (direct assignment)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The requirements page names the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks; the TCM copilotpagesnotebooks reference says they also require a Microsoft 365 Copilot license."
  - governs: "Separate switch for the new Notebooks design, apart from Notebooks as a whole"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-12-01"
roadmapModified: "2026-07-09T23:00:39"
changes:
  - date: "2026-11-30"
    note: "New briefing on the Android Copilot Notebooks redesign, with the Cloud Policy switch, the licence Notebooks need and where Notebooks are stored."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: added the Graph beta Tenant Configuration Management call for the Notebooks Cloud Policy setting, removed the unsupported OneDrive retention and all-platforms statements, and noted Microsoft's inconsistent licence wording."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 82
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "eaeba9d9d330852784bb4284e158eb84"
---

## What's changing

Microsoft plans a new design for Copilot Notebooks in the Microsoft 365 Copilot app on Android. The roadmap item states that Notebooks will let users organise related chats, output creations and references into a persistent AI workspace, and that Copilot uses the Notebook's accumulated context to ground its responses, so work carries on across sessions instead of starting over.

Microsoft Learn does not yet describe the Android version, so what follows about its behaviour is the roadmap's description. The same design has already shipped on the web: the Microsoft 365 Copilot release notes for September 23, 2026 list "New Copilot Notebooks design in the Microsoft 365 Copilot App" for Web (roadmap item 562662), describe it as "the quicker, light-weight Notebooks experience", and say the fuller, workspace-forward experience remains in OneNote. Learn also notes that the Microsoft 365 Copilot app is now called Microsoft Copilot.

On arrival, Copilot Notebooks are available unless an administrator has turned them off: Microsoft documents the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** as Enabled by default, and when it is not configured, Notebooks creation and integration are available to users. The roadmap item gives no admin step for the Android design.

The roadmap record shows the item as In development, General Availability, for Android in the Worldwide (Standard Multi-Tenant) cloud, with a target of August CY2026. That target has passed and the record, last modified in July 2026, has not moved it.

## Why it matters

This is a change users will notice rather than a new exposure. Android users who already have Copilot Notebooks get a different way to reach and work in them, with chats, creations and references gathered in one place, and the web version shows Microsoft is steering the Copilot app towards a lighter Notebooks experience while OneNote keeps the full one. Expect questions about why a Notebook looks different on a phone than in OneNote, and plan a short note for help desk and champions.

Microsoft documents Notebooks creation as enabled by default and unavailable when the Cloud Policy setting is disabled. The Android redesign's specific policy behaviour is not yet documented.

## Risk assessment

**Data exposure**
- Notebooks ground Copilot on the references a user adds, which are files and content the user can already open; the roadmap describes no new data source. New Pages and Notebooks are stored in the user's OneDrive for Business.
- Microsoft's pages disagree on storage: the admin policies page says Copilot Notebooks are stored in the user-owned SharePoint Embedded container used by Loop My workspace, while the storage page says Notebooks are stored in OneDrive for Business and only those created before November 2025 stay in that container.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or identity for the Android design.

**Autonomy & actions**
- No change: Copilot answers inside the Notebook a user opens; the roadmap describes no actions taken on the user's behalf.

**Change & support**
- The layout on Android changes for existing Notebook users. The web release notes describe the app's version as lighter than OneNote's, so some users may look in the app for OneNote features.
- Turning the Cloud Policy setting off hides the Notebooks module in the Microsoft Copilot app and stops sharing links to Copilot Notebooks working, so it is a control for Notebooks as a whole, not a documented Android-redesign-only switch.

## Cost and licensing

- **Licence.** The requirements page for Copilot Pages and Copilot Notebooks says users need the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks; its summary table lists the Copilot Notebooks licence as "Microsoft Copilot license". Microsoft documentation is inconsistent: the TCM copilotpagesnotebooks reference says Copilot Notebooks also require a Microsoft 365 Copilot license. Nothing specific to the Android design is published.
- **Meter.** Microsoft publishes no meter or separate charge for the Android Notebooks design at the time of writing (November 2026).
- **Storage.** The storage page says Pages and Notebooks count against the user's OneDrive storage limit; Notebooks created before November 2025 count against the organisation's SharePoint storage quota.
- **Indirect costs.** Help desk and adoption time to explain the new layout.

## Scope

- **Users:** people who use Copilot Notebooks in the Microsoft 365 Copilot app (now called Microsoft Copilot) on Android, and who hold the Microsoft Copilot or Copilot Chat licence (the TCM reference says Copilot Notebooks also require a Microsoft 365 Copilot license; see Cost and licensing).
- **Platform:** Android, per the roadmap record. The web design shipped separately under roadmap item 562662.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability; status In development; target August CY2026.
- **Prerequisites:** the requirements page also says users need an Exchange Online mailbox for full functionality, including @mentions. If an organisation has disabled OneDrive creation for some people, the admin policies page says those people can't create Copilot Pages or Copilot Notebooks, whatever the Cloud Policy setting says.
- **Admin roles for Cloud Policy:** Office Apps Administrator (recommended), Security Administrator or Global Administrator.

## Governance guidance

### Before rollout
- Check the **Create and view Copilot Pages and Copilot Notebooks** setting in the Microsoft 365 Apps admin center and confirm which groups have it Enabled, Disabled or Not configured.
- Confirm which users hold the Microsoft Copilot or Copilot Chat licence in the Microsoft 365 admin center, since that licence is what Copilot Notebooks require.
- Prepare a short note for Android users and the help desk about the planned Notebooks redesign; the web release notes describe a lighter experience than OneNote, but Android feature differences are not yet documented.

### At rollout
- Watch Message center and the Microsoft 365 Copilot release notes for the Android entry, since the August CY2026 target has passed.
- Open a Notebook on a test Android device signed in with a work account and check that chats, creations and references appear as the roadmap describes.

### After rollout
- Allow up to 90 minutes, or 24 hours where no policy configuration existed before, for any Cloud Policy change to reach users.
- Review Purview audit records for changes to Cloud Policy configurations if Notebooks access is changed after rollout.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks, including in the Microsoft Copilot app</strong><br><small>Group</small><br><small class="controls__note">Default Enabled. Also governs Copilot Pages; Android-specific applicability is not separately documented. API is TCM preview, tenant-level policies only, mode applyOnce, AI Administrator; see notes below.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the licence Copilot Notebooks require (direct assignment)</strong><br><small>User</small><br><small class="controls__note">The requirements page names the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks; the TCM copilotpagesnotebooks reference says they also require a Microsoft 365 Copilot license.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the new Notebooks design, apart from Notebooks as a whole</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy setting governs Copilot Notebooks as a whole; Microsoft documents only two Cloud Policy settings for Copilot Pages and Copilot Notebooks, and neither separates the new Android design from Notebooks elsewhere. The Cloud Policy overview says settings are available for Android devices but that not all policy settings are available for all operating systems, and the admin policies page does not list platforms for this setting. Where groups hold conflicting configurations, the one with the higher priority (0 is highest) applies. Cloud Policy changes are recorded in Microsoft Purview audit when auditing is enabled. Turning the setting off does not delete existing Notebooks; files added to them stay in OneDrive and SharePoint.

The Graph call for the Cloud Policy setting is Tenant Configuration Management (TCM), in preview through Microsoft Graph beta. TCM preview automation is tenant-level only and fails if this setting is configured in any group-level policy. Use mode applyOnce and a baseline resourceType microsoft.copilot.copilotpagesnotebooks, resourceVersion 1, with properties.value "0" to disable or "1" to enable. Requires delegated authorization and AI Administrator for the signed-in user; this is not automation for group-scoped policies. For the admin centre path, Office Apps Administrator is the recommended role, and changes take up to 90 minutes, or 24 hours with no prior configuration.

## Open questions

- When will the Android design reach users, now that the August CY2026 target has passed? Watch the roadmap item and the Microsoft 365 Copilot release notes.
- Does the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting apply in the Android Copilot app in the same way as on the web? Watch the Copilot Pages and Copilot Notebooks admin policies page.
- Where are Notebooks created on Android stored, given that one Learn page says the SharePoint Embedded container and another says OneDrive for Business? Watch the storage page.
- Will users with only the Copilot Chat licence get the same Android Notebooks design as users with a Microsoft Copilot licence? Watch the requirements page.

<!-- rationale
risk: Low. This is a new design for Copilot Notebooks on Android, not new data access: Notebooks keep the storage, licence and Cloud Policy switch that Microsoft documents for Copilot Notebooks.
cost: Low. The requirements page says Copilot Notebooks need the Microsoft Copilot or Copilot Chat licence; the TCM reference says they also require a Microsoft 365 Copilot license. Microsoft publishes no separate licence or meter for the Android design; the known cost is OneDrive storage and the time to tell users.
impact: Medium. Users who open Copilot Notebooks in the Copilot app on Android see a changed layout; other platforms and users without Notebooks are not touched by this item.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] licensing.notes; controls[1].note; Cost and licensing; Scope; Governance guidance; rationale: cost / licensing: The requirements page says Copilot Notebooks users need the Microsoft Copilot or Copilot Chat licence. | Found: Copilot Notebooks Users need the Microsoft Copilot or Copilot Chat license. | Fix: Keep the attribution. Add to Cost and licensing: 'The Add references to your Microsoft Copilot Notebook support page also requires a SharePoint or OneDrive license (service plan) to create notebooks. The Microsoft Copilot service description lists Notebooks as requiring a Microsoft 365 Copilot license.' Cite https://support.microsoft.com/topic/73048ee1-fd1d-4f7b-b850-b011029e09f2 and https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot. Keep the existing statement that Microsoft's licensing documentation disagrees. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Risk assessment: Data exposure; rationale: risk / behaviour: Notebooks ground responses in references the user adds and has permission to access. | Found: Copilot only uses content from the sites, folders, or files that you add as references and have permission to access. It doesn't use other organizational content unless you add those locations to your notebook. | Fix: Add https://support.microsoft.com/topic/73048ee1-fd1d-4f7b-b850-b011029e09f2 to sources as 'Add references to your Microsoft Copilot Notebook' and cite it for the reference-permissions statement. | Source: https://support.microsoft.com/topic/73048ee1-fd1d-4f7b-b850-b011029e09f2
- [supported, minor] controls[0].api; controls[0].note; Governance controls table and notes / command: POST /beta/admin/configurationManagement/configurationMonitors applies the Notebooks setting through an applyOnce baseline. | Found: applies a desired-state baseline once in applyOnce mode. ... POST /admin/configurationManagement/configurationMonitors ... baseline ... The desired-state baseline. | Fix: Keep the call. Append to controls[0].note and its rendered note: 'Request body: mode applyOnce; baseline.resources uses resourceType microsoft.copilot.copilotpagesnotebooks, resourceVersion 1, and properties.value "0" to disable or "1" to enable.' The resource and values are documented at https://learn.microsoft.com/graph/utcm-copilot-resources. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist's instruction to review Cloud Policy audit records has no corresponding controls-table row. | Found: Review Purview audit records for changes to Cloud Policy configurations ... Table rows cover Notebooks creation, direct licence assignment and a separate design switch only. | Fix: Remove the checklist bullet 'Review Purview audit records for changes to Cloud Policy configurations if Notebooks access is changed after rollout.' Keep the explanatory statement below the table about Cloud Policy changes being recorded when auditing is enabled.
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Copilot answers within the Notebook the user opens, using its content. | Found: As you work with Copilot, receive focused answers tailored to your notebook's content ... Open your notebook in the Microsoft Copilot app or OneNote. | Fix: Cite https://support.microsoft.com/topic/73048ee1-fd1d-4f7b-b850-b011029e09f2 for this statement, using the same source addition as the reference-permissions statement. | Source: https://support.microsoft.com/topic/73048ee1-fd1d-4f7b-b850-b011029e09f2
-->
