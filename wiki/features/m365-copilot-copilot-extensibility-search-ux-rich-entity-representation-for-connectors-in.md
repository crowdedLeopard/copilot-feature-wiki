---
title: "Microsoft Copilot search: connector results shown as entity cards"
slug: "m365-copilot-copilot-extensibility-search-ux-rich-entity-representation-for-connectors-in"
roadmapId: 502533
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Search results in Microsoft Copilot now show items from Copilot connectors as cards with metadata instead of plain links. Launched for the web; no admin step is published, and per-connection visibility settings still decide what appears."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Copilot Search is available to users with an eligible Microsoft Copilot licence at no extra cost. Microsoft Search, free to unpaid Microsoft Entra ID users, is also in the Microsoft Copilot app; Microsoft has not said whether the cards appear there too."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-search","copilot-connectors","m365-copilot","user-experience","m365-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 502533"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502533"
    kind: "roadmap"
  - title: "Release Notes for Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot Search"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-overview"
    kind: "learn"
  - title: "Microsoft 365 Copilot connectors FAQ"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/frequently-asked-questions"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Staged rollout for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    kind: "learn"
  - title: "Manage connector results in All vertical"
    url: "https://learn.microsoft.com/microsoftsearch/connectors-in-all-vertical"
    kind: "learn"
  - title: "Deploy connectors in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview"
    kind: "learn"
  - title: "Microsoft 365 Copilot extensibility overview"
    url: "https://learn.microsoft.com/microsoft-365-copilot/extensibility/"
    kind: "learn"
  - title: "Create, update, and delete connections in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-connections"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-search-ux-custom-filter-support-for-data-sources-on-cop","m365-copilot-copilot-extensibility-customize-icons-and-display-names-for-custom-copilot-co","m365-copilot-copilot-extensibility-connector-metadata-enrichment-for-custom-copilot-connec","oversharing"]
controls:
  - governs: "Whether a connection's content appears in Copilot Search and Copilot Chat results"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "AI administrator. Per connection; on by default. Allow up to 30 minutes to propagate. Does not affect declarative agents."
  - governs: "Which users and groups see a connection's results during a staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator. Applies to all Search and Copilot experiences."
  - governs: "Whether connector results appear in the All vertical of Microsoft Search"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Search & Intelligence > Customizations > Verticals > All vertical > Manage connection results > Include results"
      docs: "https://learn.microsoft.com/microsoftsearch/connectors-in-all-vertical"
    api: null
    note: "On by default. Covers connections added by a Search admin. Effect on Copilot Search entity cards not stated."
  - governs: "Tenant-wide switch for connector entity cards in search results"
    scope: "tenant"
    ui: null
    api: null
    note: "No tenant-wide switch to return entity cards to plain links is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-09-15T23:00:36"
changes:
  - date: "2026-11-30"
    note: "New briefing: connector results in Microsoft Copilot search shown as entity cards, with the per-connection visibility and staged rollout controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: the page now says Copilot Search builds connector result layouts from semantic labels (title, URL, LastModifiedBy activity), narrows the missing control to a tenant-wide switch back to plain links, and drops the Connection state check."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 66
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "05bd98f2b629aded5a30353a2e81bc00"
---

## What's changing

Connector results in Microsoft Copilot search now appear as cards rather than plain links. Microsoft's release notes describe "detailed entity cards for connectors instead of plain text links" that show "metadata and relevant attributes directly in search results". Connector results are items indexed from outside Microsoft 365 through Microsoft 365 Copilot connectors, such as a ticket or a wiki page from another system.

The release notes entry does not say which properties a card shows or whether the layout can be changed, and it gives no step for administrators. Copilot Search, the Search module of the Microsoft Copilot app, needs no set-up: the Copilot Search page says admins and users don't need to take any action to set it up.

The roadmap item lists the change as Launched, General Availability, targeted for September CY2026, on the web, in the Worldwide (Standard Multi-Tenant) cloud. The Microsoft 365 Copilot release notes list it in the entry for October 27, 2026, and say Copilot features roll out gradually to a subset of users in a tenant before expanding across the organisation.

## Why it matters

For most tenants this is a display change: people who search in Microsoft Copilot see more about a connector item before they open it, and the release notes say the cards identify the data source more clearly. What changes for a service owner is that connector metadata is more prominent in the results list. Only properties a connection marks as retrievable can appear in search results, and Microsoft says semantic labels generate Copilot Search result layouts, including title and URL mappings, so it is worth knowing what each connection exposes.

If nobody acts, the cards appear for connector results that users can already find in Copilot Search; no source says the set of connector content a user can reach changes. Expect questions from users who notice the new layout before IT has mentioned it.

## Risk assessment

**Data exposure**
- Cards show connector metadata in the results list, per the release notes. Only retrievable properties can appear in search results. Copilot Search generates result layouts from semantic labels; Microsoft documents title and URL mappings and LastModifiedBy-based activity information. The per-connection **Copilot Visibility** toggle removes a connection from Copilot Search and Copilot Chat results altogether.

**Security & identity**
- No change described. The release notes describe no new sign-in or permission for the cards, and Microsoft's extensibility overview says users can only retrieve connector information they are authorised to view.

**Autonomy & actions**
- No change: the cards display results and the release notes describe no action taken for the user. The user selects a card to open the item.

**Change & support**
- Users meet a new result layout without notice from IT, and because Copilot features roll out gradually within a tenant, colleagues may see different layouts for a time. Brief the help desk.

## Cost and licensing

- **Licence:** the Copilot Search page says Copilot Search is available to users with an eligible Microsoft Copilot licence at no extra cost. The same page lists Microsoft Search as free to unpaid Microsoft Entra ID users and reachable from the Microsoft Copilot app. Microsoft has not said whether the entity cards appear in Microsoft Search as well as Copilot Search.
- **Meter:** no licence, meter or charge specific to the cards is published at the time of writing (November 2026).
- **Indirect cost:** admin time to review connections and brief users.

## Scope

- **Users:** people who search in Microsoft Copilot and have access to content from Copilot connector connections. Tenants without connector connections have no connector results to show as cards.
- **Platforms:** Web, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the roadmap item lists.
- **Roles:** managing Copilot connectors, including Copilot Visibility, needs the AI administrator role; staged rollout needs it too.
- **Rollout:** gradual within a tenant, per the release notes' description of Copilot's safe deployment model.

## Governance guidance

### Before rollout
- List the connections under Copilot > Connectors > Your Connections in the Microsoft 365 admin center and note which have Copilot Visibility on; these are the sources whose results can appear as cards in Copilot Search.
- Tell the help desk that connector results in Microsoft Copilot search now show as cards with metadata, and that users may see the change at different times.

### At rollout
- Use staged rollout for any new connection so a pilot group sees its results, and its cards, before everyone with access.
- Turn off Copilot Visibility for any connection whose content should not appear in Copilot Search or Copilot Chat, and allow up to 30 minutes for the change to take effect.

### After rollout
- Watch the Microsoft 365 Copilot release notes and Message center for a tenant-wide switch for the card layout.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a connection's content appears in Copilot Search and Copilot Chat results</strong><br><small class="controls__note">AI administrator. Per connection; on by default. Allow up to 30 minutes to propagate. Does not affect declarative agents.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see a connection's results during a staged rollout</strong><br><small>Group</small><br><small class="controls__note">AI administrator. Applies to all Search and Copilot experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether connector results appear in the All vertical of Microsoft Search</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Covers connections added by a Search admin. Effect on Copilot Search entity cards not stated.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Search &amp; Intelligence › Customizations › Verticals › All vertical › Manage connection results › Include results <a href="https://learn.microsoft.com/microsoftsearch/connectors-in-all-vertical" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for connector entity cards in search results</strong><br><small>Tenant</small><br><small class="controls__note">No tenant-wide switch to return entity cards to plain links is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No tenant-wide switch to return entity cards to plain links is documented at the time of writing (November 2026); the controls above decide whether a connection's results appear at all, not how they look.

- **Roles:** the connector management and staged rollout pages require the AI administrator role.
- **Copilot Visibility** is documented under "Manage visibility of partner data sources in Copilot". With it off, the connection still crawls, but it is excluded from Copilot Search and Copilot Chat results; declarative agents and their data are not affected.
- **Staged rollout** settings apply to all Search and Copilot experiences. Ending staging makes the connection's results appear to all users in the organisation who have access.
- **All vertical** settings act on connections added by a Search admin; Microsoft-managed sources such as Power BI are not controlled there. The page describes the All vertical in SharePoint and the Microsoft 365 App, and Microsoft has not stated whether it changes connector results in Copilot Search.

## Open questions

- Which additional metadata attributes does this entity-card update display? Watch the Microsoft 365 Copilot connectors documentation.
- Do users with Microsoft Search but no Microsoft Copilot licence also see the cards in the Microsoft Copilot app? Watch the Copilot Search page.
- Do the All vertical's **Include results** and **Show results inline** settings affect connector results in Copilot Search? Watch the Manage connector results in All vertical page.
- Will Microsoft add a setting to turn the cards off and return to plain links? Watch Message center and the release notes.

<!-- rationale
risk: Low. Microsoft describes a change in how connector results are displayed, not a new data source, and the per-connection Copilot Visibility and staged rollout settings still apply to Copilot Search results.
cost: None. Copilot Search comes with an eligible Microsoft Copilot licence at no extra cost; Microsoft publishes no licence or meter specific to the cards.
impact: Medium. Users who search in Microsoft Copilot in tenants with Copilot connector connections see connector results as cards rather than links; admins have no step to take.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: Microsoft documents LastModifiedBy-based activity information in search results. | Found: The activity information is determined by the most recent activity information associated with the LastModifiedBy label; for example, "Modified by Adam 4 hours ago." Activity information isn't available for the Azure DevOps and ServiceNow connectors. | Fix: Add immediately after the activity-information sentence: 'Activity information is not available for Azure DevOps and ServiceNow connectors.' This qualification is documented at https://learn.microsoft.com/microsoft-365/copilot/connectors/frequently-asked-questions#how-is-activity-information-updated-in-search-results. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/frequently-asked-questions
- [supported, minor] Risk assessment: Security & identity / behaviour: Users can retrieve connector information only when authorised to view it. | Found: When you use connectors to bring your content into Microsoft 365, your security and data access controls are maintained. You map existing access control lists to objects in Microsoft 365 and Microsoft Entra ID to ensure that only individuals with the right permissions can access the content. | Fix: Replace 'Microsoft's extensibility overview says users can only retrieve connector information they are authorised to view' with 'Microsoft's connectors FAQ says existing access controls are maintained so that only people with the right permissions can access the content.' The FAQ is already cited; https://learn.microsoft.com/microsoft-365-copilot/extensibility/ now opens a plugins navigation page. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/frequently-asked-questions
- [supported, minor] controls[2].note; Governance controls row 3 / default: Connector results in the All vertical are on by default. | Found: When you use the Microsoft 365 Copilot connectors to add data sources, your users are able to search for them in the All vertical by default. | Fix: Replace 'On by default.' in controls[2].note and the rendered row with 'The All vertical page says results are on by default; the connectors FAQ qualifies this as the default for prebuilt connectors and says custom connectors must enable the setting.' The differing guidance is at https://learn.microsoft.com/microsoft-365/copilot/connectors/frequently-asked-questions#why-aren't-results-displayed-in-microsoft-search. | Source: https://learn.microsoft.com/microsoftsearch/connectors-in-all-vertical
-->
