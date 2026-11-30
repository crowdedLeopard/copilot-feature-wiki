---
kind: "concept"
title: "Brand kits: who can create and publish the branding Copilot applies?"
slug: "brand-kits"
summary: "Brand kits are collections of approved logos, colour palettes, fonts, images and templates that Microsoft Copilot applies to the content it creates. Two Cloud Policy settings decide who can create personal kits and who can publish official kits for the organisation."
created: "2026-11-30"
updated: "2026-11-30"
version: 1
tags: ["brand-kits","m365-copilot","copilot-create","copilot-chat","powerpoint","cloud-policy","microsoft-365-apps","sharepoint","admin-controls"]
covers: []
sources:
  - title: "Configure brand kit governance and organizational assets"
    url: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Connect organizational asset libraries to PowerPoint for an on-brand experience"
    url: "https://learn.microsoft.com/sharepoint/connect-organizational-asset-libraries-to-copilot"
    kind: "learn"
  - title: "Create an organization assets library"
    url: "https://learn.microsoft.com/sharepoint/organization-assets-library"
    kind: "learn"
  - title: "Add-SPOOrgAssetsLibrary"
    url: "https://learn.microsoft.com/powershell/module/sharepoint-online/add-spoorgassetslibrary"
    kind: "learn"
  - title: "How to Enable Enterprise Brand Images with PowerPoint Copilot"
    url: "https://learn.microsoft.com/sharepoint/enable-enterprise-brand-images-powerpoint-copilot"
    kind: "learn"
related: ["cloud-policy","copilot-connectors","licensing","auditing","m365-copilot-copilot-can-edit-your-document-in-powerpoint-557177","m365-copilot-copilot-chat-apply-your-brand-kit-and-style-to-visual-creations","m365-copilot-generative-ai-skills-for-create-in-m365-copilot-app-for-government-clouds"]
controls:
  - governs: "Who can publish, edit and manage official brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Policies > Elevated role for Brand Managers"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Set to Enabled and enter the brand manager group in Security group email address. Use a tenant-level configuration; default is Not configured."
  - governs: "Who can create and edit personal brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Start with the basics > Choose the scope > Configure Settings > Restrict brand kit creation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Set Configuration setting to Enabled and enter the group in Security group email address. Users outside the group don't see the option to create a kit."
  - governs: "Which policy configuration wins when settings conflict"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Reorder priority"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Microsoft says to set the brand manager policy's configuration to priority 0."
  - governs: "Which SharePoint image library supplies approved brand assets to Copilot"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Add-SPOOrgAssetsLibrary -LibraryUrl <URL> -OrgAssetType ImageDocumentLibrary"
      docs: "https://learn.microsoft.com/sharepoint/connect-organizational-asset-libraries-to-copilot"
    note: "SharePoint Administrator or higher. Only image document libraries can be used."
  - governs: "Separate tenant switch that turns brand kits on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "The Copilot settings page says built-in Create features aren't configured individually; the two Cloud Policy settings above are the documented controls."
confidence: "medium"
dependents: 6
changes:
  - date: "2026-11-30"
    note: "New concept page: what brand kits are, the two Cloud Policy settings that govern them, and the asset library behind them."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 72 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 69
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "f5dab5c73d94b3253312a54806bb16c7"
---

## What it is

A brand kit is a set of an organisation's approved logos, colour palettes, fonts, images and templates that Copilot can draw on when it creates or edits content. Microsoft describes users applying these assets to create branded content or to add approved brand assets to existing designs, presentations and images.

### Personal and official kits

A **personal brand kit** is one a user creates and edits. An **official brand kit** is one a brand manager publishes to the organisation: once the brand manager policy is configured, brand managers see a publish button in their kits that shares them with the organisation. Users in neither permitted group can use published official kits but cannot create or edit kits.

### Two independent policies

Both policies are settings in [Cloud Policy](/concepts/cloud-policy/), set in the Microsoft 365 Apps admin center, and each names a mail-enabled security group:

| In creation group | In brand manager group | Result |
|---|---|---|
| No | No | Uses official kits only |
| Yes | No | Creates personal kits, cannot publish |
| No | Yes | Cannot create or edit kits |
| Yes | Yes | Creates, publishes and manages official kits |

### Where the assets come from

Microsoft lists an organisation assets library (a SharePoint document library designated as the central store for approved assets) as a prerequisite. Once an administrator connects it to Copilot and makes it searchable, users find its assets in the **Create** experience of the Microsoft Copilot app, under a label based on the tenant name, and through Copilot Chat in PowerPoint and Word. Images can also be linked into a brand kit from Templafy, through the Microsoft Graph connector for Templafy (see [Copilot connectors](/concepts/copilot-connectors/)). In PowerPoint, users pick a kit with **+** > **Select brand** in the Copilot prompt box.

## Why it matters

Official brand kits are the organisation's approved branding as Copilot sees it, so membership of the brand manager group decides what everyone's Copilot-generated posters, images and slides look like. The Elevated role for Brand Managers policy is **Not configured** by default, and Microsoft documents the publish button as appearing to brand managers once the policy is configured with their group.

The creation policy decides who can make personal kits, which can later be published. Microsoft does not state who can create personal kits while it is left unconfigured, so confirm the behaviour in your tenant before relying on it. Because the policies are independent, a brand manager group set up without matching creation rights produces brand managers who cannot create or edit kits, and so cannot publish one.

## Cost and licensing

The brand kit governance page publishes no licence or meter of its own for brand kits. Microsoft's release notes say users with a Microsoft 365 Copilot licence can apply their organisation's brand kit to visual creations in Copilot Chat; the licence a feature needs is set out on that feature's own page (see [Licensing](/concepts/licensing/)).

The two policies depend on Cloud Policy, which supports most Microsoft 365 subscription plans that include Microsoft 365 Apps, but not Microsoft 365 operated by 21Vianet. For Microsoft 365 Apps for business, Cloud Policy supports only privacy-control settings. Users targeted by a policy must have a supported licence assigned. Separately, the organisation assets library appears in PowerPoint for the web only to users with an Office 365 E3 or E5 licence.

## Risks and limits

- **Policies are independent.** A user in the brand manager group but not the creation group cannot create or edit kits, so cannot publish an official one.
- **Scope and priority.** Microsoft says the brand manager policy must be in a tenant-scoped policy configuration at priority 0. Where a user's groups have conflicting Cloud Policy settings, priority decides which applies, so a misordered configuration can leave the wrong group in charge.
- **Delay.** Policy changes can take up to 24 hours to take effect; plan cut-overs of brand manager rights accordingly.
- **Ownership is not membership.** Group owners can manage the group, but only membership grants rights to publish or edit official kits.
- **Shared kits.** A user outside the permitted group who receives a kit with edit rights can only view it.
- **Asset library reach.** Adding "Everyone except external users" as visitors to the assets site is required, so keep anything not meant for the whole organisation off that site. Up to 30 organisation asset libraries are allowed, all on one site, and only image document libraries can be connected for Copilot image search.
- **Clouds.** The organisation assets library page says the feature is not available for Office 365 operated by 21Vianet or Microsoft 365 US Government plans.
- **Search quality.** Microsoft advises 1,000 or more images with good metadata; images over 10 MB slow search and download.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can publish, edit and manage official brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Set to Enabled and enter the brand manager group in Security group email address. Use a tenant-level configuration; default is Not configured.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Policies › Elevated role for Brand Managers <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create and edit personal brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Set Configuration setting to Enabled and enter the group in Security group email address. Users outside the group don't see the option to create a kit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Start with the basics › Choose the scope › Configure Settings › Restrict brand kit creation <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which policy configuration wins when settings conflict</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft says to set the brand manager policy's configuration to priority 0.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Reorder priority <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint image library supplies approved brand assets to Copilot</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or higher. Only image document libraries can be used.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOOrgAssetsLibrary -LibraryUrl &lt;URL&gt; -OrgAssetType ImageDocumentLibrary</code> <a href="https://learn.microsoft.com/sharepoint/connect-organizational-asset-libraries-to-copilot" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate tenant switch that turns brand kits on or off</strong><br><small>Tenant</small><br><small class="controls__note">The Copilot settings page says built-in Create features aren't configured individually; the two Cloud Policy settings above are the documented controls.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Roles.** Cloud Policy is managed with Office Apps Administrator (recommended), Security Administrator or Global Administrator. Designating the organisation assets library needs SharePoint Administrator or higher in SharePoint Online Management Shell.

**Groups.** Both policies take the email address of a mail-enabled security group, created in the Microsoft 365 admin center under **Teams and groups** > **Active teams and groups** > **Security groups** > **Add a mail-enabled security group**. Cloud Policy applies only to user objects, and nested groups are supported up to three levels deep.

**Copilot settings.** The Microsoft 365 admin center's Copilot settings page says built-in Create features are not configured individually and points to these Cloud Policy settings. The `Add-SPOOrgAssetsLibrary` reference also lists `-CopilotSearchable`, which specifies whether the library is made available to Microsoft 365 Copilot Search.

**Monitoring.** With auditing on, Microsoft Purview Audit records the creation, deletion and modification of Cloud Policy configurations, setting changes and priority changes (see [Auditing](/concepts/auditing/)). Microsoft Learn documents no audit event for creating or publishing a brand kit itself at the time of writing (November 2026).

## What to check

- Open the tenant-scoped policy configuration in the Microsoft 365 Apps admin center and check whether **Elevated role for Brand Managers** is enabled and names the right group.
- Confirm that configuration is at priority 0 under **Reorder priority**.
- Check whether **Restrict brand kit creation** is enabled and which group it names.
- Compare the two groups' membership so every brand manager is also in the creation group.
- Review who owns and who can upload to the site holding the organisation assets library, since its contents feed official kits.
- Search Purview Audit for Cloud Policy changes to the brand kit settings.

## Open questions

- Who can create personal brand kits when **Restrict brand kit creation** is left unconfigured?
- Are there Microsoft Graph or PowerShell equivalents for the two brand kit policies?
- The brand kit page lists an organisation assets library as a prerequisite, while that library's page says it is not available for US Government plans: how do brand kits work in GCC and GCC High?
- Where are brand kits and their assets stored, and do retention and eDiscovery reach them?
- Is there an audit event or report for publishing or editing an official brand kit?

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: creation policy; Open questions / absence: Microsoft does not state who can create personal brand kits when the creation policy is unconfigured. | Found: Any user with a Premium Copilot license can create Brand Kits, but your organization can restrict Brand Kit creation to a designated group of users. | Fix: Replace the absence sentence with: 'Microsoft's Support guide says any user with a Premium Copilot license can create Brand Kits, but the organisation can restrict creation to a designated group.' Cite https://support.microsoft.com/topic/create-and-manage-official-brand-kits-in-microsoft-365-copilot-app-6bc8a5a7-5697-466b-9e1f-302a38d44afc and remove the first Open questions bullet. | Source: https://support.microsoft.com/topic/create-and-manage-official-brand-kits-in-microsoft-365-copilot-app-6bc8a5a7-5697-466b-9e1f-302a38d44afc
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Personal and official kits / behaviour: After the brand manager policy is configured, brand managers see a publish button that shares their kits with the organisation. | Found: After the policy is configured, brand managers see a publish button in their brand kits that they can use to share brand kits with the organization. | Fix: Append: 'Microsoft's Support guide distinguishes publishing, which makes a kit available to viewers, from the separate Make Official brand manager action that transfers ownership to the organisation.' Cite https://support.microsoft.com/topic/create-and-manage-official-brand-kits-in-microsoft-365-copilot-app-6bc8a5a7-5697-466b-9e1f-302a38d44afc alongside the governance page. | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
- [supported, minor] Cost and licensing / licensing: Microsoft's release notes say Microsoft 365 Copilot licensees can apply organisational brand kits to Copilot Chat visual creations. | Found: Users with a Microsoft 365 Copilot license can apply their organization's brand kit directly, eliminating the need to upload assets or describe styles manually. | Fix: Append: 'The Create and manage official Brand kits Support guide separately states that this feature requires a Microsoft Copilot Premium license.' Add https://support.microsoft.com/topic/create-and-manage-official-brand-kits-in-microsoft-365-copilot-app-6bc8a5a7-5697-466b-9e1f-302a38d44afc to sources; retain the release-notes statement with its attribution rather than silently choosing between the licence names. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes#july-01,-2026
- [supported, minor] controls[0].ui / admin-path: The brand manager control is reached in Microsoft 365 Apps admin center through Customization > Policy Management > policy > Policies > Elevated role for Brand Managers. | Found: In the left navigation, select Customization > Policy Management. ... Select the Policies tab. ... select Elevated role for Brand Managers. ... Set the policy to Enabled. | Fix: Extend the path to 'Customization > Policy Management > policy > Policies > Elevated role for Brand Managers > Enabled'. The existing route reaches the correct setting; its note already supplies Security group email address. Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets. | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
- [supported, minor] controls[1].ui / admin-path: The creation control is reached through Customization > Policy Management > policy > Start with the basics > Choose the scope > Configure Settings > Restrict brand kit creation. | Found: On the Start with the basics page, select Next. ... On the Choose the scope page ... On the Configure Settings page ... Select Restrict brand kit creation. | Fix: Extend the path to 'Customization > Policy Management > policy > Start with the basics > Choose the scope > Configure Settings > Restrict brand kit creation > Configuration setting > Enabled'. The existing route reaches the correct pane. Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets. | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
- [contradicted, minor] What to check: review assets-site ownership and upload rights / consistency: Every control named for review in What to check has a controls-table row. | Found: What to check: 'Review who owns and who can upload to the site holding the organisation assets library'. The table covers library designation, not site ownership or upload permissions. | Fix: Remove the What to check bullet 'Review who owns and who can upload to the site holding the organisation assets library, since its contents feed official kits.' This checklist control has no row; do not add a new row in this correction.
- [contradicted, minor] What to check: Search Purview Audit / consistency: The audit-search control named in What to check is represented in the controls table. | Found: What to check: 'Search Purview Audit for Cloud Policy changes to the brand kit settings.' None of the five controls-table rows covers audit search. | Fix: Remove the What to check bullet 'Search Purview Audit for Cloud Policy changes to the brand kit settings.' Keep the supported Monitoring paragraph; do not add an unverified audit-search row.
-->
