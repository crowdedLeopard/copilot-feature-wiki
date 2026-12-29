---
kind: "concept"
title: "Auto-labeling: which files and emails get a sensitivity label without a user choosing it?"
slug: "auto-labeling"
summary: "Auto-labeling applies a sensitivity label to files and email when content matches conditions an administrator sets, either in Office apps or through service-side policies for SharePoint, OneDrive and Exchange. Administrators use it to label at scale, test first in simulation and decide when labels change."
created: "2026-12-06"
updated: "2026-12-07"
version: 4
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
      path: "Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply label only > Custom > Custom policy > Choose a label to auto-apply > Choose locations where you want to apply the label"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "New-AutoSensitivityLabelPolicy -Name <AutoLabelingPolicyName> -SharePointLocation <SharePointSiteLocation> -ApplySensitivityLabel <Label> -Mode TestWithoutNotifications"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    note: "Custom policy is on the Choose info you want this label applied to page; Assign admin units comes before locations. Security & Compliance PowerShell; rules use New-AutoSensitivityLabelRule; OneDriveLocation for OneDrive."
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
  - governs: "Whether a policy replaces lower-priority labels that users applied manually to Exchange email"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply label only > Custom > Custom policy > Set up common or advanced rules > Common rules > Additional label settings > Emails only"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity <policy> -OverwriteLabel $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps"
    note: "Off by default. OverwriteLabel works only on Exchange locations. The label, Assign admin units and locations pages come before the rules page."
  - governs: "Whether a simulated policy turns itself on after a period without edits"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply label only > Custom > Custom policy > Set up common or advanced rules > Common rules > Run policy in simulation mode"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity <policy> -AutoEnableAfter <dd.hh:mm:ss> -StartSimulation $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps"
    note: "After Common rules, complete the rules and Additional label settings pages; the choice is on Decide if you want to test out the policy now or later. The portal offers 7 days; PowerShell accepts 1 hour to 25 days; $null clears it."
  - governs: "Which conditions a label uses for client-side automatic labeling"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Sensitivity labels > label > Edit label > Auto-labeling for files and emails"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label> -Conditions <MultiValuedProperty>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    note: "Client-side only; the user can accept or reject the label. Conditions configures automatic labeling for data in use; the reference does not explain the condition-value structure or an apply-versus-recommend parameter."
confidence: "high"
dependents: 17
changes:
  - date: "2026-12-06"
    note: "New concept page explaining client-side and service-side auto-labeling, simulation, limits, licensing and the policy controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 107 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: the manual-label override row now covers Exchange email only (Emails only, OverwriteLabel); wizard paths include the apply-label choice; AutoEnableAfter needs StartSimulation; Set-Label -Conditions added for client-side conditions; visual-markings limit narrowed to service-side policies."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 112 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: the three policy-wizard paths now include the template choice (Custom > Custom policy), Assign admin units and the rules step; licensing now notes that a standard/Plan 1 licence is needed alongside premium/P2."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 125 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: the automatic turn-on row's wizard route now includes the required Set up common or advanced rules step (Common rules), with the later pages named in its note; two creation routes now start at Solutions."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 125 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 123 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 128 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 128
  confirmed: 128
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e3047a930a19ca376981bee7a7573ba5"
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
- **Standard licence as well as premium:** a standard/Plan 1 licence must be assigned in addition to the premium/P2 licence for sensitivity labeling for Information Protection for Office 365 and AIP, even when the premium/Plan 2 licence is assigned.
- **Client-side only:** Enterprise Mobility + Security E5/A5/G5 includes client-side automatic labeling only. Client-only entitlements don't establish service-side entitlement.
- **E3 and Business Premium:** manual labeling entitlement doesn't include automatic labeling.
- **Who needs a licence:** in shared locations such as SharePoint sites, owners and members need the licence when the feature is used there; visitors and view-only users don't.
- **Outside Microsoft 365:** Purview bills Microsoft 365 sources per user and non-Microsoft 365 data sources pay-as-you-go. Azure SQL, Blob and Data Lake assets can be covered by auto-labeling policies, charged for each day a policy covers an asset, through an Azure subscription linked to the tenant. See [Microsoft Purview billing models](https://learn.microsoft.com/purview/purview-billing-models).

## Risks and limits

- **Missing prerequisites fail silently.** Missing any item on Microsoft's pre-flight checklist typically leaves the policy running without labeling any files and with no portal error. The checklist includes auditing turned on (needed for simulation; see [Audit](/concepts/auditing/)), sensitivity labels enabled for Office files in SharePoint and OneDrive, and not choosing a parent label.
- **Simulation isn't silent and isn't final.** Alert policies on auto-labeling or sensitive-information-type activity still fire during simulation, which can take 12 hours. Simulation shows one policy at a time; when policies conflict, an apply-label policy wins over a remove-label policy.
- **Throughput and size limits.** The ceiling is 500,000 SharePoint and OneDrive files per tenant per day across all policies, and it isn't a guaranteed rate. A tenant can have 100 policies; in the portal each targets up to 1,000 explicitly chosen SharePoint sites or 100 OneDrive users or groups. A simulation matching more than 20,000,000 files can't be turned on until the policy is narrowed. Beyond 1,000 sites, use a SharePoint adaptive scope in PowerShell.
- **Encryption.** For SharePoint or OneDrive, an encrypting label must use **Assign permissions now** with **User access to content expires** set to **Never**. The account that last modified the file becomes the Rights Management issuer and owner. Removing a label that applies encryption removes the encryption too.
- **Visual markings.** Headers, footers and watermarks configured in the label aren't applied to documents by service-side auto-labeling policies.
- **Exchange reach.** Policies don't label email at rest in mailboxes. Replacing the default of **All** included with specific users or groups exempts email from outside the organisation.
- **Edits reset the timeline.** In PowerShell, every policy edit needs the simulation restarted, and an automatic turn-on schedule must be set again after each edit.
- **Region.** Where a backend Azure dependency isn't supported, the **Auto-labeling** page isn't visible.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which SharePoint, OneDrive and Exchange content a service-side policy labels, and with which label</strong><br><small>Tenant</small><br><small class="controls__note">Custom policy is on the Choose info you want this label applied to page; Assign admin units comes before locations. Security &amp; Compliance PowerShell; rules use New-AutoSensitivityLabelRule; OneDriveLocation for OneDrive.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › Automatically apply label only › Custom › Custom policy › Choose a label to auto-apply › Choose locations where you want to apply the label <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AutoSensitivityLabelPolicy -Name &lt;AutoLabelingPolicyName&gt; -SharePointLocation &lt;SharePointSiteLocation&gt; -ApplySensitivityLabel &lt;Label&gt; -Mode TestWithoutNotifications</code> <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a policy stays in simulation or applies labels</strong><br><small>Tenant</small><br><small class="controls__note">Needs Compliance Administrator or Compliance Data Administrator, and at least one completed simulation.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Turn on policy <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;policy&gt; -Mode Enable</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites a policy covers</strong><br><small>Site</small><br><small class="controls__note">Portal limit of 1,000 explicitly chosen sites per policy; PowerShell can attach a SharePoint adaptive scope instead.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Edit policy › Choose locations where you want to apply the label <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;policy&gt; -AddSharePointLocation &lt;site URL&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a policy replaces lower-priority labels that users applied manually to Exchange email</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. OverwriteLabel works only on Exchange locations. The label, Assign admin units and locations pages come before the rules page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › Automatically apply label only › Custom › Custom policy › Set up common or advanced rules › Common rules › Additional label settings › Emails only <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;policy&gt; -OverwriteLabel $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a simulated policy turns itself on after a period without edits</strong><br><small>Tenant</small><br><small class="controls__note">After Common rules, complete the rules and Additional label settings pages; the choice is on Decide if you want to test out the policy now or later. The portal offers 7 days; PowerShell accepts 1 hour to 25 days; $null clears it.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › Automatically apply label only › Custom › Custom policy › Set up common or advanced rules › Common rules › Run policy in simulation mode <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;policy&gt; -AutoEnableAfter &lt;dd.hh:mm:ss&gt; -StartSimulation $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which conditions a label uses for client-side automatic labeling</strong><br><small>Tenant</small><br><small class="controls__note">Client-side only; the user can accept or reject the label. Conditions configures automatic labeling for data in use; the reference does not explain the condition-value structure or an apply-versus-recommend parameter.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › label › Edit label › Auto-labeling for files and emails <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label&gt; -Conditions &lt;MultiValuedProperty&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Turning a policy from **Ready to turn on** to **On** needs Compliance Administrator or Compliance Data Administrator. Viewing file or email contents during simulation needs the Data Classification Content Viewer role, which Global admins don't have by default; see [Purview role groups](/concepts/role-groups/). The cmdlets run in Security & Compliance PowerShell, and starting or rerunning a simulation from PowerShell needs `Connect-IPPSSession` with the *EnableSearchOnlySession* switch.

The label setting and the policy are independent: a policy can use a label whether or not the label's own auto-labeling setting is on. Labels must be created and published to at least one user before a policy can select them.

**Monitoring.** For SharePoint and OneDrive, select a policy and **View details**; the review pages need Compliance Administrator, Compliance Data Administrator, Information Protection Admin or Information Protection Analyst. Labeling progress updates every 48 hours. Exchange email isn't in these views: use Activity explorer, filter for **Sensitivity label applied**, and allow 60 to 90 minutes. A coverage report against the latest simulation is in preview and is available for 30 days.

## What to check

- Open **Auto-labeling policies** and list every policy in simulation, off or on, including any Microsoft created by default.
- Check which simulated policies are set to turn on automatically, and clear the schedule where nobody will review the results.
- Review which apply-label policies override lower-priority manual labels.
- Check which labels apply or recommend themselves in Office apps through **Auto-labeling for files and emails**.

## Open questions

- What is the supported value structure for Set-Label -Conditions, and which parameter selects apply versus recommend? The reference describes Conditions as automatic labeling for files and email for data in use, but does not explain those details.
- Can an administrator cap one policy's daily volume below the tenant-wide ceiling?
- What licensing and charges apply to auto-labeling for non-Microsoft connected apps such as Box and Google Workspace once they leave preview?

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: The printed custom-policy route reaches label and location selection in the Microsoft Purview portal. | Found: Sign in to the Microsoft Purview portal > Solutions > Information Protection > Policies > Auto-labeling policies. | Fix: In the front matter and rendered table, use 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply label only > Choose info you want this label applied to > Custom > Custom policy > Name your auto-labeling policy > Choose a label to auto-apply > Assign admin units > Choose locations where you want to apply the label'. The omitted navigation and wizard headings and scope-selection page are minor omissions. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [supported, minor] controls[3].ui / admin-path: The custom-policy route through Common rules and Additional label settings reaches Emails only for manual-label override. | Found: Emails only: Applicable for both incoming and outgoing emails. When you select this setting, an existing sensitivity label will always be overriden for emails if the sensitivity label you chose for the policy has a higher priority. | Fix: In the front matter and rendered table, use 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply label only > Choose info you want this label applied to > Custom > Custom policy > Name your auto-labeling policy > Choose a label to auto-apply > Assign admin units > Choose locations where you want to apply the label > Set up common or advanced rules > Common rules > Additional label settings > Emails only'. Retain the note about completing the rules. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [supported, minor] controls[4].ui / admin-path: The custom-policy route through Common rules reaches Run policy in simulation mode, where automatic activation is offered. | Found: Select Run policy in simulation mode if you're ready to run the auto-labeling policy now, in simulation mode. Then decide whether to automatically turn on the policy if it's not edited for 7 days: | Fix: In the front matter and rendered table, use 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Automatically apply label only > Choose info you want this label applied to > Custom > Custom policy > Name your auto-labeling policy > Choose a label to auto-apply > Assign admin units > Choose locations where you want to apply the label > Set up common or advanced rules > Common rules > Additional label settings > Decide if you want to test out the policy now or later > Run policy in simulation mode'. Retain the note describing the automatic turn-on choice. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [supported, minor] Why it matters / behaviour: Applying an encrypting sensitivity label can change who can open the labeled content. | Found: When a document, email, or meeting invite is encrypted, access to the content is restricted, so that it: - Can be decrypted only by users authorized by the label's encryption settings. | Fix: Add 'Restrict access to content by using sensitivity labels to apply encryption' (https://learn.microsoft.com/purview/encryption-sensitivity-labels) to sources and cite it for the statement that encrypting labels can change who can open documents. | Source: https://learn.microsoft.com/purview/encryption-sensitivity-labels
-->
