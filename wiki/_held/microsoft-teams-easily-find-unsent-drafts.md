---
title: "Microsoft Teams: Drafts quick view to find, edit and send unsent messages"
slug: "microsoft-teams-easily-find-unsent-drafts"
roadmapId: 542789
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on desktop and Mac gets a Drafts quick view that gathers a user's unsent draft messages so they can be finished and sent. Microsoft documents no admin setting for it; the only task is telling users."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Chat as available in Teams Business and Teams Enterprise plans. Nothing specific to the Drafts quick view is published."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","user-experience","messaging-policy","macos"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Easily find unsent drafts"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542789"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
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
videos: []
related: ["microsoft-teams-badging-updates-help-find-messages-that-count-in-the-chat-list"]
controls:
  - governs: "Whether users get the Drafts quick view in Teams"
    scope: "tenant"
    ui: null
    api: null
    note: "Teams messaging policies, which control chat and channel messaging features, list no drafts setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-11"
    note: "New briefing: Drafts quick view in Teams desktop and Mac, launched; no admin setting documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 35 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 35
  confirmed: 34
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "48eea27ad6bd6edd96bcddeb57a0c6fe"
---

## What's changing

Microsoft Teams adds a **Drafts** quick view: one place where a user can find the chat messages they started and did not send, then edit and send them. The roadmap item states that users can "use the Drafts quick view to easily find, edit, and send draft messages", and Microsoft's release notes for Teams admin features carry the same description under the March 25, 2026 entry.

Microsoft Learn does not describe the feature beyond that sentence, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the view appears for users automatically or what it shows besides unsent drafts.

The roadmap record lists the item as **Launched**, with a target of February CY2026, release phases General Availability and Targeted Release, the Worldwide (Standard Multi-Tenant) cloud, and the Desktop and Mac platforms. The admin release notes list it under March 25, 2026, a month after the roadmap target.

## Why it matters

For a service owner this is a user-experience change, not a governance one. It touches nothing an administrator configures: Microsoft Learn documents no tenant or messaging policy setting for the Drafts quick view at the time of writing (December 2026), so there is nothing to switch on, restrict or budget for.

The practical value is for support. Users who believe a chat message was lost, or who forget a half-written reply, now have a documented place to look. Microsoft has not stated what happens on arrival, so if your service desk writes guidance about it, confirm on a Teams desktop or Mac client that the view is there first.

## Risk assessment

**Data exposure**
- No change described: the release note presents the view as a way for a user to find, edit and send their own draft messages, and describes no sharing or new data source.

**Security & identity**
- No change: nothing in the roadmap item or the release note touches sign-in, permissions or external access.

**Autonomy & actions**
- No change: messages are sent by the user from the view; Microsoft describes no automatic sending or reminders.

**Change & support**
- Users on Teams desktop and Mac may ask what the Drafts view is, or use it to recover a message they thought was lost. Microsoft Learn documents no admin setting to hold the view back for some users while support material is prepared.

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists **Chat** as available in Teams Business plans and Teams Enterprise plans, and says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The Drafts quick view is part of the Teams chat experience the roadmap describes; no licence or price specific to it is published.

**Meter.** None is described for this feature on the roadmap item or the release note.

**Indirect cost.** A short note to users and to the service desk.

## Scope

- **Users:** Teams users on the Desktop and Mac platforms, as the roadmap record lists them. Mobile and web are not listed on the record.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record. US Government clouds are not listed on the record.
- **Release phase:** General Availability and Targeted Release, per the roadmap record; status Launched.
- **Roles:** Microsoft Learn documents no admin setting for the view, so no configuring role applies.
- **Prerequisites:** Not stated beyond a Teams licence that includes Chat.

## Governance guidance

### Before rollout
- Tell Teams desktop and Mac users that the Drafts quick view lists their unsent draft messages and lets them edit and send them from one place.
- Add the Drafts quick view to service-desk guidance for users who report a lost or unsent chat message.

### At rollout
- Confirm on a Teams desktop client and a Teams client for Mac that the Drafts quick view appears before pointing users to it.

### After rollout
- Watch the Release notes for Microsoft Teams admin features and Message center for any later messaging policy setting that governs the Drafts quick view.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users get the Drafts quick view in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Teams messaging policies, which control chat and channel messaging features, list no drafts setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting in Teams messaging policies, and no parameter of Set-CsTeamsMessagingPolicy, for drafts or the Drafts quick view at the time of writing (December 2026). Teams messaging policies control which chat and channel messaging features users get, and would be the first place to look if Microsoft adds one.

## Open questions

- Does the Drafts quick view appear for every licensed user on Teams desktop and Mac automatically, or does each user add it? Watch the Release notes for Microsoft Teams admin features.
- Will Microsoft add a messaging policy setting to hide the Drafts quick view? Watch the Manage messaging policies in Teams page and the Set-CsTeamsMessagingPolicy reference.
- Are unsent drafts shown in the view synchronised between a user's desktop and Mac clients? Watch Microsoft's Teams end-user help.
- Will the Drafts quick view reach Teams on the web and mobile, which the roadmap record does not list? Watch the Microsoft 365 Roadmap.

<!-- rationale
risk: Low. The view helps users find, edit and send their own draft messages; Microsoft describes no new data access, sharing or automated action.
cost: Low. Chat is listed in every Teams Business and Enterprise plan and no separate licence or price for the Drafts quick view is published; the only cost is user communication.
impact: Low. It adds one way for Teams desktop and Mac users to reach their own drafts; no Microsoft source says how saving or sending messages changes.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters; rationale: cost / cost: There is nothing to budget for and user communication is the only cost. | Found: Searched: '"Teams" "Drafts quick view" licensing price'; opened the Teams service description and teams-admin. General Chat entitlement and silence about a feature-specific price do not state that this feature has no other cost. | Fix: In Why it matters, replace 'so there is nothing to switch on, restrict or budget for' with 'and no feature-specific price is published'. In the cost rationale, replace 'the only cost is user communication' with 'the known indirect cost is user communication'. Keep cost low and the existing general Teams licensing explanation.
-->
