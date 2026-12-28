---
title: "OneDrive on the web: switch, create and manage SharePoint document library views"
slug: "onedrive-document-library-views-now-available-in-onedrive"
roadmapId: 566313
topic: "modern-work"
products: ["OneDrive"]
summary: "OneDrive on the web now shows SharePoint document library views, and users can create and manage views there. Launched worldwide. No admin switch is documented; brief site owners and the service desk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's OneDrive service description says OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and as a standalone plan, and lists web features in every plan. Nothing specific to library views is published."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["onedrive","sharepoint","views","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 566313"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566313"
    kind: "roadmap"
  - title: "Permission levels in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/understanding-permission-levels"
    kind: "learn"
  - title: "SharePoint site permissions"
    url: "https://learn.microsoft.com/sharepoint/customize-sharepoint-site-permissions"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Get started with auditing solutions"
    url: "https://learn.microsoft.com/purview/audit-get-started"
    kind: "learn"
  - title: "Searching the audit log for updated SharePoint list views (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching the audit log for updated SharePoint list views (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
  - title: "Create views in a SharePoint document library"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-create-views"
    kind: "learn"
videos: []
related: ["onedrive-refreshed-file-browsing-and-filtering-experience-in-onedrive-web","onedrive-improved-finding-and-browsing-document-libraries-on-iphone-and-ipad","auditing"]
controls:
  - governs: "Whether document library views are available in OneDrive on the web, tenant-wide"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026). Who may add views is decided by SharePoint site permission levels."
  - governs: "Searching the audit log for updated SharePoint list views"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations ListViewUpdated"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Portal searches require View-Only Audit Logs or Audit Logs in Microsoft Purview; using Search-UnifiedAuditLog requires View-Only Audit Logs or Audit Logs in Exchange admin center."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-11T22:10:10"
changes:
  - date: "2026-12-08"
    note: "New briefing: library views in OneDrive on the web, with the SharePoint permissions that decide who can add views and the audit operation for view updates."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: no longer says members can change public views from OneDrive; audit roles now split between the Purview portal and Exchange admin center for the cmdlet; dropped the ListViewUpdated applicability caveat."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 42 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 42
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "47c1708386b72d532f90c764e2551a7a"
---

## What's changing

OneDrive on the web now lets people work with SharePoint document library views without leaving OneDrive. The roadmap item states that users can switch between a library's existing views and can also create and manage views to change how the library's content is organised and displayed.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. In particular, Microsoft has not said whether a view created from OneDrive is a public view (seen by everyone who uses the library) or a personal view (seen only by its creator), or whether OneDrive offers both.

The roadmap item (566313) lists the feature as **Launched**, with a target of July CY2026, for the Web platform, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud. No Message Center post was supplied with this item.

## Why it matters

Library views are shared configuration in SharePoint. A public view changes what every user of that library sees when they pick it, so if views created from OneDrive are public, moving view creation into OneDrive puts that configuration in front of people who may never have opened a library's SharePoint view menu. The likely support effect is calls of the form "the library looks different" or "my files are missing" that trace back to a view someone changed.

The feature is launched and Microsoft Learn documents no admin setting for it, so each user chooses whether to use it. SharePoint Edit includes Manage Lists, which permits adding and removing public views; confirm which view types OneDrive exposes before briefing members.

## Risk assessment

**Data exposure**
- No Microsoft page describes any change to library permissions or sharing from this feature; the roadmap describes organising and displaying content. Treat a view as a display choice over items, not as a way to grant access.

**Security & identity**
- No change described. Adding or removing public views needs **Manage Lists**; creating, changing and deleting personal views needs **Manage Personal Views**. In the default levels, Read includes neither.

**Autonomy & actions**
- The roadmap describes users switching between existing views and creating and managing views.

**Change & support**
- SharePoint Edit includes Manage Lists, which permits adding and removing public views; confirm which view types OneDrive exposes before briefing members. Microsoft's site permissions page notes that the permissions of the default Owners, Members and Visitors groups can't be modified on team sites connected to a Microsoft 365 group.
- View updates are recorded in the audit log as **Updated list view** (ListViewUpdated), which gives a way to trace a changed view.

## Cost and licensing

- **Licence.** The OneDrive service description states that OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can be bought as a standalone plan, and its feature table marks web features as available in every plan type. A licence or plan specific to library views in OneDrive is not yet published.
- **Meter.** No meter is documented for this feature at the time of writing (December 2026).
- **Indirect costs.** Briefing site owners and the service desk, and investigating changed views through the audit log.

## Scope

- **Users.** People using OneDrive on the web who open SharePoint document libraries (roadmap).
- **Who can create views.** Governed by the site's permission levels: Manage Lists for public views, Manage Personal Views for personal views. By default, Full Control, Design and Edit include both; Contribute includes Manage Personal Views only; Read includes neither.
- **Platforms.** Web, as the roadmap lists it.
- **Clouds.** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Rollout.** General Availability and Targeted Release; status Launched, target July CY2026.
- **Prerequisites.** Not yet documented beyond a OneDrive licence.

## Governance guidance

### Before rollout
- Tell site owners that the Edit permission level, which the Members group holds by default, includes adding and removing public views, and that the roadmap says views can now be created and managed from OneDrive.
- Create a view from OneDrive on the web in a test library, once as a member and once as a visitor, and record whether other users then see it in SharePoint.
- Brief the service desk that a library which "looks different" in OneDrive or SharePoint may have had a shared view changed, and to check the library's views before treating it as missing content.

### At rollout
- Confirm that the test view change appears in Microsoft Purview portal > Audit > Search under ListViewUpdated, so investigations can rely on it.
- Publish a short note for users explaining switching views in OneDrive and the difference between a view others see and one only they see, once your test shows which kind OneDrive creates.

### After rollout
- Search the audit log for ListViewUpdated on libraries that business processes depend on when a complaint about a changed library arrives.
- Watch Microsoft Learn and Message center for documentation of this feature or an admin setting for it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether document library views are available in OneDrive on the web, tenant-wide</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026). Who may add views is decided by SharePoint site permission levels.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching the audit log for updated SharePoint list views</strong><br><small>Tenant</small><br><small class="controls__note">Portal searches require View-Only Audit Logs or Audit Logs in Microsoft Purview; using Search-UnifiedAuditLog requires View-Only Audit Logs or Audit Logs in Exchange admin center.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations ListViewUpdated</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, site or user setting that turns library views in OneDrive on or off at the time of writing (December 2026). The practical control is the site's permission levels, which decide who may add public views (Manage Lists) and personal views (Manage Personal Views); see [Permission levels in SharePoint](https://learn.microsoft.com/sharepoint/understanding-permission-levels). Site owners manage these; on team sites connected to a Microsoft 365 group, the page notes that the default groups' permissions can't be modified.

Searching the audit log in the Microsoft Purview portal needs the View-Only Audit Logs or Audit Logs role there.

## Open questions

- Does a view created from OneDrive on the web become a public view of the library, a personal view, or does the user choose? Watch the OneDrive help pages and Microsoft Learn.
- Does OneDrive apply SharePoint's Manage Lists and Manage Personal Views permissions in the same way as the SharePoint library page?
- Is view creation or deletion recorded in the audit log as its own operation?
- Will Microsoft add an admin setting to turn library views in OneDrive off for a tenant? Watch Message center.

<!-- rationale
risk: Low. Views change how a library's content is organised and displayed; who may add public or personal views stays with SharePoint's existing Manage Lists and Manage Personal Views permissions.
cost: Low. OneDrive comes with Microsoft 365, Office 365 and SharePoint plans, and Microsoft publishes no separate licence or meter for this feature; the cost is communication and service desk time.
impact: Medium. OneDrive web users who open SharePoint libraries can switch, create and manage views there, according to the roadmap.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; Governance guidance: At rollout / behaviour: A public SharePoint view is visible to everyone who uses the list or library. | Found: You can create a personal view (that only you can see) or, if you have permissions to do so, you can create a public view for everyone who uses the list to see. | Fix: Add https://support.microsoft.com/en-us/office/create-change-or-delete-a-view-of-a-list-or-library-27ae65b8-bc5b-4949-b29b-4ee87144a9c9 to sources with the title 'Create, change, or delete a view of a list or library'; it supports both the public-view and personal-view audience descriptions. | Source: https://support.microsoft.com/en-us/office/create-change-or-delete-a-view-of-a-list-or-library-27ae65b8-bc5b-4949-b29b-4ee87144a9c9
- [contradicted, minor] front matter: action; Why it matters / consistency: The prepare action rating fits the optional capability described by the page. | Found: action: "prepare"; defaultState: "user-opt-in"; "each user chooses whether to use it." | Fix: Set action to 'review': this is an optional capability and no checked source states that it replaces existing behaviour. Retain the communication and test-library advice.
-->
