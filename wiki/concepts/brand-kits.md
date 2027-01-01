---
kind: "concept"
title: "Brand kits: who can create and publish the branding Copilot applies?"
slug: "brand-kits"
summary: "Brand kits are collections of approved logos, colour palettes, fonts, images and templates that Microsoft Copilot applies to the content it creates. Two Cloud Policy settings decide who can create personal kits and who can publish official kits for the organisation."
created: "2026-11-30"
updated: "2026-11-30"
version: 2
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
  - title: "Create and manage official Brand kits in the Microsoft Copilot app"
    url: "https://support.microsoft.com/topic/create-and-manage-official-brand-kits-in-microsoft-365-copilot-app-6bc8a5a7-5697-466b-9e1f-302a38d44afc"
    kind: "docs"
related: ["cloud-policy","copilot-connectors","licensing","auditing","m365-copilot-copilot-can-edit-your-document-in-powerpoint-557177","m365-copilot-copilot-chat-apply-your-brand-kit-and-style-to-visual-creations","m365-copilot-generative-ai-skills-for-create-in-m365-copilot-app-for-government-clouds"]
controls:
  - governs: "Who can publish, edit and manage official brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Policies > Elevated role for Brand Managers > Enabled"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Set to Enabled and enter the brand manager group in Security group email address. Use a tenant-level configuration; default is Not configured."
  - governs: "Who can create and edit personal brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Start with the basics > Choose the scope > Configure Settings > Restrict brand kit creation > Configuration setting > Enabled"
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
  - date: "2026-11-30"
    note: "Corrected who can create personal brand kits when creation is unrestricted, per Microsoft's Support guide; added the Premium licence note and the Make Official distinction; extended two admin paths; removed two checklist items with no control row."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 89
  confirmed: 89
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "ae2a8fcc59854da3b02d28a88860f7e1"
---

## What it is

A brand kit is a set of an organisation's approved logos, colour palettes, fonts, images and templates that Copilot can draw on when it creates or edits content. Microsoft describes users applying these assets to create branded content or to add approved brand assets to existing designs, presentations and images.

### Personal and official kits

A **personal brand kit** is one a user creates and edits. An **official brand kit** is one a brand manager publishes to the organisation: once the brand manager policy is configured, brand managers see a publish button in their kits that shares them with the organisation. Users in neither permitted group can use published official kits but cannot create or edit kits. Microsoft's Support guide distinguishes publishing, which makes a kit available to viewers, from the separate Make Official brand manager action that transfers ownership to the organisation.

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

The creation policy decides who can make personal kits, which can later be published. Microsoft's Support guide says any user with a Premium Copilot license can create Brand Kits, but the organisation can restrict creation to a designated group. Because the policies are independent, a brand manager group set up without matching creation rights produces brand managers who cannot create or edit kits, and so cannot publish one.

## Cost and licensing

The brand kit governance page publishes no licence or meter of its own for brand kits. Microsoft's release notes say users with a Microsoft 365 Copilot licence can apply their organisation's brand kit to visual creations in Copilot Chat; the licence a feature needs is set out on that feature's own page (see [Licensing](/concepts/licensing/)). The Create and manage official Brand kits Support guide separately states that this feature requires a Microsoft Copilot Premium license.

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
<tr><td data-label="Control"><strong>Who can publish, edit and manage official brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Set to Enabled and enter the brand manager group in Security group email address. Use a tenant-level configuration; default is Not configured.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Policies › Elevated role for Brand Managers › Enabled <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create and edit personal brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Set Configuration setting to Enabled and enter the group in Security group email address. Users outside the group don't see the option to create a kit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Start with the basics › Choose the scope › Configure Settings › Restrict brand kit creation › Configuration setting › Enabled <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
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

## Open questions

- Are there Microsoft Graph or PowerShell equivalents for the two brand kit policies?
- The brand kit page lists an organisation assets library as a prerequisite, while that library's page says it is not available for US Government plans: how do brand kits work in GCC and GCC High?
- Where are brand kits and their assets stored, and do retention and eDiscovery reach them?
- Is there an audit event or report for publishing or editing an official brand kit?

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Personal and official kits; Two independent policies: No/No / behaviour: Users in neither permitted group use official kits only. | Found: | A | No | No | Can use published official brand kits but can't create or edit brand kits. | | Fix: Replace the No/No table result 'Uses official kits only' with 'Can use published official kits; cannot create or edit kits'. The documented result establishes access to official kits, not an exhaustive restriction on access to shared user kits. | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
- [supported, minor] What it is: Personal and official kits; Two independent policies: No/No / behaviour: Users in neither permitted group cannot create or edit kits. | Found: | A | No | No | Can use published official brand kits but can't create or edit brand kits. | | Fix: Replace the prose sentence with 'When creation is restricted, users in neither permitted group can use published official kits but cannot create or edit kits.' Introduce the membership table with 'With both policies configured as described below, the expected results are:'. The cited Support guide allows Premium-licensed users to create kits unless the organisation restricts creation. | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
- [supported, minor] What it is: Two independent policies: Yes/No / behaviour: Creation-group members outside the brand manager group cannot publish. | Found: | B | Yes | No | Can create personal brand kits but can't publish them as official brand kits. | | Fix: Replace 'Creates personal kits, cannot publish' with 'Creates personal kits, cannot publish them as official kits'. Preserve the source's official-kit qualification so the table does not conflate this restriction with ordinary publication to viewers described in the cited Support guide. | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
- [supported, minor] What it is: Two independent policies: No/Yes; Why it matters; Risks and limits / behaviour: Brand managers outside the creation group cannot create or edit kits. | Found: | C | No | Yes | Can't create or edit brand kits because the creation policy requirement isn't satisfied. | | Fix: Prefix the brand-manager example in Why it matters and the Policies are independent risk bullet with 'When creation is restricted,'. Introduce the membership table with 'With both policies configured as described below, the expected results are:'. End the example with 'and so cannot publish one as official' to preserve the documented distinction. | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
- [supported, minor] What it is: Where the assets come from; Open questions: government plans / applicability: Microsoft lists an organisation assets library as a brand-kit prerequisite. | Found: Before users can create and publish brand kits, complete the following prerequisites: 1. Create an organization assets library to connect to Copilot. | Fix: Replace the first sentence of Where the assets come from with 'An organisation assets library is a SharePoint document library designated as the central store for approved assets.' Replace the government-cloud question with 'How do brand kits work in GCC and GCC High?'. Learn search excerpts still state the prerequisite, but the article fetched this run omits it, and the cited https://learn.microsoft.com/sharepoint/enable-enterprise-brand-images-powerpoint-copilot presents the library as an optional image source. | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
- [supported, minor] controls[2].ui / admin-path: Priority is changed at Microsoft 365 Apps admin center > Customization > Policy Management > policy > Reorder priority. | Found: On the Policy Management page, verify that the policy scope is Tenant. Select the policy, and then select Reorder priority. | Fix: The cited brand-kit article supports the printed route, but the also-cited https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy says to select Reorder priority directly on the Policy configurations page. Replace the path with 'Customization > Policy Management > Reorder priority' and cite the Cloud Policy overview for that side. | Source: https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets
-->
