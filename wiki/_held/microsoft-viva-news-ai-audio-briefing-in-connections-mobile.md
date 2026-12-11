---
title: "Viva Connections: AI audio briefing of top news in Teams mobile"
slug: "microsoft-viva-news-ai-audio-briefing-in-connections-mobile"
roadmapId: 498233
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Teams mobile users on iOS and Android can play an AI audio overview of the top 10 news items in Viva Connections. Microsoft documents no audio-specific switch or licence; tell communicators and decide who has the app."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Learn says an Enterprise (E), Frontline (F), or Academic (A) license type is needed to create a Viva Connections experience, and users with one are limited to one experience. Licensing specific to the audio briefing is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-connections","sharepoint-news","audio-overview","mobile","teams"]
sources:
  - title: "Microsoft 365 Roadmap 498233"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498233"
    kind: "roadmap"
  - title: "The news reader in Viva Connections"
    url: "https://learn.microsoft.com/sharepoint/homesites/news-reader"
    kind: "learn"
  - title: "Overview of the SharePoint app in Teams"
    url: "https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview"
    kind: "learn"
  - title: "Set up Viva Connections in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Which users can use the SharePoint app in Teams (Viva Connections): everyone, specific users or groups, or no one (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Which users can use the SharePoint app in Teams (Viva Connections): everyone, specific users or groups, or no one (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["microsoft-viva-ai-audio-overview-support-for-pages-and-additional-languages","sharepoint-ai-overview-for-sharepoint-news-posts-in-the-sharepoint-app-for-teams","microsoft-viva-unread-news-notifications-in-connections"]
controls:
  - governs: "Which users can use the SharePoint app in Teams (Viva Connections): everyone, specific users or groups, or no one"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -AppAssignmentType UsersAndGroups -OperationType Add -Groups <group-ids>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Governs the whole app, not the audio briefing alone. Changes take up to 24 hours; in rare cases up to six days to reach the client."
  - governs: "Tenant-wide or per-user switch for the AI audio briefing of top news"
    scope: "tenant"
    ui: null
    api: null
    note: "Viva feature access management lists no Viva Connections feature, and Set-SPOTenant lists no such parameter, at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-11T23:30:17"
changes:
  - date: "2026-12-11"
    note: "New briefing: AI audio briefing of top news in Viva Connections on Teams mobile, with app availability as the nearest documented control."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 41
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "187d440c5be4f640672c0d636e8f9e4a"
---

## What's changing

The roadmap item states that the Viva Connections app in Teams mobile on iOS and Android gains an AI-generated audio overview of the top 10 news items in the news reader, played as 10 audio clips one after another so that users can catch up on news hands-free. Microsoft Learn does not describe this audio briefing at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

The [news reader](https://learn.microsoft.com/sharepoint/homesites/news-reader) is the **News** tab of the Connections experience, which Learn now calls the [SharePoint app in Teams, formerly Viva Connections](https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview). It shows SharePoint news posts from the user's followed, frequent and trending sites, the home site, organisation news sites and people they work with, filtered by the user's audience memberships. Its documented AI feature is a text **Summarize top news** button, which Learn says is currently only available through the desktop version of Microsoft Teams and is rolling out to users with a Microsoft 365 Copilot license. The roadmap does not say how the audio briefing is started, which languages it covers, or which users see it.

The roadmap item is Launched, with a target of September CY2025, for General Availability on Android and iOS, in Worldwide (Standard Multi-Tenant). No Message Center post was supplied with this item.

## Why it matters

This is a new way to consume SharePoint news, not a new place where news is published or a change to who can read it. The audio is generated from the posts, so communicators who publish legally reviewed or sensitive announcements should expect some mobile readers to hear an AI rendition instead of reading the post, and may want to say that the post remains the authoritative version.

Microsoft has not stated what happens on arrival: whether every user of the app on Teams mobile sees the audio briefing, or only users with a particular licence. No source says that existing news, permissions or audience targeting change. The decision an administrator can take today is who has the SharePoint app in Teams at all, because Microsoft Learn documents no switch for the audio briefing itself.

## Risk assessment

**Data exposure**
- The roadmap describes audio made from the top news items in a feed that Learn says is filtered by the user's audience memberships; no new data source or sharing is described. Where the audio is generated and whether clips are kept is not described (see Open questions).

**Security & identity**
- No change described: the roadmap names no new permission, identity or sharing setting.

**Autonomy & actions**
- No change described: the user plays the briefing and the roadmap describes nothing done to content.

**Change & support**
- A generated audio overview can drop or reword detail, so authors of high-stakes news should know mobile readers may hear it instead of the post.
- Learn says the text news summary is currently only on Teams desktop, while this audio briefing is planned for Teams mobile, so expect questions about which device offers which summary.
- Microsoft Learn documents no tenant or per-user switch for the audio briefing at the time of writing (December 2026); the nearest documented lever is availability of the whole app (row 1).

## Cost and licensing

**Licence.** The [Set up Viva Connections](https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center) page says an Enterprise (E), Frontline (F), or Academic (A) license type is needed to create a Viva Connections experience, and that users with such a subscription are limited to creating and using one experience; two or more experiences need a Microsoft Viva Suite or Viva Communications and Communities license for every user in the tenant. Licensing specific to the audio briefing is not yet published. The [news reader page](https://learn.microsoft.com/sharepoint/homesites/news-reader) says the text Copilot powered news summary is rolling out to users with a Microsoft 365 Copilot license; whether the audio briefing carries the same requirement is not stated.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect costs.** Communications time to brief news authors, intranet owners and the helpdesk.

## Scope

- **Users:** people who use the Viva Connections (SharePoint) app in Teams mobile. Which licence they need for the audio briefing is not yet published.
- **Platforms and phase:** Android and iOS; General Availability, per the roadmap.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap.
- **Content:** the top 10 news items in the news reader, per the roadmap. Learn says news from the home site, organisation news sites and boosted news is prioritised at the top of the news reader; how the 10 items are chosen is not described beyond that.
- **Languages:** not stated for the audio briefing.

## Governance guidance

### Before rollout
- Check who can open the SharePoint app in Teams by reviewing its availability on the app's details page in the Teams admin center (row 1).
- Brief corporate communications and intranet owners that mobile readers may hear an AI audio overview of top news posts.
- Decide whether high-stakes news posts should state that the post itself is the authoritative version.

### At rollout
- Tell the helpdesk that the audio briefing is planned for Teams mobile on iOS and Android, while the text news summary is documented for Teams desktop.
- Limit the app to specific users or groups (row 1) only if the organisation needs to hold back the whole Connections experience, since this removes the app and not just the audio.

### After rollout
- Watch the news reader page on Microsoft Learn and Message center for a licence statement, a language list or an admin switch for the audio briefing (row 2).
- Collect feedback from communicators on whether the audio overviews represent their posts accurately.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use the SharePoint app in Teams (Viva Connections): everyone, specific users or groups, or no one</strong><br><small>App</small><br><small class="controls__note">Governs the whole app, not the audio briefing alone. Changes take up to 24 hours; in rare cases up to six days to reach the client.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -AppAssignmentType UsersAndGroups -OperationType Add -Groups &lt;group-ids&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide or per-user switch for the AI audio briefing of top news</strong><br><small>Tenant</small><br><small class="controls__note">Viva feature access management lists no Viva Connections feature, and Set-SPOTenant lists no such parameter, at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The nearest documented lever is availability of the whole SharePoint app in Teams (row 1). Learn says availability changes take up to 24 hours to take effect, and in rare cases up to six days to reflect in the client.
- [Viva feature access management](https://learn.microsoft.com/viva/feature-access-management) lists features for Viva Engage, Glint, Goals, Insights, Pulse and People Skills, and no Viva Connections feature, at the time of writing (December 2026). The Set-SPOTenant reference lists no parameter for news audio overviews (row 2).

## Open questions

- Does the audio briefing need a Microsoft 365 Copilot license, as the text news summary does, or does it reach every user of the app on Teams mobile? Watch the news reader page on Learn.
- Which languages does the audio briefing support, and does it follow the language version of multilingual news posts?
- Where are the audio clips generated, and are they stored in the service or on the device?
- Will Microsoft add a tenant or per-user setting, for example in Viva feature access management, to turn the audio briefing off without removing the app? Watch Message center.

<!-- rationale
risk: Low. The audio is made from news the user's feed already shows, which Learn says is filtered by audience membership, and the roadmap describes no new data source, sharing or action; Microsoft documents no switch for the audio alone.
cost: Low. Learn ties Viva Connections to an Enterprise (E), Frontline (F) or Academic (A) licence; no licence or meter specific to the audio briefing is published, so the known cost is communications time.
impact: Medium. Users of Viva Connections on Teams mobile get a new audio option, and corporate communicators' news posts can be heard as AI overviews.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: The audio briefing is not a change to who can read the news. | Found: Searched: Viva Connections audio briefing news permissions audience targeting who can read; read roadmap, Learn news-reader, app overview and linked Copilot support FAQ. The sources describe existing filtering and desktop-summary permissions, not this audio feature's permission behavior. | Fix: Replace the first sentence with: 'The roadmap describes a new way to consume existing SharePoint news.' Keep the later, narrower statement that no source describes a change to existing news, permissions or audience targeting.
- [contradicted, blocker] controls[0].ui; Governance guidance; rendered Governance controls row 1 / admin-path: The app-availability route is Teams admin center > Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to. | Found: If you see policies on the permission policies page, continue to use app permission policies or migrate to this feature on your own. | Fix: Keep the printed path, whose labels and order match the cited page, but add to controls[0].note and the first Before rollout bullet: 'This route requires app-centric management. If the tenant still shows app permission policies, continue using those policies or migrate to app-centric management first.' The prerequisite is documented at https://learn.microsoft.com/microsoftteams/app-centric-management. | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
-->
