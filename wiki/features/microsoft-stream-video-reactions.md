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
  - title: "Where to find the Clipchamp player's video and audio settings"
    url: "https://support.microsoft.com/office/where-to-find-the-clipchamp-player-s-video-and-audio-settings-3f599f11-e929-41ea-936d-7426ec9c0ef5"
    kind: "docs"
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
  - date: "2026-12-10"
    note: "Corrected: the tenant media reactions parameter is no longer presented as a confirmed switch for this feature, the timeline wording now matches the roadmap, and the per-video reactions switch in Video settings is now cited from Microsoft Support."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 57 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 58 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 60 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 58
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "62422fcc4a69447cc80c2bd6ad8a7c2b"
---

## What's changing

Microsoft plans to let viewers add or remove reactions at specific points of a recorded video, in the Stream web app and in embedded videos. The roadmap describes the planned timeline behaviour. [Microsoft Support](https://support.microsoft.com/office/where-to-find-the-clipchamp-player-s-video-and-audio-settings-3f599f11-e929-41ea-936d-7426ec9c0ef5) now lists reactions among the features editors can toggle in Video settings, although the roadmap record remains In development.

According to the roadmap item, reactions appear in the video's timeline to highlight the most important parts and can be used to navigate the video. Viewers see how colleagues feel about a video, and video owners get analytics on when viewers react and can disable the feature for their video. Microsoft has not stated whether reactions are on when the feature arrives.

The SharePoint Online PowerShell reference already documents a tenant parameter, `-EnableMediaReactions` on `Set-SPOTenant`, described only as one that "Controls whether media reactions are enabled." Microsoft's current-features page for the video player (now titled for Clipchamp in Microsoft 365) lists comments on a video's player page but does not list reactions at the time of writing (December 2026).

The roadmap record gives the status as In development, with preview targeted for June CY2024 and general availability for January CY2025, for the Web platform. Both targets have passed and the record was last modified on 29 October 2024. Microsoft's description adds that the item was incorrectly moved to rolling out when the preview became available.

## Why it matters

Reactions put a visible, public signal on videos that organisations often use for one-way communication: leadership updates, HR announcements and compliance training embedded on intranet pages. Because the roadmap says reactions also work in embeds, they would appear wherever those videos are placed, not only in the web app. Owners of such videos may want to decide in advance whether reactions suit them.

Microsoft has not stated what happens on arrival, so plan on the basis that no source yet says existing videos change. Set-SPOTenant documents a tenant media reactions parameter; confirm its effect on this feature in a test video before relying on it. The other decision for administrators is whether to tell owners of high-profile videos about the per-video switch.

## Risk assessment

**Data exposure**
- The roadmap says viewers will see how colleagues feel about a video and owners will see analytics on when viewers react. Microsoft has not said whether reactions or the analytics show who reacted; until it does, treat a reaction as visible to the owner and other viewers.

**Security & identity**
- No change described: the roadmap describes no new sharing, permissions or sign-in behaviour.

**Autonomy & actions**
- No change: reactions are a manual viewer action and nothing acts on its own.

**Change & support**
- Timeline reactions in the web player and embeds may prompt questions from video owners, especially owners of announcement videos who did not ask for feedback. Set-SPOTenant documents a tenant media reactions parameter; confirm its effect on this feature in a test video before relying on it.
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
- Decide with the intranet and communications owners whether media reactions should be available across the tenant. Set-SPOTenant documents a tenant media reactions parameter; confirm its effect on this feature in a test video before relying on it.
- List high-profile videos embedded on intranet pages (leadership, HR, compliance training) and brief their owners that the roadmap says owners will be able to disable reactions per video.
- Watch Message center for a post on roadmap item 375287 stating the default and rollout window, since the January CY2025 target has passed.

### At rollout
- Test on a sample video in the web player and an embedded player whether reactions appear, and check the result against the tenant value you set.
- Add a short note to your video owners' guidance on what reactions show.

### After rollout
- Review helpdesk tickets and owner feedback after the first weeks to see whether reactions cause problems on announcement videos.
- Ask owners of training videos whether the reactions analytics add anything beyond the existing views and retention analytics.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether media reactions are enabled across the SharePoint Online organisation</strong><br><small>Tenant</small><br><small class="controls__note">Requires SharePoint Online administrator. The reference says only that it controls whether media reactions are enabled and gives no default; it does not name Stream video reactions.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableMediaReactions $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The `Set-SPOTenant` reference describes `-EnableMediaReactions` only as controlling whether media reactions are enabled; it does not name Stream video reactions or state the default, so confirm the effect on a test video before relying on it. The cmdlet needs the SharePoint Online administrator role.

For a single video, [Microsoft Support](https://support.microsoft.com/office/where-to-find-the-clipchamp-player-s-video-and-audio-settings-3f599f11-e929-41ea-936d-7426ec9c0ef5) documents the switch: open the video on its Clipchamp player page > Video settings > reactions. Only users with edit access can see settings and turn features on or off.

## Open questions

- Are video reactions on by default when they arrive, and does a value of `$false` for `-EnableMediaReactions` hide them in both the web app and embeds? Watch Message center and the Set-SPOTenant reference.
- Do reactions or the owner's analytics show the names of people who reacted, or only counts and timings?
- Who can see the reactions analytics? Today, video analytics are available to the video owner, members of the SharePoint site where the video is stored and people with edit access; will reactions analytics follow the same rule?
- When will the feature reach general availability, given that the January CY2025 target has passed and the status remains In development?

<!-- rationale
risk: Low. Reactions add an engagement layer to videos people can already watch, the roadmap describes no new data access, and Set-SPOTenant has a parameter that controls whether media reactions are enabled.
cost: Low. Stream (on SharePoint) comes with Microsoft 365 plans that include SharePoint and OneDrive; nothing specific to reactions is published, so the known cost is admin time and communication.
impact: Medium. People who watch or own recorded videos in the Stream web app or embedded players would see reactions on the timeline; owners of announcement and training videos notice most.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing acts on its own. | Found: Searched: Clipchamp reactions automatic; Stream Clipchamp video reactions analytics who reacted names licensing price meter automatic. Read roadmap, current features, Support video settings and usage-report excerpts; none states this unrestricted assurance. | Fix: Replace 'No change: reactions are a manual viewer action and nothing acts on its own.' with 'The roadmap describes viewers adding or removing reactions; it describes no autonomous actions.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: action; Why it matters / consistency: The prepare action rating fits a new capability with unstated arrival behaviour and no documented change to existing videos. | Found: action: "prepare" [...] Microsoft has not stated what happens on arrival, so plan on the basis that no source yet says existing videos change. | Fix: Set action to 'review'. The assessment scale assigns review to a new capability whose default is not stated when no source says existing behaviour will change.
-->
