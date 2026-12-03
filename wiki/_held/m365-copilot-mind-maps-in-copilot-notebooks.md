---
title: "Copilot Notebooks: mind maps of notebook content in OneNote and the Microsoft 365 Copilot app"
slug: "m365-copilot-mind-maps-in-copilot-notebooks"
roadmapId: 559029
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","OneNote"]
summary: "Copilot Notebooks users can generate an interactive mind map of a notebook's topics and ask Notebook chat about each node. It is a user choice inside Notebooks; the only documented admin control is the Notebooks Cloud Policy setting."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "May CY2026"
previewDate: "March CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's requirements page says Copilot Notebooks users need the Microsoft Copilot or Copilot Chat licence (its summary table says Microsoft Copilot licence). No licence, meter or price specific to mind maps is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-notebooks","onenote","m365-copilot","microsoft-copilot-app","cloud-policy","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 559029"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559029"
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
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot or Copilot Chat licence that Copilot Notebooks needs (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot or Copilot Chat licence that Copilot Notebooks needs (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["copilot-notebooks","onenote-suggested-artifact-creation-in-copilot-notebooks","cloud-policy","licensing"]
controls:
  - governs: "Whether users can create and view Copilot Notebooks, and with them mind maps"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Covers Copilot Pages and Copilot Notebooks as a whole, not mind maps alone. Not configured means available. Office Apps Administrator recommended."
  - governs: "Separate switch for mind maps in Copilot Notebooks"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no mind-map-specific setting at the time of writing (December 2026)."
  - governs: "Which users hold the Microsoft Copilot or Copilot Chat licence that Copilot Notebooks needs"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Decides access to Copilot Notebooks generally; it is not a mind-map control."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-12T22:00:47"
changes:
  - date: "2026-12-03"
    note: "New briefing: mind maps in Copilot Notebooks, with the Notebooks Cloud Policy setting and licence requirement."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "ae8b1c1b368af228e005abe07216cca9"
---

## What's changing

Copilot Notebooks can now turn a notebook's content into a mind map: an interactive visual map of the notebook's key topics, themes and relationships. Users can explore the map, open a summary for any node, and use Notebook chat to ask for more detail about a node. The roadmap item states that it is available in OneNote and the Microsoft 365 Copilot app.

Microsoft's Microsoft 365 Copilot release notes (entry dated July 01, 2026, labelled Windows and Web) describe how a user creates one: open a notebook in OneNote or the Microsoft 365 Copilot app, select **Quick create** and then **Mind map** in the left pane, then select nodes to read summaries or ask questions in Notebook chat. A mind map is therefore something a user asks for inside an existing notebook, not something that appears unprompted. Microsoft Learn has no page for mind maps beyond that release note, so how the map is stored, shared or labelled is not described.

The roadmap item is **Launched**, with a preview target of March CY2026 and a general availability target of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web.

## Why it matters

For most tenants this is an adoption change rather than a governance one. A mind map summarises what is already in a notebook, so the data question is the one Copilot Notebooks already raises: what users have gathered as references, and who can open the notebook. If nobody acts, users who already have Copilot Notebooks can create mind maps when they choose to; where Cloud Policy disables Copilot Notebooks, users cannot create new Notebooks and the Notebooks module is hidden in the Microsoft Copilot app.

The practical work is for help desk and adoption teams: users will ask why a map shows or omits a topic, and a map built from summaries invites people to rely on it without reading the sources. Plan to tell users that the map reflects the notebook's content and that the node summaries are Copilot-generated.

## Risk assessment

**Data exposure**
- The roadmap item and release note describe the map as grounded in the notebook's content; Microsoft documents no new data source for it. Exposure follows whatever the user has already added to the notebook.
- Where a generated mind map is saved, and whether it can be shared separately from its notebook, is not stated. Microsoft's storage page says Copilot Notebooks are stored in OneDrive for Business, with notebooks created before November 2025 left in a user-owned SharePoint Embedded container, while the admin policies page still describes the SharePoint Embedded container.

**Security & identity**
- No change documented: the release note describes no new sign-in, permission or connection.

**Autonomy & actions**
- The map is created when a user selects **Quick create** > **Mind map**; the release note describes no action the feature takes on its own.

**Change & support**
- A new option in the Notebooks left pane in OneNote and the Microsoft 365 Copilot app, which help desk staff should recognise.
- Copilot-generated node summaries can be wrong or incomplete; users need to know to check the notebook's sources before relying on a map.

## Cost and licensing

- **Licence:** Microsoft's *Requirements for Copilot Pages and Copilot Notebooks* page says Copilot Notebooks users need the Microsoft Copilot or Copilot Chat licence; the summary table on the same page lists the Copilot Notebooks licence as Microsoft Copilot licence. Mind maps sit inside Copilot Notebooks, so this is the licence that governs access to them.
- **Meter:** No meter, credit rate or price specific to mind maps is published at the time of writing (December 2026).
- **Storage:** Copilot Notebooks count against the user's OneDrive storage limit, according to Microsoft's storage page; whether a mind map adds anything to that is not stated.
- **Indirect cost:** communication and help desk time.

## Scope

- **Users:** people with access to Copilot Notebooks (Microsoft Copilot or Copilot Chat licence, per the requirements page) whose Cloud Policy does not disable *Create and view Copilot Pages and Copilot Notebooks*.
- **Apps:** OneNote and the Microsoft 365 Copilot app, per the roadmap item. The roadmap lists Desktop and Web; the release note labels the entry Windows and Web.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Configuring roles:** Cloud Policy is managed by the Office Apps Administrator (recommended), Security Administrator or Global Administrator roles.
- **Rollout:** status Launched; release phases General Availability and Preview on the roadmap record.

## Governance guidance

### Before rollout
- Confirm which users hold the Microsoft Copilot or Copilot Chat licence (Microsoft 365 admin center > Users > Active users), since that decides who has Copilot Notebooks and so mind maps.
- Check whether a Cloud Policy configuration sets *Create and view Copilot Pages and Copilot Notebooks*, and for which groups; that setting decides whether users reach Notebooks at all.
- Brief the help desk on the **Quick create** > **Mind map** option in OneNote and the Microsoft 365 Copilot app.

### At rollout
- Tell Notebooks users that mind maps and node summaries are generated by Copilot from the notebook's content and should be checked against the sources.
- Use the two-group Cloud Policy pattern on Microsoft's admin policies page if Notebooks, and with them mind maps, should reach only a pilot group.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for any mind-map-specific setting, storage or sharing behaviour.
- Recheck Cloud Policy priority order after adding new policy configurations, since the higher-priority configuration wins for users in several groups.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks, and with them mind maps</strong><br><small>Group</small><br><small class="controls__note">Covers Copilot Pages and Copilot Notebooks as a whole, not mind maps alone. Not configured means available. Office Apps Administrator recommended.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for mind maps in Copilot Notebooks</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no mind-map-specific setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot or Copilot Chat licence that Copilot Notebooks needs</strong><br><small>User</small><br><small class="controls__note">Decides access to Copilot Notebooks generally; it is not a mind-map control.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no setting that turns mind maps off on their own at the time of writing (December 2026). The Cloud Policy setting *Create and view Copilot Pages and Copilot Notebooks* governs Copilot Notebooks as a whole: when it is disabled, users cannot create new Notebooks and the Notebooks module is hidden in the Microsoft Copilot app, but existing items are not deleted. Microsoft's page notes that changes take up to 90 minutes to reflect where policy configurations already existed, and up to 24 hours where none did. Cloud Policy needs the Office Apps Administrator, Security Administrator or Global Administrator role. Licence assignment decides who has Copilot Notebooks in the first place.

## Open questions

- Where is a generated mind map saved, and does it count towards the user's OneDrive storage? Watch the Copilot Notebooks storage page on Microsoft Learn.
- Can a mind map be shared on its own, outside the notebook it was built from? Watch the Microsoft 365 Copilot release notes.
- Does a mind map carry the sensitivity label of the notebook content it summarises? Watch Microsoft Learn and Message center.
- Will Microsoft add a separate admin setting for mind maps, or will they stay governed only by the Copilot Notebooks Cloud Policy setting?

<!-- rationale
risk: Low. The mind map is grounded in the notebook's own content and is created only when a user picks it from Quick create; Microsoft documents nothing that reaches beyond the notebook.
cost: Low. Copilot Notebooks needs the Microsoft Copilot or Copilot Chat licence, and no separate licence, meter or price is published for mind maps; the known cost is admin and support time.
impact: Medium. Copilot Notebooks users in OneNote and the Microsoft 365 Copilot app see a new Mind map option under Quick create; people who do not use Notebooks see nothing new.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary; Open questions: final question / absence: The Notebooks Cloud Policy setting is the only documented administrative control governing mind maps inside Copilot Notebooks. | Found: Because Copilot Pages and Copilot Notebooks are features of the Microsoft Copilot app, Conditional Access applies to the entire app at m365.cloud.microsoft. | Fix: In the summary, replace 'the only documented admin control is the Notebooks Cloud Policy setting' with 'the Notebooks Cloud Policy setting controls creation and integration'. In the final open question, replace 'governed only by the Copilot Notebooks Cloud Policy setting' with 'without a mind-map-specific setting'. Microsoft also documents app-level Conditional Access at https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary; do not imply that Cloud Policy is the sole governance control. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary
- [contradicted, blocker] Governance guidance: Before rollout, second bullet / applicability: The creation policy decides whether users can reach Notebooks at all. | Found: Existing Copilot Pages and Notebooks aren't deleted. Users can still view and edit existing items if they have permission. | Fix: Replace 'that setting decides whether users reach Notebooks at all' with 'disabling that setting prevents new Notebooks and hides the Notebooks module in the Microsoft Copilot app; it does not delete existing items or revoke permissions to them'. The cited page explicitly preserves permission-based viewing and editing of existing items. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
-->
