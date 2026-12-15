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
  - date: "2026-12-10"
    note: "Corrected: narrowed statements about Design ideas behaviour, which images are suggested and who sees placed images to the roadmap's wording; removed two checklist items with no matching control row."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-15"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 41
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "5d34af04ee6e5e80512c71ac23952180"
---

## What's changing

The roadmap item states that SharePoint Design ideas can pull images from organisation assets. The roadmap item states that when organisation asset images are available during image suggestion, the first three ideas will show images from organisation assets and the rest will use stock images.

Microsoft Learn does not describe this feature or Design ideas itself at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The images come from what Microsoft calls an organization assets library: document libraries that a SharePoint Administrator designates with PowerShell as a central source of images such as photos and logos. The [organisation assets library page](https://learn.microsoft.com/sharepoint/organization-assets-library) already documents that authors can browse these libraries under "Your organization" in the file picker when they add a web part to a modern page. The SharePoint brand center also uses these libraries to store its assets in the background.

The roadmap item is **In development** with a target of **March CY2025**, which has passed without the status changing. It lists Desktop, General Availability and Targeted Release, and the Worldwide, GCC, GCC High and DoD clouds.

## Why it matters

The roadmap says the first three ideas will use organisation asset images when available. If libraries hold old logos, unapproved photos or pictures of identifiable staff, review them before they might appear in suggestions or be used on intranet pages. Tenants that use the libraries for curated brand imagery get pages closer to brand with no extra work.

The roadmap does not describe an admin switch, and Microsoft documents none for Design ideas. The roadmap ties the behaviour to organisation images being available, and describes no change for tenants without them. Where a library exists, expect the change to reach authors without an administrator acting, so the useful work is checking what the libraries contain before then.

## Risk assessment

**Data exposure**
- The images come from libraries an administrator has already opened to the organisation: Microsoft's setup steps require adding "Everyone except external users" as visitors. The change surfaces them in a new place.
- Confirm whether an organisation image placed through Design ideas is visible to all page readers, including guests on externally shared sites. Confirm how Design ideas places an organisation image on a page before relying on library permissions to limit who sees it.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or connection.

**Autonomy & actions**
- The roadmap describes image suggestions; it does not say an image is applied without the author choosing an idea.

**Change & support**
- Review old or unapproved images before they might appear in suggestions.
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
- Review the images in each image library with its site owners and remove outdated logos, unapproved photos and pictures of identifiable people.
- Decide whether any library should stop being an organisation asset library, and remove it with Remove-SPOOrgAssetsLibrary if so.

### At rollout
- Tell intranet authors that the first three Design ideas may use organisation images and who to contact about them.
- Check Message center for a post about this item, since the March CY2025 target has passed with the status still In development.

### After rollout
- Ask the brand or communications owner to sample new pages for organisation images used out of context.
- Keep the image libraries current to keep the potential image source curated.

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

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; rationale: risk / behaviour: Microsoft requires organization asset libraries themselves to be readable by everyone except external users, establishing that suggested images are already open to the organization. | Found: Adding "Everyone except external users" as visitors is required. If necessary, customize the permissions for the library. You can customize the permissions of up to 100 files and folders in the library. | Fix: Replace the first Data exposure bullet with: 'Microsoft requires adding "Everyone except external users" as visitors to the organization assets site, but allows customized library permissions and customized permissions for up to 100 files and folders. Do not assume every image is organization-wide readable.' Replace the risk rationale with: 'Low. Suggestions draw on administrator-designated organization asset libraries. Confirm how Design ideas handles customized library and file permissions before relying on them to limit image visibility.' | Source: https://learn.microsoft.com/sharepoint/organization-assets-library
-->
