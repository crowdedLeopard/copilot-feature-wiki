---
title: "Copilot Notebooks: create PowerPoint presentations from a notebook's content"
slug: "m365-copilot-create-powerpoint-presentations-from-copilot-notebooks"
roadmapId: 558938
topic: "m365-copilot"
products: ["Microsoft 365","OneNote","Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Users of Copilot Notebooks can have Copilot build an editable PowerPoint deck from a notebook's content and references. It is launched; no presentation-specific admin switch is documented, so the Notebooks policy and licence are the controls."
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
  notes: "Comes with Copilot Notebooks. The requirements page's table lists the Microsoft Copilot license for Copilot Notebooks, while its text says the Microsoft Copilot or Copilot Chat license. Nothing specific to creating presentations is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["copilot-notebooks","powerpoint","m365-copilot","cloud-policy","onenote"]
sources:
  - title: "Microsoft 365 Roadmap 558938"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558938"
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
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that Copilot Notebooks requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that Copilot Notebooks requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["copilot-notebooks","cloud-policy","onenote-suggested-artifact-creation-in-copilot-notebooks","m365-copilot-researcher-output-formats","m365-copilot-powerpoint-agent"]
controls:
  - governs: "Whether users can create and view Copilot Notebooks, where the presentation option sits"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Turns off Copilot Notebooks as a whole, not presentations alone. Enabled when not configured. Office Apps Administrator is the recommended role. API side is tenant-only and in preview, not group-scoped."
  - governs: "Separate switch for creating PowerPoint presentations from a notebook"
    scope: "tenant"
    ui: null
    api: null
    note: "The admin policies page lists two Cloud Policy settings for Copilot Pages and Copilot Notebooks, neither specific to presentations."
  - governs: "Which users hold the Microsoft Copilot licence that Copilot Notebooks requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs Copilot Notebooks as a whole. At least License Administrator or User Administrator."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-05"
roadmapModified: "2026-06-18T23:00:06"
changes:
  - date: "2026-12-03"
    note: "New briefing: Copilot Notebooks Quick create builds PowerPoint decks; Notebooks Cloud Policy setting and licence assignment are the documented controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: the deck's sensitivity label now follows Microsoft's July 2026 release note on generated files inheriting the highest source label; the autonomy bullet and an after-rollout step were narrowed to what Microsoft documents."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: the Notebooks Cloud Policy row now gives its Microsoft Graph beta automation (Tenant Configuration Management applyOnce, preview, tenant-level only) instead of saying none is documented."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 67
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7c838c09c0ccd7df7eaf6b5baf14abbe"
---

## What's changing

Copilot Notebooks can now turn a notebook into a PowerPoint presentation. The roadmap item states that Copilot uses the content and references collected in a notebook to create a structured, editable slide deck that users can open and refine in PowerPoint.

Microsoft's [release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) (entry dated July 01, 2026) describe how it works for the user: open a notebook in Copilot Notebooks, select **Quick create** then **PowerPoint presentation** from the left pane, then either view the generated deck inside Copilot Notebooks and edit it through chat, or open it in PowerPoint to review and edit. Each user starts it; Microsoft documents no admin setting specific to it.

The roadmap record lists the item as **Launched**, with a preview date of March CY2026 and a general availability target of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. The release notes label it Windows and Web. No Message center post was supplied for this item.

## Why it matters

This adds an output, not a new data source: the deck is built from material the user has already gathered in a notebook. What changes for a service owner is that notebook content, which today sits in a notebook, can quickly become a PowerPoint file that is easy to share. Microsoft Learn does not say where that file is saved, and that decides how existing OneDrive, SharePoint and Purview controls apply to it. Microsoft's [July 01, 2026 release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-01,-2026) say files generated with Microsoft 365 Copilot automatically receive the highest sensitivity label detected in the source data; if Copilot cannot apply a label, users receive a notification to address it before sharing or storing the file.

If nobody acts, the option is there for every user who can use Copilot Notebooks, because the Notebooks Cloud Policy setting makes Notebooks available when it is not configured. Expect questions from users about where their generated deck went and who can see it.

## Risk assessment

**Data exposure**
- The deck is generated from the notebook's content and references. Microsoft Learn does not document where the generated file is stored, so confirm the location, and the label the deck receives, in a test tenant before telling users the deck is protected like its sources.
- Copilot Notebooks themselves have no container sensitivity labels, according to the [compliance summary](https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary), so any label on the deck would have to come from somewhere other than the notebook itself.

**Security & identity**
- No change documented for identity. Conditional Access applies to the whole Microsoft Copilot app at m365.cloud.microsoft, not to Notebooks or this option alone.

**Autonomy & actions**
- Microsoft documents a user-started workflow: open a notebook and select Quick create > PowerPoint presentation ([release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes)).

**Change & support**
- Information Barriers are not supported for content in SharePoint Embedded containers, which Copilot Notebooks use, and the compliance summary suggests disabling Copilot Pages and Copilot Notebooks where Information Barriers are required. Where they are still enabled, this option lets users turn notebook content into presentations too.
- Microsoft's storage pages disagree: the storage overview says Pages and Notebooks are stored in OneDrive for Business (those created before November 2025 stay in SharePoint Embedded), while the compliance summary still describes a SharePoint Embedded container. Expect support questions about where content lives.

## Cost and licensing

- **Licence:** the feature is part of Copilot Notebooks. The [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) lists the Microsoft Copilot license for Copilot Notebooks in its summary table, and its licence section says users need the Microsoft Copilot or Copilot Chat license. The [licence options page](https://learn.microsoft.com/copilot/plan/copilot-license-options) says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans.
- **Meter:** Microsoft publishes no separate price or meter for creating presentations from a notebook at the time of writing (December 2026).
- **Indirect costs:** storage for generated decks (location not yet documented), user communication and support time.

## Scope

- **Users:** people who can use Copilot Notebooks: those holding the licence the requirements page names, and in scope of the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting (available unless set to Disabled). Users for whom OneDrive creation is disabled can't create Copilot Pages or Copilot Notebooks, whatever that setting says.
- **Products and platforms:** the roadmap record lists Microsoft 365, OneNote, the Microsoft 365 app and Microsoft Copilot (Microsoft 365), on Desktop and Web.
- **Clouds:** Worldwide (Standard Multi-Tenant) only on the roadmap record.
- **Roles:** Office Apps Administrator is the recommended role for Cloud Policy; at least License Administrator or User Administrator assigns licences.

## Governance guidance

### Before rollout
- Check the value of **Create and view Copilot Pages and Copilot Notebooks** in each Cloud Policy configuration in the Microsoft 365 Apps admin center, and note which groups it is Disabled for.
- Generate a deck from a test notebook that references a labelled file, then record where the deck is saved and whether it carries a sensitivity label.
- Confirm that groups under Information Barriers are scoped out of Copilot Notebooks through the Cloud Policy setting.

### At rollout
- Tell Notebooks users that Quick create > PowerPoint presentation produces a deck they must review, and where your test found it saved.
- Assign the Microsoft Copilot licence only to the users or groups meant to use Copilot Notebooks (Microsoft 365 admin center > Billing > Licenses).

### After rollout
- Review the test findings and user support questions with the compliance team after the first month.
- Watch the [Copilot Notebooks admin policies page](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration) for a setting specific to Quick create outputs.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks, where the presentation option sits</strong><br><small>Group</small><br><small class="controls__note">Turns off Copilot Notebooks as a whole, not presentations alone. Enabled when not configured. Office Apps Administrator is the recommended role. API side is tenant-only and in preview, not group-scoped.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for creating PowerPoint presentations from a notebook</strong><br><small>Tenant</small><br><small class="controls__note">The admin policies page lists two Cloud Policy settings for Copilot Pages and Copilot Notebooks, neither specific to presentations.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that Copilot Notebooks requires</strong><br><small>User</small><br><small class="controls__note">Governs Copilot Notebooks as a whole. At least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Cloud Policy setting turns Copilot Notebooks off as a whole for the users in scope; it is not specific to presentations. When it is Disabled, the Notebooks module is hidden in the Microsoft Copilot app and existing notebooks are not deleted. Changes take up to 90 minutes to apply where policy configurations already existed, and up to 24 hours where none did. Conditional Access applies only at the level of the whole Microsoft Copilot app, as the [compliance summary](https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary) explains. Licence assignment also governs Notebooks as a whole. See [Copilot Notebooks](/concepts/copilot-notebooks/) and [Cloud Policy](/concepts/cloud-policy/).

The API alternative for the first row is tenant-only and in preview, not group-scoped. It uses Tenant Configuration Management (TCM) in Microsoft Graph beta: a configuration monitor in `applyOnce` mode with a baseline resource of type `microsoft.copilot.copilotpagesnotebooks`, `resourceVersion` 1, and `properties.value` set to the string "0" to disable or "1" to enable. TCM fails if this setting is configured in any group-level policy. The calling app requires delegated `ConfigurationMonitoring.ReadWrite.All`, the TCM service principal requires delegated `CopilotPolicySettings.ReadWrite`, and the signed-in user requires AI Administrator. TCM is available only in the global service ([Copilot resources for TCM](https://learn.microsoft.com/graph/utcm-copilot-resources), [remediation and applyOnce](https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources)).

## Open questions

- Where is a presentation generated from a notebook saved: in the user's OneDrive, in the notebook's container, or elsewhere? Watch the Copilot Notebooks storage page.
- Will Microsoft add a Cloud Policy setting that controls Quick create outputs, including presentations, separately from Notebooks as a whole?
- Does creating a presentation from a notebook raise its own audit event in Microsoft Purview, beyond the .pod file updates the compliance summary describes?

<!-- rationale
risk: Low. Each user starts it from Quick create in a notebook they already have, and it builds the deck from that notebook's content; no new data source is documented, though where the deck is saved is not documented.
cost: Low. It is part of Copilot Notebooks, which Microsoft's requirements page ties to the Microsoft Copilot licence; no separate price or meter is published for presentations, so the known cost is admin and communication time.
impact: Medium. Copilot Notebooks users with the required Copilot licence see a new Quick create option; other users and admins notice nothing.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls table / command: POST /beta/admin/configurationManagement/configurationMonitors can apply the Notebooks policy using an applyOnce baseline. | Found: POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors ... mode ... Optional; defaults to monitorOnly. ... An active applyOnce monitor runs in the background on behalf of the signed-in administrator and then becomes inactive. | Fix: Append to controls[0].note and its rendered counterpart: 'The request body sets mode to applyOnce; baseline.resources contains resourceType microsoft.copilot.copilotpagesnotebooks, resourceVersion 1 and properties.value as the string "0" to disable or "1" to enable.' Keep the call unchanged. The properties are documented at https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta and https://learn.microsoft.com/graph/utcm-copilot-resources. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
-->
