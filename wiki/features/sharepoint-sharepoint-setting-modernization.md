---
title: "SharePoint: classic site settings pages get the modern look and a two-level Site Settings menu"
slug: "sharepoint-sharepoint-setting-modernization"
roadmapId: 581730
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft plans to restyle classic SharePoint site settings pages and group Site Settings into a two-level menu, targeted for March CY2027. Settings and data stay the same; update guides and tell site owners."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The pages are part of SharePoint. The SharePoint service description says users need a licence that includes SharePoint to access it. Nothing specific to this redesign is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","user-experience","adoption"]
sources:
  - title: "Microsoft 365 Roadmap 581730"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581730"
    kind: "roadmap"
  - title: "Upcoming changes to classic publishing sites, classic pages, and custom scripting in SharePoint Online"
    url: "https://learn.microsoft.com/sharepoint/classic-user-created-page-deprecation"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Set-SPOWebClassicPageModernViewRendering"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spowebclassicpagemodernviewrendering"
    kind: "learn"
  - title: "CustomAction Element"
    url: "https://learn.microsoft.com/sharepoint/dev/schema/customaction-element"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether a tenant or site keeps the current Site Settings layout"
    scope: "tenant"
    ui: null
    api: null
    note: "No opt-out or delay setting for this redesign is documented at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-25"
roadmapModified: "2026-12-08T00:19:29"
changes:
  - date: "2026-12-08"
    note: "New briefing on the planned modern restyle of classic SharePoint site settings pages, targeted for March CY2027."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 32 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 33 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-25"
    note: "Corrected the classic-page date in Governance guidance (its rollout begins March 1, 2027; read-only timing varies by tenant), narrowed the Data exposure bullet and reworded the rollout line in Scope."
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 35 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 37
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4a65a73535a1e45d0eae75ab553b648f"
---

## What's changing

Microsoft plans to update the classic SharePoint site settings pages so that they match the modern SharePoint visual style. Microsoft Learn does not describe this change yet at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

According to the roadmap item, the **Site Settings** page will use a two-level menu instead of a list of links, so that settings can be found by category. The roadmap item states that the settings and the data behind them won't change. Microsoft has not stated whether the new layout arrives for every site automatically or whether administrators or site owners can choose when it applies.

The item is **In development**, with a target of **March CY2027** for General Availability. The roadmap lists the Worldwide (Standard Multi-Tenant) cloud and the Web platform.

## Why it matters

This is a change to how people find settings, not to what the settings do. The practical effect for a service owner is on documentation and support: internal guides, screenshots and helpdesk scripts that tell site owners to find a link in the Site Settings list will describe a page that no longer looks that way. Expect a short rise in "where has this setting gone?" questions in the weeks after the new layout appears, and plan to refresh the guides before the March CY2027 target.

The target month coincides with a separate SharePoint change. Microsoft's page on classic publishing sites, classic pages and custom scripting says that change begins on March 1, 2027, and lists wiki, Web Part, blog, publishing and custom ASPX pages as the page types in scope; Site Settings is not among them. The two are different changes, and communications to site owners should keep them apart so that nobody reads the new settings layout as the start of the read-only change.

## Risk assessment

**Data exposure**
- No change to settings or their underlying data is described in the roadmap.

**Security & identity**
- No change described: the roadmap item says nothing about who can open Site Settings or what they can change. Confirm after rollout that permission-related links are still where site owners expect them, so that access reviews are not delayed by people hunting for them.

**Autonomy & actions**
- No change: the item describes a layout change and no automated actions.

**Change & support**
- Guides, screenshots and training that describe the Site Settings list of links will go out of date when the two-level menu appears. No admin control to keep the current layout is documented (see Governance controls).
- Microsoft has not said whether custom links that organisations add to classic settings pages appear in the new menu; test this on sites that rely on them.

## Cost and licensing

- **Licence.** The site settings pages are part of SharePoint. The [SharePoint service description](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description) says that to access SharePoint, users need to be assigned a licence that includes SharePoint. The roadmap item names no separate licence for this redesign.
- **Meter.** The roadmap item describes no metered use.
- **Indirect costs.** Admin and adoption time to update internal documentation, screenshots and helpdesk scripts, and to brief site owners.

## Scope

- **Who notices:** people who open the classic site settings pages, in particular the Site Settings page, to manage a site.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Web.
- **Release phase and target:** General Availability, targeted for March CY2027; status In development.
- **Rollout mechanics and prerequisites:** Feature-specific rollout sequencing and prerequisites are not yet published.

## Governance guidance

### Before rollout
- List the internal guides, screenshots and helpdesk scripts that send site owners to links on the Site Settings page, so they can be updated when the new menu appears.
- Identify sites where your organisation has added custom links or actions to the classic settings pages, and plan to check them after the change.
- Brief site owners that the layout of Site Settings will change while the settings stay the same, and that this is separate from the classic-page changes whose rollout begins on March 1, 2027.

### At rollout
- Watch Message center for a post about this roadmap item, which may give the rollout window and say whether there is any way to delay it.
- Open Site Settings on a few representative sites in your tenant and record where frequently used settings now sit in the two-level menu.

### After rollout
- Replace screenshots and step-by-step instructions in internal guides with the new menu categories.
- Check the sites with custom settings links found before rollout and confirm whether those links still appear.
- Review helpdesk tickets about missing settings for the first few weeks and add the common answers to your guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a tenant or site keeps the current Site Settings layout</strong><br><small>Tenant</small><br><small class="controls__note">No opt-out or delay setting for this redesign is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or site setting that keeps the current Site Settings layout at the time of writing (December 2026). The SharePoint Online PowerShell module has a per-web cmdlet, Set-SPOWebClassicPageModernViewRendering, whose reference says it controls whether classic pages on a web render with the modern view; that reference does not mention site settings pages, so do not rely on it for this change until Microsoft says it applies.

## Open questions

- Will the new Site Settings layout reach every site automatically, and will there be a tenant or site setting to delay it? Watch Message center for a post about roadmap item 581730.
- Does the per-web Set-SPOWebClassicPageModernViewRendering setting, which controls whether classic pages on a web render with the modern view, have any effect on the site settings pages?
- Do custom links or actions that organisations have added to classic settings pages appear in the two-level menu?
- Which classic settings pages besides Site Settings are covered, and will Microsoft publish a map from the old links to the new categories on Microsoft Learn?

<!-- rationale
risk: Low. The roadmap item states that the settings and the data behind them won't change; this is a visual and navigation redesign.
cost: Low. The only cost the sources show is time to update runbooks, screenshots and training that describe the current Site Settings list of links. No separate licence or charge is named on the roadmap item.
impact: Medium. People who open Site Settings to manage sites will find settings in a two-level menu by category instead of a list of links; other users are not affected by the description given.
-->
