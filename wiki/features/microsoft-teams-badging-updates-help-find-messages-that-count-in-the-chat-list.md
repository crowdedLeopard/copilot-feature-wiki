---
title: "Microsoft Teams: chat list shows which chats and threads count towards the activity badge"
slug: "microsoft-teams-badging-updates-help-find-messages-that-count-in-the-chat-list"
roadmapId: 559612
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams marks the unmuted chats, mentions, followed threads and tag mentions behind the app bar badge so users can find and clear them. Microsoft documents no admin setting for it; brief users and the helpdesk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Teams chat. The Teams service description lists Chat as available on Teams Business, Teams Enterprise and Education plans; Microsoft publishes no licence specific to these indicators."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["teams","notifications","user-experience","targeted-release"]
sources:
  - title: "Microsoft 365 Roadmap 559612"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559612"
    kind: "roadmap"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Manage notifications in Microsoft Teams"
    url: "https://support.microsoft.com/office/manage-notifications-in-microsoft-teams-1cc31834-5fe5-412b-8edb-43fecc78413d"
    kind: "docs"
videos: []
related: ["microsoft-teams-new-controls-for-quick-views-in-the-chat-list-555856","microsoft-teams-improved-organization-for-muted-and-meeting-chats"]
controls:
  - governs: "Whether the chat list shows the badge indicators and counts"
    scope: "tenant"
    ui: null
    api: null
    note: "Messaging policies and the Teams messaging configuration list no setting for these indicators at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-11"
roadmapModified: "2026-06-16T23:00:10"
changes:
  - date: "2026-12-10"
    note: "New briefing: chat list indicators for the Teams activity badge, launched May CY2026; no admin setting documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 31 statements contradicted, 6 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: removed unsupported statements that the change reads or shares no new data and leaves sign-in, permissions and external access unchanged, and narrowed the note on which chats feed the badge to the roadmap's wording."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "33308065c586d6bacda62b486c869e46"
---

## What's changing

Teams now shows, in the chat list, which conversations are behind the activity badge on the app bar. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap item's description.

The roadmap item states that Teams displays a badge on the app bar that reflects activity across chats and channels, and that it is now easier to find and clear the messages behind that badge. Unmuted chats show a purple indicator when they affect the badge. Mentions, followed threads and tag mentions show a purple number giving how many items within them are unread and part of the count.

The roadmap record lists the item as **Launched**, with a target of May CY2026, for General Availability and Targeted Release, on Android, Desktop, iOS and Mac, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the indicators are on for everyone on arrival or whether users or administrators can turn them off.

## Why it matters

This is a change to the screen every Teams chat user works from, as described by the roadmap item. Its practical effect is on support: users who have learned to ignore a badge number they cannot trace now get purple markers pointing to the chats and threads that make it up, and the first questions will be what the purple dots and numbers mean and why some chats carry one and others do not.

Microsoft has not stated what happens on arrival or whether the indicators can be switched off. Since the item is already marked Launched, plan on users in the listed clients seeing them, and use this briefing to brief the helpdesk rather than to configure anything.

## Risk assessment

**Data exposure**
- The roadmap item describes indicators for unread items in the user's own chat list.

**Security & identity**
- The roadmap item does not describe changes to sign-in, permissions or external access.

**Autonomy & actions**
- No change: the indicators mark items; the roadmap item describes no action Teams takes on the user's behalf.

**Change & support**
- Where the indicators appear, users see purple indicators on unmuted chats that affect the badge and purple numbers on mentions, followed threads and tag mentions. Expect questions about why some chats carry an indicator and others do not.
- Microsoft Learn documents no Teams admin center setting or Teams PowerShell parameter for these indicators at the time of writing (December 2026), so the helpdesk answer is about using the feature, not about a policy to change.

## Cost and licensing

**Licence.** The indicators are part of Teams chat. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Chat as available on Teams Business plans, Teams Enterprise plans and Education, and says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. Microsoft publishes nothing specific to these indicators.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect costs.** Time to brief the helpdesk and, if your organisation publishes Teams tips, a short note to users.

## Scope

- **Users:** people who use Teams chat; the roadmap item does not narrow it further.
- **Platforms:** Android, Desktop, iOS and Mac, as the roadmap record lists them. Teams on the web is not listed on the record.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it. GCC, GCC High and DoD are not listed on the record.
- **Release phase:** General Availability and Targeted Release, status Launched, target May CY2026.
- **Admin roles:** none named; Microsoft documents no setting for the feature.

## Governance guidance

### Before rollout
- Brief the helpdesk that purple indicators mark unmuted chats affecting the app bar badge, and purple numbers count unread mentions, followed threads and tag mentions.
- Add a line to your Teams user tips explaining the indicators and pointing to the Unread, @Mentions and Followed threads quick views.

### At rollout
- Check a test account on desktop, Mac, Android and iOS to see what the indicators look like before answering user questions.
- Confirm whether Teams on the web shows the indicators, since the roadmap record does not list it.

### After rollout
- Watch helpdesk tickets about badge counts that will not clear, and note whether they involve muted chats or channels.
- Watch Message center and the Teams admin documentation for any setting that controls the indicators.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the chat list shows the badge indicators and counts</strong><br><small>Tenant</small><br><small class="controls__note">Messaging policies and the Teams messaging configuration list no setting for these indicators at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting and no Teams PowerShell parameter that turns these indicators on or off at the time of writing (December 2026): the messaging policy settings page and the Set-CsTeamsMessagingPolicy and Set-CsTeamsMessagingConfiguration references name none. The roadmap item states that unmuted chats show a purple indicator when they affect the badge.

## Open questions

- Can users or administrators turn off the purple indicators and numbers, or is the new chat list display fixed? Watch Message center and the Teams admin documentation.
- Does Teams on the web show the indicators, given that the roadmap record lists only Android, Desktop, iOS and Mac?
- Will the change reach GCC, GCC High and DoD tenants, which the roadmap record does not list?
- Do channel posts that feed the app bar badge get a similar indicator, or only the chats, mentions, followed threads and tag mentions the roadmap item names?

<!-- rationale
risk: Low. The roadmap item describes a visual change to the chat list: indicators for unread items users can already see.
cost: Low. The indicators sit in Teams chat, which the Teams service description lists on Teams Business, Enterprise and Education plans; the only cost is a short note to users and the helpdesk.
impact: High. The roadmap item lists the change for Teams on desktop, Mac, Android and iOS, so most people who use Teams chat will see the new purple indicators in their chat list.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: There is no change to autonomy or actions. | Found: Searched: Microsoft Teams chat list badging updates purple indicators autonomous actions unchanged autonomy; "Teams" "badging" "chat". Read roadmap and messaging and notification guidance; they describe visual indicators, not an assurance of unchanged autonomy. | Fix: Replace the bullet with: "The roadmap item describes indicators; it does not describe actions Teams takes on the user's behalf."
-->
