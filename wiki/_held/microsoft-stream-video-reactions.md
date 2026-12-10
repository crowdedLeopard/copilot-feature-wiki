---
title: "Microsoft Stream: reactions at points in recorded videos"
slug: "microsoft-stream-video-reactions"
roadmapId: 375287
topic: "modern-work"
products: ["Microsoft Stream"]
summary: "Microsoft plans to let viewers react at specific points of a recorded video in the Stream web app and embeds, with reactions shown on the timeline. Admins should decide whether to keep media reactions on and brief video owners."
status: "in-development"
releasePhase: ["General Availability","Preview","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2025"
previewDate: "June CY2024"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Stream service description says Stream (on SharePoint) is available through Microsoft 365 plans that have SharePoint and OneDrive, and that feature availability may vary across plans. Nothing specific to video reactions is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["microsoft-stream","emoji","sharepoint","powershell","analytics","gcc","gcc-high","dod"]
sources:
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Microsoft Stream service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-stream"
    kind: "learn"
  - title: "Current features and upcoming roadmap for Clipchamp in Microsoft 365"
    url: "https://learn.microsoft.com/stream/streamnew/features-new-version-stream"
    kind: "learn"
  - title: "Analytics for videos in Microsoft 365"
    url: "https://learn.microsoft.com/clipchamp/video-analytics-viewership-retention"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Stream: Video reactions"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=375287"
    kind: "roadmap"
videos: []
related: ["microsoft-stream-seek-bar-thumbnails-for-teams-meeting-recordings"]
controls:
  - governs: "Whether media reactions are enabled across the SharePoint Online organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableMediaReactions $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Requires SharePoint Online administrator. The reference says only that it controls whether media reactions are enabled and gives no default; it does not name Stream video reactions."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2024-10-29T00:00:51"
changes:
  - date: "2026-12-10"
    note: "New briefing: planned Stream video reactions, with the Set-SPOTenant media reactions parameter and the passed January CY2025 target."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 44 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 39
  unconfirmed: 3
  contradicted: 2
  attempts: 1
  hash: "9011d28144c1f2a3ad51c4c220bc79fa"
---

## What's changing

Microsoft plans to let viewers add or remove reactions at specific points of a recorded video, in the Stream web app and in embedded videos. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

According to the roadmap item, reactions appear in the video's timeline to highlight the most-reacted parts and can be used to navigate the video. Viewers see how colleagues feel about a video, and video owners get analytics on when viewers react and can disable the feature for their video. Microsoft has not stated whether reactions are on when the feature arrives.

The SharePoint Online PowerShell reference already documents a tenant parameter, `-EnableMediaReactions` on `Set-SPOTenant`, described only as one that "Controls whether media reactions are enabled." Microsoft's current-features page for the video player (now titled for Clipchamp in Microsoft 365) lists comments on a video's player page but does not list reactions at the time of writing (December 2026).

The roadmap record gives the status as In development, with preview targeted for June CY2024 and general availability for January CY2025, for the Web platform. Both targets have passed and the record was last modified on 29 October 2024. Microsoft's description adds that the item was incorrectly moved to rolling out when the preview became available.

## Why it matters

Reactions put a visible, public signal on videos that organisations often use for one-way communication: leadership updates, HR announcements and compliance training embedded on intranet pages. Because the roadmap says reactions also work in embeds, they would appear wherever those videos are placed, not only in the web app. Owners of such videos may want to decide in advance whether reactions suit them.

Microsoft has not stated what happens on arrival, so plan on the basis that no source yet says existing videos change. The decision for administrators is whether to leave media reactions available across the tenant or turn them off with the Set-SPOTenant parameter, and whether to tell owners of high-profile videos about the per-video switch the roadmap describes.

## Risk assessment

**Data exposure**
- The roadmap says viewers will see how colleagues feel about a video and owners will see analytics on when viewers react. Microsoft has not said whether reactions or the analytics show who reacted; until it does, treat a reaction as visible to the owner and other viewers.

**Security & identity**
- No change described: the roadmap describes no new sharing, permissions or sign-in behaviour.

**Autonomy & actions**
- No change: reactions are a manual viewer action and nothing acts on its own.

**Change & support**
- A new element on the timeline of every video in the web player and embeds may prompt questions from video owners, especially owners of announcement videos who did not ask for feedback. The tenant parameter `-EnableMediaReactions` and the owner's per-video switch the roadmap describes are the levers.
- The record's targets have passed while the status remains In development, so the arrival date is uncertain; expect a Message center post before rollout.

## Cost and licensing

The [Microsoft Stream service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-stream) says Microsoft Stream (on SharePoint) is available for all Microsoft 365 customers through plans that have SharePoint and OneDrive available, and that feature availability may vary across plans. Reactions are a function of the Stream player, so they fall under that entitlement.

The service description's feature availability table does not list reactions, and no licence, meter or price specific to video reactions is published at the time of writing (December 2026). The known cost is administrator time to decide on the tenant setting and to brief video owners.

## Scope

- **Users**: viewers of recorded videos in the Stream web app and in embedded videos, and video owners, per the roadmap item.
- **Configuration**: the `Set-SPOTenant` reference states that you must be a SharePoint Online administrator to run the cmdlet.
- **Clouds**: Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms**: Web.
- **Release phases**: General Availability, Preview and Targeted Release, as the record lists them.

## Governance guidance

### Before rollout
- Decide with the intranet and communications owners whether media reactions should be available across the tenant, and if not, have a SharePoint Online administrator run `Set-SPOTenant -EnableMediaReactions $false`.
- List high-profile videos embedded on intranet pages (leadership, HR, compliance training) and brief their owners that the roadmap says owners will be able to disable reactions per video.
- Watch Message center for a post on roadmap item 375287 stating the default and rollout window, since the January CY2025 target has passed.

### At rollout
- Test on a sample video in the web player and an embedded player whether reactions appear and where the owner's switch sits, and check the result against the tenant value you set.
- Add a short note to your video owners' guidance on what reactions show and how to turn them off for a video.

### After rollout
- Review helpdesk tickets and owner feedback after the first weeks, and change the `-EnableMediaReactions` value if reactions cause problems on announcement videos.
- Ask owners of training videos whether the reactions analytics add anything beyond the existing views and retention analytics.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether media reactions are enabled across the SharePoint Online organisation</strong><br><small>Tenant</small><br><small class="controls__note">Requires SharePoint Online administrator. The reference says only that it controls whether media reactions are enabled and gives no default; it does not name Stream video reactions.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableMediaReactions $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The `Set-SPOTenant` reference describes `-EnableMediaReactions` only as controlling whether media reactions are enabled; it does not name Stream video reactions or state the default, so confirm the effect on a test video before relying on it. The cmdlet needs the SharePoint Online administrator role. The roadmap says video owners will also be able to disable reactions for their own video; Microsoft has not documented where that switch is or how it interacts with the tenant parameter.

## Open questions

- Are video reactions on by default when they arrive, and does a value of `$false` for `-EnableMediaReactions` hide them in both the web app and embeds? Watch Message center and the Set-SPOTenant reference.
- Do reactions or the owner's analytics show the names of people who reacted, or only counts and timings?
- Does the owner's per-video switch sit in the player's video settings, which Microsoft's features page says let owners enable or disable specific attributes of the video?
- Who can see the reactions analytics? Today, video analytics are available to the video owner, members of the SharePoint site where the video is stored and people with edit access; will reactions analytics follow the same rule?
- When will the feature reach general availability, given that the January CY2025 target has passed and the status remains In development?

<!-- rationale
risk: Low. Reactions add an engagement layer to videos people can already watch, the roadmap describes no new data access, and Set-SPOTenant has a parameter that controls whether media reactions are enabled.
cost: Low. Stream (on SharePoint) comes with Microsoft 365 plans that include SharePoint and OneDrive; nothing specific to reactions is published, so the known cost is admin time and communication.
impact: Medium. People who watch or own recorded videos in the Stream web app or embedded players would see reactions on the timeline; owners of announcement and training videos notice most.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing / behaviour: According to the roadmap, the timeline highlights the most-reacted parts. | Found: Searched: "Stream" "reactions" "timeline"; read the roadmap description and Current features and upcoming roadmap for Clipchamp in Microsoft 365. The record says 'most important parts', not 'most-reacted parts'; no ranking mechanism was established. | Fix: Replace 'to highlight the most-reacted parts' with 'to highlight the most important parts', matching the roadmap description.
- [unsupported, blocker] Why it matters; Risk assessment: Change & support; Governance guidance: Before rollout and After rollout / applicability: Administrators can rely on EnableMediaReactions to turn this Stream video reactions feature off across the tenant. | Found: Searched: "EnableMediaReactions" "Stream"; "EnableMediaReactions" "video settings". Read Set-SPOTenant, roadmap and Clipchamp player settings. The parameter is described generically; no passage establishes its effect on this feature or its embedded-player behaviour. | Fix: Replace the definite instruction to disable this feature with 'Set-SPOTenant documents a tenant media reactions parameter; confirm its effect on this feature in a test video before relying on it.' In Why it matters, Risk assessment and the Before/After rollout checklist, remove statements treating it as a confirmed Stream reactions switch. Keep the existing generic control row and its qualification.
- [unsupported, blocker] Risk assessment: Change & support / default: The change adds a new element to the timeline of every video in the web player and embeds. | Found: Searched: Stream video reactions EnableMediaReactions default admin center disable video owner reactions analytics licensing; "Clipchamp" "reactions" "default". Read roadmap, Clipchamp features and player settings; none states universal automatic enablement for every video. | Fix: Replace 'A new element on the timeline of every video in the web player and embeds may prompt questions' with 'Timeline reactions in the web player and embeds may prompt questions'.
- [contradicted, blocker] Governance controls; Open questions: owner's per-video switch / absence: Microsoft has not documented where the per-video reactions switch is. | Found: select Video settings or Audio settings to the right side of the player window. In the Video settings or Audio settings panel, toggle a feature on and off. Available options include ... analytics and reactions. | Fix: Replace the switch-location absence and corresponding open question with 'Open the video on its Clipchamp player page > Video settings > reactions. Only users with edit access can see settings and turn features on or off.' Cite this Microsoft Support article. Retain the supplied roadmap's In development status while acknowledging this documented control; do not infer a rollout date. | Source: https://support.microsoft.com/office/where-to-find-the-clipchamp-player-s-video-and-audio-settings-3f599f11-e929-41ea-936d-7426ec9c0ef5
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / absence: Microsoft Learn does not describe the Stream video reactions feature yet. | Found: Searched: "Stream" "reactions" "timeline"; "Clipchamp" "reactions" "settings". Read Clipchamp features and Set-SPOTenant. No Learn feature description found, but the features page links to Microsoft Support documentation explicitly listing a reactions toggle. | Fix: Replace the documentation-gap sentence with 'The roadmap describes the planned timeline behaviour. Microsoft Support now lists reactions among the features editors can toggle in Video settings, although the supplied roadmap record remains In development.' Cite https://support.microsoft.com/office/where-to-find-the-clipchamp-player-s-video-and-audio-settings-3f599f11-e929-41ea-936d-7426ec9c0ef5.
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The checklist asks readers to check and explain the per-video reactions switch, but the controls table includes only the tenant parameter. | Found: At rollout: 'where the owner's switch sits' and 'how to turn them off for a video'. Controls: 'Whether media reactions are enabled across the SharePoint Online organisation' is the only row. | Fix: The At rollout steps for checking the owner's switch and explaining per-video disablement have no corresponding control row. Remove 'and where the owner's switch sits' and 'and how to turn them off for a video' from those checklist bullets; retain the corrected per-video control explanation in Governance controls.
-->
