---
title: "Microsoft Teams: open read chats and channels from the unread-only view"
slug: "microsoft-teams-quick-access-to-read-items-from-unread-only-view"
roadmapId: 559608
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "With the unread-only filter on, Teams desktop and Mac users can select an eye icon beside a section name to list and open that section's read chats or channels. Microsoft documents no admin setting for it; no admin action is asked for."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Comes with a Teams licence: the Teams service description lists Chat and standard channels in every Teams plan, and Teams is licensed through qualifying Microsoft 365 offerings or a standalone SKU. Nothing specific to this feature is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["teams","channels","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 559608"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559608"
    kind: "roadmap"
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
videos: []
related: ["microsoft-teams-new-controls-for-quick-views-in-the-chat-list-555856","microsoft-teams-pick-up-where-you-left-off-in-channels-on-desktop"]
controls:
  - governs: "Admin setting for the read-items list in the unread-only view"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft Learn lists no messaging policy setting, Set-CsTeamsMessagingPolicy parameter or Set-CsTeamsMessagingConfiguration parameter for this view at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-12-08"
    note: "New briefing: launched roadmap item for Teams desktop and Mac; no admin setting or feature-specific licensing documented."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 48
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f104aa548303d3270c4e56e0840c6548"
---

## What's changing

Teams users who filter their chat and channel list to show unread items only get a way to reach their read chats and channels without turning the filter off. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that when the unread-only filter is applied, hovering over a section of the list reveals an eye icon next to the section name. Selecting the eye icon opens a list of the read chats or channels within that section, and the user can open them from there without leaving the unread-only view. Microsoft has not described which kinds of section show the icon, or whether the list includes meeting chats.

The item is **Launched**, with a target of **May CY2026**, and lists the General Availability and Targeted Release phases. It covers the Desktop and Mac platforms and the Worldwide (Standard Multi-Tenant) cloud. No Message center post has been supplied for it.

## Why it matters

For a service owner this is a support and communication note, not a governance decision. The unread-only filter shows unread items only, and the eye icon gives users a route to the read chats and channels in a section without leaving that view. Expect this to reduce "my chat has disappeared" calls from users who forgot the filter was on.

Microsoft has not stated whether the icon appears for every user on arrival, and Microsoft Learn documents no admin setting to turn it on or off at the time of writing (December 2026). No source says existing behaviour of the unread-only filter changes, so plan for a short note to users and the service desk rather than a configuration task.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes a list of the read chats or channels within a section of the user's own chat and channel list.

**Security & identity**
- No change: the roadmap item describes no new permission, sign-in or sharing behaviour.

**Autonomy & actions**
- No change: the eye icon opens a list the user selects from; the roadmap describes no action taken on the user's behalf.

**Change & support**
- Users who do not know the icon is there may still clear the unread-only filter to find a read conversation, and the service desk may get questions about the new icon beside section names. Microsoft Learn documents no admin setting for it (see the controls table), so the answer is user guidance.
- The roadmap item lists Desktop and Mac only, so users who move to Teams on the web or mobile should not expect the eye icon there.

## Cost and licensing

**Licence.** The feature belongs to the Teams chat and channel list. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and its feature table lists Chat and Channels - Standard as available in Teams Business and Enterprise plans, GCC, GCC High, DoD and Education. The Teams licence users already hold is the one that applies.

**Meter.** Microsoft publishes no meter or separate charge for this feature.

**Indirect costs.** A line in user guidance and a service desk note about the eye icon.

**Not yet published.** No licence or price specific to this feature is published.

## Scope

- **Users:** Teams users on the desktop and Mac clients who apply the unread-only filter to their chat and channel list, as the roadmap item describes it.
- **Licences:** the Teams licence users already hold; see Cost and licensing.
- **Platforms:** Desktop and Mac, as the record lists them. Teams on the web, iOS and Android are not listed on the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Rollout:** status Launched, target May CY2026, release phases General Availability and Targeted Release.
- **Admin roles:** Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Check on a Teams desktop or Mac client in your tenant that the eye icon appears beside section names when the unread-only filter is on, so guidance matches what users see.
- Add a line to your Teams user guidance explaining that read chats and channels can be opened from the eye icon without turning the unread-only filter off.

### At rollout
- Brief the service desk that users asking where a read chat or channel has gone may have the unread-only filter on, and can reach it through the eye icon beside the section name.
- Tell users who work in Teams on the web or mobile that the roadmap item lists only the desktop and Mac clients.

### After rollout
- Watch Message center and the [messaging policies](https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams) page for an admin setting for this view, and add it to your messaging policy review if one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting for the read-items list in the unread-only view</strong><br><small>User</small><br><small class="controls__note">Microsoft Learn lists no messaging policy setting, Set-CsTeamsMessagingPolicy parameter or Set-CsTeamsMessagingConfiguration parameter for this view at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Messaging policies are the Teams admin centre's control over which chat and channel messaging features users get, but the settings Microsoft Learn lists for them, and the parameters of Set-CsTeamsMessagingPolicy and Set-CsTeamsMessagingConfiguration, include nothing for the unread-only filter or the read-items list at the time of writing (December 2026). The only chat list parameter in the messaging policy cmdlet is -ChannelsInChatListEnabledType, which places favourite channels above recent chats on mobile devices and does not govern this feature.

## Open questions

- Does the eye icon appear for all users on the desktop and Mac clients without admin action, and can a user turn it off? Watch Message center.
- Which sections show the icon: the built-in sections only, or also custom sections users create, and does the read list include meeting chats? Watch the Teams support documentation.
- Will the read-items list come to Teams on the web, iOS and Android, which the roadmap item does not list?
- Will Microsoft add a messaging policy setting for this view? Watch the messaging policies page on Microsoft Learn.
- Will the feature reach GCC, GCC High or DoD, which the roadmap item does not list?

<!-- rationale
risk: Low. The roadmap describes a shortcut to read chats and channels inside a user's own chat and channel list, with no new data access, sharing or identity change.
cost: Low. The feature sits in Teams chat and channels, which come with the Teams licence users already hold; Microsoft publishes no separate licence or charge for it, so expect only communication time.
impact: Low. The roadmap describes the eye icon appearing for users who filter their chat and channel list to unread items on the desktop or Mac client; it describes no change to the unfiltered list.
-->
