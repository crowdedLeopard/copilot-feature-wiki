---
title: "SharePoint: Design ideas suggests images from organisation asset libraries"
slug: "sharepoint-design-ideas-suggests-images-from-org-assets"
roadmapId: 484053
topic: "modern-work"
products: ["SharePoint"]
summary: "Design ideas on SharePoint pages now puts images from your organisation assets library into the first three suggestions. No admin switch is documented; check what your image libraries hold and tell page authors."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "March CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Users need a licence that includes SharePoint. The SharePoint service description lists Pages and the Organization assets library among features available across all plans that include SharePoint and all SharePoint standalone plans. Nothing specific to Design ideas is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","sharepoint-pages","design-ideas","organisation-assets-library","gcc","gcc-high","dod"]
sources:
  - title: "SharePoint: Design Ideas Suggests Images from Org Assets"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=484053"
    kind: "roadmap"
  - title: "Create an organization assets library"
    url: "https://learn.microsoft.com/sharepoint/organization-assets-library"
    kind: "learn"
  - title: "Add-SPOOrgAssetsLibrary"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spoorgassetslibrary"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
videos: []
related: ["sharepoint-design-ideas-for-blank-flexible-sections","sharepoint-design-ideas-for-quick-links-webpart"]
controls:
  - governs: "Tenant-wide or site switch for Design ideas or its organisation image suggestions"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre setting, Set-SPOTenant parameter or Graph SharePoint setting for Design ideas at the time of writing (December 2026)."
  - governs: "Which document libraries are organisation asset image libraries, the image source the roadmap names"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Add-SPOOrgAssetsLibrary -LibraryUrl <URL> -OrgAssetType ImageDocumentLibrary"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spoorgassetslibrary"
    note: "At least SharePoint Administrator. Up to 30 libraries, all on the same site. Governs the image source, not Design ideas itself."
  - governs: "Removing a library from the organisation asset libraries"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Remove-SPOOrgAssetsLibrary -LibraryUrl <String>"
      docs: "https://learn.microsoft.com/sharepoint/organization-assets-library"
    note: "At least SharePoint Administrator. Listed on the organisation assets library page under related commands."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-17"
roadmapModified: "2026-12-17T00:07:57"
changes:
  - date: "2026-12-10"
    note: "New briefing: Design ideas will suggest organisation asset images first; covers the PowerShell controls over the image libraries and the passed March CY2025 target."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 47 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: narrowed statements about Design ideas behaviour, which images are suggested and who sees placed images to the roadmap's wording; removed two checklist items with no matching control row."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected: the data exposure bullet and risk rationale no longer say every organisation asset image is readable by everyone; library and file permissions can be customised."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected: What's changing no longer says Microsoft Learn does not describe Design ideas itself; the absence now covers only this organisation-asset image suggestion change."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-17"
    note: "Status moved from In development to Launched with General Availability as the only release phase; wording updated to describe the change as shipped, the stale status question removed and the brand center mention dropped."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 42
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "b7cce3d5e4c8afa810ea07ed5188005d"
---

## What's changing

The roadmap item states that SharePoint Design ideas can now pull images from organisation assets. When organisation asset images are available during image suggestion, the first three ideas show images from organisation assets and the rest use stock images.

Microsoft Learn does not describe this organisation-asset image suggestion change at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap describes the images appearing when an author performs image suggestion in Design ideas, so the change reaches authors who choose to use it. The images come from what Microsoft calls an [organization assets library](https://learn.microsoft.com/sharepoint/organization-assets-library): document libraries that an administrator with at least the SharePoint Administrator role designates with PowerShell as a central source of images such as photos and logos. Microsoft already documents that authors can browse these libraries under "Your organization" in the file picker when they add a web part to a modern page.

The roadmap item now reads **Launched**, with a target of **March CY2025** and General Availability as its release phase. It lists Desktop, and the Worldwide, GCC, GCC High and DoD clouds.

## Why it matters

Design ideas now puts organisation images in front of authors ahead of stock images, according to the roadmap. If the libraries hold old logos, unapproved photos or pictures of identifiable staff, those can now be proposed for intranet pages. Tenants that use the libraries for curated brand imagery get pages closer to brand with no extra work.

Microsoft documents no admin switch for Design ideas at the time of writing (December 2026). The roadmap ties the behaviour to organisation images being available and describes no change for tenants without them. Where an image library exists, the useful work is checking what it contains and telling authors where the suggested images come from.

## Risk assessment

**Data exposure**
- Microsoft requires adding "Everyone except external users" as visitors to the organisation assets site, but allows customised library permissions and customised permissions for up to 100 files and folders. Do not assume every image is readable organisation-wide.
- Microsoft has not described how Design ideas places an organisation image on a page. Confirm whether a placed image is visible to every page reader, including guests on externally shared sites, before relying on library permissions to limit who sees it.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or connection.

**Autonomy & actions**
- The roadmap describes image suggestions; it does not say an image is applied without the author choosing an idea.

**Change & support**
- Old or unapproved images in an image library can now be suggested to authors; review them.
- Expect questions from intranet authors about where the suggested images come from and who maintains them.

## Cost and licensing

To access SharePoint, users need a licence that includes SharePoint, according to the [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description). The same page lists Pages and the Organization assets library among the major features available across all plans (Small Business, Enterprise, Education, GCC, GCC-High and DOD) that include SharePoint, and all SharePoint standalone plans, unless otherwise noted. Microsoft publishes no licence, price or meter specific to Design ideas or this change at the time of writing (December 2026).

The visible cost is admin and content-owner time: reviewing what each organisation image library holds and briefing page authors. Adding an organisation assets library enables a content delivery network (CDN) for the organisation, according to the [organisation assets library page](https://learn.microsoft.com/sharepoint/organization-assets-library); that comes with the library, not with this change.

## Scope

- **Who sees it:** page authors using Design ideas on SharePoint pages, in tenants with an organisation image library.
- **Who configures the image source:** at least a SharePoint Administrator, through SharePoint Online Management Shell. Up to 30 organisation asset libraries are allowed per organisation, all on the same site.
- **Clouds:** the roadmap lists Worldwide, GCC, GCC High and DoD. Microsoft's pages disagree on government clouds: the organisation assets library page says the feature is not available for Microsoft 365 US Government plans, while the SharePoint service description lists the Organization assets library among features available across all plans including GCC, GCC-High and DOD unless otherwise noted.
- **Platforms and release:** Desktop; General Availability, as the record gives them.
- **Prerequisite:** a library designated as an organisation assets library for images; the roadmap ties the behaviour to such images being available.

## Governance guidance

### Before rollout
- Run Get-SPOOrgAssetsLibrary to list which libraries are designated as organisation asset libraries and which hold images.
- Review the images in each image library with its site owners and remove outdated logos, unapproved photos and pictures of identifiable people.
- Decide whether any library should stop being an organisation asset library, and remove it with Remove-SPOOrgAssetsLibrary if so.

### At rollout
- Tell intranet authors that the first three Design ideas may use organisation images and who to contact about them.
- Test Design ideas on a test page to see whether your organisation images appear in the first three ideas.

### After rollout
- Ask the brand or communications owner to sample new pages for organisation images used out of context.
- Keep the image libraries current, and allow a couple of hours to a day for a newly designated library to take effect.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide or site switch for Design ideas or its organisation image suggestions</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin centre setting, Set-SPOTenant parameter or Graph SharePoint setting for Design ideas at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which document libraries are organisation asset image libraries, the image source the roadmap names</strong><br><small>Tenant</small><br><small class="controls__note">At least SharePoint Administrator. Up to 30 libraries, all on the same site. Governs the image source, not Design ideas itself.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOOrgAssetsLibrary -LibraryUrl &lt;URL&gt; -OrgAssetType ImageDocumentLibrary</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spoorgassetslibrary" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removing a library from the organisation asset libraries</strong><br><small>Tenant</small><br><small class="controls__note">At least SharePoint Administrator. Listed on the organisation assets library page under related commands.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-SPOOrgAssetsLibrary -LibraryUrl &lt;String&gt;</code> <a href="https://learn.microsoft.com/sharepoint/organization-assets-library" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no SharePoint admin centre setting, Set-SPOTenant parameter or Microsoft Graph SharePoint setting for Design ideas at the time of writing (December 2026), so the documented controls are over the image source, not the suggestions. Designating and removing organisation asset libraries is documented in PowerShell, and needs at least the SharePoint Administrator role. If no -OrgAssetType is given, Add-SPOOrgAssetsLibrary designates the library as an image library by default. Changes may take from a couple of hours to a day to be reflected. Who can add images is set by the site's members and owners, not by these cmdlets.

## Open questions

- Is there, or will there be, a tenant or site setting that stops Design ideas using organisation asset images while leaving the libraries in place? Watch Message center and the organisation assets library page.
- Does Design ideas use every organisation image library, or only some, when a tenant has several?
- When an author applies an idea with an organisation image, is the image copied into the page's site or referenced from the library?
- Does the feature work in GCC, GCC High and DoD tenants, given that the organisation assets library page says the libraries are not available for Microsoft 365 US Government plans?

<!-- rationale
risk: Low. Suggestions draw on organisation asset libraries that a SharePoint Administrator designates, and an author chooses whether to use an idea. Library and file permissions can be customised, so confirm how placed images behave before relying on them.
cost: Low. The SharePoint service description lists Pages and the Organization assets library among features in all plans that include SharePoint; the only cost shown is admin time to review the image libraries.
impact: Low. Only page authors who use Design ideas in a tenant with an organisation image library notice, and only the first three ideas change.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout / command: Get-SPOOrgAssetsLibrary lists designated libraries and their asset types, allowing image libraries to be identified. | Found: Once this cmdlet is run, it will display the name and URL of the site where assets are originally stored, as well as the display name, server relative library URL, list ID, OrgAssetType and thumbnail URL for any associated libraries. | Fix: Cite https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/get-spoorgassetslibrary beside the Get-SPOOrgAssetsLibrary instruction if that instruction is retained; this reference explicitly documents the OrgAssetType output. | Source: https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/get-spoorgassetslibrary
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The library-inventory checklist instruction has no corresponding controls-table row. | Found: Run Get-SPOOrgAssetsLibrary to list which libraries are designated as organisation asset libraries and which hold images. The controls table contains only the Design ideas switch, library designation and library removal. | Fix: Remove the checklist bullet 'Run Get-SPOOrgAssetsLibrary to list which libraries are designated as organisation asset libraries and which hold images.' It has no corresponding controls-table row; do not add a row.
- [unsupported, minor] rationale: risk / behaviour: An author chooses whether to use a Design ideas suggestion. | Found: Searched: SharePoint "Design ideas" "apply"; SharePoint "Design ideas" "images" "stock". Read roadmap record and organization-assets-library; neither states how an idea is applied. The optional Support search could not be opened because web fetching required approval. | Fix: Replace 'and an author chooses whether to use an idea' in the risk rationale with 'and the roadmap describes image suggestions rather than saying images are applied automatically'.
-->
