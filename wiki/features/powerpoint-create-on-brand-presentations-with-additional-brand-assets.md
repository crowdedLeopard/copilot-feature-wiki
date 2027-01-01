---
title: "PowerPoint: reach brand colours, images, icons and logos inside PowerPoint"
slug: "powerpoint-create-on-brand-presentations-with-additional-brand-assets"
roadmapId: 566351
topic: "modern-work"
products: ["PowerPoint"]
summary: "PowerPoint users get access to their organisation's brand colours, images, icons and logos while building slides. The item is launched; its asset sources and default are not yet documented."
status: "launched"
releasePhase: ["Current Channel","General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "PowerPoint desktop use requires an appropriate Microsoft 365 Apps licence. Requirements specific to this roadmap item are not yet published. Microsoft's Brand Images page says a user must have an Office 365 E3 or E5 licence to see the organisation's asset library in PowerPoint for the web."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["powerpoint","brand-kits","sharepoint","cloud-policy","microsoft-365-apps"]
sources:
  - title: "Microsoft 365 Roadmap 566351"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566351"
    kind: "roadmap"
  - title: "Connect organizational asset libraries to PowerPoint for an on-brand experience"
    url: "https://learn.microsoft.com/sharepoint/connect-organizational-asset-libraries-to-copilot"
    kind: "learn"
  - title: "Configure brand kit governance and organizational assets"
    url: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    kind: "learn"
  - title: "Add-SPOOrgAssetsLibrary"
    url: "https://learn.microsoft.com/powershell/module/sharepoint-online/add-spoorgassetslibrary"
    kind: "learn"
  - title: "Remove-SPOOrgAssetsLibrary"
    url: "https://learn.microsoft.com/powershell/module/sharepoint-online/remove-spoorgassetslibrary"
    kind: "learn"
  - title: "Create an organization assets library"
    url: "https://learn.microsoft.com/sharepoint/organization-assets-library"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Overview of licensing and activation in Microsoft 365 Apps"
    url: "https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps"
    kind: "learn"
videos: []
related: ["brand-kits","powerpoint-skills-in-brand-kit","m365-copilot-copilot-can-edit-your-document-in-powerpoint-557177","m365-copilot-copilot-uses-enterprise-assets-hosted-on-adobe-experience-manager-when-creati"]
controls:
  - governs: "Which SharePoint image library supplies Brand Images in PowerPoint"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Add-SPOOrgAssetsLibrary -LibraryUrl <URL> -OrgAssetType ImageDocumentLibrary"
      docs: "https://learn.microsoft.com/sharepoint/connect-organizational-asset-libraries-to-copilot"
    note: "SharePoint Administrator or higher. Only image document libraries can be used. Enables a private CDN unless -CdnType Public is set."
  - governs: "Withdrawing a library from organisation assets"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Remove-SPOOrgAssetsLibrary -LibraryUrl <server-relative URL>"
      docs: "https://learn.microsoft.com/powershell/module/sharepoint-online/remove-spoorgassetslibrary"
    note: "The reference says the library leaves the file picker's Your organization tab within 24 hours; the CDN stays enabled until Remove-SPOTenantCdnOrigin is run."
  - governs: "Who can publish, edit and manage official brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Policies > Elevated role for Brand Managers"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Set to Enabled with the brand manager group's email address. Default is Not configured. Tenant scope, priority 0."
  - governs: "Who can create and edit personal brand kits"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Start with the basics > Choose the scope > Configure Settings > Restrict brand kit creation"
      docs: "https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets"
    api: null
    note: "Set Configuration setting to Enabled and enter the group's email address. Users outside the group don't see the option to create a brand kit."
  - governs: "Tenant-wide switch for brand assets in PowerPoint"
    scope: "tenant"
    ui: null
    api: null
    note: "No switch for this roadmap item is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-18T22:00:04"
changes:
  - date: "2026-12-08"
    note: "New briefing: Brand Images and brand kit controls that feed brand assets into PowerPoint; licence and default for this item not yet published."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 62 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: the controls are now described as governing Brand Images and brand kits, not this item; licensing set to the Microsoft 365 Apps licence; noted the Private CDN deprecation; dropped the CDN origin removal step."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 74
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4d9d326ff5f927c87240fbf924ebb2a0"
---

## What's changing

The roadmap item states that PowerPoint users can reach their organisation's brand colours, images, icons, logos and more from inside PowerPoint, so that presentations follow the brand. Microsoft Learn does not describe this roadmap item by name at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description, set beside the two documented brand-asset mechanisms PowerPoint already uses.

**Brand Images.** Microsoft's page on connecting organisational asset libraries says PowerPoint can search and retrieve company stock images, logos, icons and illustrations from an organisation asset library (OAL: a SharePoint document library an administrator designates for approved assets), through **Insert → Pictures → Brand Images**. Search uses the image tags, file name, description and location stored in the library. The page says Brand Images is available in PowerPoint on desktop and web.

**Brand kits.** Microsoft's brand kit governance page says brand kits can include logos, colour palettes, fonts, images and templates, and that users can add approved brand assets to existing designs, presentations and images. Microsoft has not said whether the colours and other assets in this roadmap item come from brand kits, from the asset library, or from both.

The roadmap lists the item as **Launched**, with a target of July CY2026, for Desktop, Mac and Web, in Current Channel, Targeted Release and General Availability, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether it is on by default.

## Why it matters

This feature brings the organisation's brand material into PowerPoint, so its value and its risk both sit in the asset sources behind it. Whatever sits in the designated image library is what PowerPoint users find: Microsoft's own best-practice list warns that duplicates, files over 10 MB and non-image files degrade Brand Images search or fail on insertion, and that poor tags and descriptions lower the hit rate. The work for a service owner is curation and ownership, not switching anything off.

Microsoft has not stated what happens on arrival. No source says existing PowerPoint behaviour changes, so treat this as a capability to check for fit: decide who owns the image library and who may publish official brand kits before authors start relying on them.

## Risk assessment

**Data exposure**
- Designating a library makes its contents available across the tenant: the Add-SPOOrgAssetsLibrary reference says assets stored in the library are available to sites across the tenant. Keep only approved, public-facing brand material there.
- Adding a library enables a content delivery network (CDN) for it; the cmdlet enables a private CDN unless a public one is requested with -CdnType. Removing the library later leaves the CDN enabled for it until Remove-SPOTenantCdnOrigin is run. The Add-SPOOrgAssetsLibrary reference warns that manually configured Private CDN is in the process of being deprecated.

**Security & identity**
- Users need at least read permission on the organisation's root site for the asset library to appear in the desktop apps, so root-site permissions decide who sees it there.
- Brand kit rights follow mail-enabled security group membership set in Cloud Policy; Microsoft notes that group ownership alone does not grant permission to publish or edit official brand kits.

**Autonomy & actions**
- Nothing documented: the roadmap describes access to brand assets, not actions taken on a user's behalf.

**Change & support**
- Expect delays to generate tickets: the library can take up to 24 hours to appear in the desktop apps, and brand kit policy changes up to 24 hours to take effect.
- PowerPoint for the web users without Office 365 E3 or E5 will not see the asset library, which can look like a fault.

## Cost and licensing

**Licence.** PowerPoint desktop use requires an appropriate Microsoft 365 Apps licence ([Overview of licensing and activation in Microsoft 365 Apps](https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps)). Requirements specific to this roadmap item are not yet published. For Brand Images, the asset library page states that a user must have an Office 365 E3 or E5 licence to see the organisation's asset library in PowerPoint for the web. The brand kit governance page names no licence for brand kits.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to designate and maintain the library (SharePoint Administrator or higher), and brand-team time to tag, describe and prune images so search returns useful results.

## Scope

- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant) only. The organisation assets library page says that feature is not available for Office 365 operated by 21Vianet or Microsoft 365 US Government plans.
- **Platforms:** the roadmap lists Desktop, Mac and Web; the Brand Images page names PowerPoint on desktop and web.
- **Release:** Current Channel, Targeted Release and General Availability, per the roadmap.
- **Prerequisites (Brand Images):** an image document library designated with Add-SPOOrgAssetsLibrary (only image document libraries can be used), SharePoint Management Shell version 16.0.24915.12000 or later, and read permission on the root site for desktop users.
- **Roles:** SharePoint Administrator or higher to designate the library; brand kit policies are set in the Microsoft 365 Apps admin center.

## Governance guidance

### Before rollout
- Decide which SharePoint image library holds approved logos, icons and images, and have a SharePoint Administrator designate it with Add-SPOOrgAssetsLibrary -OrgAssetType ImageDocumentLibrary.
- Choose the CDN type deliberately when adding the library: leave -CdnType unset for the default private CDN, or set it to Public only when intended.
- Set Restrict brand kit creation in the Microsoft 365 Apps admin center to the group allowed to create personal brand kits.
- Set Elevated role for Brand Managers to the brand manager group, in a tenant-scoped policy at priority 0, so that the brand manager group publishes official kits.

### At rollout
- Prune the library as Microsoft advises: remove non-image files, duplicate versions and images over 10 MB, and add tags and descriptions.
- Tell presentation authors where Brand Images sits (Insert → Pictures → Brand Images) and that desktop apps can take up to 24 hours to show the library.

### After rollout
- Withdraw a library that should no longer supply assets with Remove-SPOOrgAssetsLibrary.
- Watch Message center for a notice on this item that states its default and licence.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which SharePoint image library supplies Brand Images in PowerPoint</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or higher. Only image document libraries can be used. Enables a private CDN unless -CdnType Public is set.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOOrgAssetsLibrary -LibraryUrl &lt;URL&gt; -OrgAssetType ImageDocumentLibrary</code> <a href="https://learn.microsoft.com/sharepoint/connect-organizational-asset-libraries-to-copilot" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Withdrawing a library from organisation assets</strong><br><small>Tenant</small><br><small class="controls__note">The reference says the library leaves the file picker's Your organization tab within 24 hours; the CDN stays enabled until Remove-SPOTenantCdnOrigin is run.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-SPOOrgAssetsLibrary -LibraryUrl &lt;server-relative URL&gt;</code> <a href="https://learn.microsoft.com/powershell/module/sharepoint-online/remove-spoorgassetslibrary" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can publish, edit and manage official brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Set to Enabled with the brand manager group's email address. Default is Not configured. Tenant scope, priority 0.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Policies › Elevated role for Brand Managers <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create and edit personal brand kits</strong><br><small>Tenant</small><br><small class="controls__note">Set Configuration setting to Enabled and enter the group's email address. Users outside the group don't see the option to create a brand kit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Start with the basics › Choose the scope › Configure Settings › Restrict brand kit creation <a href="https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for brand assets in PowerPoint</strong><br><small>Tenant</small><br><small class="controls__note">No switch for this roadmap item is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The two brand kit policies are independent: to publish a personal brand kit as an official one, a user must pass both. Microsoft's guidance is a tenant-scoped policy configuration at priority 0, and changes can take up to 24 hours.
- Microsoft's Brand Images page says to connect as SharePoint Administrator or higher to designate the library. The Add-SPOOrgAssetsLibrary reference also offers -CopilotSearchable, which makes the library available to Microsoft 365 Copilot Search; that is a Copilot setting, not a PowerPoint one.
- Cloud Policy service records creation and modification of policy configurations in Microsoft Purview auditing when auditing is enabled.
- Microsoft Learn documents no tenant switch for this PowerPoint capability at the time of writing (December 2026); the controls above govern Brand Images and brand kits, not a confirmed implementation of this roadmap item.

## Open questions

- Does the brand colours and logos experience in this item draw on brand kits, the SharePoint asset library, the SharePoint brand center, or several of them? Watch the PowerPoint support pages and Message center.
- Is it on by default for every PowerPoint user, and is there a tenant setting to turn it off?
- Which licence covers the new assets beyond Brand Images, and does PowerPoint for Mac need the same Office 365 E3 or E5 licence as the web?
- Does the Office 365 E3 or E5 requirement for PowerPoint for the web apply to brand kit assets as well as library images?

<!-- rationale
risk: Low. The roadmap describes access to brand assets the organisation already curates; the documented image source is a SharePoint library an administrator designates, and no new data reach or automated action is described.
cost: Low. The only costs the sources show are curation and admin time. PowerPoint desktop use requires an appropriate Microsoft 365 Apps licence; requirements specific to this item are not yet published, and Brand Images in PowerPoint for the web needs an Office 365 E3 or E5 licence.
impact: Medium. Presentation authors notice it, along with the brand and communications teams who must keep the asset library and brand kits current.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: opening paragraph / behaviour: Brand kits are an existing brand-asset mechanism used in PowerPoint alongside Brand Images. | Found: Copilot in PowerPoint can create on-brand presentations using images from your organization's Brand Kits. | Fix: Add https://learn.microsoft.com/sharepoint/enable-enterprise-brand-images-powerpoint-copilot to sources to support existing PowerPoint integration with brand kits. Retain the distinction from this particular roadmap item's unconfirmed implementation. | Source: https://learn.microsoft.com/sharepoint/enable-enterprise-brand-images-powerpoint-copilot
-->
