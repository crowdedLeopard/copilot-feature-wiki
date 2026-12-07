---
title: "SharePoint: AI audio summary of News posts in the SharePoint app for Teams (Viva Connections)"
slug: "sharepoint-ai-overview-for-sharepoint-news-posts-in-the-sharepoint-app-for-teams"
roadmapId: 562018
topic: "modern-work"
products: ["SharePoint"]
summary: "Users of the SharePoint app for Teams (Viva Connections) can listen to an AI-generated audio summary of SharePoint News posts. Microsoft documents no admin switch or licence for it; tell communicators and decide who has the app."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published for the audio summary. Learn says the text Copilot news summary in the same News tab is rolling out to users with a Microsoft 365 Copilot license, and that an E, F or A licence type is needed to create a SharePoint app in Teams experience."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint-news","viva-connections","audio-overview","sharepoint","teams"]
sources:
  - title: "Microsoft 365 Roadmap 562018"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=562018"
    kind: "roadmap"
  - title: "The news reader in Viva Connections"
    url: "https://learn.microsoft.com/sharepoint/homesites/news-reader"
    kind: "learn"
  - title: "Set up Viva Connections"
    url: "https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Which users can use the SharePoint app in Teams (Viva Connections): everyone, specific users or groups, or no one (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["microsoft-viva-ai-audio-overview-support-for-pages-and-additional-languages","microsoft-teams-sharepoint-app-in-teams","app-management","sharepoint-updates-to-sharepoint-home-sites"]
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
      docs: "https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp"
    note: "Governs the whole app, not the audio summary alone. Teams Administrator role. Changes can take up to 24 hours."
  - governs: "Tenant-wide or per-user switch for the AI audio summary of News posts"
    scope: "tenant"
    ui: null
    api: null
    note: "Set-SPOTenant lists no such parameter, and Viva feature access management lists no Viva Connections feature, at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-09T22:04:35"
changes:
  - date: "2026-12-07"
    note: "New briefing: AI audio summary of News posts in the SharePoint app for Teams, with app availability as the only documented control."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 36
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "ccf21056a8b13028d2d6499a18570292"
---

## What's changing

The roadmap item states that users will be able to access an AI-generated audio summary of SharePoint News posts in the SharePoint app for Teams, which Microsoft also calls Viva Connections. Microsoft Learn does not describe this audio summary at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

The [news reader](https://learn.microsoft.com/sharepoint/homesites/news-reader) is the **News** tab of the app. It shows SharePoint news from organisational sites, boosted news, followed and frequent sites, and people the user works with, filtered by the user's audience memberships. Its documented Copilot feature today is a text **Summarize top news** button, which Learn says is currently only available through the desktop version of Microsoft Teams and is rolling out to users with a Microsoft 365 Copilot license. The roadmap does not say how the audio summary is started, which languages it supports, or whether it is on for everyone.

The roadmap item is Launched, with a target of June CY2026, for General Availability on Android, Desktop and iOS, in Worldwide (Standard Multi-Tenant). No Message Center post was supplied with this item.

## Why it matters

This changes how news is consumed, not where it is published or who can see it. A summary is a generated rendition of the author's text, so internal communications teams that publish legally reviewed, regulated or sensitive announcements should expect some readers to hear an AI version instead of reading the post, and should decide whether to tell authors and readers that the summary is not the authoritative text.

Microsoft has not stated what happens on arrival: whether the option appears for every user of the app, or only for some licences. No source says that existing news, pages or permissions change. The decision an administrator can take today is who has the SharePoint app in Teams at all, because Microsoft Learn documents no switch for the audio summary itself.

## Risk assessment

**Data exposure**
- The roadmap describes a summary of SharePoint News posts in an app whose news feed Learn says is filtered by the user's audience memberships. No new data source or sharing is described. How the audio is generated and whether it is stored is not described; see Open questions.

**Security & identity**
- No change described: the roadmap names no new permission, identity or sharing setting.

**Autonomy & actions**
- No change described: the roadmap describes something users listen to, with no action taken on content.

**Change & support**
- A spoken summary can drop or reword detail, so authors of high-stakes news should know readers may hear it instead of the post.
- The roadmap lists Android and iOS as well as Desktop, while Learn says the existing text news summary is only available in the Teams desktop app, so expect questions about which devices show which summary.
- Microsoft Learn documents no tenant or per-user switch for the audio summary at the time of writing (December 2026); the nearest documented lever is availability of the whole app (row 1).

## Cost and licensing

**Licence.** Not yet published for the audio summary. The [news reader page](https://learn.microsoft.com/sharepoint/homesites/news-reader) says the text Copilot powered news summary is rolling out to users with a Microsoft 365 Copilot license; whether the audio summary carries the same requirement is not stated. The [Set up Viva Connections](https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center) page says an Enterprise (E), Frontline (F), or Academic (A) license type is needed to create a Viva Connections experience, and that creating or using two or more experiences needs a Microsoft Viva Suite or Viva Communications and Communities license for every user.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect costs.** Admin and communications time to brief news authors, intranet owners and the helpdesk.

## Scope

- **Users:** people who use the SharePoint app for Teams (Viva Connections). Which licence they need for the audio summary is not yet published.
- **Platforms and phase:** Android, Desktop and iOS; General Availability, per the roadmap.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap.
- **Roles:** Learn says the Teams admin center requires a Teams Administrator role, which is where the app's availability is set.
- **Languages:** not stated for the audio summary. Learn says the text Copilot summary works for all languages in the supported languages for Microsoft Copilot list.

## Governance guidance

### Before rollout
- Confirm who can open the SharePoint app in Teams today by checking its availability on the app's details page in the Teams admin center (row 1).
- Brief corporate communications and intranet owners that News readers may hear an AI audio summary of their posts.
- Decide whether high-stakes posts need a line telling readers the post itself is the authoritative version.

### At rollout
- Open a News post in the SharePoint app on Teams desktop and on a phone to see where the audio summary appears and which users get it.
- Add a helpdesk note on the difference between the text **Summarize top news** button and the audio summary of a single post.

### After rollout
- Watch Message center and the [news reader page](https://learn.microsoft.com/sharepoint/homesites/news-reader) for a licence requirement or an admin setting for the audio summary.
- Collect feedback from communicators on summaries that misstate a post, and report them to Microsoft.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use the SharePoint app in Teams (Viva Connections): everyone, specific users or groups, or no one</strong><br><small>App</small><br><small class="controls__note">Governs the whole app, not the audio summary alone. Teams Administrator role. Changes can take up to 24 hours.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -AppAssignmentType UsersAndGroups -OperationType Add -Groups &lt;group-ids&gt;</code> <a href="https://learn.microsoft.com/powershell/module/teams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide or per-user switch for the AI audio summary of News posts</strong><br><small>Tenant</small><br><small class="controls__note">Set-SPOTenant lists no such parameter, and Viva feature access management lists no Viva Connections feature, at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Row 1 governs the whole SharePoint app in Teams (Viva Connections), not the audio summary on its own: making the app available to no one also removes News, the dashboard and resources. Learn says changes to app availability, through the UI or PowerShell, take up to 24 hours to apply to all users. Microsoft Learn documents no tenant or per-user setting for the audio summary at the time of writing (December 2026): the Set-SPOTenant reference lists no such parameter, and the Viva feature access management feature table lists no Viva Connections feature.

## Open questions

- Does the audio summary need a Microsoft 365 Copilot license, as the text news summary does? Watch the news reader page on Learn.
- Is the audio summary shown to every user of the app on arrival, and will Microsoft add an admin or author setting to turn it off?
- Which languages does the audio summary support, and does it follow the user's preferred language for multilingual news?
- Is the generated audio stored anywhere, and is its use recorded in the Microsoft Purview audit log?
- Can a news author or site owner exclude a post or a site from audio summarisation?

<!-- rationale
risk: Low. The roadmap describes an audio rendition of News posts inside an app users already have, with no new data access, sharing or action described.
cost: Low. The licence for the audio summary is not yet published; the known cost is admin and communications time to brief news authors and the helpdesk.
impact: Medium. Anyone reading News in the SharePoint app for Teams on desktop, iOS or Android may see the option, and corporate communicators need to know readers can hear a summary instead of the post.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Governance controls table; Governance controls / behaviour: UI or PowerShell app availability changes take up to 24 hours to apply to all users. | Found: It takes up to 24 hours for the availability changes to take effect. In rare cases, it might take up to six days for the changes to reflect in the client. | Fix: Replace the timing statement in controls[0].note, the rendered table and Governance controls with 'App availability changes take up to 24 hours to take effect; in rare cases, changes can take up to six days to appear in the client.' | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
- [unsupported, major] Why it matters: first sentence / behaviour: The audio summary does not change where news is published. | Found: Searched: SharePoint News audio summary summary of a single post unchanged permissions. Read the roadmap, news-reader and sharepoint-app-in-teams-overview; none states that this feature leaves publishing unchanged. | Fix: Replace the first sentence with 'The roadmap describes a new way to consume SharePoint News posts; it does not describe changes to publication or access.' This also removes the unsupported assurance about who can see news.
- [unsupported, major] Why it matters: first sentence / behaviour: The audio summary does not change who can see news. | Found: Searched: SharePoint News audio summary summary of a single post unchanged permissions. Read the roadmap, news-reader and sharepoint-app-in-teams-overview; audience filtering is documented for the reader, but this audio feature's access behaviour is not. | Fix: Replace the first sentence with 'The roadmap describes a new way to consume SharePoint News posts; it does not describe changes to publication or access.' Do not turn the absence of a described access change into an assurance.
- [unsupported, major] Governance guidance: At rollout / behaviour: The new audio summary is a summary of a single post, unlike the existing top-news summary. | Found: Searched: SharePoint News audio summary summary of a single post unchanged permissions. Read the roadmap and news-reader; the roadmap says 'audio summary of SharePoint News posts' without specifying single-post versus multi-post scope. | Fix: Replace 'the audio summary of a single post' with 'the planned audio summary of SharePoint News posts'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; summary; Cost and licensing; Scope; rationale: cost / licensing: The licensing model is unknown because no requirement specific to the audio summary is published. | Found: An Enterprise (E), Frontline (F), or Academic (A) license type to create a Viva Connections experience. Users with a Microsoft 365 subscription (E, F, or A license) are limited to creating and using one experience. | Fix: Set licensing.model to included for the published product-level entitlement. Begin the notes with 'Users with a Microsoft 365 subscription (E, F, or A license) are limited to creating and using one Viva Connections experience. Licensing specific to the audio summary is not yet published.' Keep the separate distinction from the existing Microsoft 365 Copilot news summary. Do not claim that the audio summary requires no additional licence. | Source: https://learn.microsoft.com/sharepoint/homesites/set-up-admin-center
- [supported, minor] controls[0].note; Why it matters; Governance controls / applicability: App availability governs the whole SharePoint app, including its News, dashboard and resources, rather than just the audio summary. | Found: The SharePoint app in Teams is composed of four primary components - News, dashboard, announcements, and resources. | Fix: Add https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview to sources, titled 'Overview of the SharePoint app in Teams', for the statement identifying the components affected by restricting the whole app. | Source: https://learn.microsoft.com/sharepoint/homesites/sharepoint-app-in-teams-overview
-->
