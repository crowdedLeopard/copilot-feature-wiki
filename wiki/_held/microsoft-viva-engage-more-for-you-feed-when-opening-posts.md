---
title: "Viva Engage: More for you feed of trending posts when opening Engage notifications in Teams mobile"
slug: "microsoft-viva-engage-more-for-you-feed-when-opening-posts"
roadmapId: 559108
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to show other trending organisation posts when users open a Viva Engage notification from the Teams Activity feed on Android and iOS. No setting for it is documented; check how network mutes apply."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Teams page says Teams users need a Microsoft 365 licence, a Microsoft Teams licence and access to Viva Engage, with or without Viva Engage licence enforcement. Nothing licensing-specific to the More for you feed is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["viva-engage","teams","notifications","mobile","android","ios","content-moderation"]
sources:
  - title: "Microsoft 365 Roadmap item 559108"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559108"
    kind: "roadmap"
  - title: "Manage Viva Engage experiences in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Manage and set up storyline in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-storyline"
    kind: "learn"
  - title: "Mute a community for your organization in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/manage-engage-communities/mute-engage-communities"
    kind: "learn"
  - title: "Reduce visibility of a user's posts in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-viva-recent-feed-in-viva-engage","content-moderation","microsoft-viva-engage-community-feed-improvements","microsoft-viva-viva-engage-topic-subscription-notification"]
controls:
  - governs: "Whether users see the More for you feed when opening an Engage notification in Teams"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this feed at the time of writing (December 2026)."
  - governs: "Whether Engage communities appear in Teams for users (communities in Teams)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Settings & policies > Global (Org-wide default) settings > Messaging > Viva Engage > communities in Teams"
      docs: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    api: null
    note: "Org-wide default or a custom policy for users and groups. Removes the communities experience from Teams; not documented as governing this feed. Communities in Teams is in public preview."
  - governs: "Whether Engage storylines appear in Teams for users (storylines in Teams)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Settings & policies > Global (Org-wide default) settings > Messaging > Viva Engage > storylines in Teams"
      docs: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    api: null
    note: "Org-wide default or a custom policy for users and groups. Removes storylines from Teams only; not documented as governing this feed."
  - governs: "Whether a community's conversations reach non-members' Home Feed and discovery emails"
    scope: "group"
    ui:
      surface: "Viva Engage"
      path: "community > More (...) > Mute for network"
      docs: "https://learn.microsoft.com/viva/engage/manage-engage-communities/mute-engage-communities"
    api: null
    note: "Documented for the Home Feed and weekly discovery emails; its effect on the More for you feed is not documented."
  - governs: "Whether a user's thread starters reach the Home feed, storylines feed and email digests"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Governance and compliance > User management > Mute user > Add a user"
      docs: "https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network"
    api: null
    note: "Engage admins and network admins. Followers still see the user's posts. Effect on the More for you feed is not documented."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-04-14T23:00:25"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned More for you feed in Teams mobile, with the Teams Engage toggles and Engage mute controls as today's levers."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 66 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected: the advice to mute a community now depends on testing that Mute for network affects More for you; added that storyline notifications depend on the experiences each user activates."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 70 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 71 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 80 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-25"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 78
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "48d691d412f96345dcc6900ca9b729a0"
---

## What's changing

Microsoft plans to show a **More for you** feed of other trending posts from across the organisation when a user opens a Viva Engage notification from the Teams Activity feed. The roadmap item states that when viewing Engage notifications from the Teams Activity app, users will also see other trending posts in their organization. It lists Android and iOS as the platforms, so this is a change to Teams on mobile devices.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated how a post comes to count as trending, whether the feed honours community or user mutes, or what happens on arrival.

Today, Microsoft documents that notifications for announcements, user mentions and other community experiences appear in the Teams Activity feed and that users can deep-link into them ([Manage Viva Engage experiences in Microsoft Teams](https://learn.microsoft.com/microsoftteams/teams-viva-experiences)). By default, storyline also notifies users in Teams when people they follow post ([Manage and set up storyline in Viva Engage](https://learn.microsoft.com/viva/engage/eac-storyline)). Notifications depend on the experiences that the user activates. The new feed is planned for the moment after the user opens one of those notifications.

The roadmap record lists the item as In development, for General Availability in the Worldwide (Standard Multi-Tenant) cloud, with a target of August CY2026. That target has passed; the record was last modified on 14 April 2026, and no Message center post was supplied for it.

## Why it matters

A notification is about one post the user was told about. This change turns opening it into a discovery surface for posts the user did not ask for. Communicators gain reach for popular content; service owners should check whether content they have kept out of discovery elsewhere can surface here. Microsoft documents that **Mute for network** keeps a community's conversations out of non-members' Home Feed and weekly discovery emails, and that **Mute user** removes a user's thread starters from the Home feed, storylines feed and email digests. Neither page mentions the More for you feed.

Microsoft has not stated what happens on arrival or whether there will be a setting for this feed. No source says existing notifications stop working. If it ships as the roadmap describes, expect helpdesk questions from mobile users about why posts they did not follow appear when they open a notification.

## Risk assessment

**Data exposure**
- The roadmap says the feed shows trending posts in their organization. Microsoft has not said whether it draws only on posts the user can already open, or how private community content is treated. Confirm this before rollout in tenants that use private communities for sensitive topics.
- Community and user mutes are documented for the Home Feed, storylines feed and digests. Their effect on this feed is not documented, so a muted community or user could surface here until Microsoft says otherwise.

**Security & identity**
- Microsoft describes no new app, permission or consent for this feature.

**Autonomy & actions**
- No change: the roadmap describes posts being shown, not actions taken for the user.

**Change & support**
- As the roadmap describes it, users opening Engage notifications in Teams for Android and iOS will also see other trending posts. Brief the helpdesk that this comes from Viva Engage.
- Popular posts may gain readers outside their community, which communicators and community admins should know before it arrives.

## Cost and licensing

**Licence.** The [Manage Viva Engage experiences in Microsoft Teams](https://learn.microsoft.com/microsoftteams/teams-viva-experiences) page says Teams users need a Microsoft 365 licence, a Microsoft Teams licence, and access to Viva Engage either with or without Viva Engage licence enforcement. Where an organisation enforces Viva Engage licensing, the [Viva Engage setup requirements](https://learn.microsoft.com/viva/engage/setup) page says each user needs a Microsoft 365 licence and a Viva Engage Core Service Plan. Nothing licensing-specific to the More for you feed is published at the time of writing (December 2026).

**Indirect costs.** Admin time to review network mutes, and communication to users, communicators and the helpdesk.

## Scope

- **Users:** Teams users with access to Viva Engage who open Engage notifications from the Teams Activity feed (roadmap).
- **Platforms:** Android and iOS, as the record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it. Microsoft's Teams page says Engage experiences in Teams aren't available for educational (EDU) tenants or for tenants that don't support the Engage app, such as special clouds, GCC and GCC-H.
- **Segmentation:** the same page says Engage experiences in Teams aren't usable for organisations that configure and use segmentation in their network.
- **Preview status:** the page marks the Engage communities experience in Teams as public preview; the storylines experience in Teams is generally available.
- **Rollout:** target August CY2026, status In development; no rollout window has been published.

## Governance guidance

### Before rollout
- Check the **communities in Teams** and **storylines in Teams** toggles in the Teams admin center messaging settings, so you know which Engage content your users already see in Teams.
- Review which communities are muted for the network and which users are muted in the Viva Engage admin center, and list any content you would not want surfaced as trending.
- Tell communicators and community admins that popular posts may reach more people through Teams on mobile.

### At rollout
- Open an Engage notification in Teams for iOS or Android with a test account that is not a member of a muted community, and check whether that community's posts appear under More for you.
- Check with the same account whether thread starters from a muted user appear in the feed.
- Give the helpdesk a short note that the extra posts come from Viva Engage, with a screenshot.

### After rollout
- Watch Message center and the Manage Viva Engage experiences in Microsoft Teams page for a setting specific to this feed.
- If testing confirms that Mute for network reduces a community's visibility in More for you, consider muting it where its posts dominate that feed for non-members, after telling its community admins.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see the More for you feed when opening an Engage notification in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this feed at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Engage communities appear in Teams for users (communities in Teams)</strong><br><small>User</small><br><small class="controls__note">Org-wide default or a custom policy for users and groups. Removes the communities experience from Teams; not documented as governing this feed. Communities in Teams is in public preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Settings &amp; policies › Global (Org-wide default) settings › Messaging › Viva Engage › communities in Teams <a href="https://learn.microsoft.com/microsoftteams/teams-viva-experiences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Engage storylines appear in Teams for users (storylines in Teams)</strong><br><small>User</small><br><small class="controls__note">Org-wide default or a custom policy for users and groups. Removes storylines from Teams only; not documented as governing this feed.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Settings &amp; policies › Global (Org-wide default) settings › Messaging › Viva Engage › storylines in Teams <a href="https://learn.microsoft.com/microsoftteams/teams-viva-experiences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a community's conversations reach non-members' Home Feed and discovery emails</strong><br><small>Group</small><br><small class="controls__note">Documented for the Home Feed and weekly discovery emails; its effect on the More for you feed is not documented.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>community › More (...) › Mute for network <a href="https://learn.microsoft.com/viva/engage/manage-engage-communities/mute-engage-communities" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a user's thread starters reach the Home feed, storylines feed and email digests</strong><br><small>User</small><br><small class="controls__note">Engage admins and network admins. Followers still see the user's posts. Effect on the More for you feed is not documented.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Governance and compliance › User management › Mute user › Add a user <a href="https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting specific to the More for you feed at the time of writing (December 2026). The Teams page notes that **What's happening across your organization** has no separate setting and is governed through the Communities and Storylines toggles; whether the same holds for More for you is not stated.

The two Teams toggles remove whole Engage experiences from Teams, which is far broader than this feed. Both are enabled by default. Turning storylines off in Teams leaves them in Viva Engage; turning storylines off in the Viva Engage admin center disables them in both. The Set-CsTeamsMessagingPolicy reference lists no Viva Engage parameter at the time of writing.

**Mute for network** affects non-members only: members still see the community's conversations. **Mute user** is available to Engage admins and network admins, followers still see the muted user's posts, and the mute-user page says this activity is available through the user audit logs. Microsoft Graph's Viva Engage API documents community and role management, with no mute operation.

## Open questions

- Is the More for you feed on by default, and will there be an admin or user setting to turn it off? Watch Message center and the Manage Viva Engage experiences in Microsoft Teams page.
- Does the feed exclude communities muted for the network and users muted by admins, as the Home Feed does?
- Which posts can appear: only posts from public communities and storylines, or also posts from private communities the user belongs to?
- Does turning off **communities in Teams** or **storylines in Teams** also remove their posts from this feed?
- With the August CY2026 target passed and the item still In development, when will it roll out, and will a Message center post announce it?

<!-- rationale
risk: Low. The roadmap describes a feed of trending Engage posts shown after a user opens a notification in Teams; it describes no new data store, permission or action, though Microsoft has not said whether network mutes apply to it.
cost: Low. The feed is part of Viva Engage experiences in Teams, which need a Microsoft 365 licence, a Teams licence and access to Viva Engage; the only cost the sources show is admin and communication time.
impact: Medium. Users who open Engage notifications in Teams on Android or iOS notice extra posts; communicators and community admins see their popular posts reach more people.
-->

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / absence: Automation for the communities-in-Teams setting is not yet documented. | Found: This setting enables/disables Viva Engage Communities integration across the whole tenant. ... This feature has not been fully released yet, so the setting will have no effect. | Fix: Replace controls[1].api and its rendered cell with kind powershell, call 'Set-CsTeamsMessagingConfiguration -Communities <Enabled|Disabled>', and docs https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration?view=teams-ps. Add to that row's note: 'The PowerShell Communities parameter is tenant-wide; Microsoft says it is not fully released and currently has no effect.' Do not present this as an effective workaround for the feed. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration?view=teams-ps
- [unsupported, major] controls[1].note; Scope: Preview status; Governance controls table / behaviour: The cited Teams page marks communities in Teams as public preview. | Found: Searched: "Viva Engage" "communities" "public preview" Teams; opened teams-viva-experiences and its linked Getting started with Viva Engage Communities in Microsoft Teams support page. Neither labels communities in Teams public preview. | Fix: Remove 'Communities in Teams is in public preview.' from controls[1].note and the rendered row. Replace the Scope preview-status bullet with 'The storylines experience in Teams is generally available.' Neither opened page establishes the communities public-preview label.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].scope and note; controls[2].scope and note; Governance controls table / applicability: The Teams settings can be managed as org-wide defaults or custom policies for users and groups. | Found: Custom policies for users & groups: This is where you can create and manage custom policies that override the org-wide settings for specific users and groups. | Fix: Add https://learn.microsoft.com/microsoftteams/unified-policies-settings-management-teams-admin-center to sources to support the custom-policy scope in both Teams control notes. | Source: https://learn.microsoft.com/microsoftteams/unified-policies-settings-management-teams-admin-center
-->
