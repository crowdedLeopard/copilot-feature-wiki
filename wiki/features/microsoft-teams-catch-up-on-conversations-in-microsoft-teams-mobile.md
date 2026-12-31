---
title: "Microsoft Teams: Catch up view of directed and followed conversations on iOS and Android"
slug: "microsoft-teams-catch-up-on-conversations-in-microsoft-teams-mobile"
roadmapId: 558108
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams mobile gains Catch up, one card view of conversations directed at a user or that they follow, with swipe actions for triage. Launched; no admin setting is documented, so plan user communication."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included with Teams: the Teams service description says all supported subscription plans are eligible for the Teams mobile apps. Nothing specific to Catch up is published."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","mobile","ios","android","channels","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 558108"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558108"
    kind: "roadmap"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft Teams client"
    url: "https://learn.microsoft.com/microsoftteams/get-clients"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-updated-header-and-dashboard-for-chats-and-channels-on-mobile","microsoft-teams-see-more-messages-on-mobile"]
controls:
  - governs: "Tenant or per-user switch for Catch up in Teams mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "Teams messaging policies list no Catch up setting at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-07T23:01:01"
changes:
  - date: "2026-12-10"
    note: "New briefing: Catch up view in Teams mobile, launched; no admin setting or feature-specific licence is documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 40 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 47
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "b48d3443b26d5400883a649d9a0d3001"
---

## What's changing

Teams on iOS and Android gets **Catch up**, a single view that gathers the conversations directed at a user and the ones they follow, across chats, meeting chats, channels and threads. Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

The roadmap item describes a mobile-optimised card view that supports swipe actions, so that users can review and triage a list of important items quickly. It does not say which swipe actions are offered, what they do to an item's read or follow state, or how Catch up relates to the existing Activity feed and chat list.

The roadmap record lists the item as **Launched**, release phase General Availability, with a target of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Android and iOS. Microsoft has not stated whether Catch up is visible to every mobile user on arrival or has to be opened or turned on by the user.

## Why it matters

For a service owner this is a change to how mobile users read and clear their Teams messages, not to what they can reach. The record describes it as a view over conversations directed at or followed by the user, so the practical effect is on habits and support: users who triage on their phones may start clearing items from Catch up instead of from individual chats and channels, and the helpdesk will get questions about what a swipe did.

Microsoft has not stated what happens on arrival, and no admin setting for it is documented, so the decision for administrators is about communication: whether to tell mobile users about it, and what guidance to give on triage. No source says existing chat, channel or notification behaviour changes.

## Risk assessment

**Data exposure**
- No new data source is described: the roadmap presents Catch up as a view of conversations the user is directed to or follows.

**Security & identity**
- No change described: the roadmap item names no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- Swipe actions let users act on items from a card list. Microsoft has not documented which actions exist or whether any is hard to undo, so confirm this with a pilot before advising users.

**Change & support**
- A new triage surface on mobile can change where users mark conversations as handled. Expect questions about items that appear in Catch up but not elsewhere, or the reverse. Microsoft Learn documents no admin setting to turn Catch up off at the time of writing (December 2026), so support guidance is the main lever.

## Cost and licensing

**Licence.** The Microsoft Teams service description says "All supported subscription plans are eligible for access to the Teams web client, desktop clients, and mobile apps", and lists Chat and standard channels as available across Teams Business, Enterprise, GCC, GCC High, DoD and Education plans. Catch up is a view inside the Teams mobile app, so it comes with the Teams licence a user already holds. Nothing specific to Catch up is published.

**Meter.** Microsoft publishes no meter or consumption charge for Catch up at the time of writing (December 2026).

**Indirect costs.** Time to update mobile user guidance and to brief the helpdesk on swipe actions.

## Scope

- **Users:** Teams users on the mobile apps. The Teams client page lists iOS and Android apps as available from the App Store and Google Play.
- **Platforms:** Android and iOS, as the roadmap record lists them. Desktop and web are not listed on the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it. Other clouds are not listed on the roadmap item.
- **Content in scope:** chats, meeting chats, channels and threads, per the roadmap description.
- **Roles and prerequisites:** none published for this feature; no minimum app version is stated.

## Governance guidance

### Before rollout
- Check with a small pilot group on iOS and Android whether Catch up already appears in their Teams app, since the item is listed as Launched and Microsoft has not stated its default.
- Record what each swipe action in Catch up does to a conversation (read state, follow state, removal from the list) before writing user guidance.
- Search Message center for a post about Catch up in Teams mobile, which may state the default and rollout window.

### At rollout
- Publish a short note to mobile users explaining that Catch up lists conversations directed at them or that they follow, and what the swipe actions do.
- Brief the helpdesk on where Catch up sits in the mobile app and how it differs from Activity and the chat list, based on the pilot findings.

### After rollout
- Review helpdesk tickets for reports of missed messages linked to triage in Catch up, and adjust the user guidance.
- Recheck the Teams admin center messaging policy settings and the Set-CsTeamsMessagingPolicy reference for a Catch up setting, and update your runbook if one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or per-user switch for Catch up in Teams mobile</strong><br><small>Tenant</small><br><small class="controls__note">Teams messaging policies list no Catch up setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or per-user setting for Catch up in Teams mobile at the time of writing (December 2026). Teams messaging policies, which Microsoft describes as controlling which chat and channel messaging features are available to users, list no Catch up setting, and the Set-CsTeamsMessagingPolicy cmdlet has no parameter for it. Until a control is published, plan on user communication and helpdesk guidance.

## Open questions

- Is Catch up shown to every Teams mobile user on arrival, or does each user open or turn it on? Watch Message center and the Teams mobile release notes.
- Which swipe actions does the card view offer, and does any of them change read or follow state across devices?
- Will Microsoft add a messaging policy setting or Set-CsTeamsMessagingPolicy parameter to control Catch up? Watch the Manage messaging policies in Teams page.
- Is Catch up planned for Teams desktop and web, or for GCC, GCC High and DoD tenants? The roadmap item lists only Android, iOS and Worldwide.

<!-- rationale
risk: Low. The roadmap describes Catch up as a new view of the user's own directed and followed conversations in chats, meeting chats, channels and threads, not as access to new data or new actions on others' content.
cost: Low. Catch up sits in the Teams mobile app, which the Teams service description says all supported subscription plans can use; no separate licence or meter for it is published, so the cost shown is user guidance and helpdesk time.
impact: Medium. Teams users on iOS and Android notice it; desktop and web users are not named in the roadmap item.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence / behaviour: Catch up changes how mobile users read and clear messages, not what they can reach. | Found: Searched: 'Teams Catch up conversations mobile permissions data access read follow swipe actions Activity'; read roadmap, Teams client, service description and messaging policies. None establishes that users' data access remains unchanged. | Fix: Replace the first sentence with: 'For a service owner, the roadmap describes a new way for mobile users to review and triage directed and followed conversations; it does not describe changes to what they can reach.'
-->
