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
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 38
  unconfirmed: 4
  contradicted: 1
  attempts: 2
  hash: "bf05c07dfc45d39e9236c8b682686966"
---

## What's changing

Organisers of Viva Engage events can now turn reactions off for an event. The roadmap item states that when the setting is off, attendees won't see or be able to use reactions on questions, discussions or comments, and that organisers manage the option under additional settings on the event creation and edit page.

Microsoft Learn does not describe this option yet. Microsoft's April 2026 Viva Engage blog on the new Engage events describes the event feed in which it sits: organisers can enable or disable questions, comments, reactions and upvoting, and can change those settings at any time. The same post says the event feed appears on the event landing page in Engage and in the Q&A panel of Teams. Neither source states whether reactions are on or off when an organiser creates a new event.

The roadmap item is marked Launched, with a target of June CY2025, General Availability, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS, Mac and Web. Microsoft's blog, published in April 2026, says the new events features start rolling out April 27th; the two dates differ, and the blog is the later statement.

## Why it matters

This is a moderation option in the organiser's hands, not the administrator's. For town halls and leadership Q&A, organisers who want questions judged on their content rather than on how many reactions they gather now have a per-event switch, alongside the moderation and anonymous posting options the event feed already offers.

Microsoft has not stated what happens to reactions when a new event is created, and no source says existing events change. Because Microsoft Learn documents no admin setting for reactions in Engage events, a communications team that wants a consistent policy (for example, no reactions on executive events) has to agree it with organisers rather than enforce it centrally.

## Risk assessment

**Data exposure**
- No change: the option hides and disables reactions; no source describes it reading or sharing anything new.

**Security & identity**
- No change: the setting belongs to the event organiser and introduces no new role or identity.

**Autonomy & actions**
- No change: nothing acts on its own; an organiser turns the option off for an event.

**Change & support**
- Attendees who used reactions in one event may find them missing in the next, because each organiser chooses. Expect questions to the helpdesk unless organisers say in the event description that reactions are off.
- Microsoft Learn documents no tenant-wide setting for reactions in Engage events at the time of writing (December 2026), so a central rule on reactions depends on organisers applying it.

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
- Check, in a test event, whether turning reactions off also removes them from the event feed in the Teams Q&A panel.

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
risk: Low. The change gives organisers a way to remove reactions from an event; it reads no new data, and no source says existing events change.
cost: None. Microsoft's April 2026 Viva Engage blog says the new event features need no premium licence for events up to 10,000 attendees, for Microsoft 365 commercial customers with access to Engage and Teams.
impact: Low. Event organisers decide per event; only attendees of events where an organiser turns reactions off notice the difference.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters; Risk assessment: Change & support / applicability: Administrators cannot enforce a central reactions rule, so communications teams have to rely on organisers. | Found: Searched: Viva Engage events disable reactions default admin tenant setting API PowerShell reactions; "Viva Engage" "reactions" "tenant". Read tenant settings, conversation settings and Graph overview. No documented tenant switch was found, but no source states central enforcement is impossible. | Fix: Replace 'This is a moderation option in the organiser’s hands, not the administrator’s' with 'The roadmap describes a moderation option managed by event organisers.' Replace the central-enforcement conclusions in Why it matters and Change & support with 'No tenant-wide reactions setting is documented at the time of writing (December 2026); agree the desired approach with event organisers.'
- [unsupported, blocker] Risk assessment: Security & identity / role: The option introduces no new role. | Found: Searched: "Viva Engage" reactions disable data identity permissions. Read roadmap and Organize an Engage event. Organiser control is documented, but neither source makes an exhaustive statement that this option introduces no new role. | Fix: Replace the Security & identity bullet with 'The roadmap identifies event organisers as the people who manage this option.' Remove the unsupported assurance about new roles and identity.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The option introduces no new identity. | Found: Searched: "Viva Engage" reactions disable data identity permissions. Read roadmap, events blog and Organize an Engage event. None specifies the identity implementation of the reactions option. | Fix: Remove 'and introduces no new role or identity'; retain only 'The roadmap identifies event organisers as the people who manage this option.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: risk / behaviour: The reactions option reads no new data. | Found: Searched: "Viva Engage" reactions disable data identity permissions. Read roadmap, events blog and Organize an Engage event. They describe the visible effect of disabling reactions, not the option's data-access implementation. | Fix: Replace the risk rationale with 'Low. The roadmap describes an organiser-controlled option that hides and disables reactions; no source says existing events change.'
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The governance checklist asks readers to test the organiser reactions control, but that control has no table row. | Found: Check, in a test event, whether turning reactions off also removes them from the event feed in the Teams Q&A panel. | The sole control row is 'Tenant-wide setting or default for reactions in Engage events'. | Fix: Remove the At rollout bullet beginning 'Check, in a test event'. The organiser control it asks readers to test is absent from the table; do not add an unverified path or another control row.
-->
