---
title: "SharePoint: Design ideas suggests images from organisation asset libraries"
slug: "sharepoint-design-ideas-suggests-images-from-org-assets"
roadmapId: 484053
topic: "modern-work"
products: ["SharePoint"]
summary: "Design ideas on SharePoint pages will put images from your organisation assets library into the first three suggestions. No admin switch is documented; check what your image libraries hold and tell page authors."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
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
  notes: "The SharePoint service description lists Pages and the Organization assets library among the features available across all plans that include SharePoint and all SharePoint standalone plans. Nothing specific to Design ideas is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","sharepoint-pages","design-ideas","brand-center","organisation-assets-library","gcc","gcc-high","dod"]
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
  - title: "SharePoint brand center"
    url: "https://learn.microsoft.com/sharepoint/brand-center-overview"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
videos: []
related: ["sharepoint-design-ideas-for-blank-flexible-sections","brand-kits"]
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
updated: "2026-12-10"
roadmapModified: "2025-03-06T22:45:53"
changes:
  - date: "2026-12-10"
    note: "New briefing: Design ideas will suggest organisation asset images first; covers the PowerShell controls over the image libraries and the passed March CY2025 target."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 47 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 41
  unconfirmed: 4
  contradicted: 2
  attempts: 1
  hash: "0dc4d5b4e0e5a12ee9731f2ea76a871d"
---

## What's changing

Design ideas, the panel that suggests layouts and images to SharePoint page authors, will draw on your organisation's own images. The roadmap item states that when organisation asset images are available during image suggestion, the first three ideas will show images from organisation assets and the rest will use stock images.

Microsoft Learn does not describe this feature or Design ideas itself at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The images come from what Microsoft calls an organization assets library: document libraries that a SharePoint Administrator designates with PowerShell as a central source of images such as photos and logos. The [organisation assets library page](https://learn.microsoft.com/sharepoint/organization-assets-library) already documents that authors can browse these libraries under "Your organization" in the file picker when they add a web part to a modern page. The SharePoint brand center also uses these libraries to store its assets in the background.

The roadmap item is **In development** with a target of **March CY2025**, which has passed without the status changing. It lists Desktop, General Availability and Targeted Release, and the Worldwide, GCC, GCC High and DoD clouds.

## Why it matters

Whatever sits in an organisation image library will now be offered to page authors without them going looking for it. If those libraries hold old logos, unapproved photos or pictures of identifiable staff, Design ideas will put them in front of every author who asks for suggestions, and some will end up on intranet pages. Tenants that use the libraries for curated brand imagery get pages closer to brand with no extra work.

The roadmap does not describe an admin switch, and Microsoft documents none for Design ideas. The roadmap ties the behaviour to organisation images being available, and describes no change for tenants without them. Where a library exists, expect the change to reach authors without an administrator acting, so the useful work is checking what the libraries contain before then.

## Risk assessment

**Data exposure**
- The images come from libraries an administrator has already opened to the organisation: Microsoft's setup steps require adding "Everyone except external users" as visitors. The change surfaces them in a new place.
- Images placed on a page are seen by whoever can read the page, which may include guests on sites shared externally. Confirm how Design ideas places an organisation image on a page before relying on library permissions to limit who sees it.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or connection.

**Autonomy & actions**
- The roadmap describes suggestions in a panel; it does not say an image is applied without the author choosing an idea.

**Change & support**
- Out-of-date or unapproved pictures in an image library will surface in the first three ideas.
- Expect questions from intranet authors about where the suggested images come from and who maintains them.

## Cost and licensing

The [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description) lists Pages and the Organization assets library among the major features available across all plans that include SharePoint, and all SharePoint standalone plans, unless otherwise noted. Microsoft publishes nothing specific to Design ideas or this change, and no meter is documented for it.

The cost that is visible is admin and content-owner time: reviewing what each organisation image library holds and briefing page authors. Adding an organisation assets library enables a content delivery network (CDN) for the organisation, according to the [organisation assets library page](https://learn.microsoft.com/sharepoint/organization-assets-library); that applies to the library, not to this change.

## Scope

- **Who sees it:** page authors using Design ideas on SharePoint pages, in tenants with an organisation image library.
- **Who configures the image source:** at least a SharePoint Administrator, through SharePoint Online Management Shell. Up to 30 organisation asset libraries are allowed per organisation, all on the same site.
- **Clouds:** the roadmap lists Worldwide, GCC, GCC High and DoD. Microsoft's sources disagree on government clouds: the organisation assets library page says the feature is not available for Microsoft 365 US Government plans, while the SharePoint service description lists the Organization assets library among features available across all plans including GCC, GCC-High and DoD unless otherwise noted.
- **Platforms and rollout:** Desktop; General Availability and Targeted Release, as the record gives them.
- **Prerequisite:** an organisation assets library designated as an image library; the roadmap ties the behaviour to such images being available.

## Governance guidance

### Before rollout
- List the organisation asset libraries with Get-SPOOrgAssetsLibrary and note which are image libraries.
- Review the images in each image library with its site owners and remove outdated logos, unapproved photos and pictures of identifiable people.
- Confirm who can upload to the organisation assets site: Microsoft's steps give upload rights to the site's members or owners.
- Decide whether any library should stop being an organisation asset library, and remove it with Remove-SPOOrgAssetsLibrary if so.

### At rollout
- Tell intranet authors that the first three Design ideas may use organisation images and who to contact about them.
- Check Message center for a post about this item, since the March CY2025 target has passed with the status still In development.

### After rollout
- Ask the brand or communications owner to sample new pages for organisation images used out of context.
- Keep the image libraries current, because whatever is added becomes a candidate suggestion.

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

Microsoft Learn documents no admin centre setting, Set-SPOTenant parameter or Microsoft Graph SharePoint setting for Design ideas at the time of writing (December 2026), so the controls available are over the image source, not the suggestions. Designating and removing organisation asset libraries is documented in PowerShell only, and needs at least the SharePoint Administrator role. Get-SPOOrgAssetsLibrary lists the libraries. A newly designated library can take from a couple of hours to a day to be reflected. Who can add images is set by the permissions on the organisation assets site, not by these cmdlets. The SharePoint brand center uses the same libraries in the background.

## Open questions

- Is there, or will there be, a tenant or site setting that stops Design ideas using organisation asset images while leaving the libraries in place? Watch Message center and the organisation assets library page.
- Does Design ideas use every organisation image library, or only some, when a tenant has several?
- When an author applies an idea with an organisation image, is the image copied into the page's site or referenced from the library?
- Will the feature reach GCC, GCC High and DoD tenants, given that the organisation assets library page says the libraries are not available for Microsoft 365 US Government plans?
- When will the roadmap status move on from In development, now that the March CY2025 target has passed?

<!-- rationale
risk: Low. The suggestions draw on organisation asset libraries that an administrator designated and that Microsoft requires to be readable by everyone except external users, so no new data is reached.
cost: Low. The SharePoint service description lists Pages and the Organization assets library among features in all plans that include SharePoint; the only cost shown is admin time to review the image libraries.
impact: Low. Only page authors who use Design ideas in a tenant with an organisation image library notice, and only the first three ideas change.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing; Risk assessment: Autonomy & actions / behaviour: Design ideas is a panel that suggests layouts and images to SharePoint page authors. | Found: Searched: SharePoint "Design ideas" panel layouts images page author; "Design ideas" "SharePoint". Read the roadmap and cited assets and brand center pages; Learn results describe other authoring tools, not this panel. | Fix: Replace the opening sentence with 'The roadmap item states that SharePoint Design ideas can pull images from organisation assets.' In Autonomy & actions, replace 'The roadmap describes suggestions in a panel' with 'The roadmap describes image suggestions'.
- [unsupported, major] Why it matters; Risk assessment: Change & support; Governance guidance: After rollout / behaviour: Whatever is stored or added in an organisation image library, including any old or unapproved picture, becomes a candidate and will be offered in the first three ideas. | Found: Searched: "Design ideas" "SharePoint" "image" permissions all libraries; SharePoint "Design ideas" organization assets images. Read roadmap and cited assets/brand center pages; sources name org assets as a source but do not establish every stored image's eligibility or selection. | Fix: Replace 'Whatever sits in an organisation image library will now be offered to page authors without them going looking for it' with 'The roadmap says the first three ideas will use organisation asset images when available.' Replace the old-image assertions with 'Review old or unapproved images before they might appear in suggestions.' Replace 'because whatever is added becomes a candidate suggestion' with 'to keep the potential image source curated'.
- [unsupported, major] Why it matters / behaviour: Design ideas will put old logos, unapproved photos or staff pictures in front of every author who asks for suggestions. | Found: Searched: "Design ideas" "SharePoint" "image" permissions all libraries; SharePoint "Design ideas" panel layouts images page author. Roadmap says 'If available'; the assets page permits customised library/file permissions. No source guarantees these pictures to every author. | Fix: Replace that sentence with 'If libraries hold old logos, unapproved photos or pictures of identifiable staff, review them before they might appear in suggestions or be used on intranet pages.'
- [unsupported, blocker] Risk assessment: Data exposure / applicability: Images placed on a SharePoint page are seen by whoever can read the page. | Found: Searched: SharePoint page images permissions external guests image web part; SharePoint external sharing guests view site pages images permissions. Read assets page and external-sharing excerpts; none establishes that page read access alone grants access to referenced organisation images. | Fix: Replace 'Images placed on a page are seen by whoever can read the page, which may include guests on sites shared externally' with 'Confirm whether an organisation image placed through Design ideas is visible to all page readers, including guests on externally shared sites.' Keep the following sentence about confirming placement before relying on library permissions.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / availability: Guests can access content on externally shared SharePoint sites according to their permissions. | Found: They can see other types of content on sites, depending on the permissions you give them. | Fix: Cite https://learn.microsoft.com/sharepoint/external-sharing-overview#what-happens-when-users-share-content for the general statement about guest site access; do not use it to assert access to organisation images. | Source: https://learn.microsoft.com/sharepoint/external-sharing-overview#what-happens-when-users-share-content
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist asks administrators to inventory libraries with Get-SPOOrgAssetsLibrary, but no table row represents that inventory check. | Found: List the organisation asset libraries with Get-SPOOrgAssetsLibrary and note which are image libraries. The table rows cover a Design ideas switch, library designation and library removal. | Fix: Remove the inventory instruction from the Before rollout checklist; retain the already documented Get-SPOOrgAssetsLibrary explanation in Governance controls. Do not add a table row.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist asks administrators to confirm upload permissions, but no controls table row covers that permission check. | Found: Confirm who can upload to the organisation assets site: Microsoft's steps give upload rights to the site's members or owners. The table covers a Design ideas switch, library designation and library removal, not permissions. | Fix: Remove the upload-permission instruction from the Before rollout checklist; retain the factual explanation of upload permissions in Governance controls. Do not add a table row.
-->
