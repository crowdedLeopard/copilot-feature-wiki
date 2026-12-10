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
updated: "2026-12-10"
roadmapModified: "2026-06-16T23:00:10"
changes:
  - date: "2026-12-10"
    note: "New briefing: chat list indicators for the Teams activity badge, launched May CY2026; no admin setting documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 31 statements contradicted, 6 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 31
  confirmed: 25
  unconfirmed: 6
  contradicted: 0
  attempts: 1
  hash: "1b9440d5eb714ae3d94d58e9871b99a3"
---

## What's changing

Teams now shows, in the chat list, which conversations are behind the activity badge on the app bar. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap item's description.

The roadmap item states that Teams displays a badge on the app bar that reflects activity across chats and channels, and that it is now easier to find and clear the messages behind that badge. Unmuted chats show a purple indicator when they affect the badge. Mentions, followed threads and tag mentions show a purple number giving how many items within them are unread and part of the count.

The roadmap record lists the item as **Launched**, with a target of May CY2026, for General Availability and Targeted Release, on Android, Desktop, iOS and Mac, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the indicators are on for everyone on arrival or whether users or administrators can turn them off.

## Why it matters

This is a change to the screen every Teams chat user works from, not to data or permissions. Its practical effect is on support: users who have learned to ignore a badge number they cannot trace now get purple markers pointing to the chats and threads that make it up, and the first questions will be what the purple dots and numbers mean and why some chats carry one and others do not.

Microsoft has not stated what happens on arrival or whether the indicators can be switched off. Since the item is already marked Launched, plan on users in the listed clients seeing them, and use this briefing to brief the helpdesk rather than to configure anything.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes indicators for unread items in the user's own chat list, and reads or shares nothing new.

**Security & identity**
- No change: the item does not touch sign-in, permissions or external access.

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

Microsoft Learn documents no Teams admin center setting and no Teams PowerShell parameter that turns these indicators on or off at the time of writing (December 2026): the messaging policy settings page and the Set-CsTeamsMessagingPolicy and Set-CsTeamsMessagingConfiguration references name none. Which chats feed the badge is decided by each user muting or unmuting chats, which the roadmap item describes as the condition for the purple indicator.

## Open questions

- Can users or administrators turn off the purple indicators and numbers, or is the new chat list display fixed? Watch Message center and the Teams admin documentation.
- Does Teams on the web show the indicators, given that the roadmap record lists only Android, Desktop, iOS and Mac?
- Will the change reach GCC, GCC High and DoD tenants, which the roadmap record does not list?
- Do channel posts that feed the app bar badge get a similar indicator, or only the chats, mentions, followed threads and tag mentions the roadmap item names?

<!-- rationale
risk: Low. The roadmap item describes a visual change to the chat list: indicators for unread items users can already see. It reads and shares no new data.
cost: Low. The indicators sit in Teams chat, which the Teams service description lists on Teams Business, Enterprise and Education plans; the only cost is a short note to users and the helpdesk.
impact: High. The roadmap item lists the change for Teams on desktop, Mac, Android and iOS, so most people who use Teams chat will see the new purple indicators in their chat list.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The change reads no new data. | Found: Searched: 'Microsoft Teams chat list badging updates data access sharing security sign-in external access'; opened Teams service description, messaging policies and notification help. The roadmap describes indicators but none of these states a data-access guarantee. | Fix: Remove 'and reads or shares nothing new' from Data exposure and 'It reads and shares no new data' from the risk rationale. Replace 'not to data or permissions' in Why it matters with 'as described by the roadmap item'. Keep the low-risk assessment grounded in the documented visual change.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The change shares no new data. | Found: Searched: 'Microsoft Teams chat list badging updates data access sharing security sign-in external access'; opened Teams service description, messaging policies and notification help. No source states that the implementation shares no new data. | Fix: Remove 'and reads or shares nothing new' from Data exposure and 'It reads and shares no new data' from the risk rationale; the roadmap supports describing the indicators, not a categorical data-sharing guarantee.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The change does not affect sign-in. | Found: Searched: 'Microsoft Teams chat list badging updates data access sharing security sign-in external access'; opened Teams service description, messaging policies and notification help. No feature-specific statement about unchanged sign-in found. | Fix: Replace the Security & identity bullet with 'The roadmap item does not describe changes to sign-in, permissions or external access.' This reports the record's limits instead of guaranteeing unchanged implementation.
- [unsupported, major] Why it matters; Risk assessment: Security & identity / behaviour: The change does not affect permissions. | Found: Searched: 'Teams badge permissions', 'Microsoft Teams chat list badging updates data access sharing security sign-in external access'; opened messaging policies, Teams service description and notification help. No feature-specific permission guarantee found. | Fix: Replace the Security & identity bullet with 'The roadmap item does not describe changes to sign-in, permissions or external access.' In Why it matters, replace 'not to data or permissions' with 'as described by the roadmap item'.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The change does not affect external access. | Found: Searched: 'Microsoft Teams chat list badging updates data access sharing security sign-in external access'; opened Teams service description, messaging policies and notification help. General external-access results do not state this for the indicator update. | Fix: Replace the Security & identity bullet with 'The roadmap item does not describe changes to sign-in, permissions or external access.'
- [unsupported, major] Governance controls: final sentence / behaviour: Which chats feed the badge is decided by each user muting or unmuting chats. | Found: Searched: 'Teams badge mute', 'Teams chat list badge data permissions mute unread'; opened roadmap and notification help. The record says unmuted chats show an indicator when they affect the badge; it does not establish muting as the complete badge-contribution rule. | Fix: Replace the final sentence with 'The roadmap item states that unmuted chats show a purple indicator when they affect the badge.' Do not extend that conditional statement into a complete explanation of which chats feed the badge.
-->
