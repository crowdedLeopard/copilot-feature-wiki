---
title: "Microsoft Copilot app: new Copilot Notebooks design for GCC, GCC High and DoD"
slug: "onenote-new-copilot-notebooks-design-in-the-m365-copilot-app-dod-gcc-gcc-high"
roadmapId: 569203
topic: "modern-work"
products: ["OneNote"]
summary: "Microsoft plans a lighter Copilot Notebooks design in the Microsoft Copilot app for GCC, GCC High and DoD, grouping chats, creations and references. Admins should brief Notebook users and check the Notebooks Cloud Policy setting."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "add-on"
  notes: "The Microsoft Copilot service description says a Microsoft 365 Copilot licence (an add-on plan) is required for Copilot Notebooks, which it lists for GCC, GCC High and DoD. The Pages and Notebooks requirements page instead names the Microsoft Copilot or Copilot Chat licence."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-notebooks","onenote","microsoft-copilot-app","m365-copilot","cloud-policy","sharepoint-embedded","licensing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 569203"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569203"
    kind: "roadmap"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Whether users can create and view Copilot Notebooks (and Copilot Pages), including in the Microsoft Copilot app (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Which users hold the licence Copilot Notebooks require (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the licence Copilot Notebooks require (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["copilot-notebooks","m365-app-new-copilot-notebooks-design-in-the-m365-copilot-app-android","cloud-policy","onenote-copilot-notebooks-available-in-onenote-on-web","licensing"]
controls:
  - governs: "Whether users can create and view Copilot Notebooks (and Copilot Pages), including in the Microsoft Copilot app"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Default Enabled. API: TCM preview, applyOnce mode, resource microsoft.copilot.copilotpagesnotebooks with value 0 or 1, tenant-level policies only; AI Administrator for the signed-in user."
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
    note: "The service description requires a Microsoft 365 Copilot licence for Notebooks; the requirements page names the Microsoft Copilot or Copilot Chat licence."
  - governs: "Separate switch for the new Notebooks design in the Microsoft Copilot app"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026); the combined Pages and Notebooks setting is the nearest control."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-08-11T22:53:53"
changes:
  - date: "2026-12-06"
    note: "New briefing on the Copilot Notebooks redesign for GCC, GCC High and DoD, with the Notebooks Cloud Policy setting, its Graph call and Microsoft's differing licence wording."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 52
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "ddb92bbbe5e25435d8b29464d092b9ff"
---

## What's changing

Microsoft plans a new, lighter Copilot Notebooks design in the Microsoft Copilot app (formerly the Microsoft 365 Copilot app) for GCC, GCC High and DoD tenants. The roadmap item states that users can organise related chats, output creations and references into a persistent AI workspace, and that Copilot uses the Notebook's accumulated context to ground its responses, so work carries on across sessions. The fuller, workspace-forward Notebooks experience stays in OneNote.

Microsoft Learn does not describe the government-cloud version of this design yet, so what follows about its behaviour is the roadmap's description. Microsoft's Microsoft 365 Copilot release notes for September 23, 2026 list the same design for the commercial web app (roadmap item 562662) and describe it as a place where users "can quickly chat with Copilot, explore references, and create artifacts", with the full-featured experience remaining in OneNote.

Copilot Notebooks themselves are not new to these clouds: the Microsoft Copilot service description lists Copilot Notebooks as available in GCC, GCC High and DoD. Microsoft has not described an opt-in for the new design, and the Cloud Policy setting that governs Notebooks, **Create and view Copilot Pages and Copilot Notebooks**, defaults to Enabled.

The roadmap record shows the item as In development, General Availability, for Desktop and Web, with a target of September CY2026. That target has passed while the status is unchanged, so expect a later date.

## Why it matters

This is a redesign of something Notebook users already have, so it reaches them without an administrator choosing it: the governing setting is Enabled unless a policy says otherwise. The administrative work is communication. Users who have built Notebooks will find a different, chat-first layout in the Copilot app and need to know that the fuller experience is still in OneNote.

Nothing in the roadmap text changes where Notebook content is stored or who can switch Notebooks off. Tenants that have already disabled Notebooks for some groups through Cloud Policy keep that position; tenants that never set it should decide now, before the new design makes Notebooks more prominent in the app.

## Risk assessment

**Data exposure**
- Notebooks create .pod files in the same user-owned SharePoint Embedded container used by Loop My workspace, and that storage counts against the organisation's SharePoint quota. The roadmap item describes no new storage location for the redesign.
- Copilot grounds answers on the Notebook's accumulated chats and references, so a Notebook gathers related material in one place. Files added to a Notebook stay in OneDrive and SharePoint, where their existing permissions apply.

**Security & identity**
- No change described: the roadmap item names no new identity, permission or connection.
- In the SharePoint admin centre, PowerShell and Purview audit data the container's application name is always `Loop`, with no separate Notebooks filter, so security reviews must look for Loop.

**Autonomy & actions**
- No change described: the roadmap item describes Copilot answering within the Notebook, not acting on its own.

**Change & support**
- Users moving between the Copilot app and OneNote will see two Notebooks experiences of different depth; expect questions about which to use.
- Disabling the Notebooks setting hides the Notebooks module in the Microsoft Copilot app and stops sharing links to Notebooks working, so a late decision to switch it off has a visible user impact.

## Cost and licensing

**Licence.** The Microsoft Copilot service description marks Copilot Notebooks as a Microsoft 365 Copilot (Premium) feature: "A Microsoft 365 Copilot license is required to access this feature", and describes Microsoft 365 Copilot as an add-on plan. The Tenant Configuration Management reference also says Notebooks require a Microsoft 365 Copilot licence. The *Requirements for Copilot Pages and Copilot Notebooks* page, however, says users need the Microsoft Copilot or Copilot Chat licence. The two pages disagree; budget on the service description, which is the page that covers GCC, GCC High and DoD.

**Meter.** Microsoft publishes no separate price or meter for the new design at the time of writing (December 2026).

**Indirect costs.** Notebook storage counts against the organisation's SharePoint quota (requirements page). Expect help-desk and adoption time while users learn the new layout.

## Scope

- **Users:** people who can use Copilot Notebooks in the Microsoft Copilot app; see Cost and licensing for the licence wording.
- **Clouds:** GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Desktop and Web, per the record. The service description says the Microsoft Copilot app isn't available as a Mac desktop app for GCC, GCC High and DoD.
- **Prerequisites:** if OneDrive creation is disabled for a user, that user can't create Copilot Notebooks, whatever the Cloud Policy setting says.
- **Out of scope:** the OneNote Notebooks experience, which the roadmap says remains available.

## Governance guidance

### Before rollout
- Check the **Create and view Copilot Pages and Copilot Notebooks** setting in the Microsoft 365 Apps admin center and confirm which groups, if any, have it Disabled.
- Confirm which users hold a Microsoft 365 Copilot licence, since the service description requires it for Notebooks.
- Brief Notebook users that the Copilot app is moving to a lighter design and that the fuller experience stays in OneNote.

### At rollout
- Watch Message center for a post on this roadmap item and its rollout window, since the September CY2026 target has passed.
- Allow up to 90 minutes (or 24 hours where no policy configuration existed before) for any Cloud Policy change to reach users.

### After rollout
- Review SharePoint quota use for the Loop container that holds Notebook files.
- Collect user questions about the two Notebooks experiences and update adoption material.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks (and Copilot Pages), including in the Microsoft Copilot app</strong><br><small>Group</small><br><small class="controls__note">Default Enabled. API: TCM preview, applyOnce mode, resource microsoft.copilot.copilotpagesnotebooks with value 0 or 1, tenant-level policies only; AI Administrator for the signed-in user.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the licence Copilot Notebooks require (direct assignment)</strong><br><small>User</small><br><small class="controls__note">The service description requires a Microsoft 365 Copilot licence for Notebooks; the requirements page names the Microsoft Copilot or Copilot Chat licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the new Notebooks design in the Microsoft Copilot app</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026); the combined Pages and Notebooks setting is the nearest control.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The Cloud Policy setting governs Copilot Pages and Copilot Notebooks together; Microsoft Learn documents no separate setting for the new design or for Notebooks alone at the time of writing (December 2026). Disabling it hides the Notebooks module but does not delete existing Notebooks.
- Notebooks share a container with Loop My workspace. To stop that container being created, disable both this setting and the Loop **Create Loop workspaces in Loop** policy for the same users.
- The Graph call uses Tenant Configuration Management (preview) in `applyOnce` mode. It works only for tenant-level Cloud Policy settings and fails if the setting is also in a group-level policy. **AI Administrator** is the least-privileged role for the signed-in user. The reference lists this API for US Government L4 and L5 (DOD).
- Group-level Cloud Policy priority decides which value a user gets: lower priority numbers are evaluated first.

## Open questions

- When will the government-cloud design reach GCC, GCC High and DoD tenants now that the September CY2026 target has passed? Watch the roadmap item and Message center.
- Which licence does Microsoft intend for Copilot Notebooks in government clouds, given that the service description and the requirements page differ? Watch both pages.
- Will Notebooks created in the new Copilot app design open in the OneNote experience, and the reverse, in GCC, GCC High and DoD?
- Will Microsoft add a setting that controls the Copilot app design separately from the combined Pages and Notebooks setting?

<!-- rationale
risk: Low. The design reorganises Copilot Notebooks, which are already listed as available in GCC, GCC High and DoD; Notebook files stay in the same user-owned storage and the existing Cloud Policy setting still governs them.
cost: Low. Microsoft publishes no separate price for the redesign; the service description already requires a Microsoft 365 Copilot licence for Copilot Notebooks, so the new cost is user communication and support time.
impact: Medium. Users who already work in Copilot Notebooks in the Microsoft Copilot app will see a different layout; users without Notebooks access notice nothing.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters: first paragraph / default: The government-cloud redesign is on by default and reaches existing Notebook users without an administrator choosing it. | Found: Searched: 'Copilot Notebooks new design default'; 'Copilot Notebooks new design GCC GCC High DoD 569203 automatically default opt in separate disable policy Graph'. Roadmap, release-notes and cpcn-admin-configuration state no automatic-arrival default for this government-cloud redesign. | Fix: Set defaultState to unknown. Replace 'so it reaches them without an administrator choosing it: the governing setting is Enabled unless a policy says otherwise' with 'Microsoft has not stated what happens on arrival for this government-cloud redesign. The existing Create and view Copilot Pages and Copilot Notebooks policy defaults to Enabled.' Keep prepare as the judgement for a planned redesign.
- [unsupported, blocker] What's changing: second paragraph / availability: The September 23, 2026 release-notes entry for roadmap item 562662 specifically describes the commercial cloud. | Found: Searched: '562662 commercial Notebooks'; 'site:learn.microsoft.com/microsoft-365/copilot/release-notes September 23 2026 Notebooks 562662'. Read the release-notes entry: it identifies Web and roadmap 562662 but does not state a commercial-cloud scope. | Fix: Remove 'commercial' from 'list the same design for the commercial web app'; the cited release notes document the web design without identifying its cloud scope.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: first paragraph / behaviour: The Microsoft Copilot app was formerly called the Microsoft 365 Copilot app. | Found: The Microsoft 365 Copilot app is now called Microsoft Copilot. | Fix: Add https://learn.microsoft.com/copilot/plan/copilot-app-overview to sources for the app's name change. | Source: https://learn.microsoft.com/copilot/plan/copilot-app-overview
- [supported, minor] Risk assessment: Data exposure; Governance controls; rationale: risk / behaviour: Notebooks create .pod files in the user-owned SharePoint Embedded container shared with Loop My workspace. | Found: Copilot Pages create .page files and Copilot Notebooks create .pod files, both stored in the same user-owned SharePoint Embedded container used by Loop My workspace. | Fix: Add: 'Microsoft's storage page instead says Pages and Notebooks are stored in OneDrive for Business, with only those created before November 2025 remaining in SharePoint Embedded.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage and acknowledge the disagreement wherever the rationale treats all Notebook files as remaining in the shared container. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Risk assessment: Data exposure; Cost and licensing: Indirect costs; Governance guidance: After rollout / cost: Notebook storage counts against the organisation's SharePoint quota. | Found: Storage counts against your organization's SharePoint quota. | Fix: Add: 'The storage page instead says current Pages and Notebooks count against the user's OneDrive storage limit; it assigns the organisation's SharePoint quota to legacy items created before November 2025.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage; qualify the After rollout quota-review instruction as applying to legacy containers. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Risk assessment: Data exposure / applicability: Existing SharePoint and OneDrive permissions apply to Copilot's access to those files. | Found: Copilot respects existing SharePoint and OneDrive permissions. If content is already overshared, Copilot can surface it to anyone who has access. | Fix: Cite https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing. Add the qualification 'Sharing a Notebook can grant access to linked files automatically where possible' from https://learn.microsoft.com/microsoft-365/loop/cpcn-permission, and cite that page, so 'existing permissions apply' is not read as a promise that Notebook sharing preserves unchanged file permissions. | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing#how-sharepoint-and-onedrive-access-controls-affect-copilot
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; controls[1].note; rationale: cost / licensing: The service description requires a Microsoft 365 Copilot licence for Notebooks and describes that licence as an add-on plan. | Found: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. Copilot Notebooks^2^ Microsoft 365 Copilot (Premium) features: A Microsoft 365 Copilot license is required to access this feature. | Fix: Add: 'The current Copilot licensing page also says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education subscription plans.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options; retain the attribution to the service description rather than treating add-on purchase as the only entitlement route. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] Governance controls: second bullet / applicability: Preventing creation of the shared container requires disabling both the combined Pages and Notebooks policy and Create Loop workspaces in Loop for the same users. | Found: The shared container is created when either the Copilot Pages and Copilot Notebooks policy or the Loop Create Loop workspaces in Loop policy allows creation for the user. To prevent the container from being created, disable both policies for the same user. | Fix: Add: 'The storage page limits this shared-container description to legacy Pages and Notebooks created before November 2025; it says current items use OneDrive for Business.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage and retain the container-control advice specifically for legacy storage. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist tells administrators to review SharePoint quota use, but the controls table has no row for that check. | Found: After rollout: 'Review SharePoint quota use for the Loop container that holds Notebook files.' The table contains only the Pages/Notebooks creation policy, direct licence assignment and a separate-design-switch absence. | Fix: Remove the After rollout bullet 'Review SharePoint quota use for the Loop container that holds Notebook files': it names a quota check that has no controls-table row.
-->
