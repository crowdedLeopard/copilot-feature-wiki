---
title: "Viva Engage: organisers can turn off reactions in Engage events"
slug: "microsoft-viva-allow-disable-reactions-in-engage-events"
roadmapId: 492983
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Engage event organisers can switch off reactions on an event's questions, discussions and comments. Launched. Microsoft documents no admin setting for it; the choice is each organiser's, so tell event teams the option exists."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's April 2026 Viva Engage blog says the new Engage event features are available to Microsoft 365 commercial customers with access to Engage and Teams, with no premium licence required for events up to 10,000 attendees. Nothing specific to this option is published."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["viva-engage","engage-events","emoji","content-moderation"]
sources:
  - title: "Microsoft 365 Roadmap 492983"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=492983"
    kind: "roadmap"
  - title: "Effective, engaging events in communities and storylines"
    url: "https://techcommunity.microsoft.com/blog/viva_engage_blog/effective-engaging-events-in-communities-and-storylines/4511727"
    kind: "blog"
  - title: "Conversation settings for the Viva Engage network"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview"
    kind: "learn"
videos: []
related: ["microsoft-viva-anonymous-comments-in-engage-events","microsoft-viva-engage-event-broadcast-meetings-and-custom-events-with-moderated-feed-annoy","microsoft-viva-organizers-reply-privately-to-individuals","content-moderation","microsoft-viva-engage-event-analytics"]
controls:
  - governs: "Tenant-wide setting or default for reactions in Engage events"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or API for this at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-11"
    note: "New briefing: organisers can turn off reactions in Engage events; no admin setting is documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 37 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: removed the organiser-setting row from the controls table, because its linked page did not show the route; the roadmap's description of the setting stays in the text."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 43 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: removed claims that admins cannot enforce a reactions rule and that the option adds no new role or identity, narrowed the risk rationale, and dropped the untabled test-event checklist step."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 40
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "b0952191e51047bb6abc5098737c7e05"
---

## What's changing

Organisers of Viva Engage events can now turn reactions off for an event. The roadmap item states that when the setting is off, attendees won't see or be able to use reactions on questions, discussions or comments, and that organisers manage the option under additional settings on the event creation and edit page.

Microsoft Learn does not describe this option yet. Microsoft's April 2026 Viva Engage blog on the new Engage events describes the event feed in which it sits: organisers can enable or disable questions, comments, reactions and upvoting, and can change those settings at any time. The same post says the event feed appears on the event landing page in Engage and in the Q&A panel of Teams. Neither source states whether reactions are on or off when an organiser creates a new event.

The roadmap item is marked Launched, with a target of June CY2025, General Availability, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS, Mac and Web. Microsoft's blog, published in April 2026, says the new events features start rolling out April 27th; the two dates differ, and the blog is the later statement.

## Why it matters

The roadmap describes a moderation option managed by event organisers. For town halls and leadership Q&A, organisers who want questions judged on their content rather than on how many reactions they gather now have a per-event switch, alongside the moderation and anonymous posting options the event feed already offers.

Microsoft has not stated what happens to reactions when a new event is created, and no source says existing events change. No tenant-wide reactions setting is documented at the time of writing (December 2026); agree the desired approach with event organisers.

## Risk assessment

**Data exposure**
- No change: the option hides and disables reactions; no source describes it reading or sharing anything new.

**Security & identity**
- The roadmap identifies event organisers as the people who manage this option.

**Autonomy & actions**
- No change: nothing acts on its own; an organiser turns the option off for an event.

**Change & support**
- Attendees who used reactions in one event may find them missing in the next, because each organiser chooses. Expect questions to the helpdesk unless organisers say in the event description that reactions are off.
- No tenant-wide reactions setting is documented at the time of writing (December 2026); agree the desired approach with event organisers.

## Cost and licensing

Microsoft's April 2026 Viva Engage blog, "Effective, engaging events in communities and storylines", says all of the new event features will be available to all Microsoft 365 commercial customers with access to Engage and Teams, with no premium licence required for events up to 10,000 attendees. The same post lists enabling or disabling reactions among the event feed settings. No licence, price or meter specific to this option is published. The indirect cost is a short note to event organisers and communications teams.

## Scope

- **Who uses it:** organisers of Viva Engage events, per event, on the event creation and edit page (roadmap item).
- **Who notices:** attendees of events where reactions are turned off, on questions, discussions and comments.
- **Where the feed shows:** the event landing page in Engage and the Q&A panel of Teams, according to Microsoft's blog.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Android, Desktop, iOS, Mac and Web.
- **Admin roles:** Microsoft Learn documents no admin setting for this option at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Tell event organisers and corporate communicators that reactions can be switched off under additional settings on the event creation and edit page.
- Agree with the communications team which events, if any, should run without reactions, such as leadership Q&A or sensitive announcements.

### At rollout
- Ask organisers to say in the event description when reactions are off, so attendees know it is deliberate.

### After rollout
- Watch Message center and the Viva Engage documentation for an admin setting or default for reactions in Engage events.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide setting or default for reactions in Engage events</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or API for this at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The control described for this change is the organiser's own setting on each event, as the roadmap item describes it. Microsoft Learn documents no admin setting for reactions in Engage events at the time of writing (December 2026): the network's conversation settings in the Viva Engage admin center cover file uploads, GIFs, URL metadata, message translation, abbreviated mentions, private messages, recommended comments, moving conversations and reporting conversations, and the Microsoft Graph API for Viva Engage covers communities, roles and user following, not events.

## Open questions

- Are reactions on or off by default when an organiser creates a new Engage event? Watch the Viva Engage event documentation.
- Does turning reactions off also remove them from the event feed shown in the Teams Q&A panel?
- In broadcast and meeting events, does the setting affect live reactions on the Teams video, or only reactions in the Engage event feed?
- Will Microsoft add a network-level setting or default for reactions in Engage events in the Viva Engage admin center?

<!-- rationale
risk: Low. The roadmap describes an organiser-controlled option that hides and disables reactions; no source says existing events change.
cost: None. Microsoft's April 2026 Viva Engage blog says the new event features need no premium licence for events up to 10,000 attendees, for Microsoft 365 commercial customers with access to Engage and Teams.
impact: Low. Event organisers decide per event; only attendees of events where an organiser turns reactions off notice the difference.
-->
