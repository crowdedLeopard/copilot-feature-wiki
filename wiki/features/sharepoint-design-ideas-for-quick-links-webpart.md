---
title: "SharePoint: Design ideas suggestions for the Quick links web part"
slug: "sharepoint-design-ideas-for-quick-links-webpart"
roadmapId: 482411
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft plans to extend Design ideas in SharePoint page editing to single Quick links web parts, suggesting icons, images and card sizes. Page authors are affected; no admin switch is documented, so the main task is telling authors."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. The Microsoft Support page on Section Design Ideas names no licence. A related support page says AI authoring on SharePoint pages needs Knowledge Agent turned on for the site, but does not say whether that covers this feature."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["sharepoint","sharepoint-pages","design-ideas"]
sources:
  - title: "SharePoint: Design ideas for quick links webpart"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=482411"
    kind: "roadmap"
  - title: "Section Design Ideas"
    url: "https://support.microsoft.com/en-us/sharepoint/sites-pages/section-design-ideas"
    kind: "docs"
  - title: "Refine your SharePoint pages with AI"
    url: "https://support.microsoft.com/en-us/sharepoint/copilot-in-sharepoint/refine-your-sharepoint-pages-with-ai"
    kind: "docs"
videos: []
related: []
controls:
  - governs: "Tenant or site switch for Design ideas suggestions on Quick links web parts"
    scope: "tenant"
    ui: null
    api: null
    note: "The support page describes Design ideas as opened by page authors from the page toolbox; Microsoft Learn documents no admin switch (December 2026)."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-03-10T23:30:35"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned Design ideas suggestions for single Quick links web parts; Microsoft's support page still excludes Quick links sections."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 40 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 42 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 42 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 39
  unconfirmed: 3
  contradicted: 0
  attempts: 0
  hash: "b0d8469622275e5a90be83bb3f415c54"
---

## What's changing

Microsoft plans to make Design ideas, the suggestions panel in SharePoint page editing, offer formatting suggestions for the Quick links web part. The roadmap item states that this includes suggesting icons and images for a given link, and showing how the web part would look with different card sizes, for sections that contain a single Quick links web part.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Design ideas already exists for other sections: Microsoft's support page describes it as a Pages capability that shows image and formatting suggestions for the section an author is editing, opened from the shimmer icon in the page toolbox, with a selected idea applied to the section straight away and undone with Ctrl+Z or the undo button.

The two sources disagree at the time of writing (December 2026). The support page says that if a section contains any other web part, Quick links included, Design ideas cannot suggest anything "at this time". The roadmap item says Design ideas now provides suggestions for Quick links.

The roadmap record lists the item as In development, with a target of April CY2025, for General Availability on the web in Worldwide (Standard Multi-Tenant). The target has passed and the record has not been modified since March 2025, so treat the date as unreliable.

## Why it matters

This is an authoring aid, not a data or identity change. Its practical effect is on how intranet pages look: authors who accept suggested icons, images and card sizes can drift from an agreed page style, and suggested images may come from a source your intranet team has not reviewed. Microsoft has not stated whether the feature is on for all page authors on arrival, and no source says existing pages change.

For the Design ideas that exist today, Microsoft says image suggestions are found by summarising the section's text into keywords and searching Microsoft's stock image service. Whether quick link suggestions work the same way, and so whether link titles are summarised into keywords, is not stated. Plan for a short note to intranet authors rather than configuration.

## Risk assessment

**Data exposure**
- For existing section Design ideas, Microsoft says section text is summarised into keywords to search its stock image service; whether quick link titles or URLs are processed this way is not stated. No admin control over this processing is documented.

**Security & identity**
- No change described: the roadmap item describes formatting suggestions only, with no new permissions or sign-in.

**Autonomy & actions**
- For section Design ideas, the support page says a selected idea is applied to the section straight away and can be undone; no source describes suggestions being applied without an author selecting one.

**Change & support**
- Authors may expect the feature before it works: the support page still lists Quick links as a web part that blocks Design ideas, so expect questions from authors who read the roadmap item.
- While one author has Design ideas open for a section, other editors cannot edit or generate ideas for that section, per the support page; co-authors on busy pages may report this as a lock.

## Cost and licensing

The licence that covers Design ideas for quick links is not yet published. The Microsoft Support page on Section Design Ideas describes the feature without naming any licence. A separate support page, "Refine your SharePoint pages with AI", lists Design ideas among the AI page-authoring tools and says AI authoring needs Knowledge Agent turned on for the site; Microsoft has not said whether Design ideas for quick links falls under that requirement.

No meter is documented for this feature at the time of writing. The indirect cost is the time to brief page authors and intranet owners.

## Scope

- **Who**: SharePoint page authors editing a section that contains a single Quick links web part, per the roadmap item.
- **Clouds**: the roadmap record lists Worldwide (Standard Multi-Tenant) only. For existing section Design ideas, Microsoft describes image suggestions for non-government tenants.
- **Platforms**: Web.
- **Roles**: no admin role is documented for this feature.
- **Release phase**: General Availability, In development, target April CY2025 per the record.

## Governance guidance

### Before rollout
- Tell intranet page authors that Design ideas suggestions for single Quick links web parts are planned but, per Microsoft's support page, not yet offered for Quick links sections.
- Decide with the intranet owner whether suggested icons, images and card sizes fit your page style guide for home and hub sites.
- Watch the roadmap item and the Section Design Ideas support page for a change in status or wording.

### At rollout
- Test Design ideas on a Quick links section in a non-production site and note where suggested images come from.
- Confirm whether the feature appears for every page author or only where Copilot in SharePoint is available.

### After rollout
- Review Quick links web parts on high-traffic pages after authors start applying suggestions, and correct images that do not meet your style or licensing rules.
- Update author guidance if Microsoft documents an admin setting for Design ideas.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or site switch for Design ideas suggestions on Quick links web parts</strong><br><small>Tenant</small><br><small class="controls__note">The support page describes Design ideas as opened by page authors from the page toolbox; Microsoft Learn documents no admin switch (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Section Design Ideas support page describes the feature from the page author's side, opened from the page toolbox. Microsoft Learn documents no tenant or site setting and no SharePoint Online PowerShell parameter for Design ideas at the time of writing (December 2026). The support page describes applying a suggestion as the author's choice.

## Open questions

- Has Design ideas for Quick links shipped, given that the Section Design Ideas support page still says sections with Quick links get no suggestions? Watch that page and the roadmap item.
- Where do suggested icons and images for a quick link come from: Microsoft's stock image service as for sections, or another source?
- Does the feature need Copilot in SharePoint or a Microsoft 365 Copilot licence, as AI authoring on pages does, or is it available to every page author?
- Will Microsoft provide a tenant or site setting to turn Design ideas off? Watch Message center and the Set-SPOTenant reference.
- Will image suggestions for quick links be offered in government tenants, where the support page describes section image suggestions only for non-government tenants?

<!-- rationale
risk: Low. The suggestions are formatting changes that a page author chooses to apply while editing a page, and no admin setting changes with it.
cost: Low. The only cost the sources show is time to brief page authors; the licence that covers Design ideas for quick links is not yet published.
impact: Medium. Page authors editing a section with a single Quick links web part notice it; Microsoft describes Design ideas as something authors open from the page toolbox.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: The Quick links extension is not a data change. | Found: Searched: SharePoint "Quick links" "Design ideas" default permissions data processing. Read the roadmap, both cited support pages and Copilot setup. They describe formatting outcomes or neighbouring capabilities, not the extension's data-processing behaviour. | Fix: Replace 'This is an authoring aid, not a data or identity change.' with 'The roadmap describes an authoring aid; it does not describe the extension's data processing or identity requirements.'
- [unsupported, major] Why it matters / behaviour: The Quick links extension is not an identity change. | Found: Searched: SharePoint "Quick links" "Design ideas" default permissions data processing. Read the roadmap, both cited support pages and Copilot setup; none explicitly establishes unchanged identity behaviour for this extension. | Fix: Replace 'This is an authoring aid, not a data or identity change.' with 'The roadmap describes an authoring aid; it does not describe the extension's data processing or identity requirements.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: The licensing model is unknown because Microsoft has not published a licence specific to Design ideas for Quick links. | Found: To access SharePoint, users in your organization need to be assigned a license that includes SharePoint. | Fix: Set licensing.model to included. Replace the opening licensing statement and corresponding notes and cost-rationale licensing clause with 'Users need a licence that includes SharePoint. Microsoft has not published a requirement specific to Design ideas for Quick links.' Cite https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description. Retain the narrower question about additional Copilot prerequisites. | Source: https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description
- [supported, minor] front matter: licensing.notes; Cost and licensing / applicability: Refine your SharePoint pages with AI says AI authoring needs Knowledge Agent turned on for the site. | Found: To access AI authoring, you need Knowledge Agent turned on for your site. | Fix: Remove the Knowledge Agent prerequisite sentence from licensing.notes and Cost and licensing. The linked https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started says everyday capabilities require an active Microsoft 365 Copilot licence with 'no opt-in step' and that existing preview settings are honored only until November 1, 2026. Neither page resolves prerequisites specifically for the Quick links extension; retain that narrower question. | Source: https://support.microsoft.com/en-us/sharepoint/copilot-in-sharepoint/refine-your-sharepoint-pages-with-ai
- [supported, minor] Open questions: Copilot prerequisite / licensing: AI page authoring within Copilot in SharePoint requires a Microsoft 365 Copilot licence. | Found: Users must have an active Microsoft 365 Copilot license. Everyday Copilot in SharePoint capabilities are included with this license at no extra cost, and no opt-in step is required. | Fix: Replace 'Does the feature need Copilot in SharePoint or a Microsoft 365 Copilot licence, as AI authoring on pages does, or is it available to every page author?' with 'Does the feature require a Microsoft 365 Copilot licence or another Copilot in SharePoint prerequisite, or is it available to every page author?' This removes the uncited comparison while retaining the unresolved feature-specific question. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [unsupported, minor] rationale: risk / default: No administrator setting changes when the Quick links extension arrives. | Found: Searched: "SharePoint" "Quick links" "Design ideas" "automatically". Read the roadmap, both support pages and Copilot setup; none states that administrator settings remain unchanged on arrival. | Fix: Remove 'and no admin setting changes with it' from the risk rationale. The absence of a documented feature switch does not establish what happens to administrator settings on arrival.
-->
