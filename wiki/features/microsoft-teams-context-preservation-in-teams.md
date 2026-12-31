---
title: "Microsoft Teams: restore the tab, side panel and layout when you return to a conversation"
slug: "microsoft-teams-context-preservation-in-teams"
roadmapId: 557184
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on Windows desktop and Mac reopens a conversation with the tab, side panel and layout the user last had, if they return shortly after leaving. It is on automatically; Microsoft documents no admin setting, so the only task is telling the service desk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "The Teams service description says Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and that all supported plans can use the desktop clients. Nothing licence-specific to this feature is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","user-experience","macos","targeted-release"]
sources:
  - title: "Microsoft 365 Roadmap 557184"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557184"
    kind: "roadmap"
  - title: "What’s New in Microsoft Teams | June 2026 – InfoComm Edition"
    url: "https://techcommunity.microsoft.com/blog/microsoftteamsblog/what%E2%80%99s-new-in-microsoft-teams--june-2026-%E2%80%93-infocomm-edition/4531968"
    kind: "blog"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether Teams restores the tab, side panel and layout when a user returns to a conversation"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Teams admin center setting or PowerShell parameter for this behaviour at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-06T23:00:50"
changes:
  - date: "2026-12-10"
    note: "New briefing: Teams restores a conversation's tab, side panel and layout on return; launched, on automatically, no admin setting documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 33 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the Autonomy & actions risk bullet: replaced the unsupported statement that the feature does not send, edit or move content with Microsoft's own description of what it restores."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 32 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 35 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 31 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 31
  confirmed: 30
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "87a878bc519c6a3c341c9a7c6dfc7c81"
---

## What's changing

Teams now remembers how a conversation looked when a user left it. The roadmap item states that when a user returns to a conversation within a short duration, their selected tab, opened side panel and layout are restored automatically, so they do not have to rebuild their workspace. It adds that returning to a Quick View within a short duration restores the message the user had previously selected.

Microsoft's June 2026 What's New in Microsoft Teams post describes the same change: Teams automatically restores the workspace when a user returns to a conversation shortly after leaving it, with the selected tab, open side panel and layout preserved. The post does not mention the Quick View part, and neither source says how long "a short duration" is.

The roadmap item is **Launched**, with a target of June CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Mac, with release phases General Availability and Targeted Release. The blog post lists it among the features released across Teams in June 2026 and says all features in the post are generally available unless otherwise noted.

## Why it matters

This is a convenience change in the Teams client, and its main effect on a tenant is on support. Users who move between conversations will find Teams reopening a conversation on the tab or side panel they last used rather than a fixed starting view. Some will welcome it; others will report that Teams "opened the wrong tab" or kept a panel open they thought they had closed. Expect those questions at the service desk rather than any change to data, identity or spend.

The behaviour is on without any admin action, according to both the roadmap item and Microsoft's blog post, and it has already launched. Microsoft Learn documents no setting to turn it off, so the work is explaining it, not configuring it.

## Risk assessment

**Data exposure**
- No change expected: the feature restores the view a user already had in their own conversation.
- A side panel restored on return may still be open when a user shares their screen from that conversation, so presenters should check what is showing before they share.

**Security & identity**
- No change expected: Microsoft describes the feature only as restoring the user's view of a conversation.

**Autonomy & actions**
- Microsoft describes the feature as restoring the selected tab, open side panel and layout when a user returns to a conversation shortly after leaving it.

**Change & support**
- The behaviour is on for Teams desktop and Mac users with no admin action, and Microsoft Learn documents no Teams admin center setting or PowerShell parameter for it at the time of writing (December 2026), so administrators cannot point users to a policy to switch it off.
- Microsoft has not published how long "a short duration" is, so the service desk cannot tell users exactly when Teams will or will not restore their view.

## Cost and licensing

Users need a Teams licence. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and that all supported subscription plans are eligible for access to the Teams desktop clients. That page names no licence for this feature, and no licence, add-on or meter specific to context preservation is published.

The indirect cost is small: a note for the service desk and a line in Teams user communications.

## Scope

- **Users:** Teams users on the platforms the roadmap item lists, Desktop and Mac. The record does not list Teams on the web or mobile.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. The record does not list the US Government clouds.
- **Release:** the record lists General Availability and Targeted Release; its status is Launched, with a target of June CY2026.
- **Configuration:** Microsoft documents no admin setting for this feature, so no admin role is involved.
- **Prerequisites:** a Teams licence and the Teams client on Desktop or Mac, the platforms the record lists.

## Governance guidance

### Before rollout
- Brief the service desk that Teams on desktop and Mac now reopens a conversation on the tab, side panel and layout the user last had if they return shortly after leaving, and that Microsoft documents no admin setting to turn this off.
- Test on a Windows desktop and a Mac client how quickly the restored view lapses, because Microsoft has not published the length of "a short duration".

### At rollout
- Add one line to Teams user communications or adoption material explaining the restored tab, side panel and layout, and the restored selected message when reopening a Quick View.
- Remind people who present from Teams to check which side panel is open before sharing their screen from a conversation they have just returned to.

### After rollout
- Watch Message center and the Teams What's New blog for any user or admin setting for this behaviour, and update support guidance if one appears.
- Log service desk calls about unexpected restored views separately, so you have evidence to raise with Microsoft support if the behaviour causes problems.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Teams restores the tab, side panel and layout when a user returns to a conversation</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Teams admin center setting or PowerShell parameter for this behaviour at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, policy or user setting for context preservation at the time of writing (December 2026). The Teams messaging policy settings listed on Manage messaging policies in Teams, and the parameters of Set-CsTeamsMessagingPolicy, include nothing about restoring tabs, side panels, layout or Quick View selections.

## Open questions

- How long is the "short duration" after which Teams stops restoring a conversation's tab, side panel and layout? Watch the Teams What's New blog and Message center.
- Does context preservation cover channel conversations as well as chats, or only chats? Microsoft's wording says "conversation" without saying.
- Will Microsoft add a user option or a Teams admin center setting to turn the behaviour off? Watch Manage messaging policies in Teams and Message center.
- Is the restored view kept per device, or does it follow the user between their Windows desktop and Mac clients?

<!-- rationale
risk: Low. Microsoft describes the feature as restoring the user's own selected tab, side panel and layout in a conversation they come back to, so it stays inside what that user could already see.
cost: Low. Microsoft publishes no licence or charge specific to this feature; it is part of the Teams desktop client users already hold a Teams licence for, and the only other cost is briefing the service desk.
impact: High. It reaches every Teams desktop and Mac user automatically and changes what they see when they return to a conversation, although the change itself is small.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: Before this change, returning to a conversation used a fixed starting view. | Found: Searched: Teams return conversation "fixed" "starting view" previously tab; Teams "context preservation" setting disable duration Quick View. Read the roadmap and June Teams blog; neither describes a previous fixed starting view. | Fix: Remove 'rather than a fixed starting view' from the second sentence of Why it matters.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; Governance guidance: Before rollout; Open questions / availability: Windows is a supported Teams desktop-client platform. | Found: | Windows | ✅ | 64-bit and 32-bit installers available. | | Fix: Add 'Microsoft Teams client', https://learn.microsoft.com/microsoftteams/get-clients, to sources for the Windows desktop terminology. | Source: https://learn.microsoft.com/microsoftteams/get-clients
- [supported, minor] Cost and licensing; Scope: Prerequisites; rationale: cost / licensing: Users need a Teams licence to use this conversation feature. | Found: Except for joining Teams meetings anonymously, each user in your organization must have a Teams license before they can use Teams. | Fix: Add 'Manage Teams licenses', https://learn.microsoft.com/microsoftteams/user-access, to sources for the explicit per-user Teams licence requirement. | Source: https://learn.microsoft.com/microsoftteams/user-access
-->
