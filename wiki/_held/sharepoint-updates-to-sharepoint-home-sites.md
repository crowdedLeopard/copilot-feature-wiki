---
title: "SharePoint home sites: admin centre setup, Resources and Announcements web parts, and SharePoint app in Teams configuration"
slug: "sharepoint-updates-to-sharepoint-home-sites"
roadmapId: 557983
topic: "modern-work"
products: ["SharePoint"]
summary: "SharePoint admins can now create home sites in the SharePoint admin center, authors get Resources and Announcements web parts, and Viva Connections in Teams is rebranded as the SharePoint app. Review audiences, order and Teams pinning."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Microsoft Learn says an Enterprise (E), Frontline (F) or Academic (A) licence type covers one experience; two or more (up to 50) need a Microsoft Viva Suite or Viva Communications and Communities licence for every user in the tenant."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","home-sites","viva-connections","sharepoint-news","teams","frontline","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 557983"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557983"
    kind: "roadmap"
  - title: "What's new for SharePoint home sites"
    url: "https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements"
    kind: "learn"
  - title: "Set up Viva Connections"
    url: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    kind: "learn"
  - title: "Configure the SharePoint app in Teams"
    url: "https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config"
    kind: "learn"
  - title: "Use the Announcements web part in the SharePoint app in Teams"
    url: "https://learn.microsoft.com/sharepoint/homesites/announcements-web-part"
    kind: "learn"
  - title: "Edit the Resources web part"
    url: "https://learn.microsoft.com/sharepoint/homesites/edit-resources"
    kind: "learn"
  - title: "Microsoft.Online.SharePoint.PowerShell Module"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/"
    kind: "learn"
  - title: "Manage site admins"
    url: "https://learn.microsoft.com/sharepoint/manage-site-collection-administrators"
    kind: "learn"
  - title: "Use setup policies to manage, install and pin agents and apps for users"
    url: "https://learn.microsoft.com/microsoftteams/teams-app-setup-policies"
    kind: "learn"
  - title: "Add-SPOUser"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spouser"
    kind: "learn"
  - title: "Which communication sites are designated as home sites (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohomesite"
    kind: "learn"
  - title: "Who owns, edits and visits a home site, and so who can send announcements (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/migration/create-sharepoint-sites-and-add-users-with-powershell"
    kind: "learn"
  - title: "Where the app is pinned in the Teams app bar for users of a setup policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    kind: "learn"
videos: []
related: ["sharepoint-viva-connections-multi-home-site-management-moving-to-sharepoint-admin-center","microsoft-viva-campaigns-in-sharepoint","app-management"]
controls:
  - governs: "Which communication sites are designated as home sites"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > SharePoint apps > Home sites > + Add > Use an existing communication site"
      docs: "https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements"
    api:
      kind: "powershell"
      call: "Set-SPOHomeSite -HomeSiteUrl <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohomesite"
    note: "SharePoint admin role. The cmdlet initially continues to support a single home site setup, per the Set up Viva Connections page. Enter and validate the communication site URL, then select Save."
  - governs: "Who owns, edits and visits a home site, and so who can send announcements"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > home site > Membership"
      docs: "https://learn.microsoft.com/sharepoint/manage-site-collection-administrators"
    api:
      kind: "powershell"
      call: "Add-SPOUser -Site <site URL> -LoginName <user> -Group <SharePoint group>"
      docs: "https://learn.microsoft.com/microsoft-365/migration/create-sharepoint-sites-and-add-users-with-powershell"
    note: "Announcement authors need edit permissions or higher on the home site. Add-SPOUser adds a user or security group to a SharePoint group."
  - governs: "Whether the SharePoint app in Teams desktop opens on the home site"
    scope: "site"
    ui:
      surface: "SharePoint home site"
      path: "Settings cog > Manage home site > SharePoint app for Teams"
      docs: "https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config"
    api:
      kind: "powershell"
      call: "Set-SPOHomeSite -HomeSiteUrl <String> -VivaConnectionsDefaultStart $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohomesite"
    note: "Needs a home site owner; applies to all users associated with the home site. Custom layout opens on the home site; Fixed layout uses the predefined landing experience. The cmdlet sets the Viva Connections default landing destination."
  - governs: "Which tabs the SharePoint app in Teams shows on mobile, and their order"
    scope: "site"
    ui:
      surface: "SharePoint home site"
      path: "Settings cog > Manage home site > SharePoint app for Teams"
      docs: "https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config"
    api: null
    note: "Custom layout: Home, Dashboard and News, dragged into the desired order. Fixed layout preserves the original tabs and order: Dashboard, News and Resources."
  - governs: "Where the app is pinned in the Teams app bar for users of a setup policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Setup policies > Global (Org-wide default) > Pinned apps > + Add apps"
      docs: "https://learn.microsoft.com/microsoftteams/teams-app-setup-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAppSetupPolicy -Identity <XdsIdentity> -PinnedAppBarApps <PinnedApp[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    note: "Teams administrator or higher. Search for the app, select Add, then drag it into position. The cmdlet reference says not to use it to modify app setup policies; use the Teams admin center."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-22"
roadmapModified: "2026-07-13T23:07:14"
changes:
  - date: "2026-12-06"
    note: "New briefing: home site setup in the SharePoint admin center, Resources and Announcements web parts, SharePoint app in Teams configuration and licensing for multiple home sites."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 73 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: removed the unsupported \"no automated actions\" line, said no per-user configuration is required, qualified lock-screen notifications, extended two admin paths and moved the action to prepare."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 85 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-22"
    note: "Corrected: the Membership and Teams pinning rows now link to the Learn pages that give those paths; removed the audience and order rows, whose cited page no longer documents them, and kept that guidance in the notes."
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 78 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-22"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 76
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "770f2328d9f7dcf6d9b7e1d854aa9a78"
---

## What's changing

SharePoint home sites, the communication sites that power what Teams used to call Viva Connections, get a set of updates that Microsoft Learn's [What's new for SharePoint home sites](https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements) page ties to this roadmap item. SharePoint administrators can create a home site, or turn an existing communication site into one, from **Settings > SharePoint apps > Home sites** in the SharePoint admin center. Previously this was done in the Viva Connections management console in the Microsoft 365 admin center.

For authors, a **Resources** web part shows a centrally managed set of links across the pages of a home site, and an **Announcements** web part sends time-sensitive messages to up to 10 audiences. The News web part gets new filmstrip layout options. Home site owners get a configuration flow, under the home site's settings, that decides which tabs the SharePoint app in Teams shows on mobile and whether the desktop app opens on the home site.

For users, Microsoft's page says the Teams desktop and mobile branding changes from Viva Connections to SharePoint for noncustomised experiences, and Viva-specific default content, including "Go to Connections", is removed. Existing home sites, content, branding, and customised app names and logos keep working as configured.

The roadmap item is **Launched**, with a target of April CY2026, for General Availability and Targeted Release, on the web. The Learn page planned Targeted Release for early May 2026 and general availability by the end of June 2026. The roadmap says the Announcements web part and the new News layout will be available in all sites; the Announcements page on Learn describes managing announcements from the home site.

## Why it matters

Home site setup now sits with the SharePoint admin role instead of a separate Viva console, so whoever holds that role decides which sites become home sites, which audience sees each one and in what order. With several home sites, the order decides which one a person lands on, and audience changes can take up to 24 hours to reach users. Getting the order wrong sends a frontline group to the head-office portal, or the reverse.

The rebrand reaches users without any admin action in tenants that never customised the app name, so expect help desk questions about a renamed app in Teams. The Announcements web part also pushes Teams notifications, including on mobile lock screens when the user has enabled Teams notifications, to whole groups at the hand of anyone with edit rights on the home site. Make sure that editor list is a deliberate one.

## Risk assessment

**Data exposure**
- No change to who can read a home site: Microsoft states that assigning an audience doesn't grant access and site permissions control who can open the site. A home site's content reaches only people who already have at least visitor permissions.
- Announcements show in the Teams Activity tab and as mobile lock-screen notifications when the user has enabled Teams notifications. Treat announcement text as visible on a locked phone.

**Security & identity**
- Anyone with edit permissions or higher on the home site can author and send announcements to up to 10 audiences. Site owners, members and visitors are managed on the site's **Membership** tab in the SharePoint admin center.
- Creating and designating home sites needs the SharePoint admin role; the mobile and desktop app configuration needs a home site owner.

**Autonomy & actions**
- Scheduled announcements send at the time the author sets.

**Change & support**
- Noncustomised experiences in Teams change from Viva Connections to SharePoint branding, and the "Go to Connections" default content goes.
- A home site owner's configuration choice applies to all users associated with that home site, and no per-user configuration is required.
- Delivery of an announcement to 100,000 users can take several hours, so announcements do not suit urgent alerts; Microsoft says they aren't designed for life-threatening emergencies.

## Cost and licensing

The [Set up Viva Connections](https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center) page lists the licence prerequisites. An Enterprise (E), Frontline (F) or Academic (A) licence type is needed to create an experience, and those users are limited to one. To create or use two or more experiences (up to 50), every user in the tenant must have a Microsoft Viva Suite or Viva Communications and Communities licence. The What's new page restates that organisations needing multiple home sites still need the appropriate licensing.

The What's new for SharePoint home sites page says Microsoft removed the extra Viva licence requirement for using the Announcements feature. Microsoft's pages for these updates publish no meter or separate price for the web parts. The indirect cost is admin and author time to set audiences, order and the app configuration, and to tell users about the renamed app.

## Scope

- **Users:** people in each home site's audience who open the SharePoint app in Teams, and authors with edit rights on a home site.
- **Roles:** SharePoint admin (create, designate, set audience and order); home site owner (SharePoint app for Teams configuration); Teams administrator or higher (pin the app in Teams).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap record lists them.
- **Platforms:** Web on the record; the app configuration covers Teams desktop and mobile.
- **Prerequisites:** a communication site to designate, or the Home site template; up to 50 experiences with Viva licensing.
- **Multi-Geo:** home sites outside the main geo manage their permissions in the SharePoint admin center.

## Governance guidance

### Before rollout
- List the existing home sites in SharePoint admin center > Settings > Home sites and confirm each audience matches the groups intended to see it.
- Check that tenants with two or more home sites hold Viva Suite or Viva Communications and Communities licences for every user.
- Review the owners and members on each home site's Membership tab, since anyone with edit permissions can send announcements to up to 10 audiences.

### At rollout
- Set the home site order from the most specific audience to the broadest, allowing up to 24 hours for changes to reach users.
- Ask each home site owner to choose the mobile tab layout and desktop landing in the SharePoint app for Teams configuration.
- Check the Teams app setup policy so the app is pinned for the intended users, and revisit it whenever a home site is added.
- Tell users that the Viva Connections app in Teams now shows SharePoint branding unless your organisation customised it.

### After rollout
- Check that people targeted by a home site audience also have at least visitor permissions on that site.
- Agree a rule with communications teams for when Announcements are used, given multi-hour delivery to large audiences.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which communication sites are designated as home sites</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint admin role. The cmdlet initially continues to support a single home site setup, per the Set up Viva Connections page. Enter and validate the communication site URL, then select Save.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › SharePoint apps › Home sites › + Add › Use an existing communication site <a href="https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOHomeSite -HomeSiteUrl &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohomesite" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who owns, edits and visits a home site, and so who can send announcements</strong><br><small>Site</small><br><small class="controls__note">Announcement authors need edit permissions or higher on the home site. Add-SPOUser adds a user or security group to a SharePoint group.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › home site › Membership <a href="https://learn.microsoft.com/sharepoint/manage-site-collection-administrators" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOUser -Site &lt;site URL&gt; -LoginName &lt;user&gt; -Group &lt;SharePoint group&gt;</code> <a href="https://learn.microsoft.com/microsoft-365/migration/create-sharepoint-sites-and-add-users-with-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the SharePoint app in Teams desktop opens on the home site</strong><br><small>Site</small><br><small class="controls__note">Needs a home site owner; applies to all users associated with the home site. Custom layout opens on the home site; Fixed layout uses the predefined landing experience. The cmdlet sets the Viva Connections default landing destination.</small></td><td data-label="Admin UI"><strong>SharePoint home site</strong><br>Settings cog › Manage home site › SharePoint app for Teams <a href="https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOHomeSite -HomeSiteUrl &lt;String&gt; -VivaConnectionsDefaultStart $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohomesite" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which tabs the SharePoint app in Teams shows on mobile, and their order</strong><br><small>Site</small><br><small class="controls__note">Custom layout: Home, Dashboard and News, dragged into the desired order. Fixed layout preserves the original tabs and order: Dashboard, News and Resources.</small></td><td data-label="Admin UI"><strong>SharePoint home site</strong><br>Settings cog › Manage home site › SharePoint app for Teams <a href="https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Where the app is pinned in the Teams app bar for users of a setup policy</strong><br><small>User</small><br><small class="controls__note">Teams administrator or higher. Search for the app, select Add, then drag it into position. The cmdlet reference says not to use it to modify app setup policies; use the Teams admin center.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Setup policies › Global (Org-wide default) › Pinned apps › + Add apps <a href="https://learn.microsoft.com/microsoftteams/teams-app-setup-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAppSetupPolicy -Identity &lt;XdsIdentity&gt; -PinnedAppBarApps &lt;PinnedApp[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Home site creation, audience and order need the SharePoint admin role; the SharePoint app for Teams configuration flow needs a home site owner, and pinning needs Teams administrator or higher.
- An audience only decides which home site a person sees by default. Site permissions decide access, so set Membership on the site as well.
- Each home site's audience and the order of home sites are also set in the SharePoint admin center. With several home sites, the order decides which one a person lands on, and audience changes can take up to 24 hours to reach users.
- The SharePoint Online PowerShell module lists Get-SPOHomeSite, Set-SPOHomeSite and Remove-SPOHomeSite at the time of writing (December 2026); Set-SPOHomeSite has no audience or order parameter, and the Set up Viva Connections page says it initially continues to support a single home site setup.
- The Set-CsTeamsAppSetupPolicy reference tells administrators not to use the cmdlet to create or modify app setup policies and to use the Teams admin center instead.
- Frontline users who see the tailored apps experience have the app pinned first in Teams; the Set up Viva Connections page links to the tailored apps admin controls.

## Open questions

- Can the Announcements web part send notifications from sites other than a home site, as the roadmap's "available in all sites" suggests? Watch the Announcements web part page on Learn.
- Will audience assignment and ordering of multiple home sites gain a PowerShell or Graph equivalent? Watch the SharePoint Online PowerShell module reference.
- Does the Set-SPOHomeSite -VivaConnectionsDefaultStart setting and the new desktop layout choice in the configuration flow override each other? Watch the Configure the SharePoint app in Teams page.
- When will managing Viva Connections experiences in the Microsoft 365 admin center be retired? Watch Message center post MC1457839.

<!-- rationale
risk: Low. The updates add web parts and move home site setup into the SharePoint admin center; site permissions still decide who can open a home site, and audiences do not grant access.
cost: Low. Microsoft removed the extra Viva licence requirement for Announcements; a second home site still needs a Viva Suite or Viva Communications and Communities licence for every user in the tenant.
impact: Medium. Users of noncustomised Viva Connections experiences see SharePoint branding in Teams desktop and mobile, and home site authors get new web parts and a new configuration flow.
-->

<!-- verifier-findings (2026-12-22, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].ui; Governance controls table / admin-path: The pinning path goes directly from selecting Global (Org-wide default) to Pinned apps > + Add apps. | Found: Choose the policy you want to edit and then select Edit. | Fix: Replace controls[4].ui.path and the rendered path with 'Teams apps > Setup policies > Global (Org-wide default) > Edit > Pinned apps > Add apps', including the documented Edit action before changing the policy, per https://learn.microsoft.com/microsoftteams/teams-app-setup-policies. | Source: https://learn.microsoft.com/microsoftteams/teams-app-setup-policies
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Open questions: Announcements scope / behaviour: Learn describes managing announcements from the home site, while wider site support remains a question. | Found: This web part is available only in SharePoint home sites. | Fix: After the roadmap's all-sites statement, add: 'The Overview of the SharePoint app in Teams page instead says the Announcements web part is available only in SharePoint home sites.' Cite https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview and retain the discrepancy as an open question. | Source: https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview#primary-components-of-the-sharepoint-app-in-teams
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Settings cog > Manage home site > SharePoint app for Teams reaches desktop landing configuration. | Found: Select the Settings cog on the home site. ... Select Manage home site. ... Select SharePoint app for Teams. This opens the configuration panel where you can set preferences for both the mobile and desktop experiences. | Fix: The path stops at the right panel. Extend controls[2].ui.path to 'Settings cog > Manage home site > SharePoint app for Teams > Custom layout' and clarify in its note that this is the desktop layout choice, per https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config. | Source: https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config
- [supported, minor] controls[3].ui; Governance controls table / admin-path: Settings cog > Manage home site > SharePoint app for Teams reaches mobile tab configuration. | Found: Select SharePoint app for Teams. This opens the configuration panel where you can set preferences for both the mobile and desktop experiences. | Fix: The path stops at the right panel. Extend controls[3].ui.path to 'Settings cog > Manage home site > SharePoint app for Teams > Custom layout' and clarify in its note that this is the mobile layout choice, where tabs are reordered by drag and drop, per https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config. | Source: https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config
- [contradicted, minor] Governance guidance: audience and order checklist; controls / consistency: The checklist asks readers to check audiences and set home site order, but neither control has a table row. | Found: confirm each audience matches the groups intended to see it ... Set the home site order from the most specific audience to the broadest ... controls: designation, membership, desktop landing, mobile tabs, Teams pinning. | Fix: The Before rollout audience-check step and At rollout home-site-order step have no corresponding controls-table rows. Remove those two checklist instructions; do not add control rows as part of this correction.
-->
