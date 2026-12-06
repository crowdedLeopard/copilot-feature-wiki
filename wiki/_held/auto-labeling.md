---
kind: "concept"
title: "Auto-labeling: which files and emails get a sensitivity label without a user choosing it?"
slug: "auto-labeling"
summary: "Auto-labeling applies a sensitivity label to files and email when content matches conditions an administrator sets, either in Office apps or through service-side policies for SharePoint, OneDrive and Exchange. Administrators use it to label at scale, test first in simulation and decide when labels change."
created: "2026-12-06"
updated: "2026-12-06"
version: 1
tags: ["auto-labeling","sensitivity-labels","information-protection","purview","sharepoint","onedrive","exchange","encryption","sensitive-information-types","classifiers"]
covers: []
sources:
  - title: "Automatically apply a sensitivity label to Microsoft 365 data"
    url: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    kind: "learn"
  - title: "Set-AutoSensitivityLabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Set-Label"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    kind: "learn"
  - title: "Create and configure sensitivity labels and their policies"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Use Microsoft Purview sensitivity label policies for non-Microsoft connected apps (preview)"
    url: "https://learn.microsoft.com/purview/information-protection-non-microsoft-connected-apps"
    kind: "learn"
related: ["sensitivity-labels","sensitive-information-types","classifiers","auditing","role-groups","microsoft-purview-information-protection-override-manually-applied-labels-and-remove-label","microsoft-purview-information-protection-auto-labeling-scale-increase-for-sharepoint-and-o","microsoft-purview-information-protection-apply-default-sharepoint-library-labels-to-559105"]
controls:
  - governs: "Which SharePoint, OneDrive and Exchange content a service-side policy labels, and with which label"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "New-AutoSensitivityLabelPolicy -Name <AutoLabelingPolicyName> -SharePointLocation <SharePointSiteLocation> -ApplySensitivityLabel <Label> -Mode TestWithoutNotifications"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    note: "Security & Compliance PowerShell. Rules are added with New-AutoSensitivityLabelRule. Use OneDriveLocation for OneDrive."
  - governs: "Whether a policy stays in simulation or applies labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > Turn on policy"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity <policy> -Mode Enable"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps"
    note: "Needs Compliance Administrator or Compliance Data Administrator, and at least one completed simulation."
  - governs: "Which SharePoint sites a policy covers"
    scope: "site"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > Edit policy > Choose locations where you want to apply the label"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity <policy> -AddSharePointLocation <site URL>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps"
    note: "Portal limit of 1,000 explicitly chosen sites per policy; PowerShell can attach a SharePoint adaptive scope instead."
  - governs: "Whether a policy replaces lower-priority labels that users applied manually"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Additional label settings > All locations"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity <policy> -OverwriteLabel $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps"
    note: "Off by default. The Emails only option limits the override to email."
  - governs: "Whether a simulated policy turns itself on after a period without edits"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Decide if you want to test out the policy now or later > Run policy in simulation mode"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity <policy> -AutoEnableAfter <dd.hh:mm:ss>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps"
    note: "The portal offers 7 days; PowerShell accepts 1 hour to 25 days, and $null clears the schedule. Must be set again after each edit."
  - governs: "Whether a label is applied or recommended automatically in Office apps, and on which conditions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Sensitivity labels > label > Edit label > Auto-labeling for files and emails"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api: null
    note: "Client-side only; the user can accept or reject the label. The way to the label is on Create and configure sensitivity labels."
confidence: "high"
dependents: 17
changes:
  - date: "2026-12-06"
    note: "New concept page explaining client-side and service-side auto-labeling, simulation, limits, licensing and the policy controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 107 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 107
  confirmed: 100
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "b2a37067da2794f35b4faa7afbbd2816"
---

## What it is

Auto-labeling is how Microsoft Purview applies a [sensitivity label](/concepts/sensitivity-labels/) to files and emails automatically when their content matches conditions an administrator sets, such as [sensitive information types](/concepts/sensitive-information-types/) or [trainable classifiers](/concepts/classifiers/). It removes the need to rely on each user to classify content correctly.

Microsoft documents two methods that complement each other:

| | Client-side labeling | Service-side labeling (auto-labeling policy) |
|---|---|---|
| Where it is set | In the label, on **Auto-labeling for files and emails** | **Auto-labeling policies** in the Microsoft Purview portal |
| What it acts on | Documents being edited and emails being composed in Word, Excel, PowerPoint and Outlook | Files saved in SharePoint and OneDrive; email processed by Exchange Online |
| User involvement | Applies or recommends a label; the user can accept or reject it | None; recommendations aren't supported |
| Testing | No simulation mode | Simulation mode |

An auto-labeling policy names a label, the locations it covers and rules made of conditions and exceptions. It must complete at least one **simulation**, which reports what it would label without changing anything, before it can label or remove labels. Once turned on, it runs continuously until deleted, so new and modified files are included. A policy can instead be set to remove a label, in SharePoint and OneDrive only. A separate policy type applies a SharePoint document library's default label to files already in the library, without inspecting content.

By default, automatic labeling doesn't replace a label a user applied manually, and replaces an automatically applied label only when its own label has higher priority.

## Why it matters

Auto-labeling changes labels on content at scale without anyone opening the files. Labels can carry [encryption](/concepts/encryption/), so an enforced policy can change who can open large numbers of documents, and a removal policy strips the label's encryption with it. Simulation is the point of decision: the administrator who turns a policy on is accepting what the simulation showed, and Microsoft warns that enforced results can differ from it.

Microsoft offers some new customers an automatic configuration of default client-side and service-side auto-labeling settings, so check what already exists before assuming nothing runs. A policy left in simulation can also be set to turn itself on later without further review.

## Cost and licensing

- **Client and service-side automatic sensitivity labeling** is included, per the Microsoft Purview service description, in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5 Information Protection and Governance, and Office 365 E5/A5/G5.
- **Client-side only:** Enterprise Mobility + Security E5/A5/G5 includes client-side automatic labeling only. Client-only entitlements don't establish service-side entitlement.
- **E3 and Business Premium:** manual labeling entitlement doesn't include automatic labeling.
- **Who needs a licence:** in shared locations such as SharePoint sites, owners and members need the licence when the feature is used there; visitors and view-only users don't.
- **Outside Microsoft 365:** Purview bills Microsoft 365 sources per user and non-Microsoft 365 data sources pay-as-you-go. Azure SQL, Blob and Data Lake assets can be covered by auto-labeling policies, charged for each day a policy covers an asset, through an Azure subscription linked to the tenant. See [Microsoft Purview billing models](https://learn.microsoft.com/purview/purview-billing-models).

## Risks and limits

- **Missing prerequisites fail silently.** Missing any item on Microsoft's pre-flight checklist typically leaves the policy running without labeling any files and with no portal error. The checklist includes auditing turned on (needed for simulation; see [Audit](/concepts/auditing/)), sensitivity labels enabled for Office files in SharePoint and OneDrive, and not choosing a parent label.
- **Simulation isn't silent and isn't final.** Alert policies on auto-labeling or sensitive-information-type activity still fire during simulation, which can take 12 hours. Simulation shows one policy at a time; when policies conflict, an apply-label policy wins over a remove-label policy.
- **Throughput and size limits.** The ceiling is 500,000 SharePoint and OneDrive files per tenant per day across all policies, and it isn't a guaranteed rate. A tenant can have 100 policies; in the portal each targets up to 1,000 explicitly chosen SharePoint sites or 100 OneDrive users or groups. A simulation matching more than 20,000,000 files can't be turned on until the policy is narrowed. Beyond 1,000 sites, use a SharePoint adaptive scope in PowerShell.
- **Encryption.** For SharePoint or OneDrive, an encrypting label must use **Assign permissions now** with **User access to content expires** set to **Never**. The account that last modified the file becomes the Rights Management issuer and owner. Removing a label that applies encryption removes the encryption too.
- **Visual markings.** Headers, footers and watermarks configured in the label aren't applied to documents by auto-labeling.
- **Exchange reach.** Policies don't label email at rest in mailboxes. Replacing the default of **All** included with specific users or groups exempts email from outside the organisation.
- **Edits reset the timeline.** In PowerShell, every policy edit needs the simulation restarted, and an automatic turn-on schedule must be set again after each edit.
- **Region.** Where a backend Azure dependency isn't supported, the **Auto-labeling** page isn't visible.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which SharePoint, OneDrive and Exchange content a service-side policy labels, and with which label</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Rules are added with New-AutoSensitivityLabelRule. Use OneDriveLocation for OneDrive.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AutoSensitivityLabelPolicy -Name &lt;AutoLabelingPolicyName&gt; -SharePointLocation &lt;SharePointSiteLocation&gt; -ApplySensitivityLabel &lt;Label&gt; -Mode TestWithoutNotifications</code> <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a policy stays in simulation or applies labels</strong><br><small>Tenant</small><br><small class="controls__note">Needs Compliance Administrator or Compliance Data Administrator, and at least one completed simulation.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Turn on policy <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;policy&gt; -Mode Enable</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites a policy covers</strong><br><small>Site</small><br><small class="controls__note">Portal limit of 1,000 explicitly chosen sites per policy; PowerShell can attach a SharePoint adaptive scope instead.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Edit policy › Choose locations where you want to apply the label <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;policy&gt; -AddSharePointLocation &lt;site URL&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a policy replaces lower-priority labels that users applied manually</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. The Emails only option limits the override to email.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › Additional label settings › All locations <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;policy&gt; -OverwriteLabel $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a simulated policy turns itself on after a period without edits</strong><br><small>Tenant</small><br><small class="controls__note">The portal offers 7 days; PowerShell accepts 1 hour to 25 days, and $null clears the schedule. Must be set again after each edit.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › Decide if you want to test out the policy now or later › Run policy in simulation mode <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;policy&gt; -AutoEnableAfter &lt;dd.hh:mm:ss&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a label is applied or recommended automatically in Office apps, and on which conditions</strong><br><small>Tenant</small><br><small class="controls__note">Client-side only; the user can accept or reject the label. The way to the label is on Create and configure sensitivity labels.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › label › Edit label › Auto-labeling for files and emails <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Turning a policy from **Ready to turn on** to **On** needs Compliance Administrator or Compliance Data Administrator. Viewing file or email contents during simulation needs the Data Classification Content Viewer role, which Global admins don't have by default; see [Purview role groups](/concepts/role-groups/). The cmdlets run in Security & Compliance PowerShell, and starting or rerunning a simulation from PowerShell needs `Connect-IPPSSession` with the *EnableSearchOnlySession* switch.

The label setting and the policy are independent: a policy can use a label whether or not the label's own auto-labeling setting is on. Labels must be created and published to at least one user before a policy can select them.

**Monitoring.** For SharePoint and OneDrive, select a policy and **View details**; the review pages need Compliance Administrator, Compliance Data Administrator, Information Protection Admin or Information Protection Analyst. Labeling progress updates every 48 hours. Exchange email isn't in these views: use Activity explorer, filter for **Sensitivity label applied**, and allow 60 to 90 minutes. A coverage report against the latest simulation is in preview and is available for 30 days.

## What to check

- Open **Auto-labeling policies** and list every policy in simulation, off or on, including any Microsoft created by default.
- Check which simulated policies are set to turn on automatically, and clear the schedule where nobody will review the results.
- Review which apply-label policies override lower-priority manual labels.
- Confirm that labels used by policies over SharePoint or OneDrive meet the encryption requirements before turning a policy on.
- Check which labels apply or recommend themselves in Office apps through **Auto-labeling for files and emails**.
- Review who holds Compliance Administrator and Compliance Data Administrator, since they can turn policies on.
- Read **Labeling failures** for each active policy.

## Open questions

- Which Set-Label parameter configures client-side auto-labeling conditions, and whether a label applies or recommends itself? The Set-Label reference lists a Conditions parameter without describing it.
- Can an administrator cap one policy's daily volume below the tenant-wide ceiling?
- What licensing and charges apply to auto-labeling for non-Microsoft connected apps such as Box and Google Workspace once they leave preview?

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].ui; Governance controls: row 4 / admin-path: The manual-label override is reached directly from + Create auto-labeling policy > Additional label settings > All locations. | Found: Select + Create auto-labeling policy. Choose whether you want to apply a sensitivity label, or remove a label. For the page Choose info you want this label applied to: Select one of the categories | Fix: Replace controls[3].ui.path and its rendered copy with 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply label only > Choose info you want this label applied to > Custom > Custom policy > Choose a label to auto-apply > + Choose a label > label > Assign admin units > Choose locations where you want to apply the label > Set up common or advanced rules > Common rules > rule > Additional label settings > All locations'. The existing route omits the apply-label policy-type and template choices documented at https://learn.microsoft.com/purview/apply-sensitivity-label-automatically. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [contradicted, blocker] controls[3].api; Governance controls: row 4 / command: Set-AutoSensitivityLabelPolicy -Identity <policy> -OverwriteLabel $true supplies the All locations override for manually applied labels. | Found: The OverwriteLabel parameter specifies whether to overwrite a manual label. $true: Overwrite the manual label. This parameter works only on Exchange locations. | Fix: Narrow this row's governs text to 'Whether a policy replaces lower-priority labels that users applied manually to Exchange email', replace the UI path's final 'All locations' with 'Emails only', and retain the call. Replace its note with 'Off by default. OverwriteLabel works only on Exchange locations.' Apply the corrected wizard route from the UI finding. This keeps the documented command and makes its UI equivalent truthful without inventing SharePoint automation. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps
- [contradicted, blocker] controls[4].ui; Governance controls: row 5 / admin-path: Automatic activation is reached through + Create auto-labeling policy > Decide if you want to test out the policy now or later > Run policy in simulation mode. | Found: Select + Create auto-labeling policy. Choose whether you want to apply a sensitivity label, or remove a label. Or, select Custom > Custom policy if the templates don't meet your requirements. | Fix: Replace controls[4].ui.path and its rendered copy with 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply label only > Choose info you want this label applied to > Custom > Custom policy > Choose a label to auto-apply > + Choose a label > label > Assign admin units > Choose locations where you want to apply the label > Set up common or advanced rules > Common rules > rule > Additional label settings > Decide if you want to test out the policy now or later > Run policy in simulation mode'. This includes the branching choices at https://learn.microsoft.com/purview/apply-sensitivity-label-automatically. Retain the note that the automatic activation choice is made on that page. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [contradicted, blocker] controls[4].api; Governance controls: row 5 / command: Set-AutoSensitivityLabelPolicy -Identity <policy> -AutoEnableAfter <dd.hh:mm:ss> configures automatic policy activation. | Found: You must use this parameter with the -StartSimulation parameter. | Fix: Replace the call and its rendered copy with 'Set-AutoSensitivityLabelPolicy -Identity <policy> -AutoEnableAfter <dd.hh:mm:ss> -StartSimulation $true'. The AutoEnableAfter reference explicitly requires StartSimulation, whose $true value restarts simulation. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps
- [contradicted, blocker] controls[5].api; Governance controls: row 6 / absence: No automation is documented for the client-side automatic labeling conditions and apply-or-recommend control. | Found: The Conditions parameter is used for automatic labeling of files and email for data in use. | Fix: Narrow this row's governs text to 'Which conditions a label uses for client-side automatic labeling' and set api to powershell with call 'Set-Label -Identity <label> -Conditions <MultiValuedProperty>' and docs 'https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps'. Update the rendered row. Add to the note: 'Conditions configures automatic labeling for data in use; the reference does not explain the condition-value structure or an apply-versus-recommend parameter.' Retain the documented client-side UI path. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps
- [contradicted, blocker] Open questions: Set-Label / absence: The Set-Label reference lists Conditions without describing it. | Found: The Conditions parameter is used for automatic labeling of files and email for data in use. | Fix: Replace the bullet with 'What is the supported value structure for Set-Label -Conditions, and which parameter selects apply versus recommend? The reference describes Conditions as automatic labeling for files and email for data in use, but does not explain those details.' Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: Visual markings / behaviour: Label-configured headers, footers and watermarks are not applied to documents by auto-labeling. | Found: If the labels you select are configured to use visual markings (headers, footers, watermarks), these markings aren't applied to documents when you use auto-labeling. | Fix: Narrow the sentence to 'Headers, footers and watermarks configured in the label aren't applied to documents by service-side auto-labeling policies.' The quoted passage concerns policies; the same page's comparison table says client-side labeling applies visual markings. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [supported, minor] controls[0].ui; Governance controls: row 1 / admin-path: Create a service-side policy through Microsoft Purview portal > Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy. | Found: Sign in to the Microsoft Purview portal > Solutions > Information Protection > Policies > Auto-labeling policies. Select + Create auto-labeling policy. Choose whether you want to apply a sensitivity label, or remove a label. | Fix: The printed path correctly opens the wizard but stops before label, location and condition controls. Extend it to 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply label only > Choose info you want this label applied to > Custom > Custom policy > Choose a label to auto-apply > + Choose a label > label > Assign admin units > Choose locations where you want to apply the label > Set up common or advanced rules > Common rules > rule'. These are the apply-label branch and custom-template route documented at https://learn.microsoft.com/purview/apply-sensitivity-label-automatically; omit names typed and Next buttons. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [contradicted, minor] What to check; Governance controls table / consistency: The checklist asks readers to review encryption requirements, role assignments and labeling failures, but the controls table has no rows for these checks. | Found: Confirm that labels used by policies over SharePoint or OneDrive meet the encryption requirements Review who holds Compliance Administrator and Compliance Data Administrator Read Labeling failures for each active policy. | Fix: The encryption-settings check, role-assignment review and Labeling failures review have no corresponding controls-table rows. Under the correction rule, do not add rows: remove those three bullets from What to check; their verified prerequisites, role and monitoring information remains in the body.
-->
