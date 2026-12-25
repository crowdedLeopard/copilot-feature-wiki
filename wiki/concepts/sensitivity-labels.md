---
kind: "concept"
title: "Sensitivity labels: what they classify, protect and tell Copilot to leave alone"
slug: "sensitivity-labels"
summary: "Microsoft Purview sensitivity labels classify files, emails, meetings and containers, can apply encryption and markings, and decide what Microsoft 365 Copilot and agents may read, summarise and pass on to new content."
created: "2026-11-18"
updated: "2026-12-16"
version: 5
tags: ["sensitivity-labels","information-protection","purview","auto-labeling","encryption","dlp","m365-copilot","data-governance"]
covers: []
sources:
  - title: "Learn about sensitivity labels"
    url: "https://learn.microsoft.com/purview/sensitivity-labels"
    kind: "learn"
  - title: "Get started with sensitivity labels"
    url: "https://learn.microsoft.com/purview/get-started-with-sensitivity-labels"
    kind: "learn"
  - title: "Create and configure sensitivity labels and their policies"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "New-LabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-labelpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Set-Label"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label?view=exchange-ps"
    kind: "learn"
  - title: "Enable sensitivity labels for files in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
  - title: "Considerations to manage Microsoft 365 Copilot and Channel Agent in Teams for security and compliance"
    url: "https://learn.microsoft.com/purview/ai-m365-copilot-considerations"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Entra-registered AI apps"
    url: "https://learn.microsoft.com/purview/ai-entra-registered"
    kind: "learn"
  - title: "Use sensitivity labels with Microsoft Loop"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-loop"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Configure meetings with three tiers of protection"
    url: "https://learn.microsoft.com/microsoftteams/configure-meetings-three-tiers-protection"
    kind: "learn"
  - title: "Assign sensitivity labels to Microsoft 365 groups in Microsoft Entra ID"
    url: "https://learn.microsoft.com/entra/identity/users/groups-assign-sensitivity-labels"
    kind: "learn"
  - title: "Update group"
    url: "https://learn.microsoft.com/graph/api/group-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Use sensitivity labels to protect collaborative workspaces (groups and sites)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-teams-groups-sites"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
related: ["auto-labeling","encryption","retention","auditing","copilot-studio-purview-information-protection-labelled-files","microsoft-purview-compliance-portal-information-protection-sensitivity-label-groupi-386900","microsoft-purview-information-protection-sensitivity-label-support-in-engage"]
controls:
  - governs: "Which sensitivity labels exist and what each protects"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Sensitivity labels > + Create a label"
      docs: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label GUID> -AdvancedSettings <settings>"
      docs: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    note: "Tenants created from 1 October 2025, tenants without existing sensitivity labels, and tenants migrated to the modern label scheme use + Create > Label. Needs Information Protection admin roles."
  - governs: "Which users see which labels, and default label settings"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > Publish label"
      docs: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    api:
      kind: "powershell"
      call: "New-LabelPolicy -Name <policy name> -Labels <labels>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-labelpolicy?view=exchange-ps"
    note: "Allow 24 hours for changes to propagate."
  - governs: "Whether SharePoint and OneDrive can process labelled and encrypted files"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Sensitivity labels > Turn on now"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableAIPIntegration $true"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    note: "Portal route needs a Global Administrator; PowerShell needs SharePoint admin. Multi-Geo tenants must use PowerShell."
  - governs: "Whether labels can be applied to Microsoft 365 groups, teams and sites"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Update-MgBetaDirectorySetting -DirectorySettingId <setting id> -BodyParameter <params>"
      docs: "https://learn.microsoft.com/entra/identity/users/groups-assign-sensitivity-labels"
    note: "Sets EnableMIPLabels to True; then run Execute-AzureAdLabelSync. Needs an Entra ID P1 licence."
  - governs: "The sensitivity label applied to a Microsoft 365 group"
    scope: "group"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Microsoft Entra ID > Groups > All groups > select the group > Properties > sensitivity label"
      docs: "https://learn.microsoft.com/entra/identity/users/groups-assign-sensitivity-labels"
    api:
      kind: "graph"
      call: "PATCH /v1.0/groups/{id}"
      docs: "https://learn.microsoft.com/graph/api/group-update?view=graph-rest-1.0"
    note: "Group owner or at least Groups Administrator. The body sets assignedLabels; for Microsoft 365 groups this needs delegated permissions and a supported administrator role."
  - governs: "Whether Copilot may process items carrying chosen labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DlpComplianceRule -Policy <policy name> -AdvancedRule <label condition> -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Use the Copilot policy location with Content contains > Sensitivity labels. Needs E5."
confidence: "high"
dependents: 191
changes:
  - date: "2026-11-18"
    note: "New concept page: what sensitivity labels classify and protect, how Copilot treats them, their licensing and where each control lives."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 100 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected: summary no longer says sites are encrypted; auto-labeling simulation and label deletion statements narrowed; BlockContentAnalysisServices limit, Copilot DLP licence, and Edge and inheritance exceptions added."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 97 statements confirmed"
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 113 statements not yet confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 131 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected: the auto-labeling row now says service-side auto-labeling needs a licence listed for client and service-side automatic labeling; Copilot DLP path extended, Purview 24-hour replication guidance added and posture reports marked as preview."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 126 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 129 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 132 statements confirmed"
  - date: "2026-12-16"
    note: "Rewritten to the concept standard: auto-labelling and encryption detail moved to their own pages; Copilot limits for DKE, Teams meeting labels, Loop and Edge added; group-labelling and Copilot DLP controls added."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 100 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected: label scopes, Copilot oversharing wording, user-defined permission and Loop exceptions, Excel header limit, published-label visibility and external-label scope; Graph call added for group labels; label deletion, Data Map preview and DLP path clarified."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 102 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 108 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-25"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 108
  confirmed: 108
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "387b27f037de217a590cf3e05ec9817d"
---

## What it is

A sensitivity label is a classification that an organisation defines in the Microsoft Purview portal and publishes to users, who (or services) then apply it to items and containers. The label is stored in the item's metadata, so it travels with a file or email wherever it is saved.

### How it works

When creating a label, choose its **scopes** from Files & other data assets, Emails, Meetings, and Groups & sites; Groups & sites becomes available when container labelling is enabled. For items, a label can apply [encryption](/concepts/encryption/), watermarks, headers and footers. For groups and sites, it sets container controls such as privacy, external sharing and access from unmanaged devices; it does not label the files inside. An item carries one sensitivity label at a time, alongside an optional [retention](/concepts/retention/) label.

Labels reach users only through a **label policy**, which publishes a set of labels to users or groups and can set a default label or require justification to downgrade. Labels can be applied by hand or by [auto-labelling](/concepts/auto-labeling/). Label order matters: the least restrictive label sits at the top of the list and the most restrictive at the bottom, and Copilot uses that priority when it combines labelled content.

| Scope | What the label controls |
| --- | --- |
| Files and emails | Encryption, content markings, classification metadata |
| Meetings | Meeting options and chat protection in Teams |
| Groups and sites | Privacy, external sharing, unmanaged device access |

## Why it matters

Copilot can surface overshared content the user is authorised to access, subject to additional protection and discovery controls. Labels are the main way to make that safer: encrypted content needs both the VIEW and EXTRACT usage rights before Copilot will summarise it, a response drawn from labelled items shows the highest-priority label, and new content Copilot creates from labelled items inherits that label where inheritance is supported.

Labels are also the condition most other controls key off. A [DLP](/concepts/data-policies/) policy for the Microsoft 365 Copilot location can stop Copilot processing items with chosen labels, and container labels on teams and sites are a first line against [oversharing](/concepts/oversharing/). A label scheme that is incomplete or badly ordered weakens all of them.

## Cost and licensing

Admins who create and manage labels need a licence, and the users who benefit need a per-user subscription that includes the features used. The Microsoft Purview service description lists manual sensitivity labelling in the E3/A3/G3, E5/A5/G5, F1/F3 and Business Premium column, but also says sensitivity labelling, including automatic labelling, requires Microsoft 365 E5 or Information Protection and Governance; automatic labelling is listed at the E5 tier only. Label inheritance from Copilot input to output is listed under the Microsoft 365 Copilot add-on. Labelling Teams online meetings needs Teams Premium. Labelling Microsoft 365 groups needs at least one active Microsoft Entra ID P1 licence. Labelling non-Microsoft 365 assets in the Data Map, which is in preview, needs pay-as-you-go billing. No per-label charge is published.

## Risks and limits

- **SharePoint and OneDrive support left off:** until it is enabled, those services can't process encrypted files, so coauthoring, search, eDiscovery and DLP fail for them, and Copilot can reach encrypted files only as data in use from Office apps on Windows.
- **VIEW without EXTRACT:** Copilot won't summarise the content and can only return a link. In the portal this right is shown as *Copy and extract content (EXTRACT)*, so removing it to block copying also blocks Copilot.
- **Content Copilot can't read at all:** Double Key Encryption.
- **User-defined permissions and Loop:** Copilot cannot access unopened SharePoint and OneDrive documents encrypted with user-defined permissions, except when the label extends SharePoint permissions to downloads or the user directly references the document by typing "/"; both exceptions require EXTRACT. When Loop components and pages are encrypted by sensitivity labels, Microsoft 365 Copilot will not summarise that data unless the user has EXTRACT.
- **Teams meeting and chat labels are not recognised** by Copilot and agents today, so they give no Copilot-specific protection.
- **Inheritance gaps:** it does not apply when encryption uses user-defined permissions or was applied separately from the label, and a manually applied higher-priority label is not overwritten.
- **Edge without DLP:** Copilot can reference encrypted content in the active Edge tab even without EXTRACT unless DLP is used in Edge.
- **External labels are ignored:** Copilot does not recognise other organisations' sensitivity labels. For extension data supplied through plugins and the Microsoft Graph Connector, Copilot Chat also does not recognise labels and encryption applied to that data from external sources. Guests can't see your labels.
- **Deleting or editing a label:** the label overview says deletion does not automatically remove labels or protection, and after an edit the version applied stays enforced. The detailed deletion guidance says that, with SharePoint and OneDrive label support enabled, processing or egress can remove encryption after deletion; container labels are removed and their enforced settings no longer apply.
- **Limits:** 500 labels per tenant when encryption specifies users and permissions; watermarks 255 characters, headers and footers 1,024, except Excel, which has a total limit of 255 including invisible formatting codes; if exceeded, the string is not displayed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which sensitivity labels exist and what each protects</strong><br><small>Tenant</small><br><small class="controls__note">Tenants created from 1 October 2025, tenants without existing sensitivity labels, and tenants migrated to the modern label scheme use + Create &gt; Label. Needs Information Protection admin roles.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › + Create a label <a href="https://learn.microsoft.com/purview/create-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label GUID&gt; -AdvancedSettings &lt;settings&gt;</code> <a href="https://learn.microsoft.com/purview/create-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users see which labels, and default label settings</strong><br><small>User</small><br><small class="controls__note">Allow 24 hours for changes to propagate.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › Publish label <a href="https://learn.microsoft.com/purview/create-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-LabelPolicy -Name &lt;policy name&gt; -Labels &lt;labels&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-labelpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether SharePoint and OneDrive can process labelled and encrypted files</strong><br><small>Tenant</small><br><small class="controls__note">Portal route needs a Global Administrator; PowerShell needs SharePoint admin. Multi-Geo tenants must use PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › Turn on now <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAIPIntegration $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether labels can be applied to Microsoft 365 groups, teams and sites</strong><br><small>Tenant</small><br><small class="controls__note">Sets EnableMIPLabels to True; then run Execute-AzureAdLabelSync. Needs an Entra ID P1 licence.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgBetaDirectorySetting -DirectorySettingId &lt;setting id&gt; -BodyParameter &lt;params&gt;</code> <a href="https://learn.microsoft.com/entra/identity/users/groups-assign-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>The sensitivity label applied to a Microsoft 365 group</strong><br><small>Group</small><br><small class="controls__note">Group owner or at least Groups Administrator. The body sets assignedLabels; for Microsoft 365 groups this needs delegated permissions and a supported administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Microsoft Entra ID › Groups › All groups › select the group › Properties › sensitivity label <a href="https://learn.microsoft.com/entra/identity/users/groups-assign-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/groups/{id}</code> <a href="https://learn.microsoft.com/graph/api/group-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot may process items carrying chosen labels</strong><br><small>Tenant</small><br><small class="controls__note">Use the Copilot policy location with Content contains &gt; Sensitivity labels. Needs E5.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpComplianceRule -Policy &lt;policy name&gt; -AdvancedRule &lt;label condition&gt; -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Creating labels and policies needs the Information Protection role groups, the Sensitivity Label Administrator role (Sensitivity Label Reader for read-only), or the Compliance Administrator, Compliance Data Administrator or Security Administrator role groups. These roles are not needed to apply labels in apps.

A label must be published before users can select it to apply; users in the same organisation can still see the name of an applied label that is not published to them. Allow 24 hours for label and policy changes, and 24 to 48 hours where group membership changes. The publishing policy scope does not necessarily determine who can access protected content: Azure Rights Management ignores non-mail-enabled security groups and exclusions. Group and site labels need the Entra setting turned on and labels synchronised with `Execute-AzureAdLabelSync`; later changes to a published label's group settings are not pushed to already-labelled groups. Labelling activity is in the [audit](/concepts/auditing/) log and Information Protection reports.

## What to check

- Confirm that sensitivity labels are enabled for SharePoint and OneDrive, including every Multi-Geo location.
- Review which labels grant EXTRACT to the people who should get Copilot summaries, and which deliberately do not.
- Check that label priority runs from least to most restrictive so Copilot inheritance picks the right label.
- Verify that the Entra group setting is on and labels have been synchronised before relying on container labels.
- List content protected by Double Key Encryption, user-defined permissions or Teams meeting labels and decide how Copilot should treat it.
- Decide whether a DLP policy for the Microsoft 365 Copilot location should exclude your most sensitive labels.

## Open questions

- Does manual labelling for E3 users count as licensed, given that the service description's table and its introduction disagree?
- When will Copilot and agents recognise sensitivity labels that protect Teams meetings and chats?
- Will Copilot gain any route to content protected by Double Key Encryption, or is that exclusion permanent by design?

<!-- verifier-findings (2026-12-25, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risks and limits > VIEW without EXTRACT / behaviour: Copilot requires both VIEW and EXTRACT usage rights before summarising encrypted content. | Found: When content is encrypted, whether by a sensitivity label or by Azure Rights Management without a label, the user must have both the VIEW and EXTRACT usage rights for Copilot to summarize or return the content. | Fix: After the VIEW/EXTRACT explanation, add: 'Microsoft's Copilot considerations page separately documents a Copilot Chat exception: content encrypted independently from its applied sensitivity label can be returned with VIEW but without EXTRACT.' Cite https://learn.microsoft.com/purview/ai-m365-copilot-considerations. This page and the cited architecture page disagree. | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing
- [supported, minor] Risks and limits > VIEW without EXTRACT / behaviour: With VIEW but without EXTRACT, Copilot does not summarise the content and can return a link instead. | Found: If the user has VIEW but not EXTRACT, Copilot doesn't summarize the content, but it can return a link so the user can open it outside Copilot. | Fix: Qualify this bullet with: 'Microsoft's Copilot considerations page separately documents a Copilot Chat exception: content encrypted independently from its applied sensitivity label can be returned with VIEW but without EXTRACT.' Cite https://learn.microsoft.com/purview/ai-m365-copilot-considerations; the same qualification can serve the explanation in Why it matters. | Source: https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing
- [supported, minor] controls[5].ui; Governance controls table / admin-path: Copilot label-based DLP setup starts at Purview > Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Extend controls[5].ui.path and its rendered route to 'Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels'. The existing path reaches the correct wizard but stops before the label condition. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
