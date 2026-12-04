---
title: "Copilot Notebooks on the web: redesigned navigation and a simpler flow for opening items"
slug: "m365-copilot-updated-copilot-notebooks-ux"
roadmapId: 516042
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Notebooks on the web has a redesigned interface with an updated navigation pane. It is launched and reaches Notebooks users without admin action; admins only need to brief help desks."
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
action: "none"
licensing:
  model: "included"
  notes: "Comes with the licence Copilot Notebooks already needs. Microsoft's pages word it differently: \"Microsoft Copilot or Copilot Chat license\", \"Microsoft Copilot license\" and \"Microsoft 365 Copilot license\". Nothing specific to the redesign is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["copilot-notebooks","microsoft-copilot-app","cloud-policy","m365-copilot","microsoft-graph"]
sources:
  - title: "Microsoft 365 Roadmap 516042"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516042"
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
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-notebooks","cloud-policy","m365-app-new-copilot-notebooks-design-in-the-m365-copilot-app-android","m365-copilot-app-navigation-pane-update"]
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
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Not configured = available. Graph: TCM preview, tenant-level policies only; body sets mode applyOnce and resourceType microsoft.copilot.copilotpagesnotebooks with value \"0\" or \"1\". Does not select the interface."
  - governs: "Choice between the previous and the redesigned Notebooks interface"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no setting for this at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-12-04"
    note: "New briefing: launched web redesign of Copilot Notebooks, with the Cloud Policy setting that governs Notebooks and its Graph beta route."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 49 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 46
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "f51578d450bb76b418fc65747ac4ab58"
---

## What's changing

Copilot Notebooks on the web has a redesigned interface. The roadmap item states that users will find "an updated, streamlined UX flow within Copilot Notebooks".

Microsoft's Microsoft 365 Copilot release notes, in the entry dated August 25, 2026, describe it as shipped: "The Copilot Notebooks user experience has been revamped with a streamlined flow for opening items and navigating the product." The same entry says that previously users faced a more complex and less cohesive interface, and its suggested steps are to open Copilot Notebooks from the Microsoft 365 app launcher, use the updated navigation pane to browse notebooks and sections, and open and edit notebook items with the new controls.

The redesign replaces the previous interface for users who have Notebooks; Microsoft documents no setting to keep the old one. The roadmap record shows the item as Launched, with a preview date of November CY2025 and a general availability target of February CY2026, on the Web platform, in the Worldwide (Standard Multi-Tenant) cloud. The release notes entry that lists it is dated August 25, 2026, later than the roadmap target.

## Why it matters

For a service owner this is a support and communication change, not a governance one. Users who already work in Notebooks will find items in different places, so expect questions to the help desk about where notebooks, sections and references have gone, and expect internal guides and screenshots of the old layout to be out of date.

The one real trap is confusing the redesign with a policy effect. Where the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** is Disabled for a user, Microsoft says the Notebooks module is hidden in the Microsoft Copilot app. A user under that policy who reports "Notebooks disappeared" is seeing the policy, not the new design.

## Risk assessment

**Data exposure**
- No change described. The release notes describe a new flow for opening items and navigating; Notebooks content stays in the user-owned SharePoint Embedded container the requirements page describes, as `.pod` files.

**Security & identity**
- No change described. Microsoft names no new sign-in, permission or sharing behaviour for the redesign.

**Autonomy & actions**
- No change described. The redesign adds no action that Copilot takes on its own, according to the release notes entry.

**Change & support**
- Users lose familiar navigation: the release notes point to an updated navigation pane and new controls for opening items. Help-desk scripts and training material written for the old layout will mislead.
- Microsoft documents no setting to keep the previous interface, so the only tenant lever is the Cloud Policy setting that turns Notebooks on or off as a whole (first row of the controls table).

## Cost and licensing

**Licence.** Copilot Notebooks needs a Copilot licence, and the redesign comes with it. Microsoft's pages word the requirement differently: the licence section of *Requirements for Copilot Pages and Copilot Notebooks* says users need the "Microsoft Copilot or Copilot Chat license", the at-a-glance table on the same page says "Microsoft Copilot license", and the Graph Tenant Configuration Management reference says Copilot Notebooks also require a "Microsoft 365 Copilot license". Check which licences your Notebooks users hold against the current wording.

**Meter.** No meter is documented for Notebooks or for this redesign at the time of writing (December 2026).

**Storage.** Notebooks create `.pod` files in the user-owned SharePoint Embedded container, and Microsoft says storage counts against the organisation's SharePoint quota. The redesign does not change that.

**Indirect cost.** Help-desk time and updates to user guides.

**Not yet published.** Nothing on licensing or cost specific to the redesign.

## Scope

- **Users:** people who can use Copilot Notebooks on the web, which requires the Copilot licence described under Cost and licensing.
- **Products:** the roadmap record lists the Microsoft 365 app and Microsoft Copilot (Microsoft 365).
- **Platform:** Web, per the roadmap record and the release notes entry.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Who configures:** the Cloud Policy setting that governs Notebooks is managed in the Microsoft 365 Apps admin center, where Microsoft recommends the Office Apps Administrator role; Security Administrator and Global Administrator are also supported.
- **Out of scope:** Microsoft documents no setting for the redesign itself.

## Governance guidance

### Before rollout
- Check in the Microsoft 365 Apps admin center whether any policy configuration sets **Create and view Copilot Pages and Copilot Notebooks** to Disabled, and at which scope and priority.
- Update help-desk scripts and user guides that show the old Notebooks navigation.

### At rollout
- Tell Notebooks users on the web that the navigation pane and the way items open have changed, and point them to the release notes entry dated August 25, 2026.
- Send requests to restore the old layout to Microsoft feedback: Microsoft documents no tenant setting for it.

### After rollout
- Separate "Notebooks are missing" tickets caused by a Disabled policy, which hides the Notebooks module, from navigation questions about the redesign.
- Confirm, before scripting the Notebooks setting through the Graph beta Tenant Configuration Management API, that the setting is not also configured in a group-level policy, which makes applyOnce fail.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Not configured = available. Graph: TCM preview, tenant-level policies only; body sets mode applyOnce and resourceType microsoft.copilot.copilotpagesnotebooks with value &quot;0&quot; or &quot;1&quot;. Does not select the interface.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Choice between the previous and the redesigned Notebooks interface</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no setting for this at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**What the table controls.** The Cloud Policy setting turns Copilot Pages and Copilot Notebooks on or off for a scope; it does not choose between the old and new Notebooks interface. Left Not configured, creation and integration are available to users. Disabling it hides the Notebooks module in the Microsoft Copilot app, does not delete existing Pages and Notebooks, and breaks sharing links to Copilot Notebooks.

**Timing.** A change takes up to 90 minutes to apply where policy configurations already existed, and up to 24 hours where none did.

**Roles.** Office Apps Administrator is the recommended role for Cloud Policy. For the Graph route, AI Administrator is the least-privileged role for the signed-in user for remediation and applyOnce.

**Graph route limits.** Tenant Configuration Management is in preview in Microsoft Graph beta, supports these settings only in tenant-level policies, and the monitor mode defaults to monitorOnly, which detects drift without applying it.

## Open questions

- Which licence wording for Copilot Notebooks is current: "Microsoft Copilot or Copilot Chat", "Microsoft Copilot" or "Microsoft 365 Copilot"? Watch *Requirements for Copilot Pages and Copilot Notebooks* on Microsoft Learn.
- Do notebooks and references created before the redesign open in the new flow unchanged, or do any items move or need re-adding? Watch the Microsoft 365 Copilot release notes.
- Will Microsoft add a setting, in Cloud Policy or the Microsoft 365 admin center, to hold back interface changes to Notebooks? Watch *Admin policies for Copilot Pages and Copilot Notebooks* and Message center.

<!-- rationale
risk: Low. The change is to the Notebooks interface only; Microsoft describes a new flow for opening items and navigating, not new data access or new actions.
cost: Low. The only cost the sources show is help-desk and training time; Copilot Notebooks keeps the Microsoft Copilot licence requirement its requirements page names, and nothing specific to the redesign is published.
impact: Medium. Users who open Copilot Notebooks on the web see the new navigation, but Notebooks needs a Copilot licence, so it is the licensed Notebooks users who notice.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; What's changing / default: The redesign is on by default and replaces the previous interface without administrator action. | Found: Searched: '"Copilot Notebooks" "516042" "default"'; '"Copilot Notebooks" "redesign" "automatically"'; opened release-notes, cpcn-admin-configuration and configure-copilot-admin-center. They describe the revamped UX and general availability policy, not the redesign's rollout default. | Fix: Set defaultState to "unknown". Replace the summary with "Copilot Notebooks on the web has a redesigned interface with an updated navigation pane. The roadmap lists it as launched; brief help desks on the changed navigation." Replace "The redesign replaces the previous interface for users who have Notebooks" with "Microsoft has not stated the redesign's rollout default".
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: According to the release notes, the redesign adds no action that Copilot takes on its own. | Found: Searched: '"516042" "permissions" "autonomous"'; read the release-notes entry for 516042. It describes navigation and opening/editing items, but does not state that no autonomous action is added. | Fix: Replace "The redesign adds no action that Copilot takes on its own, according to the release notes entry" with "The release notes entry describes no new autonomous action".
- [unsupported, major] Cost and licensing: Storage; Risk assessment: Data exposure / behaviour: The redesign does not change the existing storage arrangement or quota treatment. | Found: Searched: 'Copilot Notebooks licensing pricing meter credits updated UX 516042'; read release-notes and cpcn-requirements. Requirements establish current storage and quota treatment, but neither source describes a before-and-after storage comparison for this redesign. | Fix: Remove "The redesign does not change that" from Cost and licensing. In Risk assessment replace "Notebooks content stays in" with "The requirements page describes Notebooks content as stored in"; retain the documented current container and .pod file facts.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls: What the table controls / default: Leaving the Cloud Policy setting Not configured makes Pages and Notebooks creation and integration available. | Found: Not configured: Copilot Pages and Copilot Notebooks creation and integration are available to the users. ... If your organization disabled the creation of OneDrive ... these people ... can't create Copilot Pages or Copilot Notebooks. | Fix: Qualify "Not configured = available" in controls[0].note as "Not configured = available, except that users for whom OneDrive creation is disabled cannot create Pages or Notebooks". Add the same exception to the sentence beginning "Left Not configured". The policy path and values do not change. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
-->
