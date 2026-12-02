---
title: "Microsoft 365 Copilot app: add Search Quick Access items to a Copilot Notebook"
slug: "m365-app-add-references-to-your-copilot-notebooks-from-the-quick-access-section-in-search"
roadmapId: 510099
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Users of Copilot Notebooks can add an item from the Quick Access section in Search straight to a notebook as a reference. It has launched; no admin action is needed, but sharing a notebook shares access to its referenced files."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Comes with the licence Copilot Notebooks needs. The requirements page names the Microsoft Copilot or Copilot Chat licence; the Tenant Configuration Management page says Notebooks require a Microsoft 365 Copilot licence. Nothing specific to this option is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["copilot-notebooks","copilot-search","m365-copilot","cloud-policy","sharing","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 510099"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=510099"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks permissions"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-permission"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    kind: "learn"
  - title: "Which users hold a licence that gives them Copilot Notebooks (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a licence that gives them Copilot Notebooks (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["copilot-notebooks","cloud-policy","m365-copilot-app-navigation-pane-update","teams-meetings-in-copilot-notebooks","licensing"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    note: "Default Enabled. Preview API: body sets mode applyOnce, resource microsoft.copilot.copilotpagesnotebooks (0 or 1); tenant-level policy only; fails if set in any group-level policy; AI Administrator."
  - governs: "Which users hold a licence that gives them Copilot Notebooks"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License or User Administrator. Governs all of Copilot Notebooks, not this option alone."
  - governs: "Separate switch for adding references from Search Quick Access"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this option alone at the time of writing (November 2026); the Notebooks policy above is the nearest control."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-09-16T22:57:03"
changes:
  - date: "2026-11-30"
    note: "New briefing: Add to > Notebook from Search Quick Access, launched, with the Copilot Notebooks policy and licence controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: the Graph route now notes it fails if the setting is in any group-level policy; sharing statements now say referenced files open to recipients only where permissions can be updated; removed unsupported sign-in and two-click claims."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "f3142c55b8460cb802ad055a39c89411"
---

## What's changing

Users can add an item to a Copilot Notebook as a reference without opening the notebook first. In the Microsoft Copilot app, they go to **Search**, open the context menu (…) next to an item in the **Quick Access** section, and select **Add to > Notebook**, then choose the notebook. Microsoft's release notes say that previously adding references required navigating through multiple menus within the notebook interface.

A reference is a file or other item that Copilot uses as context for the notebook's chats and outputs. Microsoft's release notes describe the option as available to users now, and the Copilot Notebooks policy that governs it is enabled by default, so users who can use Copilot Notebooks get it without any admin action.

The roadmap item is **Launched**, General Availability, with a target of November CY2025, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. The Microsoft 365 Copilot release notes for September 23, 2026 list it, tagged Web only; the roadmap also lists Desktop.

## Why it matters

The feature makes it quicker to pull a file into a notebook, and that matters because of how notebook sharing works: Microsoft's permissions page says anyone a notebook is shared with gains access to all the files referenced in it, with access to linked files granted automatically where possible. A file added from Search can therefore become accessible to notebook recipients when its permissions can be updated. Expect some users to be surprised that sharing a notebook changed a file's permissions.

If nobody acts, the option is there for every user who can use Copilot Notebooks. The documented admin levers over it are the policy that governs Copilot Notebooks as a whole and the licence that gives users Notebooks.

## Risk assessment

**Data exposure**
- Sharing a notebook grants the people it is shared with access to all its referenced files, where permissions can be updated. Faster reference-adding from Search means more files are likely to be in notebooks that get shared. Copilot Notebooks don't support external sharing, so this widens access inside the organisation, not to guests.

**Security & identity**
- Notebooks and their content sit in the user-owned SharePoint Embedded container that Loop My workspace also uses.

**Autonomy & actions**
- No change: the user chooses each item and each notebook; Copilot takes no action on its own here.

**Change & support**
- Users who have Notebooks turned off by policy have the Notebooks module hidden in the Microsoft Copilot app. How the Quick Access menu behaves for them is not documented, so expect occasional questions about a missing option.
- In the SharePoint admin center, PowerShell and Purview audit data, notebook storage appears under the application name Loop, which can confuse anyone investigating notebook activity.

## Cost and licensing

- **Licence.** The [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) says users need the Microsoft Copilot or Copilot Chat license for Copilot Notebooks. The [Tenant Configuration Management Copilot resources page](https://learn.microsoft.com/graph/utcm-copilot-resources) says Copilot Notebooks also require a Microsoft 365 Copilot license. The two pages differ; check which applies to your users before relying on Copilot Chat alone.
- **Meter.** Microsoft publishes no meter or separate licence for adding references from Search at the time of writing (November 2026).
- **Indirect costs.** Communication to notebook users about what sharing does to referenced files.

## Scope

- **Users:** people who can use Copilot Notebooks, which depends on their Microsoft Copilot licence (see Cost and licensing) and on the **Create and view Copilot Pages and Copilot Notebooks** policy.
- **Surface:** Search in the Microsoft Copilot app, Quick Access section.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop and Web on the roadmap; the release notes tag the entry Web.
- **Rollout:** launched; no admin opt-in is described.
- **Roles:** the Cloud Policy page asks for Microsoft 365 admin credentials; licence assignment needs at least a License or User Administrator.

## Governance guidance

### Before rollout
- Confirm which users hold a licence that gives them Copilot Notebooks, given the two Microsoft pages name different licences.
- Check the **Create and view Copilot Pages and Copilot Notebooks** setting in Cloud Policy for any group that should not use notebooks.

### At rollout
- Tell notebook users that sharing a notebook grants access to referenced files where possible, including files added from Search; some files remain restricted if permissions cannot be updated.
- Point users to the Add to > Notebook option in Search Quick Access as the quicker route, so support calls are about sharing rather than navigation.

### After rollout
- Review shared notebooks that hold sensitive files when a file owner reports unexpected access, remembering that the container shows as Loop in SharePoint and Purview tools.
- Allow up to 90 minutes, or 24 hours where no policy configuration existed before, after changing the Notebooks policy before checking its effect.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Default Enabled. Preview API: body sets mode applyOnce, resource microsoft.copilot.copilotpagesnotebooks (0 or 1); tenant-level policy only; fails if set in any group-level policy; AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&amp;preserve-view=true" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a licence that gives them Copilot Notebooks</strong><br><small>User</small><br><small class="controls__note">Needs at least License or User Administrator. Governs all of Copilot Notebooks, not this option alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for adding references from Search Quick Access</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this option alone at the time of writing (November 2026); the Notebooks policy above is the nearest control.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy setting switches all of Copilot Notebooks, not the Search route alone. When it is disabled, the Notebooks module is hidden, existing notebooks aren't deleted and sharing links to notebooks don't work. Policies apply by priority when several cover the same users; lower numbers are evaluated first. The Graph route through Tenant Configuration Management is in preview, works only where the setting is in a tenant-level policy, and needs the AI Administrator role for the signed-in user. Before using TCM, ensure this setting is not configured in any group-level policy in the Microsoft 365 Apps admin center; if it is, applyOnce fails for this resource.

## Open questions

- Does the Add to > Notebook option appear in the Microsoft Copilot app on Windows and Mac, as the roadmap's Desktop platform suggests, or only on the web, as the release notes tag it? Watch the Microsoft 365 Copilot release notes.
- Which licence gives a user Copilot Notebooks, and with it this option: the Microsoft Copilot or Copilot Chat licence on the requirements page, or the Microsoft 365 Copilot licence on the Tenant Configuration Management page?
- Which kinds of Quick Access item (files, emails, meetings) can be added to a notebook from Search?
- What do users whose Notebooks policy is disabled see on the Quick Access context menu?

<!-- rationale
risk: Low. This is a shorter route to an existing Copilot Notebooks action; the exposure that matters, that sharing a notebook gives access to its referenced files, already applies to every notebook.
cost: Low. Copilot Notebooks needs a Microsoft Copilot licence, and Microsoft publishes no licence or meter specific to this option; the only new cost is telling users how notebook sharing treats references.
impact: Low. Only people who use Copilot Notebooks and open the context menu on a Quick Access item in Search notice the new Add to > Notebook option.
-->

<!-- verifier-findings (2026-12-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Copilot takes no action on its own here. | Found: Searched: Copilot Notebooks Quick Access automatically autonomous add references context sources. Read release-notes and cpcn-admin-configuration; the documented user selections do not establish an explicit guarantee against autonomous action. | Fix: Replace the bullet with 'The documented route requires the user to select a Quick Access item and choose the destination notebook.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / behaviour: Notebooks and their content reside in the user-owned SharePoint Embedded container also used by Loop My workspace. | Found: Copilot Pages (`.page` files) and Copilot Notebooks are stored in the same user-owned SharePoint Embedded container used by Loop My workspace. | Fix: Replace the storage bullet with: 'Microsoft documentation differs: the admin policies page describes the shared Loop SharePoint Embedded container, but the storage page says Pages and Notebooks are stored in OneDrive for Business and only those created before November 2025 remain in that container.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage alongside the existing admin policies source. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] Risk assessment: Change & support; Governance guidance: After rollout / behaviour: Notebook storage appears under the application name Loop in SharePoint admin center, PowerShell and Purview audit data. | Found: In the SharePoint admin center, PowerShell, and Purview audit data, this container always appears with an application name of `Loop` | Fix: Narrow both occurrences to 'Legacy notebooks created before November 2025 use a SharePoint Embedded container shown as Loop in SharePoint admin center, PowerShell and Purview audit data; the storage page says newer notebooks are in OneDrive for Business.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage and acknowledge that the admin policies page still describes container storage without this distinction. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] controls[0].api; controls[0].note; Governance controls / command: POST /beta/admin/configurationManagement/configurationMonitors in applyOnce mode can apply the microsoft.copilot.copilotpagesnotebooks setting with disable/enable values 0 and 1. | Found: Create a new configurationMonitor object that runs periodically in the background at a scheduled frequency to detect configuration drift in `monitorOnly` mode, or applies a desired-state baseline once in `applyOnce` mode. | Fix: Keep the endpoint. Replace 'body sets mode applyOnce, resource microsoft.copilot.copilotpagesnotebooks (0 or 1)' with 'body sets mode applyOnce and a baseline resource with resourceType microsoft.copilot.copilotpagesnotebooks, resourceVersion 1 and properties.value "0" to disable or "1" to enable', as documented at https://learn.microsoft.com/graph/utcm-copilot-resources. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true
-->
