---
title: "Microsoft 365 Copilot Search and Chat: custom icons and names for data sources"
slug: "m365-copilot-copilot-extensibility-search-ux-enable-customization-of-icon-and-name-for-dat"
roadmapId: 502532
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let organisations customise the icon and name shown for data sources in Copilot Search and chat. Cosmetic, with no default or admin setting published yet; agree naming with connector owners before labels change."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "For data sources that reach Copilot through Copilot connectors, the connectors prerequisites page says the tenant needs Microsoft 365 licences and that the surfaces available depend on licensing. Nothing specific to customising data source icons or names is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-search","copilot-chat","copilot-connectors","microsoft-graph","m365-admin-center","extensibility","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 502532"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502532"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot connectors FAQ"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/frequently-asked-questions"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Deploy the monday.com Microsoft 365 Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Display name and description of an API-built custom connection (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-extensibility-customize-icons-and-display-names-for-custom-copilot-co","m365-copilot-copilot-extensibility-graph-api-enhancements-for-better-relevance-and-ux","copilot-connectors","m365-copilot-copilot-extensibility-search-ux-custom-filter-support-for-data-sources-on-cop","m365-copilot-copilot-extensibility-improved-discovery-of-copilot-connector-sources-in-m365"]
controls:
  - governs: "Icon and name shown for a data source in Copilot Search and chat (the planned customisation)"
    scope: "app"
    ui: null
    api: null
    note: "Planned on the roadmap; Microsoft has not said where the setting will live or who sets it."
  - governs: "Display name and description of an API-built custom connection"
    scope: "app"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /v1.0/external/connections/{connectionsId}"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0"
    note: "The request body sets name (up to 128 characters) and description. Least privileged permission ExternalConnection.ReadWrite.OwnedBy; higher ExternalConnection.ReadWrite.All. Does not set an icon."
  - governs: "Whether a connection's data is used in Copilot Search and Copilot Chat results"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "AI administrator role. Described for partner data sources; visible by default; changes take up to 30 minutes to propagate."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-07-06T23:00:50"
changes:
  - date: "2026-12-01"
    note: "New briefing: today's data source names and icons in Copilot Search, the Graph rename call, the Copilot Visibility toggle, and the undocumented customisation setting."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 59
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "8163c2e60c22d6df69bea4c2fb33a37a"
---

## What's changing

Microsoft plans to let organisations customise the icon and the name shown for data sources in Copilot Search and in Copilot chat, according to the roadmap item. The roadmap gives one line of description and does not say which data sources are covered, where the setting will live or who sets it. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description, set beside what Learn documents today.

Today, the [Copilot connectors FAQ](https://learn.microsoft.com/microsoft-365/copilot/connectors/frequently-asked-questions) says that in the Copilot Search data source filter, prebuilt connectors show standard connector names and icons, custom connectors built with the Copilot connectors SDK show the name and icon the developer supplies, and custom connectors built with the Connectors API show a default connection name and icon. The data source filter sits in the right rail of Copilot Search, according to the [Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq). For Microsoft-built connectors, deployment guides such as the [monday.com connector page](https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment) include a **Set display name** step and say the display name identifies references in Copilot responses and search results and is used as a content source filter. API-built custom connections can be renamed through Microsoft Graph (row 2 of the controls table).

A [Microsoft 365 Copilot release note](https://learn.microsoft.com/microsoft-365/copilot/release-notes) dated May 19, 2026 says developers can now configure icons for custom connectors, among other settings. The beta [externalConnection reference](https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta) lists no icon property at the time of writing (December 2026), so where a custom connector's icon is set is not documented.

The roadmap item is **In development**, targeted for **September CY2026** at General Availability, for Worldwide (Standard Multi-Tenant) on the Web platform. That target has passed; the record was last modified in July 2026. Microsoft has not stated what happens to existing data source names and icons on arrival.

## Why it matters

The name a data source shows is what users pick in the Copilot Search filter and what they see beside references in Copilot answers, so it is how they judge where an answer came from. Several API-built custom connectors share a default name and icon today, which makes them hard to tell apart. A customisation option fixes that, and it also lets whoever holds the setting give a source a name or icon that misleads: one that looks like SharePoint or a well-known system.

Microsoft has not stated what happens on arrival, and no source says existing names or icons change. Expect the change to reach users when someone sets a new name or icon, which makes data source naming a decision for the AI administrators and connector owners, best taken before the option appears.

## Risk assessment

**Data exposure**
- No change: the roadmap describes the icon and name a data source shows, not new data it reads. Who sees indexed connector items is still decided by the access control lists mapped at ingestion, as the connectors FAQ describes.

**Security & identity**
- The Graph call that renames an API-built connection (row 2) needs ExternalConnection.ReadWrite.OwnedBy, or the higher-privileged ExternalConnection.ReadWrite.All. Any app granted either can change the name users see for the connections that permission covers.
- A source given a name or icon that imitates a trusted source could lead users to trust an answer they should check. Microsoft has not said who will be able to set the new icon and name, or whether an administrator approves it.

**Autonomy & actions**
- No change: the roadmap describes display customisation, not new actions.

**Change & support**
- Renaming a source changes the label users filter on in Copilot Search and see in chat references. Expect questions if a familiar source changes name without notice.

## Cost and licensing

Microsoft has published no licence, meter or charge specific to customising data source icons or names.

For data sources that come through Copilot connectors, the [connectors prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says the tenant must have Microsoft 365 licences and that the surfaces available depend on licensing: any Microsoft 365 plan covers synced connectors in Microsoft Search, and Microsoft 365 with the Microsoft 365 Copilot add-on, or Microsoft 365 E7, covers synced connectors for Copilot grounding and agents. The roadmap does not say whether the feature also covers data sources that are not connectors.

The cost the sources show is time: connector owners and AI administrators agreeing names and applying them.

## Scope

- **Data sources:** not stated on the roadmap. Learn documents today's naming separately for prebuilt connectors, SDK-built custom connectors and API-built custom connectors (see What's changing).
- **Roles:** the [Manage connector connections](https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector) page says managing Copilot connectors requires the AI administrator role. The role for the new customisation is not yet documented.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record. US Government clouds are not listed on the record.
- **Platforms:** Web.
- **Rollout:** the roadmap record gives no rollout mechanics.

## Governance guidance

### Before rollout
- List the connections in Microsoft 365 admin center > Copilot > Connectors > Your Connections, and note which show a default name or a name users would not recognise.
- Agree a naming rule for data sources with connector owners, including that no source may use a name or icon that resembles a Microsoft source or another system.
- Identify the apps that hold ExternalConnection.ReadWrite.OwnedBy or ExternalConnection.ReadWrite.All, the permissions the rename call in row 2 uses, and confirm who owns each.

### At rollout
- Watch Message center and the Copilot connectors FAQ for where the new icon and name setting lives and which role sets it (row 1).
- Rename API-built connections whose default name tells users nothing, with the Graph update call in row 2, and tell users beforehand which source names change.

### After rollout
- Check the data source filter in Copilot Search and the references in a Copilot chat answer show the agreed names and icons.
- Turn off **Copilot Visibility** (row 3) for a partner connection whose name or icon misleads users until its owner corrects it, allowing up to 30 minutes for the change to apply.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Icon and name shown for a data source in Copilot Search and chat (the planned customisation)</strong><br><small>App</small><br><small class="controls__note">Planned on the roadmap; Microsoft has not said where the setting will live or who sets it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Display name and description of an API-built custom connection</strong><br><small>App</small><br><small class="controls__note">The request body sets name (up to 128 characters) and description. Least privileged permission ExternalConnection.ReadWrite.OwnedBy; higher ExternalConnection.ReadWrite.All. Does not set an icon.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a connection's data is used in Copilot Search and Copilot Chat results</strong><br><small>App</small><br><small class="controls__note">AI administrator role. Described for partner data sources; visible by default; changes take up to 30 minutes to propagate.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for the planned icon and name customisation at the time of writing (December 2026), so row 1 has both sides empty. Rows 2 and 3 are today's controls, not controls over the new feature: row 2 renames an API-built custom connection and does not set its icon; row 3 decides whether a connection's data is used in Copilot Search and Copilot Chat at all. The Manage connector connections page describes the Copilot Visibility toggle for partner data sources, says connections are visible by default, and says turning it off does not affect declarative agents and their data. Managing connectors in the admin centre requires the AI administrator role. For Microsoft-built connectors, the display name is set in the deployment steps for each connector.

## Open questions

- Which data sources does the customisation cover: Copilot connectors only, or Microsoft 365 sources such as SharePoint and Outlook too? Watch the roadmap item and Message center.
- Where is the icon and name set (Microsoft 365 admin center, Microsoft Graph or the connector itself), and which role can set it? Watch the Copilot connectors FAQ.
- Does a customised name or icon for a source apply in both Copilot Search and Copilot chat, and in agents that use the connection?
- Is there any review or restriction on names or icons that imitate another source?
- The September CY2026 target has passed while the item is still In development: what is the new target?

<!-- rationale
risk: Low. The roadmap describes a change to the icon and name a data source shows, not to what data it holds or who can see it.
cost: Low. No licence or charge specific to this feature is published; the known cost is time spent agreeing and applying data source names.
impact: Low. Users of Copilot Search and chat notice only when a data source's name or icon is changed; connector owners and AI administrators do the work.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: Several API-built custom connectors / behaviour: Several API-built custom connectors share an identical default name and icon today. | Found: Searched: 'Copilot connectors API default connection name icon identical same multiple connectors'. Read connectors FAQ: it says 'a default connection name and icon', not that different connections have identical names and icons. | Fix: Replace 'Several API-built custom connectors share a default name and icon today, which makes them hard to tell apart.' with 'The connectors FAQ says API-built custom connectors display a default connection name and icon in the data source filter.'
- [contradicted, blocker] controls[1].ui; Governance controls: row 2 Admin UI / absence: Microsoft has not documented an admin UI for editing an API-built custom connection's name and description. | Found: For each connector type, the Microsoft 365 admin center supports the following operations. | Operation | Connectors by Microsoft | Connectors by partners | | Edit a published connection | ... | ✔️ Name ✔️ Description | | Fix: Replace controls[1].ui null with surface 'Microsoft 365 admin center', path 'Copilot > Connectors > Your Connections > connection', and docs 'https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector'. Add to its note: 'This path opens the connection pane; Microsoft documents editing names and descriptions for published partner connections.' Replace the matching rendered Admin UI cell accordingly; do not invent an editing-button label. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: any Microsoft 365 plan / licensing: The prerequisites table says any Microsoft 365 plan supports synced connectors in Microsoft Search. | Found: | Microsoft 365 (any plan) | ✅ | ❌ | ❌ | | Fix: After the prerequisites paragraph add: 'The Copilot Search FAQ separately says connectors are licensed separately and may require Microsoft 365 E5, Microsoft Viva or additional capacity units.' Cite https://learn.microsoft.com/copilot/manage/copilot-search-faq, whose licensing answer differs from the prerequisites table. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites
-->
