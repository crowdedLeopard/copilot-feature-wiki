---
title: "Viva Engage: anonymous comments in Engage events"
slug: "microsoft-viva-anonymous-comments-in-engage-events"
roadmapId: 492626
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Organisers can let attendees and themselves comment anonymously in Viva Engage events. Launched. Microsoft documents no admin switch; the choice is the organiser's, so decide with compliance which events may use it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "June CY2025"
previewDate: null
risk: "medium"
cost: "none"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's April 2026 Viva Engage blog says the new Engage event features are available to Microsoft 365 commercial customers with access to Engage and Teams, with no premium licence required for events up to 10,000 attendees."
audiences: ["m365-admin","compliance","change-adoption","service-owner"]
tags: ["viva-engage","teams-events","ediscovery","content-moderation","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 492626"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=492626"
    kind: "roadmap"
  - title: "Effective, engaging events in communities and storylines"
    url: "https://techcommunity.microsoft.com/blog/viva_engage_blog/effective-engaging-events-in-communities-and-storylines/4511727"
    kind: "blog"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Manage Q&A in Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/manage-qna-for-teams"
    kind: "learn"
  - title: "Report a Viva Engage conversation"
    url: "https://learn.microsoft.com/viva/engage/report-conversation-overview"
    kind: "learn"
  - title: "Configure conversation settings for the Viva Engage network"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    kind: "learn"
  - title: "Microsoft Viva - Compliance"
    url: "https://learn.microsoft.com/viva/viva-compliance"
    kind: "learn"
  - title: "Finding content in mailboxes in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-mailboxes"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview"
    kind: "learn"
videos: []
related: ["microsoft-viva-engage-event-broadcast-meetings-and-custom-events-with-moderated-feed-annoy","ediscovery","meeting-policy"]
controls:
  - governs: "Whether anonymous comments are available in Engage events, for the tenant or for some organisers"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap makes anonymous comments the organiser's choice per event. Microsoft Learn documents no admin setting for it at the time of writing (December 2026)."
  - governs: "Whether organisers can use Q&A in Teams meetings and events"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting Engagement > Q&A"
      docs: "https://learn.microsoft.com/microsoftteams/manage-qna-for-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity Global -QnAEngagementMode Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/manage-qna-for-teams"
    note: "Documented for Q&A in Teams meetings and events. Microsoft Learn does not state whether it governs the feed of events created in Viva Engage."
  - governs: "Whether users can report conversations and comments to a reviewer"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & Configuration > Tenant settings > Conversation settings > Edit > Report conversations"
      docs: "https://learn.microsoft.com/viva/engage/report-conversation-overview"
    api: null
    note: "Off by default; an Engage admin turns it on. Microsoft does not document whether it covers comments in event feeds."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-01"
    note: "New briefing: anonymous comments in Viva Engage events, the organiser-only choice, eDiscovery and reporting implications, and the controls Microsoft documents nearby."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 51 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 47
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "6ec47df2af6179a44d876d721eb8a899"
---

## What's changing

Organisers and attendees of Viva Engage events can post comments in the event without their name showing. The roadmap item states that this works "just like anonymous questions", that it applies when the organiser enables it, and that such comments are then "fully anonymous in the UI and compliance systems". A person posts one by turning on the **Comment anonymously** toggle when writing the comment.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so its behaviour on this page is the roadmap's description. Microsoft's [Viva Engage blog of April 2026](https://techcommunity.microsoft.com/blog/viva_engage_blog/effective-engaging-events-in-communities-and-storylines/4511727) describes the event feed it belongs to: the feed "introduces support for optional anonymous posting and moderation which allows organizers to approve posts before they are made visible to attendees"; organisers can enable or disable questions, comments, reactions and upvoting and change those settings at any time; and the feed appears on the event page in Engage and in the Q&A panel of Teams.

The roadmap item is Launched, General Availability, with a target of June CY2025, for Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS, Mac and Web. The April 2026 blog says the event features it describes "start rolling out April 27th". The two Microsoft sources give different dates; the roadmap record was last modified on 10 April 2026.

## Why it matters

Anonymous comments change what an organisation can trace after an event. The roadmap says these comments are anonymous in compliance systems too, not only on screen, so an HR or legal team investigating an abusive or leaked comment should not assume it can find the author the way it can for an ordinary Engage comment.

The option reaches users only when an organiser turns it on for an event, according to the roadmap, and Microsoft Learn documents no admin setting that limits it. The decision about which events allow anonymity therefore sits with organisers unless communications and compliance owners agree a rule with them. Expect anonymous comments to raise honest questions in leadership events, and plan who moderates them.

## Risk assessment

**Data exposure**

- Attribution in eDiscovery: Microsoft Purview's eDiscovery guide says conversations and comments in a Viva Engage community are associated with the group mailbox and the user mailbox of the author. The roadmap says anonymous event comments are anonymous in compliance systems, so confirm what an eDiscovery search returns for one before an investigation depends on it.
- For anonymous questions in Teams Q&A, Microsoft documents that they are ingested into the organiser's mailbox for eDiscovery. Microsoft has not said whether anonymous event comments follow the same route.
- Sensitive content: Microsoft's Viva compliance page says data loss prevention isn't supported for Viva Engage, so a comment that contains sensitive data is not checked by Purview DLP whether it is named or anonymous.
- Reach: the blog says content from public events serves as grounding for Microsoft 365 Copilot and enterprise search. Check how an anonymous comment from a public event appears there.

**Security & identity**

- No change to who can attend: the roadmap describes a posting option for people already in the event, not a change to event access.

**Autonomy & actions**

- No change: the feature adds no automated action. People post, and organisers can moderate.

**Change & support**

- Moderation load: the blog describes moderation as an organiser setting that approves posts before attendees see them. Organisers who allow anonymous comments in large events need moderators in place.
- Reporting: **Report conversations**, which lets users report conversations and comments, is off by default in the Viva Engage admin center. Microsoft does not document whether it covers comments in event feeds.

## Cost and licensing

Microsoft's [April 2026 Viva Engage blog](https://techcommunity.microsoft.com/blog/viva_engage_blog/effective-engaging-events-in-communities-and-storylines/4511727) says the new event features, which include optional anonymous posting in the event feed, are available to all Microsoft 365 commercial customers with access to Engage and Teams, and that no premium licence is required for events up to 10,000 attendees. Access to Engage itself follows the [Viva Engage setup requirements](https://learn.microsoft.com/viva/engage/setup): if Viva Engage licensing is not enforced, users can still reach the Viva Engage Core experience; if it is, each user needs a Microsoft 365 licence and a Viva Engage Core Service Plan.

No meter is documented for anonymous comments at the time of writing (December 2026). The known cost is time: agreeing which events may allow anonymity, briefing organisers on moderation, and setting up reporting. What applies to events above 10,000 attendees is not yet published.

## Scope

- **Who:** organisers and attendees of Viva Engage events; the roadmap says the organiser enables the option and both organisers and attendees can post anonymously.
- **Roles:** an Engage admin turns on **Report conversations**; a Teams administrator manages Teams meeting policies.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. No other cloud is listed.
- **Platforms:** Android, Desktop, iOS, Mac and Web.
- **Surfaces:** the event feed shows on the event page in Engage and in the Q&A panel of Teams, according to the April 2026 blog.

## Governance guidance

### Before rollout

- Agree with communications, HR and legal which kinds of Engage event may allow anonymous comments, and tell event organisers, since the roadmap makes it the organiser's choice per event.
- Decide whether to turn on **Report conversations** in the Viva Engage admin center and which Microsoft Entra-backed mailbox receives reports.
- Check the **Q&A** setting in Teams meeting policies for the organisers who run events, noting that Microsoft documents it for Teams meetings and events, not for Engage events.

### At rollout

- Brief organisers of large events to turn on moderation in the event feed when they allow anonymous comments, and to name moderators.
- Run a test event with anonymous comments on, and record what the organiser, attendees and an eDiscovery search in Microsoft Purview show for an anonymous comment.

### After rollout

- Confirm with eDiscovery managers how anonymous event comments are attributed before the first investigation that needs one.
- Review reports received through **Report conversations** and adjust which events allow anonymity.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether anonymous comments are available in Engage events, for the tenant or for some organisers</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap makes anonymous comments the organiser's choice per event. Microsoft Learn documents no admin setting for it at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can use Q&amp;A in Teams meetings and events</strong><br><small>User</small><br><small class="controls__note">Documented for Q&amp;A in Teams meetings and events. Microsoft Learn does not state whether it governs the feed of events created in Viva Engage.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting Engagement › Q&amp;A <a href="https://learn.microsoft.com/microsoftteams/manage-qna-for-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity Global -QnAEngagementMode Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/manage-qna-for-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can report conversations and comments to a reviewer</strong><br><small>Tenant</small><br><small class="controls__note">Off by default; an Engage admin turns it on. Microsoft does not document whether it covers comments in event feeds.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; Configuration › Tenant settings › Conversation settings › Edit › Report conversations <a href="https://learn.microsoft.com/viva/engage/report-conversation-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for anonymous comments in Engage events at the time of writing (December 2026); the roadmap describes the option as the organiser's. The Microsoft Graph API for Viva Engage covers communities and roles, not tenant conversation or event settings.

The Teams meeting policy **Q&A** setting is documented for Q&A in Teams meetings and events. The April 2026 blog says the Engage event feed appears in the Q&A panel of Teams, but Microsoft Learn does not state whether the policy governs events created in Viva Engage.

**Report conversations** is turned on by an Engage admin. With licences that include Microsoft Purview Communication Compliance, reported conversations route through Communication Compliance for investigation; without them, reports go to one email address. The report email names the person who wrote the reported comment, and Microsoft does not say what it shows for an anonymous one.

## Open questions

- Will Microsoft add an admin setting in the Viva Engage admin center to turn anonymous comments in events off for the tenant or for some organisers? Watch Message center and the Viva Engage admin documentation.
- Can an Engage admin or eDiscovery manager recover the author of an anonymous event comment, or is the identity not kept anywhere searchable? Watch the Viva Engage eDiscovery documentation.
- Does the Teams meeting policy **Q&A** setting govern the feed of events created in Viva Engage?
- Does **Report conversations** cover event feed comments, and what does the report email show as the author of an anonymous one?
- Which licence applies to Engage events above 10,000 attendees?

<!-- rationale
risk: Medium. The roadmap says anonymous comments are fully anonymous in compliance systems as well as on screen, and Microsoft Learn documents no admin setting for the option; organisers turn it on per event.
cost: None. Microsoft's April 2026 Viva Engage blog says the new event features, including optional anonymous posting, need no premium licence for events up to 10,000 attendees.
impact: Medium. Event organisers and the attendees of events where an organiser turns anonymous comments on notice it; compliance and HR teams notice when an anonymous comment needs investigating.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing; Open questions: licence above 10,000 attendees / absence: What licensing applies to Engage events above 10,000 attendees is not yet published. | Found: After April 1, 2026, when your Teams Premium term expires, events with capabilities to engage with audiences that have more than 3,000 attendees and view-only events with more than 10,000 attendees require an Attendee Capacity Pack sized to the desired attendee capacity. | Fix: Replace 'What applies to events above 10,000 attendees is not yet published' with 'The April 2026 Engage blog limits its no-premium-licence assurance to events up to 10,000 attendees.' Remove the open question asserting an unpublished licence above that size. The blog describes these as Teams events wrapped with Engage, and Microsoft publishes Teams event capacity licensing at https://learn.microsoft.com/microsoftteams/events-licensing; do not describe that licensing as unpublished. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
- [unsupported, major] Risk assessment: Security & identity / behaviour: The feature makes no change to who can attend events. | Found: Searched: 'Viva Engage events anonymous comments admin setting QnAEngagementMode eDiscovery report conversations'; '"Viva Engage" "anonymous comments"'. Read roadmap and April Engage blog; they describe anonymous posting but do not state attendance access is unchanged. | Fix: Replace the bullet with 'Posting choice: the roadmap describes anonymous comments during Engage events.' It does not establish an unchanged event-attendance model.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature adds no automated action. | Found: Searched: '"Viva Engage" "anonymous comments"'; 'Viva Engage event feed anonymous comments report conversation author eDiscovery'. Read roadmap and April Engage blog; neither explicitly establishes the absence of all automated actions. | Fix: Remove 'No change: the feature adds no automated action.' Retain 'People post, and organisers can moderate', which the roadmap and April 2026 blog support.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Roles / role: A Teams administrator can manage Teams meeting policies. | Found: Teams Administrator ... Everything in the Microsoft Teams admin center and associated PowerShell controls, including: ... Manage meetings, including meeting policies, configurations, and conference bridges. | Fix: Add https://learn.microsoft.com/microsoftteams/using-admin-roles to sources for the Teams Administrator role claim. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: Every control the governance checklist tells readers to configure appears in the controls table. | Found: Brief organisers of large events to turn on moderation in the event feed ... Controls table: anonymous-comment admin availability; Teams Q&A policy; Report conversations. | Fix: The 'At rollout' instruction to turn on event-feed moderation has no corresponding control row. Remove 'to turn on moderation in the event feed' from that checklist bullet; retain the advice to brief organisers and name moderators.
-->
