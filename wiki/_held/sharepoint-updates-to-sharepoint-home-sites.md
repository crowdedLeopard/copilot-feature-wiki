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
action: "review"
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
      path: "Settings > SharePoint apps > Home sites > + Add"
      docs: "https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements"
    api:
      kind: "powershell"
      call: "Set-SPOHomeSite -HomeSiteUrl <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohomesite"
    note: "SharePoint admin role. The cmdlet initially continues to support a single home site setup, per the Set up Viva Connections page."
  - governs: "Who owns, edits and visits a home site, and so who can send announcements"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > home site > Membership"
      docs: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    api:
      kind: "powershell"
      call: "Add-SPOUser -Site <site URL> -LoginName <user> -Group <SharePoint group>"
      docs: "https://learn.microsoft.com/microsoft-365/migration/create-sharepoint-sites-and-add-users-with-powershell"
    note: "Announcement authors need edit permissions or higher on the home site. Add-SPOUser adds a user or security group to a SharePoint group."
  - governs: "Which groups see each home site by default"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Home sites > home site > … > Edit audience"
      docs: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    api: null
    note: "Audience does not grant access; site permissions do. Changes can take up to 24 hours to reach users."
  - governs: "Which home site a person in several audiences lands on"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Home sites > Change order"
      docs: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    api: null
    note: "The highest-ordered home site that matches a person's audience is shown."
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
    note: "Configuration flow needs a home site owner and applies to all users associated with the home site. The cmdlet sets the Viva Connections default landing destination."
  - governs: "Which tabs the SharePoint app in Teams shows on mobile, and their order"
    scope: "site"
    ui:
      surface: "SharePoint home site"
      path: "Settings cog > Manage home site > SharePoint app for Teams"
      docs: "https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config"
    api: null
    note: "Custom layout: Home, Dashboard and News in any order; fixed layout: Dashboard, News and Resources."
  - governs: "Where the app is pinned in the Teams app bar for users of a setup policy"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Setup policies > Global (Org-wide default) > Pinned apps > + Add apps"
      docs: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAppSetupPolicy -Identity <XdsIdentity> -PinnedAppBarApps <PinnedApp[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy"
    note: "Teams administrator or higher. The cmdlet reference says not to use it to modify app setup policies; use the Teams admin center."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-13T23:07:14"
changes:
  - date: "2026-12-06"
    note: "New briefing: home site setup in the SharePoint admin center, Resources and Announcements web parts, SharePoint app in Teams configuration and licensing for multiple home sites."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 73 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 70
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "6449f1d3b4c08e01a0a500542931a892"
---

## What's changing

SharePoint home sites, the communication sites that power what Teams used to call Viva Connections, get a set of updates that Microsoft Learn's [What's new for SharePoint home sites](https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements) page ties to this roadmap item. SharePoint administrators can create a home site, or turn an existing communication site into one, from **Settings > SharePoint apps > Home sites** in the SharePoint admin center. Previously this was done in the Viva Connections management console in the Microsoft 365 admin center.

For authors, a **Resources** web part shows a centrally managed set of links across the pages of a home site, and an **Announcements** web part sends time-sensitive messages to up to 10 audiences. The News web part gets new filmstrip layout options. Home site owners get a configuration flow, under the home site's settings, that decides which tabs the SharePoint app in Teams shows on mobile and whether the desktop app opens on the home site.

For users, Microsoft's page says the Teams desktop and mobile branding changes from Viva Connections to SharePoint for noncustomised experiences, and Viva-specific default content, including "Go to Connections", is removed. Existing home sites, content, branding, and customised app names and logos keep working as configured.

The roadmap item is **Launched**, with a target of April CY2026, for General Availability and Targeted Release, on the web. The Learn page planned Targeted Release for early May 2026 and general availability by the end of June 2026. The roadmap says the Announcements web part and the new News layout will be available in all sites; the Announcements page on Learn describes managing announcements from the home site.

## Why it matters

Home site setup now sits with the SharePoint admin role instead of a separate Viva console, so whoever holds that role decides which sites become home sites, which audience sees each one and in what order. With several home sites, the order decides which one a person lands on, and audience changes can take up to 24 hours to reach users. Getting the order wrong sends a frontline group to the head-office portal, or the reverse.

The rebrand reaches users without any admin action in tenants that never customised the app name, so expect help desk questions about a renamed app in Teams. The Announcements web part also pushes Teams notifications, including on mobile lock screens, to whole groups at the hand of anyone with edit rights on the home site. Make sure that editor list is a deliberate one.

## Risk assessment

**Data exposure**
- No change to who can read a home site: Microsoft states that assigning an audience doesn't grant access and site permissions control who can open the site. A home site's content reaches only people who already have at least visitor permissions.
- Announcements show in the Teams Activity tab and as mobile lock-screen notifications. Treat announcement text as visible on a locked phone.

**Security & identity**
- Anyone with edit permissions or higher on the home site can author and send announcements to up to 10 audiences. Site owners, members and visitors are managed on the site's **Membership** tab in the SharePoint admin center.
- Creating and designating home sites needs the SharePoint admin role; the mobile and desktop app configuration needs a home site owner.

**Autonomy & actions**
- No change: the updates add no automated actions. Scheduled announcements send at the time the author sets.

**Change & support**
- Noncustomised experiences in Teams change from Viva Connections to SharePoint branding, and the "Go to Connections" default content goes.
- A home site owner's configuration choice applies to all users associated with that home site, with no per-user setting.
- Delivery of an announcement to 100,000 users can take several hours, so announcements do not suit urgent alerts; Microsoft says they aren't designed for life-threatening emergencies.

## Cost and licensing

The [Set up Viva Connections](https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center) page lists the licence prerequisites. An Enterprise (E), Frontline (F) or Academic (A) licence type is needed to create an experience, and those users are limited to one. To create or use two or more experiences (up to 50), every user in the tenant must have a Microsoft Viva Suite or Viva Communications and Communities licence. The What's new page restates that organisations needing multiple home sites still need the appropriate licensing.

The same page says Microsoft removed the extra Viva licence requirement for using the Announcements feature. Microsoft's pages for these updates publish no meter or separate price for the web parts. The indirect cost is admin and author time to set audiences, order and the app configuration, and to tell users about the renamed app.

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
<tr><td data-label="Control"><strong>Which communication sites are designated as home sites</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint admin role. The cmdlet initially continues to support a single home site setup, per the Set up Viva Connections page.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › SharePoint apps › Home sites › + Add <a href="https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOHomeSite -HomeSiteUrl &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohomesite" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who owns, edits and visits a home site, and so who can send announcements</strong><br><small>Site</small><br><small class="controls__note">Announcement authors need edit permissions or higher on the home site. Add-SPOUser adds a user or security group to a SharePoint group.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › home site › Membership <a href="https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOUser -Site &lt;site URL&gt; -LoginName &lt;user&gt; -Group &lt;SharePoint group&gt;</code> <a href="https://learn.microsoft.com/microsoft-365/migration/create-sharepoint-sites-and-add-users-with-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which groups see each home site by default</strong><br><small>Site</small><br><small class="controls__note">Audience does not grant access; site permissions do. Changes can take up to 24 hours to reach users.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Home sites › home site › … › Edit audience <a href="https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which home site a person in several audiences lands on</strong><br><small>Tenant</small><br><small class="controls__note">The highest-ordered home site that matches a person's audience is shown.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Home sites › Change order <a href="https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the SharePoint app in Teams desktop opens on the home site</strong><br><small>Site</small><br><small class="controls__note">Configuration flow needs a home site owner and applies to all users associated with the home site. The cmdlet sets the Viva Connections default landing destination.</small></td><td data-label="Admin UI"><strong>SharePoint home site</strong><br>Settings cog › Manage home site › SharePoint app for Teams <a href="https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOHomeSite -HomeSiteUrl &lt;String&gt; -VivaConnectionsDefaultStart $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spohomesite" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which tabs the SharePoint app in Teams shows on mobile, and their order</strong><br><small>Site</small><br><small class="controls__note">Custom layout: Home, Dashboard and News in any order; fixed layout: Dashboard, News and Resources.</small></td><td data-label="Admin UI"><strong>SharePoint home site</strong><br>Settings cog › Manage home site › SharePoint app for Teams <a href="https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Where the app is pinned in the Teams app bar for users of a setup policy</strong><br><small>User</small><br><small class="controls__note">Teams administrator or higher. The cmdlet reference says not to use it to modify app setup policies; use the Teams admin center.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Setup policies › Global (Org-wide default) › Pinned apps › + Add apps <a href="https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAppSetupPolicy -Identity &lt;XdsIdentity&gt; -PinnedAppBarApps &lt;PinnedApp[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsappsetuppolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Home site creation, audience and order need the SharePoint admin role; the SharePoint app for Teams configuration flow needs a home site owner, and pinning needs Teams administrator or higher.
- An audience only decides which home site a person sees by default. Site permissions decide access, so set Membership on the site as well.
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

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Change & support / absence: There is no per-user setting for the home site owner's app configuration. | Found: Searched: '"SharePoint app in Teams" "per-user"'; '"SharePoint app" "configuration" "user" "override"'. Opened Configure the SharePoint app in Teams; it says 'No per-user configuration is required', not that a per-user setting does not exist. | Fix: Replace 'with no per-user setting' with 'and no per-user configuration is required', as stated at https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The updates add no automated actions. | Found: Searched: '"SharePoint home sites" "automated actions"'. Opened home-sites-improvements, announcements-web-part and Configure the SharePoint app in Teams. None states this categorical absence; the Announcements page documents scheduled sending. | Fix: Remove 'No change: the updates add no automated actions.' Retain the independently supported sentence about scheduled announcements.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; What's changing; Governance controls table / admin-path: Home sites can be designated at SharePoint admin center > Settings > SharePoint apps > Home sites > + Add. | Found: Under SharePoint apps, select Home sites ... Select either + Add or Add a home site. ... Select Use an existing communication site, and then select Next. | Fix: For designating an existing site, extend controls[0].ui.path to 'Settings > SharePoint apps > Home sites > + Add > Use an existing communication site'. Add to its note: 'Enter and validate the communication site URL, then select Save.' The existing path reaches the right panel but stops before the site-type choice. | Source: https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements
- [supported, minor] controls[2].ui; Governance controls table / admin-path: A home site's audience is configured at Settings > Home sites > home site > ... > Edit audience in the SharePoint admin center. | Found: In Settings > Home sites, select the home site. Select the three dots menu (...), and then select Edit audience. ... Scope down the audience for this home site | Fix: For the row's group-targeting control, extend controls[2].ui.path to 'Settings > Home sites > home site > ... > Edit audience > Scope down the audience for this home site'. The current path reaches the correct panel but stops before the audience choice. | Source: https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center
- [supported, minor] controls[3].ui; Governance controls table / admin-path: Home site order is changed at SharePoint admin center > Settings > Home sites > Change order. | Found: In Settings > Home sites, select Change order. Drag home sites into the order you want. Select Save. | Fix: Keep controls[3].ui.path and append to its note: 'Drag home sites into the required order, then select Save.' The printed route reaches the correct panel but does not describe the ordering control. | Source: https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center
- [supported, minor] controls[4].ui; What's changing; Governance controls table / admin-path: Desktop landing configuration is reached through the home site's Settings cog > Manage home site > SharePoint app for Teams. | Found: Select the Settings cog on the home site. Select Manage home site. Select SharePoint app for Teams. ... The custom layout sets your SharePoint home site as the landing experience | Fix: Keep controls[4].ui.path and add to its note: 'In the desktop configuration, choose Custom layout to open on the home site or Fixed layout for the predefined landing experience.' The path stops at the configuration panel. | Source: https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config
- [supported, minor] controls[5].ui; What's changing; Governance controls table / admin-path: Mobile tab configuration is reached through the home site's Settings cog > Manage home site > SharePoint app for Teams. | Found: Select the Settings cog on the home site. Select Manage home site. Select SharePoint app for Teams. This opens the configuration panel where you can set preferences for both the mobile and desktop experiences. | Fix: Keep controls[5].ui.path and add to its note: 'In the mobile configuration, choose Custom layout and drag the tabs into the desired order, or choose Fixed layout to preserve the original tabs and order.' The printed route stops at the configuration panel. | Source: https://learn.microsoft.com/viva/connections/sharepoint-teams-app-config
- [supported, minor] controls[6].ui; Governance guidance; Governance controls table / admin-path: Teams pinning is configured at Teams apps > Setup policies > Global (Org-wide default) > Pinned apps > + Add apps. | Found: Navigate to Teams admin center > Teams apps > Setup policies. Select Global (Org-wide default) ... Scroll down to Pinned apps. Select + Add apps. ... Use the two horizontal lines next to the app to drag it to the top of the app list. | Fix: Keep controls[6].ui.path and add to its note: 'Search for the configured app name, select Add next to the app and Add at the bottom of the panel, then drag the app to the required position in Pinned apps.' The path reaches the right panel but stops before adding and positioning the app. | Source: https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center
- [supported, minor] Cost and licensing: second paragraph; rationale: cost / licensing: Microsoft removed the extra Viva licence requirement for Announcements. | Found: A new Announcements web part is available. We also removed the extra Viva license requirement for using the Announcements feature. | Fix: Replace 'The same page says Microsoft removed the extra Viva licence requirement for using the Announcements feature' with 'The What's new for SharePoint home sites page says Microsoft removed the extra Viva licence requirement for using the Announcements feature.' The removal is stated there, not on Set up Viva Connections. | Source: https://learn.microsoft.com/sharepoint/homesites/home-sites-improvements
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Announcements generate mobile lock-screen Teams notifications. | Found: Users get a Teams notification displayed on the lock screen of their mobile device alerting them of a new announcement. (Teams notifications must be enabled by the user). | Fix: Add 'when the user has enabled Teams notifications' to the lock-screen notification statement. This qualification does not change the advice to treat announcement text as potentially visible on a locked phone. | Source: https://learn.microsoft.com/sharepoint/homesites/announcements-web-part
- [contradicted, minor] front matter: action / consistency: The action rating review fits a change that automatically rebrands existing experiences. | Found: action: "review"; defaultState: "on"; 'The rebrand reaches users without any admin action in tenants that never customised the app name'. The standard reserves review for optional capabilities that change nothing until chosen. | Fix: Change action from 'review' to 'prepare': the rebrand arrives without a choice and needs communication, while the low risk and cost do not require act-now.
-->
