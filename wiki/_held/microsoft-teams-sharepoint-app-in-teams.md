---
title: "Microsoft Teams: SharePoint page and news links open in the SharePoint app in Teams on mobile"
slug: "microsoft-teams-sharepoint-app-in-teams"
roadmapId: 567314
topic: "modern-work"
products: ["Microsoft Teams","SharePoint"]
summary: "On Teams for iOS and Android, SharePoint page and news links in chats and channels will open inside the SharePoint app in Teams instead of the mobile browser. No admin action is needed to receive it; tell users and helpdesk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's setup page says users with an Enterprise (E), Frontline (F) or Academic (A) licence can create and use one SharePoint app in Teams experience; two or more need Viva Suite or Viva Communications and Communities for every user."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","sharepoint","viva-connections","sharepoint-news","mobile","ios","android","app-management","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 567314"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567314"
    kind: "roadmap"
  - title: "Overview of the SharePoint app in Teams"
    url: "https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview"
    kind: "learn"
  - title: "Set up Viva Connections"
    url: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    kind: "learn"
  - title: "Understand how security works in Microsoft Viva"
    url: "https://learn.microsoft.com/viva/viva-security"
    kind: "learn"
  - title: "Configure the SharePoint app in Teams"
    url: "https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-app-config"
    kind: "learn"
  - title: "Set-CsTeamsMobilityPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmobilitypolicy"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Whether the SharePoint app in Teams is allowed or blocked for the organisation (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the SharePoint app in Teams is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["app-management","microsoft-teams-scoped-search-for-sharepoint-app-in-teams-viva-connections","sharepoint-updates-to-sharepoint-home-sites","sharepoint-new-mobile-experience-on-ios-and-android"]
controls:
  - governs: "Whether the SharePoint app in Teams is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Removes the whole app, not only the link behaviour. Before unified app management migration, allow it here and in Integrated apps (Microsoft 365 admin center); after, either admin centre can manage availability."
  - governs: "Which users and groups can use the SharePoint app in Teams (Everyone, Specific users or groups, No one)"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Changes take up to 24 hours; rarely up to six days to reach the client. Before migration to unified app management, also allow in Integrated apps. -AppAssignmentType also accepts UsersandGroups and Noone."
  - governs: "Whether SharePoint page and news links in Teams mobile open in the SharePoint app or the browser"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this change is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-11-03T00:14:11"
changes:
  - date: "2026-12-07"
    note: "New briefing: SharePoint page and news links in Teams mobile open in the SharePoint app in Teams; rolling out, target November CY2026."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: app access now notes that, before migration to unified app management, the app must also be allowed under Integrated apps in the Microsoft 365 admin center; availability timing adds the rare six-day delay."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-16"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "1d60fa29b53c4a71c65f271004a0de9e"
---

## What's changing

On Teams for iOS and Android, when a user who has access to the SharePoint app in Teams taps a link to a SharePoint page or news post in a chat or channel, the link will open inside the SharePoint app in Teams (if available) instead of the mobile browser. The roadmap item describes this as the behaviour for those users and names no setting to turn it on.

The SharePoint app in Teams, formerly Viva Connections, brings SharePoint into Teams and is built on SharePoint home site technology. Microsoft Learn does not describe this link-handling change yet, so what follows about its behaviour is the roadmap's description. The record does not say what happens for users without access to the app, or for links to other SharePoint content such as files and lists.

The roadmap item is **Rolling out**, with a target of November CY2026, for General Availability on Android and iOS in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

Users who are used to SharePoint news and pages opening in Safari, Chrome or Edge on their phone will now stay inside Teams. That is mostly a convenience, but it moves where people read intranet content and where they look when something does not load, so expect questions to the helpdesk about where the browser went.

If nobody acts, the roadmap's behaviour applies to everyone who has access to the SharePoint app in Teams. Because the roadmap ties the change to that access, the app's availability decides who sees it. To allow access before migration to unified app management, allow the app in both Teams admin center and Integrated apps in Microsoft 365 admin center. After migration, either admin centre can manage availability.

## Risk assessment

**Data exposure**
- No new data is reached: the link opens the same SharePoint page, and Microsoft says security for the app is largely inherited from Microsoft 365, SharePoint and Teams. Site permissions still decide what a user can open.

**Security & identity**
- Links that opened in the mobile browser will open inside Teams. Confirm how sign-in and session controls apply to pages opened this way on your managed devices before relying on browser-based policies for these links.

**Autonomy & actions**
- No change: the feature only changes where a link a user taps is opened.

**Change & support**
- Users lose the browser view for these links by default. Microsoft Learn documents no tenant setting at the time of writing (December 2026) that sends SharePoint page and news links back to the browser while keeping the app available.
- Frontline users who see the tailored apps experience have the app pinned first in the Teams app bar, so they are the group most likely to meet this.

## Cost and licensing

The SharePoint app in Teams is set up from a SharePoint home site. Microsoft's setup page (Set up Viva Connections) says users with an Enterprise (E), Frontline (F) or Academic (A) licence are limited to creating and using one experience, and that creating or using two or more (up to 50) needs a Microsoft Viva Suite or Viva Communications and Communities licence for every user in the tenant.

The roadmap item names no separate licence or charge for this link change, and Microsoft has published no price specific to it. The indirect cost is communication to mobile users and helpdesk time.

## Scope

- **Users:** those who have access to the SharePoint app in Teams, per the roadmap item.
- **Platforms:** Teams on Android and iOS.
- **Content:** SharePoint page and news links posted in Teams chats and channels.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Roles:** Microsoft's setup page lists Teams administrator permissions to pin the app in the Teams admin center and SharePoint administrator permissions to manage home sites and experiences.
- **Rollout:** Rolling out, target November CY2026.

## Governance guidance

### Before rollout
- Check who has access to the SharePoint app in Teams on its Users and groups tab in the Teams admin center, since the roadmap limits the change to those users. If your organisation is not migrated to unified app management, check the Integrated apps page in the Microsoft 365 admin center as well.
- Decide whether the app should be allowed for the whole organisation or only for specific users and groups, and set it with Edit availability. Before migration to unified app management, allow the app in both Teams admin center and Integrated apps in Microsoft 365 admin center.
- Brief the helpdesk that SharePoint news and page links tapped in Teams on iOS and Android now open inside Teams.

### At rollout
- Tell mobile users, frontline workers first, that SharePoint news links in chats and channels open in the SharePoint app in Teams.
- Test a news link and a page link from a chat on a managed iOS device and an Android device to confirm how sign-in behaves in your configuration.

### After rollout
- Record helpdesk calls about SharePoint links on Teams mobile to judge whether users need guidance.
- Watch Message center for a setting that controls where these links open.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the SharePoint app in Teams is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Removes the whole app, not only the link behaviour. Before unified app management migration, allow it here and in Integrated apps (Microsoft 365 admin center); after, either admin centre can manage availability.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use the SharePoint app in Teams (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">Changes take up to 24 hours; rarely up to six days to reach the client. Before migration to unified app management, also allow in Integrated apps. -AppAssignmentType also accepts UsersandGroups and Noone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether SharePoint page and news links in Teams mobile open in the SharePoint app or the browser</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this change is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Availability changes take up to 24 hours to take effect; in rare cases, changes can take up to six days to appear in the client. Blocking or narrowing the SharePoint app in Teams removes the whole app for those users, not just the link behaviour, so it is a blunt instrument for this change.

The Teams mobility policy has a LinksInTeams parameter (Set-CsTeamsMobilityPolicy) that controls the availability of browser choice options in Teams Mobile; its reference does not mention the SharePoint app in Teams, so it is not a documented control over this change.

Microsoft's setup page names Teams administrator permissions for pinning the app in the Teams admin center.

## Open questions

- Is there, or will there be, a tenant or policy setting that keeps SharePoint page and news links opening in the mobile browser? Watch Message center and the SharePoint app in Teams pages on Microsoft Learn.
- Does the LinksInTeams setting in the Teams mobility policy have any effect on SharePoint links once this change lands?
- Which SharePoint link types count as page or news links, and do links to files, lists or other sites keep their current behaviour?
- How does the change behave on devices with Intune app protection policies that steer links to a protected browser?

<!-- rationale
risk: Low. The link opens the same SharePoint page in a different place; the SharePoint app in Teams inherits its security from Microsoft 365, SharePoint and Teams, so nobody reaches content they could not open before.
cost: Low. The SharePoint app in Teams comes with Enterprise, Frontline or Academic licences for one experience; the only cost the sources show is communication and helpdesk time.
impact: Medium. Teams mobile users who tap SharePoint page or news links in chats and channels see them open inside Teams rather than in their browser.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2]; Risk assessment: Change & support; Governance controls; Open questions / absence: Microsoft documents no policy control for keeping these Teams mobile links opening in the browser while the app remains available. | Found: When set to UseUserDefaults, links open using the user's system default browser settings. Possible values are: OfferBrowserOptions, UseUserDefaults. | Fix: Replace the no-control assertions and the claim that LinksInTeams is not a documented control with: "The Teams mobility policy's LinksInTeams parameter controls browser choice in Teams Mobile. Microsoft documents that UseUserDefaults opens links using the user's system default browser settings." In the existing controls[2] row, set api to {"kind":"powershell","call":"Set-CsTeamsMobilityPolicy -Identity <policy> -LinksInTeams UseUserDefaults","docs":"https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmobilitypolicy"}, set governs to "Browser choice for links in Teams Mobile", set scope to "user", and replace its note with "UseUserDefaults opens links using the user's system default browser settings; OfferBrowserOptions offers browser choices in Teams Mobile settings and when tapping links." Keep ui null. Replace the first two Open questions bullets with the advice "Test the documented LinksInTeams browser policy with SharePoint page and news links during rollout." The reference describes links generally and does not exclude SharePoint links; lack of the app's name is not evidence that the general control is inapplicable. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmobilitypolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Open questions: Intune app protection policies / applicability: Intune app protection policies can steer web links from managed apps to a protected browser. | Found: The IT administrator can require all web links in Intune-managed apps to be opened using Microsoft Edge. | Fix: Add https://learn.microsoft.com/intune/app-management/protection/overview to sources for the protected-browser premise; retain the question about interaction with the new in-Teams routing. | Source: https://learn.microsoft.com/intune/app-management/protection/overview
- [contradicted, minor] front matter: impact; rationale: impact / consistency: The medium impact rating fits the standard for this change in default link-opening behaviour. | Found: impact: "medium"; rationale: "see them open inside Teams rather than in their browser." The standard defines high as "most users, or a change to default behaviour" and medium as "specific roles such as makers, analysts or one business unit". | Fix: Set impact to "high" and replace its rationale with "High. The default opening behaviour for SharePoint page and news links changes for Teams mobile users who have access to the SharePoint app in Teams."
-->
