---
title: "Microsoft Teams: quick view controls in the chat list for Worldwide, GCC, GCC High and DoD (desktop, Mac, Android and iOS)"
slug: "microsoft-teams-new-controls-for-quick-views-in-the-chat-list-555856"
roadmapId: 555856
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users can choose when quick views (mentions, followed threads) show at the top of the chat and channels list, or collapse them. This item covers Worldwide, GCC, GCC High and DoD on desktop, Mac, Android and iOS. No admin control is documented."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Teams service description says Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists Chat in every plan column, GCC, GCC High and DoD included. No licence or meter specific to quick views is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","user-experience","personal-settings","adoption","gcc","gcc-high","dod"]
sources:
  - title: "Release notes for Government Channel releases"
    url: "https://learn.microsoft.com/officeupdates/governmentchannel"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "Microsoft Teams: New controls for quick views in the chat list"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555856"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-new-controls-for-quick-views-in-the-chat-list","microsoft-teams-improved-organization-for-muted-and-meeting-chats","microsoft-teams-granular-channel-notification-controls"]
controls:
  - governs: "Tenant or policy setting for quick view display in the chat and channels list"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no admin setting for quick views at the time of writing (December 2026); the roadmap describes the options as user choices."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-05T00:15:18"
changes:
  - date: "2026-12-02"
    note: "New briefing for roadmap item 555856 (Worldwide, GCC, GCC High and DoD; desktop, Mac, Android and iOS); no admin control for quick views is documented."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 36 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 35
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "c268bfa7b86a3a10b14a5db7876a9a83"
---

## What's changing

Teams is giving users controls over the quick views at the top of the chat and channels list. Quick views are views into mentions, followed threads and more, which Microsoft introduced with the new chats and channels experience. The roadmap item states that users can choose when and how quick views are displayed (always show, always hide, or show only when unread) and can collapse the section at any time.

Microsoft Learn has no page describing these controls. The only Learn mention is in the Government Channel release notes, which list "New controls for quick views in the chat list" under "Teams app: September 09" for GCCH customers, in the same terms as the roadmap. What follows about behaviour is therefore the roadmap's description. Microsoft has not stated which display option applies before a user changes it.

This page covers roadmap item 555856: status Rolling out, release phases General Availability and Targeted Release, a March CY2026 target, clouds Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, and platforms Android, Desktop, iOS and Mac. Microsoft lists the same feature under a second item, 567301 (Launched, August CY2026 target, GCC High and DoD, Desktop, Mac and Web), which has [its own briefing](/features/microsoft-teams-new-controls-for-quick-views-in-the-chat-list/). The March CY2026 target has passed while the record still shows Rolling out; it was last modified in March 2026.

## Why it matters

This is a display choice each user makes, and nothing in the sources asks administrators to act or describes a tenant setting. Microsoft has not stated what users see on arrival, so plan for some users finding the top of their chat list changed and others hiding or collapsing quick views on their own.

The practical exposure is support load. Mentions and followed threads are where people look for requests addressed to them, so a user who picks always hide, or collapses the section, may report missed requests. Because the item covers Android and iOS as well as desktop and Mac, the service desk should expect questions from mobile users too.

## Risk assessment

**Data exposure**

- No change described. The roadmap gives users a display option for views the chat list already shows and names no new data source, sharing or storage.

**Security & identity**

- No change described. The roadmap names no permission, sign-in or identity change.

**Autonomy & actions**

- No change described. The options decide what the chat list shows; the roadmap describes no automated or agent action.

**Change & support**

- A user who selects always hide, or collapses the quick views section, no longer sees mentions and followed threads at the top of the list and may report missed messages. Microsoft Learn documents no admin setting to fix the display for users at the time of writing (December 2026), so the remedy is user guidance.
- Item 555856 lists Android, Desktop, iOS and Mac; item 567301 lists Desktop, Mac and Web for GCC High and DoD. Expect behaviour to differ between clients in the same tenant, and confirm on each with a pilot group.

## Cost and licensing

The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and its feature table lists Chat as available in Teams Business and Enterprise plans, GCC, GCC High, DoD and Education. Quick views are part of the Teams chat and channels list, so the Teams licence users already hold is the one that applies.

The service description publishes no separate licence, price or meter for quick view controls. The indirect cost is user communication and service desk time.

## Scope

**Users:** people using the new chats and channels experience in Teams, which is where Microsoft says quick views were introduced.

**Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.

**Platforms:** Android, Desktop, iOS and Mac on this item. Web is listed only on item 567301, for GCC High and DoD.

**Rollout:** release phases General Availability and Targeted Release; status Rolling out, with a March CY2026 target.

**Roles and prerequisites:** none stated. The roadmap describes the options as user choices.

## Governance guidance

### Before rollout

- Ask a pilot group on desktop, Mac, Android and iOS to note what the top of their chat and channels list shows today, so changes can be traced.
- Brief the service desk on the three options the roadmap lists (always show, always hide, show only when unread) and on collapsing the section, so missed-mention reports are checked against this first.
- Add a short note to user guidance explaining that hiding quick views removes mentions and followed threads from the top of the list.

### At rollout

- Ask pilot users to record which display option applies before they change anything and where the option sits on each client, since Microsoft has not stated either.
- Check that the Message center and the Government Channel release notes have not announced an admin setting for quick views before telling users the choice is theirs alone.

### After rollout

- Review service desk tickets about missed mentions or followed threads and update user guidance with the wording users actually use.
- Watch Message center for a stated default or a messaging policy setting for quick views.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or policy setting for quick view display in the chat and channels list</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no admin setting for quick views at the time of writing (December 2026); the roadmap describes the options as user choices.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents quick view controls only as user choices. The messaging policy settings in the Teams admin center and the Set-CsTeamsMessagingPolicy and Set-CsTeamsMessagingConfiguration cmdlet references list no setting for quick views at the time of writing (December 2026), so there is no tenant or policy setting to set or to report on. The nearest messaging policy setting, **On mobile devices, display favorite channels above recent chats**, governs favourite channels on mobile, not quick views.

## Open questions

- Which display option (always show, always hide or show only when unread) applies to a user who has never changed it? Watch Message center.
- Will Microsoft add a messaging policy setting or a PowerShell parameter to set or lock quick view display for users? Watch the Set-CsTeamsMessagingPolicy reference.
- Does a user's choice carry across desktop, Mac, Android and iOS, or is it set separately on each client?
- With the March CY2026 target passed and the status still Rolling out, when will item 555856 complete in Worldwide and GCC? Watch the roadmap record.

<!-- rationale
risk: Low. The roadmap describes a per-user display choice for views users already have, with no new data access, sharing or identity change.
cost: Low. Quick views sit in Teams chat, which comes with the Teams licence already held; the only cost the sources show is user communication and service desk time.
impact: Medium. Users of the new chats and channels experience see new display options, and those who hide quick views may miss mentions; administrators have nothing to configure.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance controls, final paragraph; rationale: impact / applicability: There is no tenant or policy setting to set or report on, and administrators have nothing to configure. | Found: Searched: "Teams" "quick views" "admin"; "quick views" "Set-CsTeams". Read messaging-policies-in-teams, Set-CsTeamsMessagingPolicy and Set-CsTeamsMessagingConfiguration. These document no quick views setting but do not state that no such setting exists. | Fix: Replace 'so there is no tenant or policy setting to set or to report on' with 'so a tenant or policy setting for configuring or reporting quick view display is not yet documented'. In the impact rationale, replace 'administrators have nothing to configure' with 'Microsoft documents no admin setting for quick view display at the time of writing (December 2026)'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing, third paragraph / record: Microsoft lists the same quick view controls under roadmap item 567301. | Found: "id": 567301, "title": "Microsoft Teams: New controls for quick views in the chat list" | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=567301 to sources as kind roadmap, titled 'Microsoft Teams: New controls for quick views in the chat list', to cite the second item's scope and rollout facts.
-->
