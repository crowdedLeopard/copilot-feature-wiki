---
title: "SharePoint News: authors notify a chosen audience instead of relying on automatic notifications"
slug: "sharepoint-target-news-notifications-to-a-specific-audience"
roadmapId: 583626
topic: "modern-work"
products: ["SharePoint","Microsoft Viva"]
summary: "Authors on organisation news sites and home sites will be able to send a news post's notification only to its intended audience, including people who do not follow the site. Optional for authors; no admin action is required to start."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Users need a licence that includes SharePoint; the SharePoint service description lists News, Organization news and Audience targeting among features available across all plans that include SharePoint. Nothing specific to targeted notifications is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","sharepoint-news","home-sites","notifications","audience-targeting","gcc","gcc-high","dod"]
sources:
  - title: "SharePoint app in Teams News notifications"
    url: "https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-news-notifications"
    kind: "learn"
  - title: "Use audience targeting to personalize the SharePoint app in Teams experience"
    url: "https://learn.microsoft.com/sharepoint/homesites/use-audience-targeting-sharepoint-app-in-teams"
    kind: "learn"
  - title: "Create an organization news site"
    url: "https://learn.microsoft.com/sharepoint/organization-news-site"
    kind: "learn"
  - title: "Distribute corporate news to your organization"
    url: "https://learn.microsoft.com/sharepoint/distribute-corporate-news-to-your-organization"
    kind: "learn"
  - title: "Control notifications in the SharePoint mobile app"
    url: "https://learn.microsoft.com/sharepoint/notifications"
    kind: "learn"
  - title: "SharePoint service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: SharePoint: Target news notifications to a specific audience"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583626"
    kind: "roadmap"
  - title: "Whether the SharePoint mobile app sends notifications, including for news published (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["microsoft-viva-unread-news-notifications-in-connections","sharepoint-cross-post-sharepoint-news-to-engage","microsoft-viva-campaigns-in-sharepoint","sharepoint-updates-to-news-page-in-sharepoint-sites"]
controls:
  - governs: "Tenant-wide switch for audience-targeted news notifications"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no administrator control for this option at the time of writing (December 2026)."
  - governs: "Which sites are organisation news sites, where the option is offered"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOOrgNewsSite -OrgNewsSiteUrl <site URL>"
      docs: "https://learn.microsoft.com/sharepoint/organization-news-site"
    note: "Global Administrator or SharePoint Administrator. Get-SPOOrgNewsSite lists the sites; Remove-SPOOrgNewsSite removes one. A home site is an organisation news site automatically."
  - governs: "Whether the SharePoint mobile app sends notifications, including for news published"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Notifications > Allow notifications"
      docs: "https://learn.microsoft.com/sharepoint/notifications"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -NotificationsInSharePointEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Existing control for SharePoint mobile app notifications; not stated to govern the new targeted notifications. Not available in US government environments."
confidence: "medium"
created: "2026-12-19"
updated: "2026-12-19"
roadmapModified: "2026-12-18T23:15:16"
changes:
  - date: "2026-12-19"
    note: "New briefing: planned option for news authors to notify a chosen audience, with the existing news-site and notification controls."
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-19"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 44
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "a394d1500d0f31deaf6d88c666052798"
---

## What's changing

Microsoft plans to let authors of news posts on organisation news sites, including home sites, choose to notify only the intended audience of a post instead of using SharePoint's automatic notifications. The roadmap item states that readers will no longer need to follow the site to be notified. Microsoft Learn does not describe this option yet, so what follows about its behaviour is the roadmap's description.

Today, news notifications in the SharePoint app in Teams go to people who follow the site or work closely with the author, and Microsoft documents that they already honour an audience the author sets on the post: "Only users part of the selected Microsoft 365 audience(s) specified receive notifications." The new option, as the roadmap describes it, changes who is reached: the audience itself, rather than followers filtered by audience. Organisation news sites are the sites a SharePoint Administrator marks as authoritative for news, and a communication site set as the organisation's home site is configured as one automatically.

The roadmap item is **In development**, with a target of **January CY2027**, for General Availability on Desktop and Web, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Microsoft has not said through which channel (Teams, the SharePoint mobile app, email) the targeted notifications will be delivered.

## Why it matters

This turns audience targeting from a filter on who sees news into a way of pushing news to people. A communicator who targets a large Microsoft Entra group will reach everyone in it, whether or not they follow the site, so the groups used as audiences, and how accurate their membership is, start to decide who gets interrupted. Badly maintained or overly broad groups will mean notifications to the wrong people.

The roadmap describes this as a choice each author makes, so nothing changes until an author uses it; existing automatic notifications continue as they are. The decisions for administrators are which sites are organisation news sites, since the option is scoped to them, and which groups communicators should target.

## Risk assessment

**Data exposure**
- Audience targeting is not a permission. Microsoft documents that it "filters content and isn't a security measure", so a post targeted at a group is still readable by anyone with access to the site. For existing Teams notifications, Microsoft lists access to the post as a condition of being notified; it has not said whether the new option applies the same condition.

**Security & identity**
- Audiences are Microsoft Entra groups (security groups, Microsoft 365 Groups and dynamic groups are supported for audience targeting). Who receives a notification therefore depends on group membership, which is managed outside SharePoint.

**Autonomy & actions**
- No change: the option sends notifications when an author chooses it; it does not act on its own.

**Change & support**
- Users may receive news notifications from sites they do not follow and ask the help desk why. In Teams, users can switch SharePoint notification types on or off under **Settings > Notifications and activity > SharePoint**.
- Microsoft documents no organisation-wide way for an administrator to control SharePoint app in Teams notifications, so volume is governed by who authors on organisation news sites and which groups they target.

## Cost and licensing

Users need a licence that includes SharePoint. The SharePoint service description lists News, Organization news and Audience targeting among the major features available across all plans that include SharePoint (Small Business, Enterprise, Education, GCC, GCC-High and DoD plans) and all SharePoint standalone plans.

Microsoft documents no separate licence, meter or charge for targeted news notifications at the time of writing (December 2026). The indirect cost is people's time: agreeing audience groups with corporate communications, keeping their membership accurate and briefing authors.

## Scope

- **Who uses it:** authors of news posts on organisation news sites and home sites, per the roadmap. Anyone with permission to create pages on a site can author news posts there.
- **Who receives it:** the audience the author chooses, per the roadmap; audiences in SharePoint are Microsoft Entra groups.
- **Who configures it:** organisation news sites are set by a Global Administrator or SharePoint Administrator in SharePoint Online PowerShell; audience targeting is enabled per pages library on each site.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap lists them.
- **Platforms:** Desktop and Web.
- **Rollout:** In development, General Availability targeted for January CY2027.

## Governance guidance

### Before rollout
- Run Get-SPOOrgNewsSite to list the organisation news sites, since the roadmap scopes the option to those sites and home sites, and remove any that should not publish organisation-wide news with Remove-SPOOrgNewsSite.
- Review who can create pages on each organisation news site, because those people are the authors who will be able to choose the audience.
- Agree with corporate communications which Microsoft Entra groups may be used as audiences, and check those groups' membership is current.
- Brief authors that audience targeting filters content and does not restrict access to the post.

### At rollout
- Confirm with site owners that audience targeting is enabled on the pages library of each organisation news site, which Microsoft requires for targeting news posts today.
- Publish a test post targeted at a small group and confirm which channel the notification arrives on and that people outside the group are not notified.
- Tell the help desk that users may now receive news notifications from sites they do not follow, and where users can switch SharePoint notifications in Teams.

### After rollout
- Collect feedback from communicators and recipients on notification volume and adjust which groups are approved as audiences.
- Watch the SharePoint Learn pages and Message center for an administrator control over targeted notifications.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for audience-targeted news notifications</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no administrator control for this option at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which sites are organisation news sites, where the option is offered</strong><br><small>Site</small><br><small class="controls__note">Global Administrator or SharePoint Administrator. Get-SPOOrgNewsSite lists the sites; Remove-SPOOrgNewsSite removes one. A home site is an organisation news site automatically.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOOrgNewsSite -OrgNewsSiteUrl &lt;site URL&gt;</code> <a href="https://learn.microsoft.com/sharepoint/organization-news-site" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the SharePoint mobile app sends notifications, including for news published</strong><br><small>Tenant</small><br><small class="controls__note">Existing control for SharePoint mobile app notifications; not stated to govern the new targeted notifications. Not available in US government environments.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Notifications › Allow notifications <a href="https://learn.microsoft.com/sharepoint/notifications" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -NotificationsInSharePointEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no tenant switch for this option at the time of writing (December 2026). The SharePoint app in Teams notifications page states that there is no organisation-wide method for an administrator to control those notifications.
- **Allow notifications** in the SharePoint admin center covers notifications in the SharePoint mobile app, including news published. The page says these notifications aren't available for US government environments. Whether it governs the new targeted notifications is not stated.
- Organisation news sites are set in PowerShell by a Global Administrator or SharePoint Administrator; a communication site set as the home site becomes one automatically.
- Audience targeting itself is a site-owner setting, enabled for each pages library that holds the news to be targeted.

## Open questions

- Through which channel will targeted notifications be delivered: Teams, the SharePoint mobile app, email, or several? Watch the SharePoint app in Teams News notifications page.
- Will the option notify only audience members who already have access to the post, as existing Teams news notifications do?
- Will administrators get a tenant or site setting to turn the option off or limit who can use it? Watch Message center for this roadmap item.
- Is there a limit on the number or size of groups an author can target in one notification?
- Will the SharePoint mobile app's **Allow notifications** setting apply to these notifications, and will they reach GCC High and DoD users, given that the mobile app's notifications are not available in US government environments?

<!-- rationale
risk: Low. Each author chooses whether to use the option, and Microsoft documents audience targeting as a content filter, not a permission: who can open the post is still decided by site permissions.
cost: Low. News, organisation news and audience targeting are listed as SharePoint features across all plans that include SharePoint; the cost is briefing communicators and agreeing audience groups. Nothing feature-specific is published.
impact: Medium. Corporate communicators on organisation news sites decide who is notified, and the people in the groups they pick may receive notifications for sites they have never followed.
-->

<!-- verifier-findings (2026-12-19, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; rationale: risk / behaviour: A targeted post is readable by anyone with access to the site, with site permissions deciding who can open it. | Found: When you assign unique permissions to sites, libraries, and items, those items no longer inherit permissions from their parent site. | Fix: Replace 'so a post targeted at a group is still readable by anyone with access to the site' with 'so targeting a post does not change its access permissions'. In the risk rationale, replace 'who can open the post is still decided by site permissions' with 'who can open the post is still decided by its access permissions'. | Source: https://learn.microsoft.com/sharepoint/understanding-permission-levels
- [contradicted, blocker] Risk assessment: Security & identity / behaviour: Audience group membership is managed outside SharePoint. | Found: If you're on a team site, follow these steps: 1. Select members. ... 2. In the Group membership dialog, select Add members. | Fix: Remove ', which is managed outside SharePoint' from the sentence. Microsoft documents membership management from SharePoint team sites; the remaining statement that notification recipients depend on group membership can stay. | Source: https://learn.microsoft.com/sharepoint/customize-sharepoint-site-permissions
- [unsupported, major] Why it matters / behaviour: A communicator targeting a large Microsoft Entra group will reach everyone in it. | Found: Searched: SharePoint audience targeted news notifications recipient permissions everyone group channel limit. Read the roadmap, Teams news notifications and audience-targeting guidance; none guarantees delivery to every member for the new option. | Fix: Replace 'A communicator who targets a large Microsoft Entra group will reach everyone in it, whether or not they follow the site' with 'The roadmap says readers will no longer need to follow the site to be notified'. Keep the subsequent analysis about audience membership.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Existing SharePoint app in Teams news notifications include posts from followed sites or people the recipient works closely with. | Found: News is published to a SharePoint team or communication site a user follows or by someone a user works closely with. | Fix: Add: 'Microsoft's troubleshooting page describes this differently: news published to a site you follow or that someone who works closely with you follows.' Cite https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/disable-sharepoint-news-notifications. | Source: https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-news-notifications
- [supported, minor] Governance controls / role: Enabling audience targeting for a pages library is a site-owner setting. | Found: You must be the site owner to enable audience targeting for a library for the first time. | Fix: Add https://support.microsoft.com/office/target-navigation-news-files-links-and-web-parts-to-specific-audiences-33d84cb6-14ed-4e53-a426-74c38ea32293 to sources for the site-owner requirement. | Source: https://support.microsoft.com/office/target-navigation-news-files-links-and-web-parts-to-specific-audiences-33d84cb6-14ed-4e53-a426-74c38ea32293
- [supported, minor] Risk assessment: Change & support; Governance guidance: At rollout / admin-path: Teams users can switch specific SharePoint notification types under Settings > Notifications and activity > SharePoint. | Found: On Teams desktop and web, specific notification types can be selectively enabled or disabled under Settings > Notifications and activity > SharePoint. | Fix: Keep the cited path, but add: 'Microsoft's troubleshooting page instead gives Settings > Notifications and activity > Apps > Viva Connections.' Cite https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/disable-sharepoint-news-notifications. | Source: https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-news-notifications
- [contradicted, minor] Governance guidance; Governance controls / consistency: The checklist asks readers to review controls that have no corresponding controls-table rows. | Found: Review who can create pages ... check those groups' membership ... Confirm ... audience targeting is enabled ... where users can switch SharePoint notifications in Teams. The table covers only the tenant switch, organisation news sites and mobile notifications. | Fix: The checklist's page-creation permissions review, audience-group membership check, pages-library targeting check and Teams user-notification setting have no corresponding rows. Remove these checklist instructions to align the checklist with the existing table; do not add control rows in this correction.
-->
