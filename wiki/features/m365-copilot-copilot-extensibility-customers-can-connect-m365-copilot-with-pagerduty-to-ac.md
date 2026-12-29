---
title: "Microsoft 365 Copilot: PagerDuty connectors for escalation policies and on-call schedules"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-pagerduty-to-ac"
roadmapId: 515161
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Admins can index PagerDuty escalation policies and on-call schedules into Microsoft 365 Copilot and search with two Copilot connectors. Nothing is indexed until an admin creates a connection, and its access setting is fixed at creation."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Learn's connector prerequisites table lists Copilot grounding and agents from synced connectors under Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7; any Microsoft 365 plan alone gives Microsoft Search only. Neither PagerDuty connector page publishes a price of its own."
audiences: ["m365-admin","service-owner","security"]
tags: ["copilot-connectors","m365-copilot","copilot-search","extensibility","oversharing","m365-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 515161"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515161"
    kind: "roadmap"
  - title: "PagerDuty Escalation Policies connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-escalation-policies-overview"
    kind: "learn"
  - title: "Deploy the PagerDuty Escalation Policies connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-escalation-policies-deployment"
    kind: "learn"
  - title: "PagerDuty Schedules connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-schedules-overview"
    kind: "learn"
  - title: "Deploy the PagerDuty Schedules connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-schedules-deployment"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Manage access permissions for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
    kind: "learn"
  - title: "Staged rollout for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    kind: "learn"
  - title: "Delete externalConnection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete"
    kind: "learn"
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-admins-can-manage-access-more-precisely-with-support-for-nested-permissions-i","m365-copilot-streamlined-authentication-process-with-oauth-for-connector-admins"]
controls:
  - governs: "Who can see indexed escalation policies (set when the connection is created)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > PagerDuty Escalation Policies > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-escalation-policies-deployment"
    api: null
    note: "Visible to everyone (default) or only users with access to the data source. Updating after creation isn't currently supported; delete and recreate."
  - governs: "Who can see indexed on-call schedules, and how PagerDuty users map to Entra ID"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Connectors > Gallery > PagerDuty Schedules > Custom setup > Customize user settings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-schedules-deployment"
    api: null
    note: "Everyone, or Only people with access to this data source (default), with a Microsoft Entra ID or non-Entra ID mapping choice. Connector is in preview."
  - governs: "Which users and groups see connector data during a staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator role. Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences."
  - governs: "Whether a connection's content appears in Copilot Search and Copilot Chat"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Described for partner data sources. Off: the connection still crawls but is excluded from Copilot Search and Copilot Chat; up to 30 minutes to propagate."
  - governs: "Whether the connection exists and its data stays indexed (delete)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Delete"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
    api:
      kind: "graph"
      call: "DELETE /v1.0/external/connections/{connectionsId}"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete"
    note: "Graph least privileged permission ExternalConnection.ReadWrite.OwnedBy; higher privileged ExternalConnection.ReadWrite.All."
confidence: "high"
created: "2026-11-22"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:08:39"
changes:
  - date: "2026-11-22"
    note: "First briefing for this roadmap item: Learn already documents the PagerDuty Escalation Policies and Schedules connectors, while the roadmap record still shows In development."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 77 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Corrected after verification: licensing model set to included, schedules default access permissions, preview status of the Schedules connector, and unsupported statements removed."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 90 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected after verification: replaced the unsupported statement about Graph deletion scope with the documented permissions, attributed PagerDuty OAuth setup to the Schedules deployment guide, and trimmed checklist items with no matching control."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 94 statements confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 88 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 87 statements confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 90 statements confirmed"
  - date: "2026-12-29"
    note: "Roadmap status moved from In development to Launched; added the Schedules connector's access setting and identity mapping as a control, and noted that Learn still lists the Schedules connector as preview."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 98 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 98
  confirmed: 98
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "1cb222c03a7fc9e71517d990e81f23a0"
---

## What's changing

Microsoft 365 Copilot can draw on PagerDuty data through two Microsoft 365 Copilot connectors, one for escalation policies and one for on-call schedules. The roadmap item states that customers can connect Microsoft 365 Copilot with PagerDuty to access escalation policies and on-call schedules with a Copilot connector; it does not name either connector. Once an admin deploys a connection, Copilot, Copilot Search and Microsoft Search can surface the data in apps such as Teams, Outlook and SharePoint ([escalation policies overview](https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-escalation-policies-overview), [schedules overview](https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-schedules-overview)).

The **PagerDuty Escalation Policies** connector indexes policy metadata, audit information, escalation rules (including the number of minutes before an unacknowledged incident escalates and the targets it is assigned to), the services that use each policy and the teams linked to it. It supports full crawl only, and the default schedule is daily. The **PagerDuty Schedules** connector indexes schedule names, descriptions, time zones and final schedule entries (the on-call user, start time and end time), coverage percentage and the escalation policies associated with each schedule. It indexes only entries inside a window set by **Days Before** and **Days After**, both 7 days by default, and does not index incidents, alerts or other PagerDuty objects. It works with PagerDuty's cloud service only.

The roadmap record now lists the item as Launched, with General Availability as the release phase, a target of December CY2025, the Worldwide (Standard Multi-Tenant) cloud and the Web platform. Learn's Schedules overview still says that connector "is currently in preview and might have limited availability" and that preview features are subject to change, so the two sources differ for schedules.

## Why it matters

On-call rosters and escalation rules show who responds to which service and how quickly incidents move up the chain. Indexing them puts that structure into Copilot answers for whoever the connection's access setting allows, so the service owner is deciding who may read incident-response arrangements and, for schedules, named people's on-call hours.

Learn describes both connectors as deployed by an admin from the Gallery in the Microsoft 365 admin center, with indexing starting when the admin selects **Create**; a tenant where nobody creates a connection indexes no PagerDuty data through them. The two connectors default differently: escalation policies are visible to all users in the organisation, while schedules default to only people with access to the content in PagerDuty. Settle the access choice first, because Learn's Manage access permissions page says updating it after creation isn't currently supported.

## Risk assessment

**Data exposure**

- The escalation policies connector's default for users is "All users in the organization can access indexed escalation policies", and rule detail and linked services are among the properties indexed by default, so the default makes that structure searchable across the tenant. The access permissions setting in Custom setup is the control.
- The schedules connector defaults to **Only people with access to this data source**. Choosing **Everyone** makes all indexed schedule data, including who is on call and when, searchable by any user in the tenant.
- When Advanced Permissions is enabled in PagerDuty, only members of the teams linked to a specific escalation policy or schedule can access and search for it in Microsoft Search and Microsoft 365 Copilot.
- Learn's Manage access permissions page warns that granting access to **Everyone** "can lead to oversharing of sensitive content". See [/concepts/oversharing/](/concepts/oversharing/).

**Security & identity**

- Both connectors authenticate through a PagerDuty OAuth 2.0 app whose Client ID and Client Secret an admin enters. The escalation policies deployment guide lists Read Access scopes for Audit records, Escalation Policies, Teams and Users. Decide who holds the client secret.
- With restricted access, the schedules connector maps PagerDuty users to Microsoft Entra ID automatically where their emails match Entra ID UPNs; where they differ, an admin can provide a mapping rule, and should check results follow PagerDuty permissions as intended.

**Autonomy & actions**

- The pages describe search and retrieval over indexed data. Developers can also use either connector as a knowledge source in declarative agents built with Copilot Studio, Agent Builder or the Microsoft 365 Agents Toolkit, which widens where this data can surface.

**Change & support**

- Learn disagrees with itself on editing access later: the escalation policies overview says admins can customise access permissions later through connector settings, while the Manage access permissions page says updating them after creation isn't currently supported and gives delete and recreate with **Custom setup** as the route.
- If connection failures prevent delete detection from running reliably, items not rediscovered during crawls for 28 days are automatically removed from the Microsoft 365 index, so a failing connection can make policies or schedules disappear from answers.
- The Schedules connector is documented as preview, so its behaviour may change after deployment.

## Cost and licensing

Learn's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) states: "Indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licenses." Its licensing table shows synced connectors feeding Copilot grounding and agents under Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7. Under any Microsoft 365 plan alone the table shows Microsoft Search only; under a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go it shows agents only, with no Copilot grounding. The same page says that with Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply.

On the PagerDuty side, a PagerDuty Business or Enterprise plan licence is required to index the audit properties (createdBy, createdDateTime, lastModifiedBy, lastModifiedDateTime) of escalation policies. Neither PagerDuty connector page publishes a price of its own at the time of writing (December 2026). Budget admin time on both sides: the OAuth app registration in PagerDuty and the access decision in the Microsoft 365 admin center.

## Scope

- **Clouds and platforms:** the roadmap record lists Worldwide (Standard Multi-Tenant) and Web.
- **Roles:** Learn's prerequisites page says configuring and deploying Copilot connectors requires the AI administrator role in the Microsoft 365 admin center; the deployment guides say you must be a Microsoft 365 admin. The schedules deployment guide assigns configuring the PagerDuty environment and the OAuth prerequisites to a PagerDuty admin.
- **PagerDuty prerequisites:** an account with administrator permission, API access, and an OAuth 2.0 app registered with **Scoped OAuth**. The instance REST API URL depends on the PagerDuty service region: `https://api.pagerduty.com` for the US, `https://api.eu.pagerduty.com` for the EU.
- **Users:** escalation policies default to all users in the organisation; schedules default to people with access in PagerDuty. Staged rollout can limit results to up to 100 users and 15 Microsoft 365 groups.
- **Out of scope:** on-premises or self-hosted PagerDuty instances for the schedules connector, which also indexes no incidents or alerts.

## Governance guidance

### Before rollout

- Decide, for each connector, whether results should be visible to everyone or only to people with access in PagerDuty, since the choice is made in **Custom setup** and cannot be updated after creation.
- Check whether PagerDuty user emails match Microsoft Entra ID UPNs before choosing restricted access for schedules, and prepare a mapping rule where they differ.
- Arrange for a PagerDuty administrator to register the Scoped OAuth app and for an AI administrator to deploy the connection.

### At rollout

- Create each connection from the **Gallery** using **Custom setup**, and set access permissions explicitly rather than accepting the escalation policies default.
- Turn on **Rollout to limited audience** for a pilot group before ending staging for the organisation.

### After rollout

- Check the **Permissions** value in each connection's details pane under **Your Connections**, and delete and recreate any connection whose setting is wrong.
- Use **Copilot Visibility** to withdraw a connection from Copilot Search and Copilot Chat while keeping it, after confirming it applies to these connectors.
- Delete a connection whose data should no longer be indexed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can see indexed escalation policies (set when the connection is created)</strong><br><small>Tenant</small><br><small class="controls__note">Visible to everyone (default) or only users with access to the data source. Updating after creation isn't currently supported; delete and recreate.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › PagerDuty Escalation Policies › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-escalation-policies-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed on-call schedules, and how PagerDuty users map to Entra ID</strong><br><small>Tenant</small><br><small class="controls__note">Everyone, or Only people with access to this data source (default), with a Microsoft Entra ID or non-Entra ID mapping choice. Connector is in preview.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Connectors › Gallery › PagerDuty Schedules › Custom setup › Customize user settings <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-schedules-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see connector data during a staged rollout</strong><br><small>Group</small><br><small class="controls__note">AI administrator role. Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a connection's content appears in Copilot Search and Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Described for partner data sources. Off: the connection still crawls but is excluded from Copilot Search and Copilot Chat; up to 30 minutes to propagate.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the connection exists and its data stays indexed (delete)</strong><br><small>Tenant</small><br><small class="controls__note">Graph least privileged permission ExternalConnection.ReadWrite.OwnedBy; higher privileged ExternalConnection.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Delete <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Learn's prerequisites, Manage connector connections and staged rollout pages name the AI administrator role for deploying and managing connectors. The access setting is chosen at creation, and the Manage access permissions page says updating it afterwards isn't currently supported, so the route to change it is the delete row followed by a new connection.

Staged rollout narrows who sees connector data in Search and Copilot results, "depending on their permissions"; it does not change the access setting. The **Copilot Visibility** toggle is described under "Manage visibility of partner data sources in Copilot", and the page does not say whether these PagerDuty connectors count as partner data sources. It also says visibility changes apply "without affecting declarative agents and their data", so agents built on a connection are not withdrawn by it.

The Microsoft Graph externalConnection resource lists no property for staged rollout, Copilot Visibility or the access choice at the time of writing (December 2026). Graph documents deleting an external connection, with ExternalConnection.ReadWrite.OwnedBy as the least privileged permission and ExternalConnection.ReadWrite.All as the higher privileged one. See [/concepts/copilot-connectors/](/concepts/copilot-connectors/).

## Open questions

- When will the PagerDuty Schedules connector leave preview, given that the roadmap item shows Launched and General Availability? Watch the Schedules overview page.
- Does the **Copilot Visibility** toggle, which Learn describes for partner data sources, apply to the PagerDuty connectors? Watch the Manage connector connections page.
- Will access permissions become editable after creation, as the escalation policies overview suggests? Watch the Manage access permissions page.
- How can an admin withdraw PagerDuty data from declarative agents built on a connection, short of deleting it, given that visibility changes do not affect them? Watch the Manage connector connections page and Message center.

<!-- rationale
risk: Medium. The escalation policies connector defaults to all users in the organisation seeing indexed policies, and Learn says access permissions cannot be updated after the connection is created, so the choice has to be made before deployment.
cost: Low. Learn states that indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences, and connector grounding is included with Microsoft 365 Copilot licences; the visible cost is admin time and, for audit properties, a PagerDuty Business or Enterprise plan.
impact: Low. Admins set it up; users see PagerDuty results in Copilot and search only after an admin deploys a connection, and the first audience can be limited with staged rollout.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: PagerDuty prerequisites; Governance guidance: Before rollout / behaviour: The OAuth app must use Scoped OAuth for these connectors, including Schedules. | Found: Select Scoped OAuth as the OAuth type. ... You must select Scoped OAuth to ensure proper authentication. Standard OAuth is not supported by the connector. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-schedules-admin-setup to sources, titled 'Set up the PagerDuty service for PagerDuty Schedules connector ingestion', and cite it for the Schedules Scoped OAuth prerequisite. The cited escalation policies deployment guide already supports Scoped OAuth for that connector. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-schedules-admin-setup
- [supported, minor] controls[4].governs; Governance guidance: After rollout / behaviour: Deleting a connection removes the items indexed through it. | Found: To remove all items that were indexed via a connection, you can delete a connection. | Fix: Add https://learn.microsoft.com/graph/connecting-external-content-manage-connections to sources, titled 'Create, update, and delete connections in Microsoft Graph', to support deleting a connection as the way to remove its indexed content. | Source: https://learn.microsoft.com/graph/connecting-external-content-manage-connections
-->
