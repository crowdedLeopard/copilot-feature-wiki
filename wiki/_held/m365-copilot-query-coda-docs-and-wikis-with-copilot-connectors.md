---
title: "Microsoft 365 Copilot connectors: index Coda Enterprise (now Superhuman Docs Enterprise) documents for Copilot and Search"
slug: "m365-copilot-query-coda-docs-and-wikis-with-copilot-connectors"
roadmapId: 515165
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Microsoft-built synced connector indexes Coda Enterprise documents and pages so Copilot and Microsoft Search can answer from them. Nothing is indexed until an AI administrator creates a connection; check who will see the content before deploying."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Copilot grounding on synced connector content is included with a Microsoft 365 Copilot add-on licence or Microsoft 365 E7; any Microsoft 365 plan covers Microsoft Search results only. Copilot Studio licences and Copilot pay-as-you-go cover agents only."
audiences: ["m365-admin","security","compliance","service-owner"]
tags: ["m365-copilot","copilot-connectors","copilot-search","declarative-agents","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 515165"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515165"
    kind: "roadmap"
  - title: "Superhuman Docs Enterprise connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/coda-enterprise-overview"
    kind: "learn"
  - title: "Deploy the Superhuman Docs Enterprise connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/coda-enterprise-deployment"
    kind: "learn"
  - title: "Troubleshoot issues with the Coda Enterprise Microsoft 365 Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/coda-enterprise-troubleshooting"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Update externalConnection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update"
    kind: "learn"
  - title: "Work with the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/connecting-external-content-connectors-api-overview"
    kind: "learn"
  - title: "Whether the connection's data appears in Copilot Search and Copilot Chat (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Which users and groups see the connection's results during staged rollout (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-query-structured-data-via-copilot-connectors-for-postgresql","m365-copilot-support-for-refining-query-filters-for-confluence-copilot-connectors","m365-admin-center-usage-reports-m365-copilot-connectors"]
controls:
  - governs: "Whether a Coda (Superhuman Docs) Enterprise connection exists in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Superhuman Docs Enterprise"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/coda-enterprise-deployment"
    api: null
    note: "AI administrator. Needs an API token from a Coda Org Admin; indexing starts as soon as the connection is created."
  - governs: "Whether indexed Coda content shows for everyone or only for people with access in Coda"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Superhuman Docs Enterprise > Custom setup > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/coda-enterprise-deployment"
    api: null
    note: "Default is Only people with access to this data source. Identity mapping is set in the same custom setup."
  - governs: "Whether the connection's data appears in Copilot Search and Copilot Chat"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Visible by default. Crawling continues when off; Microsoft says declarative agents and their data are not affected. Allow up to 30 minutes."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups. AI administrator."
confidence: "high"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-03-12T23:15:41"
changes:
  - date: "2026-12-04"
    note: "New briefing: Coda Enterprise connector, now documented on Learn as Superhuman Docs Enterprise, with its deployment, access, visibility and staged rollout controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 81 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 79
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "445b8641eea87b38e893c3aecead1079"
---

## What's changing

Microsoft 365 Copilot can now answer from Coda documents and wikis through a Microsoft-built Copilot connector. It is a synced connector: it copies Coda content into the Microsoft 365 index on a schedule, rather than querying Coda live. Microsoft Learn now documents it as the **Superhuman Docs Enterprise** connector (the page's example organisation URL is still on coda.io), while the Microsoft 365 Copilot release notes for March 24, 2026 call it the Coda Enterprise Copilot connector. Both describe the same roadmap item.

An AI administrator adds the connector from the **Gallery** tab under **Copilot > Connectors** in the Microsoft 365 admin center, enters the Coda Enterprise organisation ID and an API token created by a Coda Org Admin, and chooses **Create**; indexing starts immediately. It indexes document metadata (title, authors, owner, timestamps, workspace), the main body of each document, and folder or workspace names and URLs. By default it indexes content modified in the last year, runs an incremental crawl every 15 minutes and a full crawl every day, and shows each item only to people who have access to it in Coda, matched to Microsoft Entra ID by email.

The content can also be used as a knowledge source in declarative agents built with Copilot Studio, Agent Builder or the Microsoft 365 Agents Toolkit. Only the Coda Enterprise edition is supported, and documents larger than 125 MB cannot be exported through the Coda API.

The roadmap item is **Launched** (General Availability), with a target of January CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

This puts a copy of Coda content inside the Microsoft 365 index, where Copilot can summarise and cite it. Who sees each document then rests on two choices made at deployment: the **Access permissions** setting and identity mapping. If Coda email addresses do not match Entra user principal names and the mapping is left at its default, Microsoft's troubleshooting page warns that users might see content they should or should not have access to.

Nothing happens if nobody acts: Microsoft documents the connector as something an AI administrator deploys from the gallery. The decision is whether to deploy it, with which token, and to whom first. The default token settings Microsoft lists grant **Read and write** access in Coda, so the Coda token is a credential worth treating like a service account secret.

## Risk assessment

**Data exposure**
- The **Everyone** access option makes indexed Coda data appear in search results for all users, rather than following Coda's own sharing. The default, **Only people with access to this data source**, follows Coda permissions; keep it unless the whole workspace is meant to be public inside the organisation.
- Choosing **All time** in the content filter indexes every document rather than the last year; Microsoft warns this can affect platform performance in large Coda environments.

**Security & identity**
- The connector authenticates with an API token generated by a Coda Org Admin, whose default token-creation values include **Type of access: Read and write**. Microsoft does not say the connector writes to Coda; confirm with Coda whether a read-only token is accepted.
- Identity mapping matches Coda email IDs to Entra user principal names or email. Mismatches can expose or hide content; use a custom mapping formula where addresses differ.

**Autonomy & actions**
- No change: the connector indexes content for retrieval. Microsoft documents no actions it takes in Coda.

**Change & support**
- Large indexing runs can hit Coda API request limits; Microsoft suggests content filters or several connections.
- Permanent crawl failures mark the connection **Failed** and raise a notice in Service health under **Issues**.

## Cost and licensing

**Licence.** The connectors [prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says connector grounding in Copilot is included, with no extra charges, for organisations with Microsoft 365 Copilot licences. Its licensing table gives synced connector Copilot grounding and agents to Microsoft 365 with the Microsoft 365 Copilot add-on and to Microsoft 365 E7; any Microsoft 365 plan gets Microsoft Search results only; a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go gives agents only, with no Copilot grounding. Semantic search needs at least one Microsoft 365 Copilot licence in the tenant.

**Indexing.** The same page states that indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences.

**Meters.** For agents used under pay-as-you-go, the prerequisites page points to Copilot Studio's billing rates page for usage rates; no rate specific to this connector is published.

**Indirect costs.** A Coda Enterprise plan (Free, Pro and Team are not supported), a Coda Org Admin's time to issue the token, and AI administrator time to deploy and watch crawls.

## Scope

- **Users:** people with access to the Coda content, in Copilot and Microsoft Search, subject to the licensing above; staged rollout can limit the connection to up to 100 users and 15 Microsoft 365 groups.
- **Roles:** AI administrator in Microsoft 365 to deploy and manage connections; a Coda Org Admin account to create the API token.
- **Source:** Coda Enterprise edition only.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web, as the roadmap record lists.
- **Status:** Launched, General Availability; target January CY2026.

## Governance guidance

### Before rollout
- Confirm with the Coda owner that the organisation is on Coda Enterprise and that a Coda Org Admin will issue and own the API token.
- Compare Coda user emails with Entra user principal names, and prepare a custom mapping formula where they differ.
- Decide the **Access permissions** value; keep **Only people with access to this data source** unless every user should see the content.
- Choose a pilot group of up to 100 users and 15 Microsoft 365 groups for staged rollout.

### At rollout
- Deploy from **Copilot > Connectors > Gallery** with **Rollout to limited audience** turned on.
- Set the content filter time range under **Custom setup** rather than **All time** for a large Coda organisation.
- Store the Coda API token as a secret and record who can rotate it.

### After rollout
- Test with pilot users that Copilot answers only from Coda documents they can open in Coda.
- Watch the **Connection state** on **Your Connections** and Service health **Issues** for crawl failures.
- Turn off **Copilot Visibility** for the connection if results need withdrawing quickly; crawling continues while it is off.
- End staging from the **Staged Rollout** column once the pilot is clean.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Coda (Superhuman Docs) Enterprise connection exists in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator. Needs an API token from a Coda Org Admin; indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Superhuman Docs Enterprise <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/coda-enterprise-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether indexed Coda content shows for everyone or only for people with access in Coda</strong><br><small class="controls__note">Default is Only people with access to this data source. Identity mapping is set in the same custom setup.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Superhuman Docs Enterprise › Custom setup › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/coda-enterprise-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the connection's data appears in Copilot Search and Copilot Chat</strong><br><small class="controls__note">Visible by default. Crawling continues when off; Microsoft says declarative agents and their data are not affected. Allow up to 30 minutes.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>Group</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. AI administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All four controls need the AI administrator role.

**Copilot Visibility** removes the connection from Copilot Search and Copilot Chat results but keeps crawling, and Microsoft says it does not affect declarative agents and their data, so an agent built on the connection is not covered by it. Changes can take up to 30 minutes to propagate. Staged rollout applies to Search and Copilot experiences; when staging ends, results appear to all users in the organisation who have access.

Microsoft Learn documents no Microsoft Graph operation for these settings at the time of writing (December 2026): the Graph connection update operation changes a connection's name, description and configuration (authorised app IDs), and the Copilot connectors REST API is described for building custom connectors.

## Open questions

- Will the gallery entry and Learn pages keep the name Superhuman Docs Enterprise, and will existing Coda Enterprise connections be affected by the rename? Watch the connector's Learn page.
- Does the connector accept a read-only Coda API token, given that the documented defaults grant read and write access?
- Is there a way to automate deployment or the Copilot Visibility and staged rollout settings for this connector through Microsoft Graph? Watch the Copilot connectors API reference.
- How does Copilot Visibility interact with declarative agents that use this connection as knowledge, given Microsoft says the toggle does not affect them?

<!-- rationale
risk: Medium. Nothing is indexed until an AI administrator creates a connection, but the access-permission choice and identity mapping set at deployment decide whether Coda content appears for its own readers or for all users.
cost: Low. Microsoft says synced connector indexing incurs no extra cost for tenants with Microsoft 365 licences and connector grounding is included with Microsoft 365 Copilot licences; the visible cost is admin time and a Coda Enterprise plan.
impact: Medium. Once a connection is created, people who use Coda see its documents in Copilot and Microsoft Search answers; nobody notices before an administrator deploys it.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; Governance controls table and concluding paragraph / absence: No API or automation is documented for governing whether a Coda Enterprise connection exists in the tenant. | Found: Deletes an externalConnection object. ... DELETE /external/connections/{connectionsId} ... Higher privileged permissions ... ExternalConnection.ReadWrite.All | Fix: Narrow controls[0].governs and its rendered table wording to 'Deployment of a Coda (Superhuman Docs) Enterprise connection from the gallery', retaining api: null for that narrower operation. Replace the concluding absence sentence with 'Microsoft Learn documents no Microsoft Graph operation for deploying this gallery connector or changing its Access permissions, Copilot Visibility or staged rollout settings at the time of writing (December 2026).' Graph documents deletion of an existing externalConnection, not deployment of this gallery connector: https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing / behaviour: This is a Microsoft-built connector. | Found: | Coda Enterprise | Microsoft | Enables integration with Coda enterprise for improved workflow management and team collaboration. | [Coda Enterprise connector](coda-enterprise-overview) | | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/connectors-gallery-microsoft to sources with the title 'Microsoft-built connectors gallery'. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/connectors-gallery-microsoft
- [supported, minor] controls[0].ui; What's changing; Governance controls table / admin-path: The connection-creation route is Microsoft 365 admin center > Copilot > Connectors > Gallery > Superhuman Docs Enterprise. | Found: choose Copilot > Connectors. ... Choose the Gallery tab. ... choose Superhuman Docs Enterprise. ... Choose Create to deploy the connection. | Fix: Set controls[0].ui.path and its rendered table path to 'Copilot > Connectors > Gallery > Superhuman Docs Enterprise > Create'. The current path stops on the correct setup page before the creation control. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/coda-enterprise-deployment
- [contradicted, minor] Governance guidance versus Governance controls / consistency: Every control the governance checklist asks the reader to configure or monitor is represented in the controls table. | Found: prepare a custom mapping formula where they differ ... Set the content filter time range under Custom setup ... Watch the Connection state on Your Connections and Service health Issues | Fix: The checklist instructions to prepare identity mapping, set the content filter, and monitor Connection state and Service health Issues have no corresponding control rows. Remove those checklist bullets to reconcile the checklist with the existing table; do not add rows.
-->
