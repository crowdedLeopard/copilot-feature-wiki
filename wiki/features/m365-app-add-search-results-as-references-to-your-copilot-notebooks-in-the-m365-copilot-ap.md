---
title: "Microsoft 365 Copilot app: add Search results to a Copilot Notebook as references"
slug: "m365-app-add-search-results-as-references-to-your-copilot-notebooks-in-the-m365-copilot-ap"
roadmapId: 510100
topic: "modern-work"
products: ["Microsoft 365 app"]
summary: "Users of Copilot Notebooks can add an item from Search in the Microsoft 365 Copilot app to a notebook as a reference. It has launched; no admin action is needed, but sharing a notebook shares its referenced files."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with the licence Copilot Notebooks needs. The requirements page names the Microsoft Copilot or Copilot Chat licence; the Tenant Configuration Management page says Notebooks require a Microsoft 365 Copilot licence. Nothing specific to this option is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["copilot-notebooks","copilot-search","microsoft-copilot-app","m365-copilot","cloud-policy","sharing"]
sources:
  - title: "Microsoft 365 Roadmap 510100"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=510100"
    kind: "roadmap"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks permissions"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-permission"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes (October 27, 2026)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes#october-27,-2026"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes (September 23, 2026)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes#september-23,-2026"
    kind: "learn"
videos: []
related: ["copilot-notebooks","m365-app-add-references-to-your-copilot-notebooks-from-the-quick-access-section-in-search","m365-copilot-app-navigation-pane-update"]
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
    note: "Not configured = available. Users whose OneDrive creation is disabled cannot create Copilot Pages or Copilot Notebooks, regardless of this policy setting. Preview API; tenant-level policy only; AI Administrator."
  - governs: "Separate switch for adding Search results to a notebook"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this option alone at the time of writing (December 2026); the Notebooks policy above is the nearest control."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-05"
roadmapModified: "2026-11-11T00:53:22"
changes:
  - date: "2026-12-04"
    note: "New briefing: add Search results to a Copilot Notebook as references, launched, with the Copilot Notebooks policy as the nearest control."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: removed an unsupported detail about not opening the notebook, added the OneDrive-creation qualification to the Notebooks policy default, and reworded the Autonomy & actions bullet to the roadmap's description."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "15f83836708a1aa87e0fa57f10dc78eb"
---

## What's changing

Users can add a result from Search in the Microsoft 365 Copilot app to a Copilot Notebook as a reference. A reference is an item a notebook keeps as context for the work done in it.

Microsoft Learn does not describe this option on its own yet, so what follows about its behaviour is the roadmap's description: "Users can quickly add a Search result as a reference to a Copilot Notebook within the M365 Copilot app." Microsoft Learn documents no admin setting for this option at the time of writing (December 2026). The Cloud Policy setting that governs Copilot Notebooks as a whole, **Create and view Copilot Pages and Copilot Notebooks**, makes Notebooks creation and integration available to users when it is left **Not configured**, so people who can use Copilot Notebooks can use the option when they choose to. Users whose OneDrive creation is disabled cannot create Copilot Pages or Copilot Notebooks, regardless of this policy setting.

The Admin policies page says files added to Notebooks remain available in OneDrive and SharePoint where they're stored.

The roadmap item is marked Launched, in General Availability, with a target of April CY2026, for Desktop and Web in the Worldwide (Standard Multi-Tenant) cloud. A companion item adds references from the Quick Access section in Search: see [/features/m365-app-add-references-to-your-copilot-notebooks-from-the-quick-access-section-in-search/](/features/m365-app-add-references-to-your-copilot-notebooks-from-the-quick-access-section-in-search/).

## Why it matters

This makes notebooks quicker to fill, and so more likely to collect files from across the tenant. The governance point is sharing: Microsoft's permissions page says anyone a notebook is shared with gains access to all the files referenced in it, with access to linked files granted automatically where possible. A file a user finds in Search and adds in one step can therefore reach the people the notebook is later shared with, if the owner's permissions on that file allow the change.

If nobody acts, users who can use Copilot Notebooks have the option and use it when they choose. There is no switch for this option alone; the decision available is the one about Copilot Notebooks as a whole.

## Risk assessment

**Data exposure**
- Sharing a notebook gives recipients access to all the files referenced in it; the permissions page says some linked files might remain restricted if permissions can't be updated. Search makes it easier to add files from many locations, so a shared notebook can widen access to more files than its owner reviewed.
- Copilot Notebooks don't support external sharing, according to the permissions page, so this exposure stays inside the organisation.

**Security & identity**
- No change: Microsoft Learn describes no new identity, permission or connection for this option.

**Autonomy & actions**
- The roadmap describes a user adding a Search result as a notebook reference.

**Change & support**
- Expect questions from users about why colleagues can open files after a notebook is shared. Point them to how notebook sharing works rather than to this option.

## Cost and licensing

**Licence.** The Requirements for Copilot Pages and Copilot Notebooks page says users need the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks. The Tenant Configuration Management (preview) page says Copilot Notebooks also require a Microsoft 365 Copilot licence. The two pages word the requirement differently; check which applies to your users before relying on Copilot Chat alone.

**Meter.** No meter is documented for this option at the time of writing (December 2026).

**Not yet published.** Microsoft publishes no licence, price or meter specific to adding Search results to a notebook.

**Indirect costs.** User communication about notebook sharing.

## Scope

- **Users:** people who can use Copilot Notebooks in the Microsoft 365 Copilot app, which depends on their licence (see Cost and licensing) and the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop and Web, per the roadmap record.
- **Rollout:** the roadmap item is Launched, General Availability, target April CY2026.
- **Out of scope:** external users; the permissions page says Copilot Notebooks don't support external sharing.

## Governance guidance

### Before rollout
- Confirm who has Copilot Notebooks by checking the **Create and view Copilot Pages and Copilot Notebooks** setting in each Cloud Policy configuration in the Microsoft 365 Apps admin center.
- Decide whether any group should not use Copilot Notebooks, and scope a Disabled policy to that group with a higher priority than the All users policy.

### At rollout
- Tell Notebooks users that sharing a notebook gives recipients access to all the files referenced in it, including files added from Search.

### After rollout
- Allow up to 90 minutes for a policy change to take effect where policy configurations already existed, and up to 24 hours where none existed.
- Watch the Microsoft 365 Copilot release notes and Message center for a setting specific to adding Search results to notebooks.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Not configured = available. Users whose OneDrive creation is disabled cannot create Copilot Pages or Copilot Notebooks, regardless of this policy setting. Preview API; tenant-level policy only; AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&amp;preserve-view=true" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for adding Search results to a notebook</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this option alone at the time of writing (December 2026); the Notebooks policy above is the nearest control.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Copilot Notebooks policy governs the whole of Copilot Notebooks, not this option alone. When it is Disabled, the Admin policies page says the Notebooks module is hidden in the Microsoft Copilot app, existing items aren't deleted, files added to Notebooks remain available in OneDrive and SharePoint, and sharing links to Copilot Notebooks don't work.

The Graph route uses Tenant Configuration Management, a preview Microsoft Graph beta API. It works only on tenant-level policies: if the setting is configured in any group-level policy in the Microsoft 365 Apps admin center, applyOnce fails. The signed-in user needs at least the AI Administrator role.

## Open questions

- Which kinds of Search result (files, emails, sites, people) can be added to a notebook as a reference? Watch the Copilot Notebooks support pages and the Microsoft 365 Copilot release notes.
- Will Microsoft add a setting to turn off adding references from Search without disabling Copilot Notebooks? Watch Message center.
- Do users with only Copilot Chat get this option, given that the requirements page and the Tenant Configuration Management page word the Notebooks licence differently? Watch the requirements page.

<!-- rationale
risk: Low. It adds a shortcut for something users can already do in Copilot Notebooks; the files stay where they are and the existing Notebooks policy still governs who can use notebooks.
cost: Low. It comes with the licence Copilot Notebooks already needs; Microsoft publishes no separate licence or meter for this option, so the cost is user communication.
impact: Low. Only people who use Copilot Notebooks notice a new way to add references from Search; nothing changes for other users.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: adds in one step / behaviour: Adding a Search result to a notebook takes one step. | Found: Searched: Copilot Notebooks Search results add reference one step identity permissions connections. Read roadmap and release notes. The record says quickly; no Notebooks-specific passage establishes one step, and Workspaces steps cannot be transferred. | Fix: Replace 'A file a user finds in Search and adds in one step can therefore reach' with 'A file a user finds in Search and adds as a reference can therefore reach'.
- [unsupported, major] Risk assessment: Security & identity: No change / behaviour: Security and identity are unchanged by this option. | Found: Searched: Copilot Notebooks Search results add reference one step identity permissions connections. Read cpcn-requirements, cpcn-permission, cpcn-admin-configuration and release notes; none establishes unchanged identity, permissions or connections for this option. | Fix: Remove 'No change: ' from the Security & identity bullet, retaining 'Microsoft Learn describes no new identity, permission or connection for this option.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: Microsoft Learn does not describe this option on its own yet / absence: Microsoft Learn does not yet describe the Search-result reference option specifically for Copilot Notebooks. | Found: Searched: Copilot Notebooks add Search results references 510100 admin policy switch Graph. Read release notes and policy pages; searched release notes for 510100 and Notebooks renaming. December 15 describes Workspaces without identifying this item. | Fix: Replace 'Microsoft Learn does not describe this option on its own yet, so what follows about its behaviour is the roadmap's description:' with 'The roadmap describes this capability:'. The December 15 release notes describe a similar workflow under Copilot Workspaces but do not establish that it is this Notebooks item; do not transfer those steps or naming.
- [supported, minor] controls[0].api; Governance controls: API and automation / command: POST /beta/admin/configurationManagement/configurationMonitors can apply the Copilot Pages and Notebooks policy. | Found: or applies a desired-state baseline once in applyOnce mode. ... mode ... Optional; defaults to monitorOnly. ... POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors | Fix: Keep the call. Append to controls[0].note and its rendered copy: 'Set mode to applyOnce; in baseline.resources, use resourceType microsoft.copilot.copilotpagesnotebooks, resourceVersion 1 and properties.value "0" to disable or "1" to enable.' These properties and values are documented at https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true
-->
