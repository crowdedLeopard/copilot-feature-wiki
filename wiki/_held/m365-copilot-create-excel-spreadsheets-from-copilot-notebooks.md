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
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 57
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "f05150eae7c0561eb5030877e36c86a3"
---

## What's changing

Copilot Notebooks can now turn what a user has gathered in a notebook into a draft Excel spreadsheet. The roadmap item states that Copilot drafts a structured spreadsheet grounded in the notebook's context, which the user can then open and edit in Excel.

The Microsoft 365 Copilot release notes for July 01, 2026 list the feature for Windows and the web, and describe it in three steps: open a Copilot Notebook containing content and references, select the option to generate an Excel spreadsheet, then open the draft in Excel to review and edit. Microsoft Learn has no page for this feature beyond that release note, so its detailed behaviour (where the workbook is saved, how references are turned into rows and columns) is not yet documented.

The roadmap record shows the item as **Launched**, with a preview date of March CY2026 and a target date of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. The release notes page says it lists changes that are generally available, and that Copilot features roll out gradually to a subset of users within a tenant before expanding across the organisation.

## Why it matters

This adds a way for Copilot to write a new Office file from notebook material without anyone copying content by hand. A notebook can hold references from several sources, so a spreadsheet drafted from it can combine data that was previously spread across files the user could read. For compliance teams the question is how that new workbook is protected: Microsoft's Copilot data protection page says new content inherits the highest-priority label from labelled sources "where label inheritance is supported", and the Purview page that lists where inheritance is supported names Copilot in Word, PowerPoint and Outlook, not spreadsheets created from Copilot Notebooks.

If nobody acts, the option is there for every user who can use Copilot Notebooks, and each user decides whether to use it. Microsoft Learn documents no admin switch for spreadsheet creation on its own at the time of writing (December 2026); the documented control is the Cloud Policy setting that turns Copilot Notebooks on or off.

## Risk assessment

**Data exposure**
- Copilot builds the spreadsheet from the notebook's content and references. Microsoft's Copilot data protection page says Copilot only summarises or references content the user is already authorised to access.
- Whether the new workbook inherits the sensitivity label of labelled references is not documented for this feature. The Purview page lists label inheritance for Copilot in Word, PowerPoint and Outlook. Until Microsoft says otherwise, treat spreadsheets drafted from notebooks that reference labelled files as possibly unlabelled, and check with a test.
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
- Test with a notebook that references a file carrying a sensitivity label, create a spreadsheet from it, and record whether the workbook carries a label and where it is saved.
- Decide, with the compliance owner, whether groups handling highly confidential data should keep Copilot Notebooks while label behaviour on generated workbooks is unconfirmed.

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
- Does a spreadsheet drafted from labelled references inherit the highest-priority sensitivity label, as Copilot in Word, PowerPoint and Outlook do? Watch the Purview page for Microsoft 365 Copilot and Copilot Chat.
- Do users with only a Copilot Chat licence get the spreadsheet option, or only users with a Microsoft Copilot licence? Watch the Copilot Notebooks requirements page and Message center.
- Will Microsoft add a setting to turn off spreadsheet (and document) creation in Copilot Notebooks without disabling Notebooks? Watch the admin policies page.
- Is creating a spreadsheet from a notebook recorded as a distinct audit event in Microsoft Purview?

<!-- rationale
risk: Medium. Each use writes a new workbook built from the notebook's references, and Microsoft does not say where it is saved or whether it inherits the sources' sensitivity labels; the documented control switches off Notebooks as a whole.
cost: Low. It comes with the licence Copilot Notebooks needs (Microsoft Copilot or Copilot Chat); Microsoft publishes no separate charge for it, so the cost is admin time and user guidance.
impact: Medium. Notebook users see a new option to create a spreadsheet; people who do not use Copilot Notebooks notice nothing.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: If nobody acts / consistency: The option is there for every user who can use Copilot Notebooks. | Found: the option is there for every user who can use Copilot Notebooks Not yet published. Whether users who have Copilot Chat but no Microsoft Copilot licence get this option. | Fix: Replace 'If nobody acts, the option is there for every user who can use Copilot Notebooks, and each user decides whether to use it' with 'The release notes describe spreadsheet generation as an option users select in a Copilot Notebook; they do not specify entitlement for Chat-only users.'
- [contradicted, blocker] Risk assessment: Data exposure; Why it matters; Governance guidance; Open questions; rationale: risk / absence: Microsoft has not documented whether spreadsheets generated from Copilot Notebooks inherit source sensitivity labels. | Found: Microsoft 365 Copilot now evaluates the content used to generate files and applies the highest sensitivity label found in the referenced data. Previously, generated files did not inherit sensitivity labels automatically | Fix: Replace the label-inheritance absence throughout the prose, checklist premises, open question and risk rationale with: 'The July 01, 2026 release notes say Copilot-generated files inherit the highest sensitivity label found in referenced data, and users are notified if Copilot cannot apply a label. The Purview page's inheritance section names Word, PowerPoint and Outlook but not Notebooks. Test a notebook-generated workbook to confirm its applied label.' Cite https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-01,-2026 and retain the Purview citation; do not present testing as proof that no general rule is documented. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-01,-2026
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence; Scope: Users; rationale: cost / licensing: The requirements page says Copilot Notebooks users need the Microsoft Copilot or Copilot Chat license. | Found: ### Copilot Notebooks Users need the Microsoft Copilot or Copilot Chat license. | Fix: Retain the attributed requirement but add: 'Microsoft's documentation is inconsistent: the same page's At a glance table lists Microsoft Copilot license only, and https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type says Copilot Notebooks require a Microsoft 365 Copilot license.' Do not use the broader sentence as an assurance of Chat-only access. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [supported, minor] Cost and licensing: Storage / behaviour: The storage page places Copilot Notebooks created from November 2025 in OneDrive for Business. | Found: Pages and Notebooks are stored in OneDrive for Business: the same visible file system where Word, Excel, and PowerPoint files live. Copilot Pages and Copilot Notebooks created before November 2025 continue to be stored in the user-owned SharePoint Embedded container. | Fix: After the existing storage statement add: 'Other cited Learn pages still describe Pages and Notebooks generally as stored in SharePoint Embedded: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements and https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing. The storage page distinguishes pre-November-2025 legacy items.' | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage
- [supported, minor] Cost and licensing: Storage / cost: The storage page says these OneDrive notebooks count against the user's OneDrive storage limit. | Found: **Quota** | Counts against user's OneDrive storage limit | Fix: Qualify the quota statement with: 'The requirements page still says storage counts against the organisation's SharePoint quota, whereas the storage page assigns that quota to legacy notebooks and the user's OneDrive quota to current notebooks.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements alongside the storage page. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-storage
-->
