---
title: "Viva Connections: search on iOS and Android tablets"
slug: "microsoft-viva-search-in-viva-connections-on-ios-and-android-tablet"
roadmapId: 382643
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Connections (now the SharePoint app in Teams) adds a search entry point and a tablet-tailored experience on iOS and Android tablets. The roadmap lists it as launched; Microsoft documents no setting specific to it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "April CY2024"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Included: the Microsoft Viva service description lists Viva Connections desktop, dashboard and mobile in Microsoft 365 and Office 365 F1/F3, A1, E1, E3/A3, E5/A5 and Business plans. Two or more experiences need Viva Suite or Viva Communications and Communities for every user."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-connections","home-sites","mobile","ios","android","app-management","teams"]
sources:
  - title: "Microsoft 365 Roadmap 382643"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=382643"
    kind: "roadmap"
  - title: "Overview of the SharePoint app in Teams"
    url: "https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview"
    kind: "learn"
  - title: "Set up Viva Connections"
    url: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    kind: "learn"
  - title: "What's new for SharePoint home sites"
    url: "https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements"
    kind: "learn"
  - title: "Microsoft Viva service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Get-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/get-m365teamsapp"
    kind: "learn"
  - title: "Whether the Viva Connections (SharePoint app in Teams) app is available in the tenant (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Viva Connections (SharePoint app in Teams) app is available in the tenant (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["sharepoint-viva-connections-multi-home-site-management-moving-to-sharepoint-admin-center","app-management"]
controls:
  - governs: "Whether the Viva Connections (SharePoint app in Teams) app is available in the tenant"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app ID> -IsBlocked $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Blocks the whole app on every platform, not the tablet search alone. MicrosoftTeams PowerShell module."
  - governs: "Tenant-wide switch for the search entry point on tablets"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this search entry point at the time of writing (December 2026); Viva feature access management lists no Viva Connections module."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-19T00:53:06"
changes:
  - date: "2026-12-04"
    note: "New briefing: tablet search in Viva Connections, with its licensing, the rename to the SharePoint app in Teams and the app-level block in the Teams admin center."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "39894b8a6bda030946fd47c3bc4d737d"
---

## What's changing

Viva Connections on iOS and Android tablets gains a search entry point and, in the roadmap's words, "a new tailored experience for Viva Connection users on iOS and Android tablets". Microsoft Learn does not describe this search entry point yet, so what follows about its behaviour is the roadmap's description.

Viva Connections has since been renamed: Microsoft Learn now calls it the SharePoint app in Teams, "formerly Viva Connections", built on SharePoint home sites. The Learn overview says that opening the app from a tablet or mobile device gives "a more compact experience" for the dashboard, News and resources, with tabs to scroll through content. Microsoft's What's new page for home sites adds that noncustomised experiences in Teams desktop and mobile change their branding from Viva Connections to SharePoint, so tablet users may see the app under either name, or under the custom name your organisation gave it.

The roadmap item lists the change as Launched, General Availability, with a target of April CY2024, for Worldwide (Standard Multi-Tenant) on Android and iOS. Microsoft has not stated whether the search entry point needs any admin action or appears for every tablet user.

## Why it matters

This is a small change to an app the set-up guide says is auto enabled in the Teams app bar by default, and the roadmap lists it as launched against an April CY2024 target. The practical effect is on support and expectations: tablet users get a search entry point in Viva Connections, and the help desk will be asked what it finds.

The open point is scope. Microsoft has not described what the tablet search queries: the home site, SharePoint more widely, or something else. Until it does, treat it as an easier route to content people can already reach in Viva Connections, and check that on a test tablet before telling users what to expect. Microsoft has not stated what happens on arrival; no source says existing behaviour changes beyond the new entry point and layout.

## Risk assessment

**Data exposure**
- Microsoft has not described what the tablet search covers. The Learn overview says the app is based on the SharePoint platform and that organisations can use SharePoint navigation and search to design the experience; confirm on a test tablet whether results go beyond the home site before relying on it.

**Security & identity**
- No change described: the roadmap item adds an entry point inside an app reached through the Microsoft Teams app, with no new sign-in or permission model mentioned.

**Autonomy & actions**
- No change: the roadmap item describes a search entry point, which acts only when a user searches.

**Change & support**
- Tablet users see a new search entry point and a different layout. Combined with the rename to the SharePoint app in Teams, expect questions from users who no longer recognise the app; brief the help desk. Microsoft Learn documents no setting for the tablet search alone at the time of writing (December 2026); blocking the whole app in the Teams admin center removes it along with everything else in the app (see the controls table).

## Cost and licensing

**Licence.** The Microsoft Viva service description lists "Viva Connections - Desktop, Dashboard, Mobile" as Yes for Microsoft 365 F1/F3 and Office 365 F3, Office 365 A1, Office 365 E1, Microsoft 365 and Office 365 E3/A3 and E5/A5, and Microsoft 365 Business Basic, Standard and Premium. The same page says Viva Connections "is available to all Microsoft 365 or Office 365 enterprise plan users".

**Multiple experiences.** The SharePoint app in Teams overview says users with an E, F or A licence are limited to one experience; two or more (up to 50) need a Microsoft Viva Suite or Viva Communications and Communities licence for every user in the tenant. This applies to the app as a whole, not to tablet search.

**Meter.** The service description publishes no meter or separate charge for Viva Connections features, tablet search included.

**Indirect cost.** Help-desk time and a short communication to tablet users.

## Scope

- **Users:** people who open Viva Connections (the SharePoint app in Teams) on iOS or Android tablets, under the plans listed in Cost and licensing.
- **Platforms:** Android and iOS, per the roadmap record. Desktop and phones are not named in the item.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Release:** General Availability; status Launched, target April CY2024.
- **Roles:** the set-up guide names SharePoint administrator permissions to manage home sites and Viva Connections experiences, and Teams administrator (or higher) permissions to pin the app in the Teams admin center.
- **Prerequisites:** a Viva Connections experience (home site) set up for the tenant. The set-up guide says the app is auto enabled in the Teams app bar by default, and frontline users who see the tailored app experience have it pinned in the first position on mobile and desktop.

## Governance guidance

### Before rollout
- Check in the Teams admin center (Teams apps > Manage apps) that the Viva Connections app, under your custom name if you gave it one, is allowed for the people you expect to use it on tablets.
- Test the search entry point on one iPad and one Android tablet with an ordinary user account, and note what content its results include.
- Decide, as SharePoint administrator, whether the home site content tablet users will find needs tidying before you point them at search.

### At rollout
- Tell tablet users and their managers that Viva Connections, possibly branded SharePoint, now has search on tablets, and what it covers from your test.
- Update help-desk scripts with the new tablet layout and the app's current name in your tenant.

### After rollout
- Watch Message center for posts about search in the SharePoint app in Teams on mobile and tablets.
- Recheck the SharePoint app in Teams overview on Microsoft Learn for documentation of tablet search scope or settings.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Viva Connections (SharePoint app in Teams) app is available in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Blocks the whole app on every platform, not the tablet search alone. MicrosoftTeams PowerShell module.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app ID&gt; -IsBlocked $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for the search entry point on tablets</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this search entry point at the time of writing (December 2026); Viva feature access management lists no Viva Connections module.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Blocking the app in the Teams admin center removes the whole Viva Connections (SharePoint app in Teams) experience on every platform, not the tablet search alone. The Teams admin page says that with app centric assignment you can also block apps created by Microsoft.
- In the Update-M365TeamsApp reference, Example 3 pairs -IsBlocked $true with the description "Unblocks Bookings app". Test on one app first and confirm the result with Get-M365TeamsApp, whose IsBlocked output reads Blocked or Unblocked.
- Viva feature access management does not list Viva Connections among its module IDs (Engage, Glint, Insights, Pulse, Skills), so it offers no feature-level policy here at the time of writing (December 2026).
- Pinning is set in Teams app setup policies, not on the Manage apps page: the set-up guide says the app is auto enabled in the Teams app bar by default and pinned first for frontline users who see tailored apps.

## Open questions

- What does the tablet search entry point query: the home site, SharePoint sites more widely, or Microsoft Search across Microsoft 365? Watch the SharePoint app in Teams overview on Microsoft Learn.
- Can administrators turn off the tablet search entry point without blocking the whole app? Watch Message center.
- Did the rename to the SharePoint app in Teams change the tablet search experience, or does it carry over unchanged?

<!-- rationale
risk: Low. The roadmap describes a new way into search inside an app users already have, and Microsoft has not described it reaching anything new; confirm what it searches on a test tablet.
cost: None. Microsoft's Viva service description lists Viva Connections desktop, dashboard and mobile as included in Microsoft 365 and Office 365 F, A, E and Business plans, and publishes no separate charge for tablet search.
impact: Medium. People who open Viva Connections on an iOS or Android tablet see the new search entry point and layout; the roadmap item names tablets only.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment: Data exposure; Open questions; rationale: risk / absence: Microsoft has not described what the tablet search queries or whether its results extend beyond the home site. | Found: Results will populate below the search bar and show results from across your Microsoft 365 apps. You can filter results by All, People, Group Chats, Files, and Teams. | Fix: Replace the search-scope absence in Why it matters and Data exposure with: 'Microsoft Support documents search in Connections on mobile devices and tablets: select the search icon in the upper-right and enter a query; results come from across Microsoft 365 apps and can be filtered by All, People, Group Chats, Files and Teams.' Cite https://support.microsoft.com/office/viva-connections-on-the-go-753e0607-0bfd-4712-ad7e-18490dd565a2 in sources. Remove the first Open questions bullet and the claim in the risk rationale that Microsoft has not described its reach. In What's changing, replace 'what follows about its behaviour is the roadmap's description' with 'The roadmap describes the added entry point; Microsoft Support describes search in the mobile and tablet experience.' | Source: https://support.microsoft.com/office/viva-connections-on-the-go-753e0607-0bfd-4712-ad7e-18490dd565a2
- [contradicted, blocker] controls[0].api; Governance controls table / command: Update-M365TeamsApp -Id <app ID> -IsBlocked $true blocks the app. | Found: Update-M365TeamsApp -Id 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b -IsBlocked $true Unblocks Bookings app (App ID 4c4ec2e8-4a2c-4bce-8d8f-00fc664a4e5b). | Fix: Replace the call with 'Update-M365TeamsApp -Id <app ID> -IsBlocked <Boolean>' in front matter and the rendered table. Add to the row note: 'The reference documents -IsBlocked as the app state but describes its $true example as unblocking; use the documented Teams admin center Block option rather than treating $true as a verified blocking value.' Keep the existing warning and Get-M365TeamsApp verification advice; do not substitute $false, since the reference does not establish that as the blocking value either. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: The search entry point operates when the user searches. | Found: To search within the Connections app and across the Teams mobile app, select the search icon in the upper-right of your device. Enter your search information in the search bar. | Fix: Replace 'which acts only when a user searches' with 'Microsoft Support describes a user selecting the search icon and entering a query', and cite https://support.microsoft.com/office/viva-connections-on-the-go-753e0607-0bfd-4712-ad7e-18490dd565a2. | Source: https://support.microsoft.com/office/viva-connections-on-the-go-753e0607-0bfd-4712-ad7e-18490dd565a2
-->
