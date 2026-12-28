---
title: "Microsoft Clipchamp: redesigned start page as one hub for creating, finding and watching videos"
slug: "microsoft-clipchamp-updated-clipchamp-video-start-page"
roadmapId: 498229
topic: "modern-work"
products: ["Microsoft Clipchamp"]
summary: "The Clipchamp start page on the web is redesigned as a single hub for creating, discovering and watching videos. Rolling out (target August CY2025) to Clipchamp users; no admin action is documented beyond briefing users."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Clipchamp service description says Clipchamp Standard is included for Microsoft 365 E3, E5, Business Premium, Business Standard and Office 365 E3, E5, Business Premium, Business Standard users. Nothing specific to the start page is published."
audiences: ["service-owner","m365-admin","end-user","change-adoption"]
tags: ["clipchamp","user-experience","adoption","licensing","onedrive","sharepoint"]
sources:
  - title: "Microsoft 365 Roadmap item 498229"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498229"
    kind: "roadmap"
  - title: "Clipchamp homepage in Microsoft 365"
    url: "https://learn.microsoft.com/clipchamp/homepage"
    kind: "learn"
  - title: "Microsoft Clipchamp"
    url: "https://learn.microsoft.com/clipchamp/"
    kind: "learn"
  - title: "Current features and upcoming roadmap for Clipchamp in Microsoft 365"
    url: "https://learn.microsoft.com/clipchamp/features-clipchamp"
    kind: "learn"
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Product names and service plan identifiers for licensing"
    url: "https://learn.microsoft.com/entra/identity/users/licensing-service-plan-reference"
    kind: "learn"
  - title: "Which users have the Microsoft Clipchamp service plan (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users have the Microsoft Clipchamp service plan (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-create-videos-in-the-clipchamp-start-page","microsoft-clipchamp-copilot-video-creation-updates","microsoft-clipchamp-copilot-features-and-interface-improvements-for-clipchamp-player-in-we","licensing"]
controls:
  - governs: "Separate switch for the redesigned Clipchamp start page"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the start page on its own at the time of writing (December 2026)."
  - governs: "Which users have the Microsoft Clipchamp service plan"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > user or group"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId <user> -AddLicenses $addLicenses -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    note: "In the details pane, deselect the Microsoft Clipchamp service plan. $addLicenses carries the SkuId and DisabledPlans. Not stated whether this removes the start page."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2025-09-09T23:15:14"
changes:
  - date: "2026-12-07"
    note: "New briefing: redesigned Clipchamp start page, rolling out, with the Clipchamp licence inclusion and the service plan control."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 61
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9ebc32899d8d669c15cd69f6552b27dd"
---

## What's changing

The Clipchamp start page in Microsoft 365 is being replaced by what the roadmap item calls a "new unified hub": a revamped video start page meant as "a single video destination for creation, discovery & consumption". Microsoft Learn does not describe the redesign yet, so what follows about the new layout is the roadmap's description.

The page itself already exists. Microsoft Learn's Clipchamp homepage article says it "lets users access videos no matter where they uploaded them across Microsoft 365" and lets them start new recordings and editing projects. It lists finding videos and Teams meeting recordings, discovering content shared with the user, screen and webcam recording, playlists, liking videos, and starting or reopening video editing projects. In the Worldwide and GCC clouds it is reached at https://m365.cloud.microsoft/launch/clipchamp. The roadmap item does not say which of these functions move, change or are added in the redesign.

The roadmap item is marked **Rolling out**, release phase General Availability, with a target of August CY2025, for the Web platform and the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the new page replaces the old one for every user on arrival or whether users can switch back.

## Why it matters

For most tenants this is a change users see rather than one administrators manage. The start page is where people go back to their recordings, Teams meeting recordings and editing projects, so a new layout mainly affects training material, screenshots and help-desk scripts that describe the old page. Microsoft documents that Clipchamp video files and editing projects are stored in OneDrive or SharePoint "and can get managed like any other file type", so the redesign does not move content out of the storage, sharing and retention settings already in place.

Microsoft has not stated what happens on arrival. Because the item is already rolling out with a target that has passed, expect some users to have the new page already; plan the communication now rather than waiting for a Message center post.

## Risk assessment

**Data exposure**
- No new data access is described. The existing homepage shows videos and projects from OneDrive and SharePoint, including content shared with the user; the roadmap's emphasis on "discovery" does not say which additional videos, if any, the new hub surfaces. Confirm in a test account before telling users what they will see.

**Security & identity**
- No change described: the roadmap item adds no new sign-in, permission or connection.

**Autonomy & actions**
- No change described: the roadmap item mentions no automated action.

**Change & support**
- Users who rely on the start page to find recordings, playlists and editing projects meet a new layout. Microsoft Learn does not document the new layout, so internal guides have to be updated from the page as it appears in your own tenant.

## Cost and licensing

Microsoft's Clipchamp service description states that "Clipchamp Standard is included for users subscribed to" Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard. A Premium add-on is available for those users, and both Standard and Premium are sold as stand-alone subscriptions. The start page is part of Clipchamp in Microsoft 365, so it falls under that entitlement; nothing specific to the redesigned page is published.

The roadmap item mentions no new charge, and the service description publishes no price or meter for the start page. The indirect cost is the time to refresh user guidance and help-desk material.

## Scope

- **Users:** people who open the Clipchamp start page. Clipchamp Standard is included with the Microsoft 365 and Office 365 E3, E5, Business Standard and Business Premium plans named in the service description.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. The Learn homepage article gives separate start page addresses for GCC, GCC High and DoD, but the roadmap item does not list those clouds for this redesign.
- **Platforms:** Web, as the roadmap record lists.
- **Rollout:** Rolling out, General Availability, target August CY2025.
- **Roles:** changing which users hold Clipchamp through their licences needs at least the License Administrator or User Administrator role.

## Governance guidance

### Before rollout
- Open https://m365.cloud.microsoft/launch/clipchamp with a test account and record where recordings, Teams meeting recordings, playlists and editing projects now appear.
- Check which users hold the Microsoft Clipchamp service plan (Microsoft 365 admin centre > Billing > Licenses) so the communication reaches the people who use Clipchamp.
- Update internal guides, screenshots and links that describe the old start page.

### At rollout
- Tell frequent video users and content owners that the start page has been redesigned and where their projects and playlists are now found.
- Give the help desk a short note on the new layout so questions about missing videos are answered from the page rather than escalated.

### After rollout
- Watch Message center for Clipchamp posts that describe the new hub or any setting for it.
- Review help-desk tickets about the start page in the first weeks and correct the guidance where it no longer matches.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate switch for the redesigned Clipchamp start page</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the start page on its own at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users have the Microsoft Clipchamp service plan</strong><br><small>User</small><br><small class="controls__note">In the details pane, deselect the Microsoft Clipchamp service plan. $addLicenses carries the SkuId and DisabledPlans. Not stated whether this removes the start page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › user or group <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &lt;user&gt; -AddLicenses $addLicenses -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that switches the redesigned start page on or off on its own at the time of writing (December 2026). The service plan row controls whether a user is assigned Clipchamp; Microsoft does not state whether turning the Microsoft Clipchamp service plan off removes the start page as well, so test it on one account before relying on it. Assigning licences in the Microsoft 365 admin centre needs at least the License Administrator or User Administrator role. In PowerShell, the DisabledPlans value passed with -AddLicenses overwrites the user's existing disabled plans, so merge them first.

## Open questions

- Does the redesigned start page replace the old page for every user at once, or can users switch between them? Watch Message center and the Clipchamp homepage article on Microsoft Learn.
- Which videos does the hub's "discovery" area surface beyond those the user owns or has been shared, and how are they chosen?
- Does turning off the Microsoft Clipchamp service plan for a user also remove the start page, or only the editor?
- Will the redesign reach GCC, GCC High and DoD, which have their own start page addresses but are not listed on this roadmap item?

<!-- rationale
risk: Low. The roadmap describes a redesign of an existing start page; Microsoft documents Clipchamp videos and projects as OneDrive or SharePoint files, and no new data access or setting is described.
cost: Low. Clipchamp Standard is included with Microsoft 365 and Office 365 E3, E5, Business Standard and Business Premium; no charge specific to the start page is published, so the cost is updating guides and help-desk scripts.
impact: Medium. People who use the Clipchamp start page to find recordings, playlists and editing projects meet a new layout; administrators have nothing documented to configure.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; rendered controls table; Governance guidance: Before rollout / admin-path: Microsoft 365 admin center > Billing > Licenses > user or group reaches the pane for changing service access. | Found: On the Licenses page, select the row for a specific user or group you want to change. In the details pane, select or deselect the apps and services that you want to give access to or remove access from. | Fix: Extend controls[1].ui.path to 'Billing > Licenses > user or group > Microsoft Clipchamp' and make the rendered table match. Give 'Microsoft 365 admin centre > Billing > Licenses > user or group > Microsoft Clipchamp' in the Before rollout checklist. Keep the note explaining deselection in the details pane. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
-->
