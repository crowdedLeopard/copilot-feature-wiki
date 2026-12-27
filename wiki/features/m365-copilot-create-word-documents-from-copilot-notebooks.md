---
title: "Copilot Notebooks: create a Word document from a notebook's content and references"
slug: "m365-copilot-create-word-documents-from-copilot-notebooks"
roadmapId: 558934
topic: "m365-copilot"
products: ["Microsoft 365","OneNote","Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Notebooks users can have Copilot draft a Word document from a notebook's content and references. Microsoft documents no switch for this option apart from the Cloud Policy setting that governs Notebooks as a whole."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "May CY2026"
previewDate: "March CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Comes with the licence Copilot Notebooks needs. The Notebooks requirements page names the Microsoft Copilot or Copilot Chat licence; the Tenant Configuration Management page says Notebooks require a Microsoft 365 Copilot licence. Nothing specific to this option is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["copilot-notebooks","word","m365-copilot","document-generation","sensitivity-labels","cloud-policy","onenote"]
sources:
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
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat"
    url: "https://learn.microsoft.com/purview/ai-m365-copilot"
    kind: "learn"
  - title: "Intro to file collaboration in Microsoft 365, powered by SharePoint"
    url: "https://learn.microsoft.com/sharepoint/intro-to-file-collaboration"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 558934"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558934"
    kind: "roadmap"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks, and so reach Create > Document (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-notebooks","sensitivity-labels","cloud-policy","onenote-suggested-artifact-creation-in-copilot-notebooks"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks, and so reach Create > Document"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Preview. Baseline resourceType microsoft.copilot.copilotpagesnotebooks, value \"0\" or \"1\"; request body mode applyOnce applies it (default monitorOnly). Tenant-level policies only. Governs all of Notebooks."
  - governs: "Separate switch for creating Word documents from a notebook"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-24T23:15:55"
changes:
  - date: "2026-12-03"
    note: "New briefing: Word documents drafted from Copilot Notebooks, the Notebooks Cloud Policy setting and its Graph route, and the open labelling and storage questions."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the sensitivity-label statements: the release notes say Copilot-generated files receive the highest label in their source data, with a notification if no label can be applied."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the storage quota statement: current Pages and Notebooks count against the user's OneDrive limit, legacy ones created before November 2025 against the organisation's SharePoint quota. Action changed to review."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 59 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 59 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 58
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "aab640e19ed48b50c1bfd8b8279a5102"
---

## What's changing

Copilot Notebooks can now turn a notebook into a Word document. The roadmap item says Copilot drafts a structured document grounded in the notebook's content and references, which the user then opens and edits in Word.

Microsoft's Microsoft 365 Copilot release notes give the steps: open the notebook in Copilot Notebooks, select **Create** and then **Document** from the dropdown menu, and finish the generated draft in Word. Beyond the release notes, Microsoft Learn does not describe this option, so what follows about its behaviour is the roadmap and release-note description. The storage page for Copilot Pages and Copilot Notebooks does not say where a document generated from a notebook is saved.

The roadmap item is marked Launched, with a preview date of March CY2026 and a target of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud on desktop and web. The release notes list it in the July 01, 2026 entry for Windows and Web, and say Copilot features roll out gradually to a subset of users within a tenant before expanding across the organisation.

## Why it matters

The option turns material a user has gathered in a notebook into an ordinary Word file, which can then be shared and stored like any other document, apart from the notebook. The governance question is less whether users may do this, since it is part of Notebooks, than what protection the new file carries. Microsoft's release notes say files generated with Microsoft 365 Copilot automatically receive the highest sensitivity label detected in their source data. If Copilot cannot apply a label, users receive a notification. Test the generated document's label before sharing. The Purview page for Copilot lists label inheritance for Copilot in Word, PowerPoint and Outlook.

If nobody acts, users who can use Copilot Notebooks get the option and choose whether to use it: the Notebooks Cloud Policy setting leaves Notebooks available when it is not configured, and Microsoft documents no separate switch for creating documents.

## Risk assessment

**Data exposure**
- The draft copies notebook content and references into a new Word file. Microsoft has not documented where it is saved, so check in a pilot before deciding whether your OneDrive and SharePoint retention and sharing settings cover it.
- Microsoft's release notes say files generated with Microsoft 365 Copilot automatically receive the highest sensitivity label detected in their source data. If Copilot cannot apply a label, users receive a notification. Test the generated document's label before sharing.

**Security & identity**
- No new identity model is described. Conditional Access applies only at app level, to the entire Microsoft Copilot app, and Microsoft's compliance summary lists Information Barriers as not supported for Copilot Pages and Copilot Notebooks.

**Autonomy & actions**
- Copilot drafts the document when the user selects Create > Document, and the user edits it in Word. Microsoft describes no action taken without the user.

**Change & support**
- The documented way to remove the option is to disable Notebooks: the Notebooks module is then hidden in the Microsoft Copilot app and sharing links to notebooks stop working, though existing items are not deleted.

## Cost and licensing

**Licence.** The option comes with Copilot Notebooks, and Microsoft's pages word the Notebooks licence differently. The [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) lists the Notebooks licence as a Microsoft Copilot licence in its table, and its text says users need the Microsoft Copilot or Copilot Chat licence. The [Tenant Configuration Management page](https://learn.microsoft.com/graph/utcm-copilot-resources) says Copilot Notebooks also require a Microsoft 365 Copilot licence.

**Meter.** The requirements page and the release notes publish no licence, meter or price specific to creating Word documents from a notebook.

**Indirect costs.** The [storage page](https://learn.microsoft.com/microsoft-365/loop/cpcn-storage) says current Pages and Notebooks are stored in OneDrive for Business and count against the user's OneDrive storage limit; legacy Pages and Notebooks created before November 2025 remain in SharePoint Embedded and count against the organisation's SharePoint storage quota. Where the generated Word file is stored, and so whose quota it uses, is not yet published. Admin time goes on a labelling test and on telling Notebooks users about the option.

## Scope

- **Users:** people who can use Copilot Notebooks and hold the licence above. Microsoft's admin page says people whose OneDrive creation has been disabled cannot create Copilot Notebooks, whatever the Cloud Policy setting says.
- **Platforms:** desktop and web on the roadmap item; Windows and Web in the release notes.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Rollout:** gradual within a tenant, as the release notes describe for Copilot features.
- **Roles:** for the Graph route, AI Administrator is the least-privileged role Microsoft names for the signed-in user.

## Governance guidance

### Before rollout
- Check whether *Create and view Copilot Pages and Copilot Notebooks* is configured in any Cloud Policy configuration in the Microsoft 365 Apps admin center, and at which scope and priority.
- Confirm which users hold the licence the Notebooks requirements page names, given that two Microsoft pages word it differently.
- Test Create > Document in a pilot notebook whose references carry sensitivity labels, and record which label the draft gets and where the file is saved.

### At rollout
- Tell Notebooks users where Create > Document is, that the draft opens in Word for editing, and that they should check its sensitivity label before sharing it.
- Disable *Create and view Copilot Pages and Copilot Notebooks* for groups that Information Barriers must separate, as Microsoft's compliance summary advises, using the two-group priority pattern on the admin page.

### After rollout
- Sample documents users have generated from notebooks and compare their labels with those of the notebook references.
- Watch the Copilot Pages and Copilot Notebooks storage and requirements pages for where generated documents are saved and which licence applies.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks, and so reach Create &gt; Document</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Baseline resourceType microsoft.copilot.copilotpagesnotebooks, value &quot;0&quot; or &quot;1&quot;; request body mode applyOnce applies it (default monitorOnly). Tenant-level policies only. Governs all of Notebooks.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for creating Word documents from a notebook</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**One switch for all of Notebooks.** The Cloud Policy setting governs Notebooks as a whole. Disabled hides the Notebooks module in the Microsoft Copilot app and stops sharing links to notebooks working; existing items are not deleted. A change takes up to 90 minutes to apply, or up to 24 hours if no policy configuration existed before. See [Copilot Notebooks](/concepts/copilot-notebooks/) and [Cloud Policy](/concepts/cloud-policy/).

**Graph route.** Tenant Configuration Management is in preview and supports these settings only in tenant-level policies; if the setting is configured in a group-level policy, monitoring, snapshots, remediation and applyOnce fail. AI Administrator is the least-privileged role for the signed-in user for remediation and applyOnce.

**Labels.** Microsoft's release notes say files generated with Microsoft 365 Copilot automatically receive the highest sensitivity label detected in their source data. If Copilot cannot apply a label, users receive a notification. Test the generated document's label before sharing; see [sensitivity labels](/concepts/sensitivity-labels/).

## Open questions

- Where is a Word document generated from a notebook saved, and whose storage quota does it count against? Watch the Copilot Pages and Copilot Notebooks storage page.
- Does Copilot Notebooks, and so this option, need Microsoft 365 Copilot, or is the Copilot Chat licence the requirements page names enough?
- Will Microsoft add a setting to turn off document creation without disabling Notebooks? Watch Message center and the admin policies page.

<!-- rationale
risk: Medium. Copilot writes notebook content into a new Word file, and Microsoft has not said where that file is saved.
cost: Low. The option sits inside Copilot Notebooks, which needs a Microsoft Copilot or Copilot Chat licence (one page says Microsoft 365 Copilot). Microsoft publishes no licence, meter or price specific to this option.
impact: Medium. People who use Copilot Notebooks on Windows and the web see a new Create > Document option; it does not reach users who have no access to Notebooks.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The draft copies notebook content and references into a new Word file. | Found: Searched: Copilot Notebooks create Word documents content references copied document automatically actions; read roadmap record and release-notes. They describe a structured draft grounded in notebook context, not copying the references themselves into the file. | Fix: Replace the sentence with: "Copilot drafts a structured Word document grounded in the notebook's content and references."
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Indirect costs / behaviour: The storage page says current Copilot Pages and Notebooks are stored in OneDrive for Business. | Found: Pages and Notebooks are stored in OneDrive for Business: the same visible file system where Word, Excel, and PowerPoint files live. | Fix: Add: "The requirements, admin policies and compliance summary pages still describe Pages and Notebooks as stored in a user-owned SharePoint Embedded container, without distinguishing current from legacy items." Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements, https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration and https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage
- [supported, minor] Cost and licensing: Indirect costs / cost: Current Pages and Notebooks count against the user's OneDrive storage limit. | Found: Quota | Counts against user's OneDrive storage limit | Fix: Add: "The requirements, admin policies and compliance summary pages still say Pages and Notebooks storage counts against the organisation's SharePoint quota, without distinguishing current from legacy items." Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements, https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration and https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage
- [supported, minor] Governance guidance: At rollout / applicability: Microsoft's compliance summary advises disabling Pages and Notebooks for groups that Information Barriers must separate. | Found: If your organization requires Information Barriers, consider using admin policies to disable Copilot Pages and Copilot Notebooks. | Fix: Replace the bullet with: "Consider disabling Create and view Copilot Pages and Copilot Notebooks if your organisation requires Information Barriers, as Microsoft's compliance summary advises; use the two-group priority pattern on the admin page for targeted groups." | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary
-->
