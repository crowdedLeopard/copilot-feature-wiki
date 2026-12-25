---
title: "Power Apps: modern Attachments control for canvas apps reaches general availability"
slug: "power-apps-use-the-modern-attachments-control-in-production-canvas-apps"
roadmapId: 580453
topic: "power-platform"
products: ["Power Apps"]
summary: "Canvas app makers get a modern Attachments control that works inside or outside forms and can pass files to Patch, connectors and flows. Nothing changes until a maker adds it; check data policies and Dataverse blocked file types."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mobile","Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Part of canvas apps: users need the plan the app's licence designation requires (Power Apps for Office 365, per app or per user plan for Standard apps; per app or per user plan for Premium apps), or access through the Power Apps per-app pay-as-you-go meter. Nothing specific to this control is published."
audiences: ["power-platform-admin","maker","security"]
tags: ["power-apps","canvas-apps","modern-controls","file-upload","data-policies","dataverse","sharepoint-lists"]
sources:
  - title: "Microsoft 365 Roadmap 580453"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580453"
    kind: "roadmap"
  - title: "Attachments modern control in canvas apps"
    url: "https://learn.microsoft.com/power-apps/maker/canvas-apps/controls/modern-controls/modern-control-attachments"
    kind: "learn"
  - title: "Overview of modern controls and themes in canvas apps"
    url: "https://learn.microsoft.com/power-apps/maker/canvas-apps/controls/modern-controls/overview-modern-controls"
    kind: "learn"
  - title: "How to check license designation for an app"
    url: "https://learn.microsoft.com/power-apps/maker/canvas-apps/license-designation"
    kind: "learn"
  - title: "Pay-as-you-go meters"
    url: "https://learn.microsoft.com/power-platform/admin/pay-as-you-go-meters"
    kind: "learn"
  - title: "Manage data policies"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "Manage privacy and security settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-privacy-security"
    kind: "learn"
  - title: "Files and images overview"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/files-images-overview"
    kind: "learn"
  - title: "Use file data with Attachment and Note records"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/attachment-annotation-files"
    kind: "learn"
  - title: "Manage feature settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features"
    kind: "learn"
  - title: "Which connectors apps in an environment may use or combine (data policies) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy?view=pa-ps-latest"
    kind: "learn"
  - title: "Which file extensions Dataverse blocks in file columns, attachments and notes (REST API)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/organization?view=dataverse-latest"
    kind: "learn"
videos: []
related: ["power-apps-new-canvas-controls-card-gallery-persona-avatar-group-and-metrics-card","data-policies","connectors","power-apps-browse-data-with-automatic-loading-and-numbered-pages-in-data-grid","power-apps-start-sharepoint-connected-canvas-apps-with-a-modern-responsive-template-previe"]
controls:
  - governs: "Whether modern controls and themes, including the modern Attachments control, are turned on in an app"
    scope: "app"
    ui:
      surface: "Power Apps (maker)"
      path: "Settings > Updates > New > Modern controls and themes"
      docs: "https://learn.microsoft.com/power-apps/maker/canvas-apps/controls/modern-controls/overview-modern-controls"
    api: null
    note: "Maker-side, per app. The Attachments page asks makers to enable modern controls and themes before using the control."
  - governs: "Tenant- or environment-wide switch for modern controls or the Attachments control"
    scope: "environment"
    ui: null
    api: null
    note: "Not listed among Power Platform admin center feature settings at the time of writing (December 2026)."
  - governs: "Which connectors apps in an environment may use or combine (data policies)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -PolicyName <policy-guid> -Connectors <connector-objects> -Classification <General|Confidential|Blocked>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy?view=pa-ps-latest"
    note: "Environment Admin or Power Platform admin. Governs the Outlook, SharePoint, Dataverse and flow connectors the control's files pass through."
  - governs: "Which file extensions Dataverse blocks in file columns, attachments and notes"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Privacy + Security > Blocked attachments > Block these file extensions"
      docs: "https://learn.microsoft.com/power-platform/admin/settings-privacy-security"
    api:
      kind: "rest"
      call: "PATCH /api/data/v9.2/organizations(<organizationid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/organization?view=dataverse-latest"
    note: "System Administrator role or equivalent. The request body sets blockedattachments. Dataverse only; does not cover SharePoint list attachments."
confidence: "high"
created: "2026-12-15"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-12-15"
    note: "New briefing: modern Attachments control for canvas apps, with data policy and Dataverse blocked file type controls."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 76 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-15"
    note: "Corrected: the Dataverse upload-size limit is now noted as applying to Base64-encoded size; the blocked-type error is no longer tied to upload size; removed the upload-size checklist step; added the Power Apps per-app meter as a licensing alternative; fixed the data policy path."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-25"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 83
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "c1d7ee9ab38583baab99e7ea22e6de41"
---

## What's changing

The modern **Attachments** control gives canvas apps a Fluent-styled file control: app users add, download and remove files on a record, or pick files for use outside a form. The roadmap item states that Microsoft plans to bring it to general availability for canvas apps, used in forms or standalone, with changes saved through SubmitForm or Power Fx.

The [Learn page](https://learn.microsoft.com/power-apps/maker/canvas-apps/controls/modern-controls/modern-control-attachments) describes the behaviour. Unlike the classic Attachments control, the modern control works outside a form: its **Attachments** output can go straight to **Patch**, and inside a form **SubmitForm** saves the record and its attachments. Adding a file only stages it in the app. It is saved or sent when the app's formula writes it to a SharePoint list item or Dataverse record, to a Dataverse file column, or passes it to a connector such as Office 365 Outlook or to a Power Automate flow. Makers set **MaxAttachments**, **MaxAttachmentSize** and **AcceptedFileTypes**; the page says control limits don't override the data source's own file-size restrictions or file-type policies. Drag and drop is available on the web; on mobile, users pick files with the device's file picker.

The page documents the control as one a maker inserts into an app after turning on **Modern controls and themes** in that app. Its examples use control version 1.5.0 or later, from which the **Attachments** output has a stable table schema.

The roadmap item lists the change as In development, targeted for December CY2026, for Worldwide (Standard Multi-Tenant) on Web and Mobile. The Learn page already states that the modern Attachments control is generally available, so the two sources disagree on status at the time of writing (December 2026).

## Why it matters

The standalone mode is the part to notice. A canvas app can take a file from a user's device and email it through the Office 365 Outlook connector or hand it to a flow without saving it to SharePoint or Dataverse first. The control's file-type and size settings are the maker's choice per app, and the page says file-type restrictions guide file selection and don't replace data-source validation or the organisation's file-security policies. The controls that hold across every app are therefore environment-level ones: data policies on the connectors, and Dataverse's blocked file extensions.

The control is opt-in for makers, and no source says existing apps change, so this is a fit check rather than a deadline. Expect support questions about saving: removing a saved file only marks it until the record is saved, and uploading a file with an existing name adds a suffix rather than replacing it.

## Risk assessment

**Data exposure**
- Standalone use lets an app send newly selected files through a connector or flow without storing them first. Data policies govern which connectors an app in the environment may combine; the Attachments page says the organisation's data policies also apply.
- A saved attachment's file reference can be a data-source URL rather than the file content, so apps that forward existing attachments read them through the data source's connector, such as SharePoint Get attachment content.

**Security & identity**
- **AcceptedFileTypes** is set per app by the maker. Dataverse's **Block these file extensions** setting applies to file columns, attachments and notes saved in Dataverse; SharePoint lists keep their own limits, which this briefing does not cover.
- Apps that pass files to a flow rely on the flow's connections and run-only permissions, which the page tells makers to configure for the app's users.

**Autonomy & actions**
- No change: the control acts only when a user adds, removes or selects a file and the app's formula saves or sends it.

**Change & support**
- Removing a saved file marks it for removal; it is deleted from the data source only when the change is saved.
- A same-name upload gets a suffix and is not a replacement of the saved file.
- Mobile download behaviour depends on the device and client, and the page asks makers to validate downloads on target devices.

## Cost and licensing

**Licence.** The control is part of canvas apps, so users need the licence the app's designation requires. The [licence designation page](https://learn.microsoft.com/power-apps/maker/canvas-apps/license-designation) says a Standard app (standard connectors only) needs a Power Apps for Office 365 plan, per app plan or per user plan, and a Premium app (at least one premium connector, a custom connector or an on-premises gateway) needs a per app plan or per user plan. These are the designation page's plan-based requirements; Microsoft's [pay-as-you-go documentation](https://learn.microsoft.com/power-platform/admin/pay-as-you-go-meters) also allows authenticated users to access canvas apps through the Power Apps per-app meter without a Power Apps licence.

**Meter.** Microsoft publishes no separate licence, meter or charge for the modern Attachments control at the time of writing (December 2026).

**Indirect costs.** The same page lists a known issue: a premium connector used in a flow connected to an app isn't recognised by the app's licence designation. Apps that pass files to a flow using a premium connector can show **Standard** while their users need Premium use rights. Files saved through the control are stored in the data source the app writes to. Admin and maker time goes on reviewing data policies and file-type settings.

## Scope

- **Who:** canvas app makers who turn on **Modern controls and themes** in an app, and the users of apps that include the control.
- **Data sources documented:** SharePoint list item attachments, Dataverse record attachments (the table must have attachments enabled), Dataverse file columns (one file per record), the Office 365 Outlook connector and Power Automate flows using the **Power Apps (V2)** trigger.
- **Platforms:** Web and Mobile, per the roadmap item. Drag and drop is web-only.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud listed on the roadmap item.
- **Roles for the related controls:** Environment Admin or Power Platform admin for data policies (System Administrator in environments with a Dataverse database for environment-level policies); System Administrator or equivalent for Dataverse privacy and security settings.

## Governance guidance

### Before rollout
- Check which data policies cover the Office 365 Outlook, SharePoint and Dataverse connectors in maker environments (Power Platform admin center > Security > Settings > Data and privacy > Data policy), since the control's standalone examples send files through them.
- Review the **Block these file extensions** list in each environment where apps will save files to Dataverse attachments or file columns.

### At rollout
- Tell makers that **AcceptedFileTypes**, **MaxAttachments** and **MaxAttachmentSize** guide selection in their app and do not replace data-source or organisation file policies.
- Ask makers who pass files to flows to check whether the flow uses a premium connector, because the app's licence designation does not reflect it.
- Brief app users that removing a saved file takes effect only after saving, and that a same-name upload is added with a suffix.

### After rollout
- Watch support requests for the Dataverse error "The attachment is either not a valid type or is too large", which Microsoft documents for blocked file types.
- Ask makers to re-test downloads on the mobile devices their users carry.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether modern controls and themes, including the modern Attachments control, are turned on in an app</strong><br><small>App</small><br><small class="controls__note">Maker-side, per app. The Attachments page asks makers to enable modern controls and themes before using the control.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Settings › Updates › New › Modern controls and themes <a href="https://learn.microsoft.com/power-apps/maker/canvas-apps/controls/modern-controls/overview-modern-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant- or environment-wide switch for modern controls or the Attachments control</strong><br><small>Environment</small><br><small class="controls__note">Not listed among Power Platform admin center feature settings at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which connectors apps in an environment may use or combine (data policies)</strong><br><small>Environment</small><br><small class="controls__note">Environment Admin or Power Platform admin. Governs the Outlook, SharePoint, Dataverse and flow connectors the control's files pass through.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy › + New Policy › Pre-built connectors <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -PolicyName &lt;policy-guid&gt; -Connectors &lt;connector-objects&gt; -Classification &lt;General|Confidential|Blocked&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy?view=pa-ps-latest" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which file extensions Dataverse blocks in file columns, attachments and notes</strong><br><small>Environment</small><br><small class="controls__note">System Administrator role or equivalent. The request body sets blockedattachments. Dataverse only; does not cover SharePoint list attachments.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Privacy + Security › Blocked attachments › Block these file extensions <a href="https://learn.microsoft.com/power-platform/admin/settings-privacy-security" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /api/data/v9.2/organizations(&lt;organizationid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/organization?view=dataverse-latest" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or environment setting that turns modern controls, or the Attachments control alone, on or off at the time of writing (December 2026); the **Modern controls and themes** switch is set by the maker in each app. File-type, count and size limits on the control are maker properties per app.

The environment-level controls are general ones. Data policies decide which connectors apps can combine or use; environment admins can't edit or delete policies created by a tenant admin, and environment-level policies can't override tenant-wide ones. Dataverse's blocked extension list applies to file columns, attachments and notes. Dataverse also enforces a maximum upload size for attachments and notes (Organization.MaxUploadFileSize: default 5 MB, maximum 128 MB; for Dataverse attachments and notes, this limit applies to the Base64-encoded file size, which is larger than the original file data), which the [file data page](https://learn.microsoft.com/power-apps/developer/data-platform/attachment-annotation-files) says is set in the environment's email settings. The control's own limits don't override these.

## Open questions

- When will the roadmap status move from In development to match the Learn page's statement that the control is generally available? Watch the roadmap item and Message center.
- Will Microsoft add an environment or tenant setting to restrict modern controls or the Attachments control? Watch the Power Platform admin center feature settings page.
- Does the control report a file rejected by Dataverse's blocked extensions or MIME type lists when the user selects it, or only when the app saves? Watch the Attachments control Learn page.
- Do apps already using an earlier version of the modern Attachments control move to version 1.5.0 and its stable output schema without maker action? Watch the Attachments control Learn page.

<!-- rationale
risk: Low. The control stages files until the app's own formula saves or sends them, through connectors that existing data policies and Dataverse file-type settings already govern.
cost: Low. The Learn page names no separate licence or meter; app users need the Power Apps licence the app's licence designation requires, and the cost is admin and maker time.
impact: Low. Makers who choose to add the control, and the users of those apps, notice it; no source says existing apps or the classic Attachments control change.
-->

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence; rationale: cost / licensing: Users need the licence the app's designation requires, with the listed Standard-app plans or the per-app meter determining entitlement without an environment qualification. | Found: When you activate managed environments in an environment, all active usage requires a qualifying license ... This requirement includes users who run standard apps, because the requirement applies to active usage in the environment rather than to the type of app. | Fix: Replace the unqualified introductory rule with 'Users need an entitlement appropriate to the app and its environment. In managed environments, all active usage, including Standard apps, requires a qualifying managed-environment licence.' Append this qualification to licensing.notes and reflect it in the cost rationale. Retain the designation page's attributed plan descriptions and the pay-as-you-go alternative. Add https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq#apps-in-managed-environments to sources. | Source: https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls; Governance guidance / admin-path: The connector-policy route is Power Platform admin center > Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors. | Found: Select **Security** ... under Settings, select **Data and privacy**. ... select the **Data policy** section. Select **+ New Policy**. ... In the Pre-built connectors page ... on the **Assign connectors** screen. | Fix: Complete the row's route with the setting's heading: 'Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors > Assign connectors'. The shorter checklist route reaches the Data policy page and may remain as written. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: The licence designation page defines Standard apps as standard-connectors-only and lists Power Apps for Office 365, per app or per user plans. | Found: Standard | An app that only uses standard connectors. An end user must have a Power Apps for Office 365 plan, per app plan, or a per user plan to access this app. | Fix: At the first mention of 'per user plan' in licensing.notes and Cost and licensing, append '(now called Power Apps Premium)'. Add https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq#power-apps to sources; it states 'Power Apps per user has been renamed Power Apps Premium.' | Source: https://learn.microsoft.com/power-apps/maker/canvas-apps/license-designation
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: The designation page lists per app or per user plans for Premium apps. | Found: An end user must have a per app plan or per user plan to access. | Fix: Use 'per user plan (now called Power Apps Premium)' at its first mention in licensing.notes and Cost and licensing, as also specified for the Standard-app plan description. Cite https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq#power-apps for the renamed plan; no entitlement change is implied. | Source: https://learn.microsoft.com/power-apps/maker/canvas-apps/license-designation
-->
