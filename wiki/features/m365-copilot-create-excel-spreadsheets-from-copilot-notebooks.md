---
title: "Copilot Notebooks: create Excel spreadsheets from a notebook's content and references"
slug: "m365-copilot-create-excel-spreadsheets-from-copilot-notebooks"
roadmapId: 559480
topic: "m365-copilot"
products: ["OneNote","Microsoft Copilot (Microsoft 365)"]
summary: "Users of Copilot Notebooks can have Copilot draft an Excel spreadsheet from a notebook's content and references. It is launched; admins should check how the new files are labelled and decide whether the Notebooks policy needs scoping."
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
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's requirements page for Copilot Pages and Copilot Notebooks says users need the Microsoft Copilot or Copilot Chat licence for Copilot Notebooks. No licence, price or meter specific to spreadsheet creation is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["copilot-notebooks","excel","onenote","m365-copilot","cloud-policy","sensitivity-labels","onedrive"]
sources:
  - title: "Microsoft 365 Roadmap item 559480"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559480"
    kind: "roadmap"
  - title: "Release Notes for Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat"
    url: "https://learn.microsoft.com/purview/ai-m365-copilot"
    kind: "learn"
videos: []
related: ["copilot-notebooks","onenote-suggested-artifact-creation-in-copilot-notebooks","m365-copilot-export-copilot-responses-to-word-excel-powerpoint-and-pdf","m365-copilot-csv-and-tsv-references-in-copilot-notebooks","m365-copilot-power-bi-reports-as-references-in-copilot-notebooks"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks, and so reach spreadsheet creation in Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Default Enabled. Turns off Notebooks as a whole, not only spreadsheet creation. Office Apps Administrator is the recommended role. Changes take up to 90 minutes, or 24 hours."
  - governs: "Separate switch for creating spreadsheets from Copilot Notebooks"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this option on its own at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-19T22:15:36"
changes:
  - date: "2026-12-03"
    note: "New briefing: spreadsheet creation in Copilot Notebooks, its licence, the Notebooks Cloud Policy control and the undocumented label and storage behaviour."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: label inheritance now cites the July 01, 2026 release notes rule that Copilot-generated files inherit the highest label in referenced data; removed the claim that every Notebooks user gets the option."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 61
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "ae0283891053a8addada32d60a529ea6"
---

## What's changing

Copilot Notebooks can now turn what a user has gathered in a notebook into a draft Excel spreadsheet. The roadmap item states that Copilot drafts a structured spreadsheet grounded in the notebook's context, which the user can then open and edit in Excel.

The Microsoft 365 Copilot release notes for July 01, 2026 list the feature for Windows and the web, and describe it in three steps: open a Copilot Notebook containing content and references, select the option to generate an Excel spreadsheet, then open the draft in Excel to review and edit. Microsoft Learn has no page for this feature beyond that release note, so its detailed behaviour (where the workbook is saved, how references are turned into rows and columns) is not yet documented.

The roadmap record shows the item as **Launched**, with a preview date of March CY2026 and a target date of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. The release notes page says it lists changes that are generally available, and that Copilot features roll out gradually to a subset of users within a tenant before expanding across the organisation.

## Why it matters

This adds a way for Copilot to write a new Office file from notebook material without anyone copying content by hand. A notebook can hold references from several sources, so a spreadsheet drafted from it can combine data that was previously spread across files the user could read. For compliance teams the question is how that new workbook is protected; the label behaviour is set out under Risk assessment below.

The release notes describe spreadsheet generation as an option users select in a Copilot Notebook; they do not specify entitlement for Chat-only users. Microsoft Learn documents no admin switch for spreadsheet creation on its own at the time of writing (December 2026); the documented control is the Cloud Policy setting that turns Copilot Notebooks on or off.

## Risk assessment

**Data exposure**
- Copilot builds the spreadsheet from the notebook's content and references. Microsoft's Copilot data protection page says Copilot only summarises or references content the user is already authorised to access.
- The July 01, 2026 release notes say Copilot-generated files inherit the highest sensitivity label found in referenced data, and users are notified if Copilot cannot apply a label. The Purview page's inheritance section names Word, PowerPoint and Outlook but not Notebooks. Test a notebook-generated workbook to confirm its applied label.
- Microsoft Learn does not say where the generated workbook is stored, so whether it lands in OneDrive, and is covered by the retention and DLP policies scoped there, is not yet documented.

**Security & identity**
- Microsoft describes no new identity, connection or permission for this feature.

**Autonomy & actions**
- Copilot drafts the spreadsheet when the user selects the option; the release notes describe the user opening the draft to review and edit it. No unattended action is described.

**Change & support**
- Drafted figures and tables can contain errors carried over from notes or misread references; expect questions from users who treat the draft as finished data.
- Disabling the Copilot Notebooks policy is the documented lever, and it removes Notebooks for the users in scope, not just this option.

## Cost and licensing

**Licence.** The Copilot Pages and Copilot Notebooks requirements page states: "Users need the Microsoft Copilot or Copilot Chat license" for Copilot Notebooks. Spreadsheet creation is an option inside Copilot Notebooks, so it sits under that requirement.

**Meter.** Microsoft publishes no separate charge, meter or licence for creating spreadsheets from Copilot Notebooks at the time of writing (December 2026).

**Storage.** Copilot Notebooks created from November 2025 are stored in OneDrive for Business and count against the user's OneDrive storage limit, according to the storage page. Where the generated workbook itself is stored is not yet documented.

**Indirect costs.** Admin time to test label behaviour on generated workbooks, and user guidance on checking drafted data.

**Not yet published.** Whether users who have Copilot Chat but no Microsoft Copilot licence get this option.

## Scope

- **Users:** people who can use Copilot Notebooks; the requirements page names the Microsoft Copilot or Copilot Chat licence. Whether both licence types get this option is not stated.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it. No US Government cloud is listed on the record.
- **Platforms:** Desktop and Web on the roadmap record; the release notes list Windows and Web.
- **Rollout:** launched; the release notes describe a gradual rollout to a subset of users within a tenant before the whole organisation.
- **Prerequisites:** Copilot Notebooks must be enabled for the user. The admin policies page notes that if OneDrive creation is disabled for people, they can't create Copilot Pages or Copilot Notebooks, whatever the policy says.
- **Configuration role:** the Cloud Policy overview recommends the Office Apps Administrator role; Security Administrator and Global Administrator are also listed.

## Governance guidance

### Before rollout
- Confirm in the Microsoft 365 Apps admin center which policy configurations set **Create and view Copilot Pages and Copilot Notebooks**, and for which groups.
- Test with a notebook that references a file carrying a sensitivity label, create a spreadsheet from it, and record which label the workbook carries and where it is saved.
- Decide, with the compliance owner, whether groups handling highly confidential data should keep Copilot Notebooks until the test confirms the label applied to generated workbooks.

### At rollout
- Tell notebook users that a drafted spreadsheet is a starting point and its figures must be checked against the referenced sources.
- Scope the Notebooks policy to a disabling group, if the test shows unlabelled output from labelled sources and that risk is not acceptable; allow up to 90 minutes, or 24 hours where no policy configuration existed before.

### After rollout
- Re-test label inheritance when Microsoft updates the Copilot Notebooks or Purview pages.
- Review the location the test showed for generated workbooks against the retention and DLP policies that cover it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks, and so reach spreadsheet creation in Notebooks</strong><br><small>Group</small><br><small class="controls__note">Default Enabled. Turns off Notebooks as a whole, not only spreadsheet creation. Office Apps Administrator is the recommended role. Changes take up to 90 minutes, or 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for creating spreadsheets from Copilot Notebooks</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this option on its own at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The documented control, **Create and view Copilot Pages and Copilot Notebooks**, governs Copilot Notebooks as a whole: when it is disabled, users can't create new pages or notebooks and the Notebooks module is hidden in the Microsoft Copilot app. Existing items are not deleted. The admin policies page lists it as **Enabled** by default, and **Not configured** leaves creation available.

Cloud Policy configurations can be scoped to all users or to groups; where two configurations apply to the same users, the one with the higher priority wins ("0" is the highest). The Cloud Policy overview recommends the Office Apps Administrator role for managing policies.

## Open questions

- Where is the spreadsheet generated from a Copilot Notebook saved: the user's OneDrive, or elsewhere? Watch the Copilot Pages and Copilot Notebooks storage page.
- Will the Purview page's label inheritance section name Copilot Notebooks, confirming that the release notes' rule for Copilot-generated files covers workbooks drafted from a notebook? Watch the Purview page for Microsoft 365 Copilot and Copilot Chat.
- Do users with only a Copilot Chat licence get the spreadsheet option, or only users with a Microsoft Copilot licence? Watch the Copilot Notebooks requirements page and Message center.
- Will Microsoft add a setting to turn off spreadsheet (and document) creation in Copilot Notebooks without disabling Notebooks? Watch the admin policies page.
- Is creating a spreadsheet from a notebook recorded as a distinct audit event in Microsoft Purview?

<!-- rationale
risk: Medium. Each use writes a new workbook built from the notebook's references, and Microsoft does not say where it is saved; the release notes say generated files inherit the highest label in referenced data, but the Purview inheritance section does not name Notebooks; the documented control switches off Notebooks as a whole.
cost: Low. It comes with the licence Copilot Notebooks needs (Microsoft Copilot or Copilot Chat); Microsoft publishes no separate charge for it, so the cost is admin time and user guidance.
impact: Medium. Notebook users see a new option to create a spreadsheet; people who do not use Copilot Notebooks notice nothing.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence; Scope: Users; rationale: cost / licensing: The requirements page says Copilot Notebooks users need the Microsoft Copilot or Copilot Chat licence. | Found: Users need the Microsoft Copilot or Copilot Chat license. | Fix: Keep the attributed quotation. Add to licensing.notes and the licensing paragraph: "Microsoft documentation disagrees: the requirements page's overview table lists Microsoft Copilot license, while the service description and Graph TCM reference require a Microsoft 365 Copilot license for Notebooks." Cite https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot and https://learn.microsoft.com/graph/utcm-copilot-resources. In Scope and the cost rationale, use "the Copilot Notebooks licence requirement" instead of implying confirmed Chat-only entitlement. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Why it matters; Cost and licensing: Not yet published; Scope: Users; Open questions / absence: Entitlement to this spreadsheet option for Copilot Chat-only users is not explicitly stated. | Found: Searched: Copilot Notebooks Excel spreadsheet license Copilot Chat pricing meter. Read release notes, requirements, service description and Graph TCM resources; no spreadsheet-specific entitlement statement found, but Notebooks licensing statements disagree. | Fix: Replace the Not yet published paragraph with: "Microsoft documentation conflicts on whether Copilot Chat alone entitles users to Notebooks; spreadsheet-specific entitlement is not stated." Replace the Chat-only open question with: "Will Microsoft reconcile the requirements page's Copilot Chat wording with the service description's Microsoft 365 Copilot licence requirement for Notebooks?" Cite https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot.
- [supported, minor] Cost and licensing: Storage / behaviour: The storage page places Copilot Notebooks created from November 2025 in OneDrive for Business. | Found: Pages and Notebooks are stored in OneDrive for Business: the same visible file system where Word, Excel, and PowerPoint files live. Copilot Pages and Copilot Notebooks created before November 2025 continue to be stored in the user-owned SharePoint Embedded container. | Fix: After the storage statement add: "The requirements, admin policies and Copilot data-protection pages still describe Notebooks as stored in SharePoint Embedded; the storage page limits that description to items created before November 2025." These pages are already cited. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage
- [supported, minor] Cost and licensing: Storage / cost: The storage page says current Notebooks count against the user's OneDrive storage limit. | Found: Quota | Counts against user's OneDrive storage limit | Fix: Append to the storage paragraph: "The requirements and admin policies pages instead say Notebooks storage counts against the organisation's SharePoint quota; the storage page applies that quota to legacy items created before November 2025." All three pages are already cited. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage
- [supported, minor] Risk assessment: Data exposure; rationale: risk / behaviour: The July 01 release notes say Copilot-generated files inherit the highest sensitivity label found in referenced data. | Found: Microsoft 365 Copilot now evaluates the content used to generate files and applies the highest sensitivity label found in the referenced data. | Fix: Keep the attributed release-notes statement and append: "The Copilot data-protection page qualifies this: label inheritance isn't supported for content encrypted with user-defined permissions." Add the same qualification to the risk rationale. Use the already-cited https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes
- [supported, minor] controls[0].api; Governance controls table / absence: No equivalent automation is documented for this group-scoped Notebooks creation/viewing policy. | Found: Searched: "Create and view Copilot Pages and Copilot Notebooks" Graph API PowerShell group Cloud Policy. Read admin policies and Graph TCM Copilot resources: TCM supports tenant-level policies only and fails when the setting is configured in a group-level policy. | Fix: Keep controls[0].scope as group and controls[0].api null. Append to its note: "No group-scoped API is documented. Microsoft Graph Tenant Configuration Management supports this setting in preview for tenant-level policies only; it fails if the setting is configured in any group-level policy." Cite https://learn.microsoft.com/graph/utcm-copilot-resources#prerequisites-and-permissions.
- [contradicted, minor] front matter: action / consistency: The act-now action rating fits this optional user-invoked capability without a supplied administrative deadline. | Found: action: "act-now"; defaultState: "user-opt-in"; "Copilot drafts the spreadsheet when the user selects the option". The standard assigns review to an optional capability that changes nothing until someone chooses it. | Fix: Change action from "act-now" to "review": the documented workflow is user-invoked, and no Message Center act-by date was supplied.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: Every control the governance checklist asks the reader to review appears in the controls table. | Found: "Review the location the test showed for generated workbooks against the retention and DLP policies that cover it." The table contains only the Pages/Notebooks creation policy and the separate spreadsheet-creation switch. | Fix: Remove the final After rollout bullet: "Review the location the test showed for generated workbooks against the retention and DLP policies that cover it." Do not add control rows.
-->
