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
    note: "Needs the View-Only Audit Logs or Audit Logs role. Microsoft has not stated whether view changes made from OneDrive are logged under this operation."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-11T22:10:10"
changes:
  - date: "2026-12-08"
    note: "New briefing: library views in OneDrive on the web, with the SharePoint permissions that decide who can add views and the audit operation for view updates."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 37
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "3b52c5720afb49e008b19e8de383772f"
---

## What's changing

OneDrive on the web now lets people work with SharePoint document library views without leaving OneDrive. The roadmap item states that users can switch between a library's existing views and can also create and manage views to change how the library's content is organised and displayed.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. In particular, Microsoft has not said whether a view created from OneDrive is a public view (seen by everyone who uses the library) or a personal view (seen only by its creator), or whether OneDrive offers both.

The roadmap item (566313) lists the feature as **Launched**, with a target of July CY2026, for the Web platform, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud. No Message Center post was supplied with this item.

## Why it matters

Library views are shared configuration in SharePoint. A public view changes what every user of that library sees when they pick it, so moving view creation into OneDrive puts that configuration in front of people who may never have opened a library's SharePoint view menu. The likely support effect is calls of the form "the library looks different" or "my files are missing" that trace back to a view someone changed.

The feature is launched and Microsoft Learn documents no admin setting for it, so each user chooses whether to use it. Who may add public views is still decided by SharePoint permission levels: the **Manage Lists** permission covers adding or removing public views of a list, and the **Edit** level, which the Members group holds by default, includes it. Plan for site members to be able to shape shared views from OneDrive, and tell site owners.

## Risk assessment

**Data exposure**
- No Microsoft page describes any change to library permissions or sharing from this feature; the roadmap describes organising and displaying content. Treat a view as a display choice over items, not as a way to grant access.

**Security & identity**
- No change described. Adding or removing public views needs **Manage Lists**; creating, changing and deleting personal views needs **Manage Personal Views**. In the default levels, Read includes neither.

**Autonomy & actions**
- No change: the feature acts only when a user edits a view.

**Change & support**
- A member with the Edit level can alter a library's public views from OneDrive, which other users then see. Microsoft's site permissions page notes that the permissions of the default Owners, Members and Visitors groups can't be modified on team sites connected to a Microsoft 365 group.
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
<tr><td data-label="Control"><strong>Searching the audit log for updated SharePoint list views</strong><br><small>Tenant</small><br><small class="controls__note">Needs the View-Only Audit Logs or Audit Logs role. Microsoft has not stated whether view changes made from OneDrive are logged under this operation.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations ListViewUpdated</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, site or user setting that turns library views in OneDrive on or off at the time of writing (December 2026). The practical control is the site's permission levels, which decide who may add public views (Manage Lists) and personal views (Manage Personal Views); see [Permission levels in SharePoint](https://learn.microsoft.com/sharepoint/understanding-permission-levels). Site owners manage these; on team sites connected to a Microsoft 365 group, the page notes that the default groups' permissions can't be modified.

Searching the audit log needs the View-Only Audit Logs or Audit Logs role in the Microsoft Purview portal.

## Open questions

- Does a view created from OneDrive on the web become a public view of the library, a personal view, or does the user choose? Watch the OneDrive help pages and Microsoft Learn.
- Does OneDrive apply SharePoint's Manage Lists and Manage Personal Views permissions in the same way as the SharePoint library page?
- Are view changes made from OneDrive recorded under ListViewUpdated in the audit log, and is view creation or deletion recorded as its own operation?
- Will Microsoft add an admin setting to turn library views in OneDrive off for a tenant? Watch Message center.

<!-- rationale
risk: Low. Views change how a library's content is organised and displayed; who may add public or personal views stays with SharePoint's existing Manage Lists and Manage Personal Views permissions.
cost: Low. OneDrive comes with Microsoft 365, Office 365 and SharePoint plans, and Microsoft publishes no separate licence or meter for this feature; the cost is communication and service desk time.
impact: Medium. OneDrive web users who open SharePoint libraries see views there, and members of a library may see public views that colleagues create from OneDrive.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters; Risk assessment: Change & support; rationale: impact / applicability: Members with Edit can alter public library views from OneDrive, and colleagues can see public views created there. | Found: Searched: OneDrive document library views create manage public personal; "OneDrive" "views" "public view" "personal view". Read permission levels and choose-library-view. The roadmap does not identify view types; SharePoint permissions do not establish which types OneDrive exposes. | Fix: Replace the definitive OneDrive public-view statements in Why it matters and Change & support with: 'SharePoint Edit includes Manage Lists, which permits adding and removing public views; confirm which view types OneDrive exposes before briefing members.' Set the impact rationale to: 'Medium. OneDrive web users who open SharePoint libraries can switch, create and manage views there, according to the roadmap.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature acts only when a user edits a view. | Found: Searched: OneDrive document library views permissions sharing changes user edits switches; "OneDrive" "document library views" "automatically". Read the roadmap and choose-library-view. No source establishes this exclusive condition; the roadmap also describes switching existing views. | Fix: Replace the bullet with: 'The roadmap describes users switching between existing views and creating and managing views.'
- [contradicted, blocker] controls[1].note; Governance controls: final paragraph / role: The shared audit-control role guidance supplies the permissions required for both the portal search and its PowerShell equivalent. | Found: Currently, Exchange admin center permissions are required to enable or disable auditing and to access audit cmdlets. Use the existing Audit Logs and View-Only Audit Logs roles in Exchange admin center to grant access to audit cmdlets. | Fix: Replace the role sentence in controls[1].note with: 'Portal searches require View-Only Audit Logs or Audit Logs in Microsoft Purview; using Search-UnifiedAuditLog requires View-Only Audit Logs or Audit Logs in Exchange admin center.' Qualify the final Governance controls sentence as 'Searching the audit log in the Microsoft Purview portal needs the View-Only Audit Logs or Audit Logs role there.' Source: https://learn.microsoft.com/purview/audit-get-started. | Source: https://learn.microsoft.com/purview/audit-get-started
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; Governance guidance: At rollout / behaviour: A public library view is visible to everyone who uses that library. | Found: Views created by using Copilot in SharePoint are public views and are visible to everyone who uses the document library. | Fix: Add https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-create-views to sources for the public-view visibility definition only; do not use its Copilot-specific behaviour as evidence about OneDrive. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-create-views#enter-a-custom-prompt
- [supported, minor] controls[1].note; Open questions: audit logging / applicability: Microsoft has not separately stated that OneDrive-originated SharePoint view updates use ListViewUpdated. | Found: Updated list view | ListViewUpdated | A user updated a SharePoint list view by modifying one or more properties. | Fix: Replace the audit row's applicability caveat with: 'ListViewUpdated covers a user updating a SharePoint list view by modifying one or more properties.' The documented reach is SharePoint view updates; it is not restricted to a particular editing surface. Remove the matching applicability question, retaining any question about creation or deletion events. | Source: https://learn.microsoft.com/purview/audit-log-activities
-->
