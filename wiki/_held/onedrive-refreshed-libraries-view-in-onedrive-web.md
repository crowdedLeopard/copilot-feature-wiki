---
title: "OneDrive on the web: Libraries view replaces More places"
slug: "onedrive-refreshed-libraries-view-in-onedrive-web"
roadmapId: 566315
topic: "modern-work"
products: ["OneDrive"]
summary: "OneDrive on the web replaces More places with a Libraries view listing recent, Teams and favourite SharePoint libraries, with filter, sort and view options. No admin setting is documented; tell users and update help desk guidance."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with OneDrive: the OneDrive service description lists web features as available in stand-alone, small business, enterprise, education, government and nonprofit plans. No separate price or meter for the Libraries view is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["onedrive","sharepoint","user-experience","views"]
sources:
  - title: "Microsoft 365 Roadmap 566315"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566315"
    kind: "roadmap"
  - title: "OneDrive Just Got a Major Upgrade: New Copilot Capabilities, Simpler Sharing, and Smarter Photos"
    url: "https://techcommunity.microsoft.com/blog/onedriveblog/onedrive-just-got-a-major-upgrade-new-copilot-capabilities-simpler-sharing-and-s/4565995"
    kind: "blog"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Overview of OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/onedrive-overview"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["onedrive-refreshed-file-browsing-and-filtering-experience-in-onedrive-web","onedrive-updated-placement-of-the-create-or-upload-button-for-web","sharepoint-lists-refreshed-user-experience"]
controls:
  - governs: "Whether users get the Libraries view or keep More places in OneDrive on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no setting for this view at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-09-11T22:10:10"
changes:
  - date: "2026-11-28"
    note: "New briefing: OneDrive on the web replaces More places with a Libraries view; no admin setting is documented."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 40 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 37
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "f8ae5fee03fffc61aa676226372fb3e4"
---

## What's changing

OneDrive on the web is replacing its **More places** experience with a refreshed **Libraries** view. According to the roadmap item, users see more of their recently accessed libraries, can go to the default document libraries for their Teams and their favourite SharePoint sites, and get new filtering, sorting and view options.

Microsoft Learn does not describe this view yet. Microsoft's OneDrive blog of 20 October 2026 describes it as a way to get to the SharePoint libraries people use most from OneDrive: users open **Libraries** from the left pane, browse recent, Teams and favourite libraries, use a filter control to find a library, and can open **My sites** to see every site they are a member or owner of, including ones they have not visited recently.

The roadmap item describes the Libraries view as a replacement for More places rather than an option, and Microsoft documents no setting to keep the old experience. The item's status is Launched, with a target of July CY2026, for General Availability and Targeted Release, on the web.

## Why it matters

This is a user-facing change with almost nothing for an administrator to configure. Its cost is in support: help desk scripts, training material and intranet guides that tell people to use More places in OneDrive on the web now describe something users no longer see, and users who relied on it will look for it.

The My sites list also makes membership more visible. A user who was added to a site long ago and never visited it will now see that site listed. That does not change what they can open, but it may prompt questions to site owners and the help desk about why a site appears, which is a reasonable moment to tidy site membership.

## Risk assessment

**Data exposure**
- The view lists libraries the user has visited, Teams libraries, favourite sites and, under My sites, every site the user is a member or owner of. No source says it changes which libraries a user can open; it makes existing membership easier to discover. Microsoft documents no setting for the view itself.

**Security & identity**
- No change described: Microsoft describes no new sign-in, permission or identity for this view.

**Autonomy & actions**
- No change: the view is navigation, filtering and sorting, and takes no action on content by itself.

**Change & support**
- Users who look for More places will find Libraries in the left pane instead. Guidance that names More places goes out of date, and Microsoft documents no tenant setting to delay or reverse the change.

## Cost and licensing

- **Licence:** the Libraries view is part of OneDrive on the web. The [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) states that OneDrive is included in Microsoft 365 and Office 365 plans and in SharePoint plans, and can be bought as a stand-alone plan, and its feature table lists web features as available in every plan category it covers.
- **Meter:** Microsoft publishes no separate price or meter for the Libraries view.
- **Indirect costs:** rewriting user guidance and help desk scripts that refer to More places.

## Scope

- **Users:** people who use OneDrive for work or school in a web browser.
- **Roles:** Microsoft documents no admin role or setting for the view.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only. It does not list GCC, GCC High or DoD.
- **Platforms:** Web.
- **Release phase:** the roadmap item lists General Availability and Targeted Release; its status is Launched, with a July CY2026 target.

## Governance guidance

### Before rollout
- Find help desk scripts, training material and intranet pages that tell users to open More places in OneDrive on the web, and rewrite them to point to Libraries in the left pane.
- Brief the help desk that My sites lists every site a user is a member or owner of, including sites they have not visited, so a long-forgotten site appearing there is expected.

### At rollout
- Tell OneDrive web users that Libraries replaces More places, and show them the filter control for finding a library by name.
- Give site owners a short answer for users who ask why a site appears under My sites: it lists sites where the user is a member or owner.

### After rollout
- Track help desk tickets about missing More places or unexpected sites in My sites for the first few weeks, and update the guidance from what users ask.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users get the Libraries view or keep More places in OneDrive on the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no setting for this view at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide or per-user setting for the Libraries view at the time of writing (November 2026). The OneDrive settings Microsoft lists for the SharePoint admin center cover sharing, sync, storage limit, retention, access control, compliance and notifications, none of which governs this view, and the Set-SPOTenant reference lists no parameter for it. Which sites appear under My sites follows each user's site membership and ownership, as Microsoft's blog describes it.

## Open questions

- Can an administrator keep More places, or hide the Libraries view or its My sites list, for some or all users? Watch Message center and the OneDrive admin documentation.
- Is the Libraries view planned for GCC, GCC High and DoD tenants, which the roadmap item does not list?
- Will Microsoft publish a Learn or support article describing the view's filter, sort and view options and how it chooses which recent libraries to show?

<!-- rationale
risk: Low. It is a navigation redesign: Microsoft describes it as a quicker way to reach libraries users have visited, belong to or favourited, and no source says it changes who can open a library.
cost: Low. Web features are part of every OneDrive plan in the service description, and no separate price is published; the only cost is updating user guidance and help desk scripts.
impact: High. It replaces More places, an existing part of OneDrive on the web, so anyone who browses to shared libraries from OneDrive in a browser meets the new view.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: The My sites list does not change what a user can open. | Found: Searched: "OneDrive" "Libraries view" "permissions"; OneDrive Libraries view My sites membership permissions identity automatic actions filter library name. Read OneDrive blog and overview; membership-based listing is stated, unchanged access is not. | Fix: Replace 'That does not change what they can open, but it may prompt questions to site owners and the help desk about why a site appears' with 'That may prompt questions to site owners and the help desk about why a site appears'. Keep the narrower sourced absence in Data exposure.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The view takes no action on content by itself. | Found: Searched: "OneDrive" "Libraries view" "actions"; OneDrive Libraries view My sites membership permissions identity automatic actions filter library name. Read roadmap and OneDrive blog Libraries section; no statement excluding autonomous content actions found. | Fix: Replace the Autonomy & actions bullet with 'The roadmap describes navigation, filtering, sorting and view options.'
- [unsupported, major] Governance guidance: At rollout / behaviour: The filter control finds a library by name. | Found: Searched: "OneDrive" "Libraries view" "filter"; OneDrive Libraries view My sites membership permissions identity automatic actions filter library name. Read OneDrive blog: it says the filter finds the exact library, but does not specify filtering by name. | Fix: Remove 'by name' from 'show them the filter control for finding a library by name'. The cited blog says 'Use the filter control to quickly find the exact library you need.'
-->
