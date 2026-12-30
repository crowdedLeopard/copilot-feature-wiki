---
title: "Copilot Notebooks: Recommended Notebooks suggest new notebooks from recent work activity"
slug: "m365-copilot-recommended-notebooks-in-copilot-notebooks"
roadmapId: 529842
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans Recommended Notebooks so users can start a Copilot Notebook from their recent work activity on the web. Admins should check the existing Cloud Policy setting for Copilot Notebooks, which governs notebook creation."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Copilot Notebooks require the Microsoft Copilot licence, or per the same page's licence section the Microsoft Copilot or Copilot Chat licence. Nothing specific to Recommended Notebooks is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-notebooks","m365-copilot","cloud-policy","microsoft-365-apps","sharepoint-embedded","personalisation"]
sources:
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks permissions"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-permission"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 529842"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529842"
    kind: "roadmap"
videos: []
related: ["copilot-notebooks","cloud-policy","onenote-suggested-artifact-creation-in-copilot-notebooks","m365-app-add-references-to-your-copilot-notebooks-from-the-quick-access-section-in-search","m365-copilot-app-navigation-pane-update"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks, including notebooks started from a recommendation"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "UI: All users or a group; Not configured behaves as Enabled. API (preview): tenant-level only; mode applyOnce, resource microsoft.copilot.copilotpagesnotebooks, value 0 or 1; fails if set in a group-level policy."
  - governs: "Separate switch for Recommended Notebooks while keeping Copilot Notebooks"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents only the two Cloud Policy settings for Copilot Pages and Copilot Notebooks; neither is specific to recommendations."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-02"
roadmapModified: "2025-12-19T23:00:49"
changes:
  - date: "2026-12-01"
    note: "New briefing: Recommended Notebooks in Copilot Notebooks, with the Cloud Policy control that governs notebook creation and the licence the requirements page names."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 50 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the notebook-sharing statements to Microsoft's qualified wording, narrowed the data-path and identity statements, reworded the impact rationale, and removed two after-rollout steps with no matching control."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the Copilot Notebooks control row: added the preview Microsoft Graph Tenant Configuration Management call (tenant-level only) in place of the automation gap, and added the TCM reference's Microsoft 365 Copilot licence wording."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 64
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "84e9b9b4c04a27948545eb6133553fbd"
---

## What's changing

Microsoft plans to add **Recommended Notebooks** to Copilot Notebooks: suggested new notebooks, based on a user's recent work activity, that the user can create quickly. The roadmap item lists the Microsoft 365 app and Microsoft Copilot (Microsoft 365) as products and the web as the platform.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not said which activity the recommendations draw on (files, emails, meetings or chats), whether a recommended notebook arrives with references already added, or whether recommendations appear by default.

The roadmap item is **In development**, for General Availability, with a target of **February CY2026** in the Worldwide (Standard Multi-Tenant) cloud. That target has passed and the record, last modified on 19 December 2025, has not moved to Rolling out or Launched. No Message center post was supplied for this item.

## Why it matters

The roadmap describes a new way to create a Copilot Notebook. A notebook created from a recommendation is still a Copilot Notebook: a `.pod` file in the user-owned SharePoint Embedded container shared with Loop My workspace, governed by the same Cloud Policy setting as every other notebook. Expect the main effect to be more notebooks created, by users who would not have started one from a blank page, and so more content in those containers and more sharing of notebooks.

Microsoft has not stated what happens on arrival. No source says existing notebooks or settings change. Tenants that already turned Copilot Notebooks off through Cloud Policy have the Notebooks module hidden, so the wiki's view is that those users would not reach the recommendations either; confirm this once Microsoft documents the feature.

## Risk assessment

**Data exposure**
- Recommendations draw on recent work activity. Microsoft states that Copilot presents only data that each individual can access, using the same access controls as other Microsoft 365 services, so the exposure rests on existing oversharing in SharePoint and OneDrive rather than on this feature.
- Sharing a notebook grants access to linked files automatically where possible; some files can remain restricted if permissions cannot be updated. Referenced OneNote sections or pages require sharing the entire OneNote notebook. If a recommended notebook is created with references already attached (Microsoft has not said), a quick share could pass on access to files the creator did not choose one by one.
- Information Barriers are not supported for content in SharePoint Embedded containers, which is where notebooks are stored. Organisations that rely on Information Barriers should already treat Copilot Notebooks as out of bounds; this feature adds nothing to change that.

**Security & identity**
- Microsoft documents no new identity, connection or permission for this feature.

**Autonomy & actions**
- The roadmap describes recommendations that the user acts on. Microsoft has not described Copilot creating notebooks without the user choosing a recommendation.

**Change & support**
- Users may ask why a particular file or meeting was suggested to them. Prepare help-desk wording that recommendations reflect content the user can already open.

## Cost and licensing

The [requirements page for Copilot Pages and Copilot Notebooks](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) gives the Copilot Notebooks licence as "Microsoft Copilot license" in its summary table, and in its License requirements section as "the Microsoft Copilot or Copilot Chat license". The page states both; plan on the stricter reading until Microsoft aligns them. The preview [Tenant Configuration Management resource reference](https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type) separately says, "Copilot Notebooks also require a Microsoft 365 Copilot license." Recommended Notebooks creates a Copilot Notebook, so these requirements cover it. Microsoft publishes no licence, meter or charge specific to Recommended Notebooks at the time of writing (December 2026).

**Indirect costs.** The [admin policies page](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration) states that storage for Copilot Pages and Copilot Notebooks counts toward the organisation's overall SharePoint quota. More notebooks mean more of that storage, plus help-desk time while users learn what the suggestions are.

## Scope

- **Users:** people licensed for Copilot Notebooks (see Cost and licensing) who use the web experience.
- **Products and platform:** the roadmap lists the Microsoft 365 app and Microsoft Copilot (Microsoft 365), on the web.
- **Cloud:** Worldwide (Standard Multi-Tenant) only, as the roadmap record lists it.
- **Release phase:** General Availability, target February CY2026, status In development.
- **Prerequisites:** Copilot Notebooks must be available to the user. The admin policies page notes that where an organisation has disabled OneDrive creation, those people can't create Copilot Pages or Copilot Notebooks, whatever the Cloud Policy setting says.
- **Configuring role:** the Cloud Policy service page recommends the Office Apps Administrator role for policy management.

## Governance guidance

### Before rollout
- Check the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting in the Microsoft 365 Apps admin center, and decide which groups should have Copilot Notebooks at all.
- Confirm which licence your users hold for Copilot Notebooks, given the requirements page names both the Microsoft Copilot licence and Copilot Chat.
- Review oversharing on the SharePoint sites and OneDrive content most used by notebook users, since suggestions reflect what each user can open.
- Brief notebook users that sharing a notebook grants access to linked files automatically where possible; some files can remain restricted if permissions cannot be updated, and referenced OneNote sections or pages require sharing the entire OneNote notebook.

### At rollout
- Watch Message center and the Microsoft 365 Copilot release notes for this item, which would confirm the default and the activity sources used.

### After rollout
- Test Recommended Notebooks with a pilot user and record what activity it suggests and whether references are pre-added.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks, including notebooks started from a recommendation</strong><br><small>Group</small><br><small class="controls__note">UI: All users or a group; Not configured behaves as Enabled. API (preview): tenant-level only; mode applyOnce, resource microsoft.copilot.copilotpagesnotebooks, value 0 or 1; fails if set in a group-level policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for Recommended Notebooks while keeping Copilot Notebooks</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents only the two Cloud Policy settings for Copilot Pages and Copilot Notebooks; neither is specific to recommendations.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Cloud Policy setting controls Copilot Notebooks as a whole. When it is **Disabled**, users can't create new notebooks, the Notebooks module is hidden in the Microsoft Copilot app, and sharing links to Copilot Notebooks don't work; existing notebooks are not deleted. Microsoft documents only two Cloud Policy settings for Copilot Pages and Copilot Notebooks, neither of them specific to recommendations, so there is no documented way to keep notebooks while turning recommendations off (December 2026).

Changes take up to 90 minutes to apply where policy configurations already existed, and up to 24 hours where none did. Where several policy configurations apply to the same users, the one with the higher priority wins; lower numbers are evaluated first. The Office Apps Administrator role is the recommended role for managing Cloud Policy. See [Copilot Notebooks](/concepts/copilot-notebooks/) and [Cloud Policy](/concepts/cloud-policy/).

The Microsoft Graph call in the first row belongs to the preview [Tenant Configuration Management (TCM) APIs](https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type) in Microsoft Graph beta, and works on the tenant-level policy only, not on the group-scoped policies the admin centre path can target. The request creates a monitor with `mode` set to `applyOnce` and a baseline resource of type `microsoft.copilot.copilotpagesnotebooks`, whose `value` is "0" to disable or "1" to enable. It fails if the setting is configured in any group-level policy in the Microsoft 365 Apps admin center. The calling app needs the delegated `ConfigurationMonitoring.ReadWrite.All` permission, the TCM service principal needs the delegated `CopilotPolicySettings.ReadWrite` permission, and AI Administrator is the least-privileged role for the signed-in user.

## Open questions

- Which activity signals (files, emails, meetings, chats) do Recommended Notebooks draw on? Watch the Copilot Notebooks pages on Microsoft Learn.
- Does creating a notebook from a recommendation attach references automatically, and which ones?
- Are recommendations shown by default, and will Microsoft add a setting to turn them off while keeping Copilot Notebooks?
- Does the feature need the Microsoft Copilot licence, or is it also available to Copilot Chat users, given the requirements page states both?
- What is the new rollout date, now the February CY2026 target has passed? Watch Message center for a post on this item.

<!-- rationale
risk: Low. Copilot presents only data each user can already access, and the user chooses whether to create a notebook from a recommendation; the Copilot Notebooks Cloud Policy setting can turn notebook creation off.
cost: Low. Copilot Notebooks need a Microsoft Copilot licence (the requirements page also names Copilot Chat); nothing separate is published for this feature. Notebook storage counts against SharePoint quota.
impact: Low. The roadmap describes users creating notebooks from recommendations on the web. Microsoft has not documented where recommendations appear or whether anything is prepared before selection.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: New notebooks are stored in the user-owned SharePoint Embedded container shared with Loop My workspace. | Found: Copilot Pages create `.page` files and Copilot Notebooks create `.pod` files, both stored in the same user-owned SharePoint Embedded container used by Loop My workspace. | Fix: Replace the unqualified storage statement with: 'The requirements and admin policies pages describe notebooks as stored in the user-owned SharePoint Embedded container shared with Loop My workspace. However, the storage page says Pages and Notebooks now live in OneDrive for Business, with SharePoint Embedded retained for those created before November 2025; Microsoft has not reconciled these descriptions.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage, which states 'Pages and Notebooks are stored in OneDrive for Business' and 'created before November 2025 continue to be stored in the user-owned SharePoint Embedded container'. Remove the prediction of more content in those containers. In the Information Barriers bullet, replace 'which is where notebooks are stored' with 'which the compliance summary describes as notebook storage, although the storage page describes newer notebooks as OneDrive files'. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Cost and licensing: Indirect costs; rationale: cost / cost: Copilot Notebook storage counts toward the organisation's overall SharePoint quota. | Found: Storage counts toward your organization's overall SharePoint quota. | Fix: Replace the unqualified capacity statement and its rationale repetition with: 'The admin policies page says notebook storage counts toward the organisation's SharePoint quota, but the storage page says newer notebooks count against the user's OneDrive storage limit, with SharePoint quota applying to notebooks created before November 2025. Confirm which storage model applies before forecasting capacity.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage alongside the existing source. That page states 'Counts against user's OneDrive storage limit' for current notebooks and 'All legacy Copilot Pages and legacy Copilot Notebooks count against your organization's SharePoint storage quota.' | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
-->
