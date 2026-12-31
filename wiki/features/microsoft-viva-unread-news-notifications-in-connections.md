---
title: "Viva Connections: weekly notification in Teams linking users to unread SharePoint news"
slug: "microsoft-viva-unread-news-notifications-in-connections"
roadmapId: 498323
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Teams users get a weekly Viva Connections notification pointing to SharePoint news they missed, shown under an \"unread\" pill on the News tab. Microsoft documents no tenant-wide switch for Connections notifications; brief users and the service desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Viva Connections. The Microsoft Viva service description says Viva Connections is available to all Microsoft 365 or Office 365 enterprise plan users; nothing specific to the unread-news notification is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["viva-connections","sharepoint-news","notifications","teams","mobile","app-management"]
sources:
  - title: "Microsoft Viva: Unread News Notifications in Connections"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498323"
    kind: "roadmap"
  - title: "Disable SharePoint News notifications in Teams"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/disable-sharepoint-news-notifications"
    kind: "learn"
  - title: "The news reader in Viva Connections"
    url: "https://learn.microsoft.com/sharepoint/homesites/news-reader"
    kind: "learn"
  - title: "Microsoft Viva service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description"
    kind: "learn"
  - title: "Admin roles and tasks in Microsoft Viva"
    url: "https://learn.microsoft.com/viva/microsoft-viva-admin-roles"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Set-CsTeamsNotificationAndFeedsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsnotificationandfeedspolicy"
    kind: "learn"
videos: []
related: ["sharepoint-ai-overview-for-sharepoint-news-posts-in-the-sharepoint-app-for-teams","microsoft-teams-scoped-search-for-sharepoint-app-in-teams-viva-connections","app-management","microsoft-viva-search-in-viva-connections-on-ios-and-android-tablet"]
controls:
  - governs: "Organisation-wide switch for Viva Connections notifications, including the weekly unread-news notification"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states there is no organisation-wide method for an administrator to control Viva Connections notifications."
  - governs: "Whether the Viva Connections app is allowed or blocked for the organisation"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <Application ID> -IsBlocked $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Blocks the whole app, not only the notification. Needs Teams Administrator. The reference's examples label -IsBlocked $true as unblocking, so test the value first."
  - governs: "Which Viva Connections notification types a user receives on Teams desktop and web"
    scope: "user"
    ui:
      surface: "Microsoft Teams (user settings)"
      path: "Settings > Notifications and activity > Apps > Viva Connections"
      docs: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/disable-sharepoint-news-notifications"
    api: null
    note: "Set by each user; Microsoft says these settings are also respected on Teams mobile. Whether the weekly notification is its own type is not documented."
  - governs: "Whether push notifications from all Teams apps, including Viva Connections, reach a user's Teams mobile app"
    scope: "user"
    ui:
      surface: "Microsoft Teams mobile (user settings)"
      path: "Settings > Notifications > General Activity > Apps on Teams"
      docs: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/disable-sharepoint-news-notifications"
    api: null
    note: "Covers all Teams apps, not Connections alone; notifications still appear in the Teams activity feed."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-12-11"
    note: "New briefing: weekly unread-news notification in Viva Connections, the record's conflicting Launched and delayed wording, and the user-only notification controls."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 49 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 51
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "86408a2befb7a1f4024fb0cde7d0d76a"
---

## What's changing

Viva Connections, the employee experience app in Microsoft Teams, sends each user a weekly notification that links to relevant SharePoint news they might have missed in the preceding week. The roadmap item states that the notification arrives in the Connections app in Teams on mobile and desktop, and that the unread news is listed in the **News** tab of the Connections app under an "unread" pill. Microsoft's Viva admin roles page now calls the app "the SharePoint app in Teams, formerly Viva Connections".

Microsoft Learn does not describe this notification yet, so what follows about its behaviour is the roadmap's description. The roadmap names no admin step to enable it: users "will receive" it. Learn documents the surrounding behaviour. The Viva Connections app is preinstalled for all Teams users, it already notifies users about SharePoint News (news on sites they follow, boosted news targeted to them, and reactions to their own posts), and its notifications follow each user's Teams notification settings, including Quiet Hours. The News tab's news reader is a system-driven feed drawn from the user's followed, frequent and trending sites, the home site, organisation news sites and people they work with, filtered by audience membership.

The roadmap record shows the item as **Launched**, General Availability, with a target of March CY2026, for Worldwide (Standard Multi-Tenant) on Android, iOS and Desktop. Its description still opens with "After further review, this has been delayed to a later date." The two disagree, so confirm in a pilot whether users in your tenant receive the notification yet.

## Why it matters

This adds a recurring, Microsoft-generated notification to every Teams user's activity feed, on top of the per-post SharePoint News notifications Connections already sends. If nobody acts, users get it weekly, and Microsoft's troubleshooting article states there is no organisation-wide method for an administrator to control Viva Connections notifications. The documented ways to quieten it are each user's own Teams settings, or blocking the whole Connections app.

For intranet owners the change is an opportunity as well as a support question: news that users skipped gets a second prompt each week. Expect questions to the service desk ("what is this weekly notification, and how do I stop it?") and prepare the answer before users ask.

## Risk assessment

**Data exposure**
- The notification links to SharePoint news in the Connections News tab. The news reader filters posts by the user's audience memberships; Microsoft has not described how the "unread" view chooses which posts count as relevant. No new data source is described in the roadmap item.

**Security & identity**
- No change: the roadmap describes no new permission, sign-in or app consent.

**Autonomy & actions**
- The notification only links to content; nothing is posted, changed or shared on the user's behalf.

**Change & support**
- Users cannot switch off Viva Connections notifications alone on Teams mobile: the mobile setting turns off push notifications for all Teams apps, and disabled notifications still appear in the Teams activity feed.
- With no tenant-wide switch, the documented administrator lever is blocking the Viva Connections app in the Teams admin center, which blocks the whole app for users, not only the notification.

## Cost and licensing

**Licence.** The Microsoft Viva service description states that Viva Connections is available to all Microsoft 365 or Office 365 enterprise plan users. The weekly notification is part of the Connections app, and Microsoft publishes no separate licence for it.

**Meter and caps.** No meter or charge for this notification is published.

**Indirect costs.** Service desk time answering questions about the new notification, and updating user guidance with the Teams notification settings in the controls table.

## Scope

- **Users:** Teams users with the Viva Connections app, which Microsoft states is preinstalled for all Teams users.
- **Platforms:** Android, iOS and Desktop, as the roadmap record lists them; the roadmap names Teams on mobile and desktop.
- **Clouds:** Worldwide (Standard Multi-Tenant) only on the roadmap record. US Government clouds are not listed.
- **Roles:** blocking the app needs access to the Teams admin center, which Microsoft says requires the Teams Administrator role (some higher-privilege roles can also do it). Notification types are set by each user.
- **Status:** Launched (General Availability), target March CY2026, while the description says the feature was delayed.

## Governance guidance

### Before rollout
- Check in a pilot account's Teams client whether the weekly unread-news notification and the "unread" pill on the Connections News tab have arrived, given the record's conflicting status.
- Brief the service desk on the user settings path Settings > Notifications and activity > Apps > Viva Connections on Teams desktop and web.
- Agree with intranet owners which news should reach users, since home site, organisation news site and boosted posts are prioritised in the news reader.

### At rollout
- Tell users what the weekly notification is and how to change Viva Connections notification types in their own Teams settings.
- Explain to mobile users that the Teams mobile setting Apps on Teams turns off push notifications for all Teams apps, not only Connections.

### After rollout
- Track service desk tickets about Connections notifications to judge whether the noise needs a wider response.
- Reserve blocking the Viva Connections app in Teams admin center > Teams apps > Manage apps for tenants that do not use Connections at all, because it blocks the whole app.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Organisation-wide switch for Viva Connections notifications, including the weekly unread-news notification</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states there is no organisation-wide method for an administrator to control Viva Connections notifications.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Viva Connections app is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">Blocks the whole app, not only the notification. Needs Teams Administrator. The reference's examples label -IsBlocked $true as unblocking, so test the value first.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;Application ID&gt; -IsBlocked $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Viva Connections notification types a user receives on Teams desktop and web</strong><br><small>User</small><br><small class="controls__note">Set by each user; Microsoft says these settings are also respected on Teams mobile. Whether the weekly notification is its own type is not documented.</small></td><td data-label="Admin UI"><strong>Microsoft Teams (user settings)</strong><br>Settings › Notifications and activity › Apps › Viva Connections <a href="https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/disable-sharepoint-news-notifications" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether push notifications from all Teams apps, including Viva Connections, reach a user's Teams mobile app</strong><br><small>User</small><br><small class="controls__note">Covers all Teams apps, not Connections alone; notifications still appear in the Teams activity feed.</small></td><td data-label="Admin UI"><strong>Microsoft Teams mobile (user settings)</strong><br>Settings › Notifications › General Activity › Apps on Teams <a href="https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/disable-sharepoint-news-notifications" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft's troubleshooting article states that there is no organisation-wide method for an administrator to control Viva Connections notifications, so the first row has no path on either side. The user-side rows are each person's own Teams settings. The Teams notifications and feeds policy (Set-CsTeamsNotificationAndFeedsPolicy) has parameters for suggested and trending feeds, and its reference lists no parameter for Viva Connections notifications at the time of writing (December 2026).

Blocking the app needs the Teams Administrator role. In a tenant not yet migrated to unified app management, Microsoft says to allow or block the app in both the Teams admin center and the Integrated apps page of the Microsoft 365 admin center.

## Open questions

- Has the weekly unread-news notification shipped, given that the roadmap record says Launched but its description says the feature was delayed? Watch the roadmap item and Message center.
- How does Connections decide which unread posts are "relevant" enough to count, and does it apply the same audience targeting as the News tab? Watch the news reader page on Microsoft Learn.
- Will the weekly notification appear as its own type under Settings > Notifications and activity > Apps > Viva Connections, so users can turn it off without losing other Connections notifications?
- Will Microsoft add a tenant-level control for Viva Connections notifications? Watch the Disable SharePoint News notifications in Teams article.

<!-- rationale
risk: Low. The notification points users to SharePoint news in the Connections News tab rather than adding a new data source; the main exposure is notification noise that users tune in their own Teams settings, because Microsoft states there is no organisation-wide method to control Connections notifications.
cost: Low. Viva Connections is available to all Microsoft 365 or Office 365 enterprise plan users and no separate licence or meter is published for this notification; the cost is service desk time and user communication.
impact: High. The Viva Connections app is preinstalled for all Teams users, and the roadmap item says users will receive the notification weekly on desktop and mobile.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The notification only links to content and performs no posting, changing or sharing on the user's behalf. | Found: Searched: Viva Connections weekly unread notification relevance audience targeting automatic posting sharing; Viva Connections unread news notifications. Read roadmap, news-reader and both notification articles; they describe links, not a guarantee of no actions on the user's behalf. | Fix: Replace the bullet with: 'The roadmap describes a notification linking users to relevant SharePoint news.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance guidance: Before rollout; Governance controls: rendered row; Open questions / admin-path: Desktop and web users control Connections notification types at Settings > Notifications and activity > Apps > Viva Connections. | Found: On Teams desktop and in Teams on the web, you can selectively enable or disable specific notification types under Settings > Notifications and activity > Apps > Viva Connections. | Fix: Keep the cited path and add to controls[2].note: 'Microsoft also documents Settings > Notifications and activity > SharePoint at https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-news-notifications; the two articles give different paths.' | Source: https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/disable-sharepoint-news-notifications
- [supported, minor] controls[3].ui; Governance controls: rendered row / admin-path: Teams mobile exposes the Apps on Teams push-notification toggle at Settings > Notifications > General Activity > Apps on Teams. | Found: you can toggle all push notifications (including Viva Connections) in the Teams mobile app under Settings > Notifications > General Activity > Apps on Teams. | Fix: Keep the cited path and add to controls[3].note: 'Microsoft also documents iOS: Settings > Notifications > Custom > Notify me for > Apps on Teams; Android: Settings > Notifications > Custom > Teams - General > Apps on Teams at https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-news-notifications. The two articles give different paths.' | Source: https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/disable-sharepoint-news-notifications
-->
