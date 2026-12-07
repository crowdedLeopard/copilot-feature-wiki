---
title: "Viva Engage: event organisers reply privately to an attendee's question"
slug: "microsoft-viva-organizers-reply-privately-to-individuals"
roadmapId: 493949
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Organisers of Viva Engage events can answer one attendee's question without the reply showing to everyone else. Launched; no admin setting or licence tier is documented, so the task is to brief organisers and check how private replies are kept."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft's Viva Engage setup page splits Engage into core experiences (Viva Engage Core service plan, which comes with Microsoft 365) and premium experiences (Viva Suite or Viva Employee Communications and Communities). Which tier covers private replies in events is not yet published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["viva-engage","engage-events","content-moderation"]
sources:
  - title: "Microsoft 365 Roadmap 493949"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=493949"
    kind: "roadmap"
  - title: "Organize a Microsoft Teams live event in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/organize-live-event"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Private content mode"
    url: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/monitor-private-content"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Learn about retention for Viva Engage"
    url: "https://learn.microsoft.com/purview/retention-policies-viva-engage"
    kind: "learn"
videos: []
related: ["microsoft-viva-engage-event-broadcast-meetings-and-custom-events-with-moderated-feed-annoy","microsoft-viva-anonymous-comments-in-engage-events","content-moderation"]
controls:
  - governs: "Whether organisers can reply privately in Engage events (tenant or community switch)"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for this feature is documented at the time of writing (December 2026)."
  - governs: "Admin access to private Engage communities and private messages (Private content mode)"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Governance & Compliance > Data Management > Private content mode"
      docs: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/monitor-private-content"
    api: null
    note: "Verified admin or Engage admin; each admin enables it for themselves. Documented for private communities and private messages; the page does not mention private replies in events."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-07"
    note: "First briefing for this item: launched feature, with no admin setting or licence tier documented on Microsoft Learn."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected after the independent check: Why it matters and the risk wording now rest on the roadmap and Microsoft's FAQ, and the page cites Microsoft's documented retention and eDiscovery for Viva Engage messages."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-07"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 48
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "37828c4be5a931aa4de0fc758489f162"
---

## What's changing

Organisers of Viva Engage events can answer a question from a specific attendee without the reply being shown to the other participants. The roadmap item gives sensitive questions, personal enquiries and follow-up discussions as the cases it is meant for.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether it is available to every organiser on arrival, how the attendee is told about a private reply, or where the reply is stored. For comparison, Microsoft's page on Teams live events in Viva Engage answers the question "will all attendees see all the questions?" with "All questions and conversations are visible in the Viva Engage community."

The roadmap item is marked Launched, in General Availability, with a target of October CY2025, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS, Mac and Web.

## Why it matters

For Teams live events in Viva Engage, Microsoft's FAQ says all questions and conversations are visible in the community. The roadmap describes an answer that is not displayed to other participants, which is useful for HR, benefits or health questions raised at a town hall. The roadmap does not state which administrative roles can read private event replies. Microsoft documents retention and eDiscovery for Viva Engage user and community messages; confirm which retention location contains private event replies.

Microsoft has not stated what happens on arrival. No source says existing event behaviour changes for attendees, so the practical work is guidance for organisers and a check of how private replies are retained before they are used for sensitive matters.

## Risk assessment

**Data exposure**
- A private reply narrows who sees an answer; it does not widen it. The exposure is an organiser putting personal details in a reply on the assumption that it is private, before anyone has confirmed who else can read it.

**Security & identity**
- No change: the roadmap item describes no new sign-in, permission or external access.

**Autonomy & actions**
- No change: replies are written and sent by the organiser; the roadmap describes no autonomous action.

**Change & support**
- Organisers need to know when to answer privately and when publicly; a private answer to a question many people share leaves the rest of the audience without it.
- Microsoft documents [retention and eDiscovery for Viva Engage user and community messages](https://learn.microsoft.com/purview/retention-policies-viva-engage); confirm which retention location contains private event replies. Private content mode is documented for private communities and private messages, and its page does not mention private replies in events.

## Cost and licensing

Microsoft's Viva Engage setup page sets out two tiers. The **Viva Engage Core** service plan enables Engage core experiences such as communities and storyline and comes with Microsoft 365; where Engage licence enforcement is on, each user needs a Microsoft 365 licence and the Viva Engage Core service plan. The **Viva Employee Communities and Communications** plan enables premium experiences such as leadership corner, AMAs (Ask Me Anything events), storyline announcements and analytics, and comes with Microsoft Viva Suite and Microsoft Viva Employee Communications and Communities.

Which of these tiers covers private replies in events is not yet published. No meter is documented for this feature. The indirect cost is organiser guidance and a compliance check.

## Scope

- **Who**: Viva Engage event organisers, and the attendees whose questions they answer (roadmap item).
- **Cloud**: Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms**: Android, Desktop, iOS, Mac and Web.
- **Status**: Launched, General Availability, target October CY2025.
- **Prerequisites and admin roles**: not yet documented for this feature.

## Governance guidance

### Before rollout
- Ask the communications team which event organisers handle personal or HR questions, and agree with them what may be put in a private reply until retention is confirmed.
- Confirm with your Microsoft account team or support how private replies in Engage events are retained and found in eDiscovery before organisers use them for sensitive matters.
- Decide which Verified admins and Engage admins may switch on Private content mode to review private Engage content, and record when they do.

### At rollout
- Add a short section to organiser guidance: answer privately when the question is about one person's circumstances, publicly when other attendees are likely to share it.
- Tell corporate communicators who moderate events that some answers will not appear in the public Q&A.

### After rollout
- Run a test event: post a question, have the organiser reply privately, and check whether an Engage admin in Private content mode can see the reply.
- Watch Message center and the Viva Engage Learn pages for an admin setting or retention guidance for private replies.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can reply privately in Engage events (tenant or community switch)</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for this feature is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Admin access to private Engage communities and private messages (Private content mode)</strong><br><small>User</small><br><small class="controls__note">Verified admin or Engage admin; each admin enables it for themselves. Documented for private communities and private messages; the page does not mention private replies in events.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Governance &amp; Compliance › Data Management › Private content mode <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/monitor-private-content" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant setting and no API for private replies in Engage events at the time of writing (December 2026); the first row records that gap. Private content mode is the documented way for an admin to read private Engage content: Verified admins and Engage admins each switch it on for themselves, and the page lists private communities and private messages as what it opens. Whether it opens private replies in events is not stated, which is why the checklist includes a test. The Microsoft Graph Viva Engage API covers communities and roles, not event settings or Private content mode.

## Open questions

- Can an Engage admin restrict or turn off private replies in events, for the tenant or per community? Watch Message center and the Viva Engage admin documentation.
- Where are private replies in events stored, and do retention policies and eDiscovery for Viva Engage capture them?
- Does Private content mode let an Engage admin see private replies in events?
- Is the feature part of Viva Engage core or a premium experience under Viva Suite or Viva Employee Communications and Communities?
- Does the feature apply to events in Engage powered by Teams town hall, Teams live events in Engage, or both?

<!-- rationale
risk: Low. The roadmap says the reply is not displayed to other participants. Microsoft documents retention and eDiscovery for Viva Engage user and community messages; confirm which retention location contains private event replies.
cost: Low. The only cost shown is admin and organiser time; which Viva Engage licence tier covers this feature is not yet published.
impact: Medium. Event organisers gain a new way to answer, and the attendees they answer privately notice; other attendees see nothing new.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / absence: No API or automation is documented for the row's control over access to private Engage communities and messages. | Found: Supervisor Mode allows your application to access private content from the Yammer REST API. Private content includes: Private messages; Private groups. Note: You must use a Verified Admin access token to enable Supervisor Mode and access private content. | Fix: Replace controls[1].api with kind rest, call 'POST https://www.yammer.com/api/v1/supervisor_mode/toggle', docs 'https://learn.microsoft.com/rest/api/yammer/api-requests'. Qualify the row label as 'Access to private Engage communities and private messages (UI Private content mode / REST Supervisor Mode)'. Add to its note: 'REST Supervisor Mode grants the application access to private content; it requires a Verified Admin access token and the request-body property enabled set to true. This is API access, not a documented way to toggle the admin UI mode; access to private event replies remains unconfirmed.' Add the reference to sources. | Source: https://learn.microsoft.com/rest/api/yammer/api-requests
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown despite the published general Viva Engage licensing requirements. | Found: If you do enforce Viva Engage licensing, users access the Viva Engage Core experience, but each user must have the following: a Microsoft 365 license. a Viva Engage Core Service Plan. | Fix: Set licensing.model to included and retain the published product-level requirements in the notes: 'Viva Engage Core comes with Microsoft 365; when Engage licensing is enforced, each user needs a Microsoft 365 licence and the Viva Engage Core service plan. Premium experiences require Microsoft Viva Suite or Microsoft Viva Employee Communications and Communities. Which tier includes private event replies is not yet published.' Source: https://learn.microsoft.com/viva/engage/setup. | Source: https://learn.microsoft.com/viva/engage/setup
-->
