---
title: "Microsoft 365 Copilot connectors: switch an existing ServiceNow Knowledge or Catalog connection between Simple and Advanced permission flows"
slug: "m365-copilot-edit-capability-for-selecting-permission-reading-option-for-existing-servicen"
roadmapId: 505438
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Admins can now edit a published ServiceNow Knowledge or Catalog connection to switch its user criteria flow between Simple and Advanced, instead of rebuilding it. Nothing changes until an admin edits a connection."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Synced connectors serve Microsoft Search with any Microsoft 365 plan; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7 (connectors prerequisites page). Nothing specific to editing the flow is published."
audiences: ["m365-admin","service-owner","security"]
tags: ["servicenow","copilot-connectors","m365-copilot","m365-admin-center","oversharing"]
sources:
  - title: "Microsoft 365 Roadmap 505438"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=505438"
    kind: "roadmap"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Deploy the ServiceNow Knowledge Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-knowledge-deployment"
    kind: "learn"
  - title: "Deploy the ServiceNow Catalog connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-catalog-deployment"
    kind: "learn"
  - title: "Set up the ServiceNow service for ServiceNow Knowledge connector ingestion"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-knowledge-admin-setup"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Update externalConnection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-admins-can-manage-access-more-precisely-with-support-for-nested-permissions-i","m365-copilot-admins-can-now-edit-user-mappings-and-query-filters-for-servicenow-connector","copilot-connectors"]
controls:
  - governs: "Which user criteria flow (Simple or Advanced) an existing ServiceNow Knowledge or Catalog connection uses"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Requires the AI administrator role. Advanced needs the ServiceNow scripted REST API set up first. Editing might trigger a full crawl."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-12T00:15:53"
changes:
  - date: "2026-11-29"
    note: "New briefing: editing the Simple or Advanced user criteria flow on existing ServiceNow Knowledge and Catalog connections."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 52
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "37b0021edf5adca0a9c0a92ff4fb39ed"
---

## What's changing

Administrators can now edit an existing ServiceNow Knowledge or ServiceNow Catalog Copilot connection and switch how it reads ServiceNow permissions between the **Simple** and **Advanced** user criteria flows. The roadmap item states that admins previously had to create a new connection to adopt hierarchical permissions because the edit option was missing.

The [Manage connector connections](https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector) page lists "Advanced criteria (ServiceNow)" among the settings an admin can edit on a published connection built by Microsoft. The Microsoft 365 Copilot release notes describe the steps: select an existing ServiceNow Knowledge or Catalog connection, choose **Edit**, switch the permission handling option between Simple and Advanced, and save to apply the new permission mode. Microsoft warns that editing a connection might trigger a full crawl.

Simple is the default flow for new connections of both connectors. For ServiceNow Knowledge, both flows evaluate knowledge base (parent) and article (child) user criteria, but Simple does not evaluate advanced script-based criteria; Advanced evaluates them by calling a scripted REST API in ServiceNow. For ServiceNow Catalog, Simple does not consider advanced script-based user criteria when evaluating catalog item permissions.

The roadmap item is **Launched**, with a preview date of November CY2025 and a target of December CY2025, for Worldwide (Standard Multi-Tenant) on the web. The Microsoft 365 Copilot release notes list it under July 01, 2026.

## Why it matters

The flow decides who sees ServiceNow content in Copilot. Microsoft documents that, on a ServiceNow Knowledge connection in the Simple flow, a script-based criterion on the **Can Read** path is skipped, which might result in oversharing, and one on the **Cannot Read** path is treated as deny all, hiding the content from every user. Tenants that built connections before hierarchical permissions, or that use scripted user criteria, can now correct this in place rather than deleting the connection, rebuilding it and waiting for content to be indexed again.

If nobody acts, existing connections keep the flow they have: the mode changes only when an admin edits and saves. The work is on the ServiceNow side: the Advanced flow does not work until a ServiceNow admin has set up the scripted REST API, so plan the change with the ServiceNow team.

## Risk assessment

**Data exposure**
- A ServiceNow Knowledge connection left on Simple skips script-based **Can Read** criteria, which Microsoft says might result in oversharing; switching to Advanced is the documented fix.
- If the service account cannot read the `sys_properties` table, the connector defaults to its most restrictive settings in both flows and the admin centre shows no error. Check this before and after a switch.
- For knowledge bases in the HR Service Delivery (`sn_hr_core`) scope, Microsoft warns that a service account without `sn_hr_core.content_reader` or `sn_hr_core.admin` can lead HR-restricted articles to be indexed as accessible to all users.

**Security & identity**
- The Advanced flow calls the `GetAllUserCriteriaV2` resource on a Microsoft Copilot scripted REST API that a ServiceNow admin creates; that script decides user access, so treat it as a security component.

**Autonomy & actions**
- No change: the feature is an admin edit and takes no action on its own.

**Change & support**
- Editing a connection might trigger a full crawl, and permissions can shift as it runs: content hidden under Simple can appear, and content shown can disappear. Expect user questions about missing or new ServiceNow results.

## Cost and licensing

- **Licence:** the [connectors prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says synced connectors serve Microsoft Search with any Microsoft 365 plan, and Copilot grounding and agents with the Microsoft 365 Copilot add-on or Microsoft 365 E7. With Copilot Studio licences or Microsoft 365 Copilot pay-as-you-go, synced connectors serve agents only, with no Copilot grounding.
- **Meter:** the same page states that indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences.
- **Indirect costs:** ServiceNow admin time to set up the scripted REST API, and admin time to validate permissions after the full crawl an edit might trigger.
- **Not yet published:** a licence or charge specific to editing the flow.

## Scope

- **Connectors:** ServiceNow Knowledge and ServiceNow Catalog connections already published in the Microsoft 365 admin center.
- **Role:** the manage page says an admin must be an AI administrator to access and manage Copilot connectors. Changing the ServiceNow side needs a ServiceNow admin.
- **Prerequisite for Advanced:** the scripted REST API set up in ServiceNow, as described in the [Knowledge](https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-knowledge-admin-setup#set-up-rest-api) and [Catalog](https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-catalog-admin-setup#set-up-rest-api) setup pages.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), web, as the roadmap record lists them.

## Governance guidance

### Before rollout
- List each ServiceNow Knowledge and Catalog connection on the Your Connections tab (Copilot > Connectors > Your Connections) and record which flow it was created with.
- Ask the ServiceNow team which knowledge bases, articles, catalog categories and items use advanced script-based user criteria, and whether any sit on a Can Read path.
- Have the ServiceNow admin set up the scripted REST API with the `GetAllUserCriteriaV2` resource before any connection moves to Advanced.
- Confirm the service account can read the `sys_properties` table and, for HR knowledge bases, holds `sn_hr_core.content_reader` or `sn_hr_core.admin`.

### At rollout
- Edit one connection at a time and switch its flow, as an AI administrator, outside its first full crawl.
- Tell help desk staff that ServiceNow results in Copilot can change while the crawl that follows runs.

### After rollout
- Check the connection state on the Your Connections tab until it returns to Ready.
- Validate permissions for known articles with the `sys_id` check described on the deployment page ([Search and validate indexed content](https://learn.microsoft.com/microsoft-365/copilot/connectors/indexed-content)).
- Ask a small group of users covered by scripted user criteria to confirm they see the ServiceNow content they should, and nothing more.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which user criteria flow (Simple or Advanced) an existing ServiceNow Knowledge or Catalog connection uses</strong><br><small class="controls__note">Requires the AI administrator role. Advanced needs the ServiceNow scripted REST API set up first. Editing might trigger a full crawl.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The flow is set per connection by an AI administrator; the manage page requires that role for managing Copilot connectors. The Microsoft Graph update operation for an external connection lists only `configuration`, `description` and `name` as updatable properties, so Microsoft Learn documents no API for switching the flow at the time of writing (November 2026). Switching to Advanced does nothing useful until the ServiceNow scripted REST API exists. For Advanced Knowledge connections that set up the `user_changes` resource, an incremental identity sync crawl runs every 30 minutes and is not configurable in the admin centre.

## Open questions

- Does switching from Simple to Advanced always trigger a full crawl, and how long do users keep seeing results under the old permissions? Watch the [Manage connector connections](https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector) page.
- Does the edit screen ask for the scripted REST API namespace when an admin switches an existing connection to Advanced, or validate that the API exists? Watch the ServiceNow deployment pages.
- Will an API or PowerShell route to set the flow on many connections be published? Watch the Microsoft Graph external connection reference.
- Does the Catalog connector treat a script-based Cannot Read criterion under Simple the same way as the Knowledge connector (deny all)? The Catalog deployment page does not say.

<!-- rationale
risk: Low. The permission mode changes only when an admin edits and saves a connection; the edit lets admins move Simple connections, which skip script-based user criteria, to the Advanced flow without recreating them.
cost: Low. Synced connector indexing carries no extra cost for tenants with Microsoft 365 licences; the cost is admin time, including the ServiceNow scripted REST API setup the Advanced flow needs.
impact: Low. AI administrators make the change; end users notice only if a switch changes which ServiceNow articles or catalog items they see in Copilot and Microsoft Search.
-->

<!-- verifier-findings (2026-12-27, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / default: Simple is the default flow for new ServiceNow Knowledge connections. | Found: The Microsoft 365 admin center selects Advanced by default. If you select Simple, the connector doesn't evaluate advanced script-based user criteria. | Fix: Replace 'Simple is the default flow for new connections of both connectors.' with 'The Microsoft 365 admin center selects Advanced by default for new ServiceNow Knowledge and Catalog connections.' The current Knowledge and Catalog deployment pages both state this. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-knowledge-deployment
- [contradicted, blocker] What's changing / default: Simple is the default flow for new ServiceNow Catalog connections. | Found: The Microsoft 365 admin center selects Advanced by default. If you select Simple, the connector doesn't evaluate advanced script-based user criteria for catalog item permissions. | Fix: Replace 'Simple is the default flow for new connections of both connectors.' with 'The Microsoft 365 admin center selects Advanced by default for new ServiceNow Knowledge and Catalog connections.' The current Knowledge and Catalog deployment pages both state this. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-catalog-deployment
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls; Governance guidance: Before rollout / admin-path: The control is reached in Microsoft 365 admin center through Copilot > Connectors > Your Connections > connection > Edit. | Found: Go to Copilot > Connectors > Your Connections. Select the connection that you want to modify. ... Edit a published connection ... Advanced criteria (ServiceNow) | Fix: Set controls[0].ui.path and the rendered table path to 'Copilot > Connectors > Your Connections > connection > Edit > permission handling option (Simple or Advanced)'. The final option is documented at https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-01,-2026. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
- [supported, minor] Governance guidance: After rollout / behaviour: The Knowledge deployment page documents validating a Ready connection with a knowledge article sys_id and verifying user permissions. | Found: When the connection status is Ready, you can validate the connection by providing the sys_id of any knowledge article and verifying its user permissions. | Fix: Append to the validation bullet: 'The linked indexed-content page instead lists the article number and the knowledge-base sys_id for ServiceNow KB, so Microsoft's identifier guidance differs between these pages.' The differing guidance is at https://learn.microsoft.com/microsoft-365/copilot/connectors/indexed-content. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-knowledge-deployment
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The prerequisite controls that the governance checklist tells administrators to configure or check are represented in the controls table. | Found: Have the ServiceNow admin set up the scripted REST API with the GetAllUserCriteriaV2 resource ... Confirm the service account can read the sys_properties table ... The table contains only the Simple/Advanced flow control. | Fix: Remove the two Before rollout bullets beginning 'Have the ServiceNow admin set up the scripted REST API' and 'Confirm the service account can read the sys_properties table'. They name prerequisite controls with no corresponding table rows. Retain the prerequisite and risk statements elsewhere; do not add rows.
-->
