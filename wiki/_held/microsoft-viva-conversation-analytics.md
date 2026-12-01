---
title: "Viva Engage: open rate, click-through rate, dwell time and video signals in conversation analytics"
slug: "microsoft-viva-conversation-analytics"
roadmapId: 576271
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Engage conversation analytics gains open rate, click-through rate, dwell time and video performance metrics from December 2026. It rolls out automatically with no admin action; brief communicators and check privacy expectations."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Viva Engage analytics page reserves all analytics features for Viva Engage Premium (bundled with Viva Suite and Employee Communications and Communities) but says users without those licences can still access conversation analytics. Whether the new metrics follow that rule is not yet published."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["viva-engage","analytics","privacy","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 576271"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576271"
    kind: "roadmap"
  - title: "MC1574673: Microsoft Viva Engage: New conversation analytics engagement insights"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1574673"
    kind: "message-center"
  - title: "View and manage analytics in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/analytics"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-viva-network-analytics-enhancements","viva-feature-access-management","microsoft-viva-new-post-creation-experience-in-viva-enage"]
controls:
  - governs: "Whether the new conversation analytics metrics are shown, for the tenant, groups or users"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1574673 says the updates roll out automatically with no admin action."
  - governs: "Which Viva Engage analytics features are turned on for the network"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & configuration > Manage analytics"
      docs: "https://learn.microsoft.com/viva/engage/analytics"
    api: null
    note: "Network admin roles. Documented settings cover AI features, Answers metrics and top content creators; none is documented for conversation analytics."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-10-22T22:58:40"
changes:
  - date: "2026-12-01"
    note: "New briefing: conversation analytics metrics from MC1574673, the analytics licensing rule and the absence of a documented switch."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 45 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "7959e992b87ff78872d7301fcfa68cab"
---

## What's changing

Viva Engage conversation analytics, the per-post view of how people engage with a post or announcement, gains four new measures: open rate, click-through rate, dwell time and video performance signals. Microsoft Learn does not describe these metrics yet, so what follows about their behaviour is the roadmap item's and Microsoft's notice's description.

According to Microsoft's notice MC1574673, open rate shows whether employees opened a conversation, click-through rate shows engagement with linked resources, dwell time shows average time spent per post, and video performance signals show engagement with video content. The metrics arrive in stages: click-through rate and open rate first, then dwell time and video performance signals. The notice says no admin action is required and that the updates roll out automatically when available.

The Viva Engage analytics page says conversation and community analytics update in near real time, while most analytics data refreshes every 24 hours.

The roadmap item is **In development**, targeted for **December CY2026** as General Availability on the web, worldwide (Standard Multi-Tenant). MC1574673 gives the rollout as "General Availability (Worldwide): Beginning in December 2026", with dwell time and video performance signals "expected by the end of 2026". The notice sets no act-by date.

## Why it matters

This is a measurement change rather than a feature anyone opts into: once it lands, people who read conversation analytics see how many readers opened a post, clicked its links and how long they stayed, with nothing for an administrator to switch on. For internal communications teams this is useful evidence about whether announcements are read, and Microsoft recommends telling communicators and content creators that the metrics will arrive in stages.

The service-owner question is expectations. Dwell time and open rate describe reading behaviour, which in some organisations is a topic for works councils or employee privacy notices even when it is shown only as an average. Microsoft describes dwell time as an average per post and has not said whether any new metric is broken down by person, so settle how you will describe it before communicators start quoting the numbers.

## Risk assessment

**Data exposure**
- Open rate, click-through rate and dwell time are drawn from employees' reading of posts and shown to people who view conversation analytics. Microsoft describes dwell time as an average per post; whether any metric identifies individual readers is not stated, and no setting for these metrics is documented (see the controls table).

**Security & identity**
- No change: Microsoft names no new identity, permission or connection for these metrics.

**Autonomy & actions**
- No change: the metrics report engagement and take no action.

**Change & support**
- The metrics arrive in stages (open rate and click-through rate first), so communicators comparing posts across December 2026 may see some metrics missing on some posts; expect questions to the Viva Engage admin.
- MC1574673 states "No compliance considerations identified. Review as appropriate for your organization." Organisations with employee consultation duties should make that review themselves.

## Cost and licensing

**Licence.** The Viva Engage analytics page says: "To use all analytics features, users must have Viva Engage Premium, which is bundled with the Viva Suite and Employee Communications and Communities (C&C) licenses. Users without those licenses can still access conversations, live events, and some community analytics without the Viva Suite or C&C license." Conversation analytics is therefore among the analytics available without Viva Engage Premium. Microsoft has not published whether the new metrics follow that rule or are reserved for Premium users.

**Meter.** None is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin and communications time: briefing communicators, and any privacy or works council review your organisation requires.

## Scope

- **Who sees it:** communicators and content creators who use conversation analytics in Viva Engage, according to MC1574673. Microsoft Learn does not describe which roles can open conversation analytics for a given post, at the time of writing (December 2026).
- **Licences:** see Cost and licensing; the Premium boundary for the new metrics is not yet published.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web, as the roadmap record lists.
- **Rollout:** automatic, in stages, beginning in December 2026 (MC1574673).

## Governance guidance

### Before rollout
- Tell communicators and content creators who use conversation analytics that open rate and click-through rate arrive first and dwell time and video signals follow, as MC1574673 recommends.
- Agree with your privacy or HR lead how dwell time and open rate will be described to employees, and whether any consultation is needed before they are quoted.
- Open the Viva Engage admin center at Setup & configuration > Manage analytics and record which analytics features are on, so later changes are easy to spot.

### At rollout
- Check a recent announcement's conversation analytics to confirm which of the new metrics have reached your tenant.
- Confirm whether users without Viva Engage Premium see the new metrics, and note the answer for licence planning.

### After rollout
- Watch MC1574673 and the Viva Engage analytics page on Microsoft Learn for documentation of the new metrics, any per-person breakdown and any setting to turn them off.
- Revisit the employee-facing description once Microsoft documents how dwell time is calculated.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the new conversation analytics metrics are shown, for the tenant, groups or users</strong><br><small>Tenant</small><br><small class="controls__note">MC1574673 says the updates roll out automatically with no admin action.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Viva Engage analytics features are turned on for the network</strong><br><small>Tenant</small><br><small class="controls__note">Network admin roles. Documented settings cover AI features, Answers metrics and top content creators; none is documented for conversation analytics.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; configuration › Manage analytics <a href="https://learn.microsoft.com/viva/engage/analytics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns these conversation analytics metrics on or off, at the time of writing (December 2026). The Viva feature access management table lists AI Summarization as the Viva Engage feature it controls, and AI Summarization supports sentiment, theme and summary features in analytics rather than engagement counts such as open rate.

The **Manage analytics** page is managed by holders of Network admin roles. The analytics page documents settings there for AI-related features, Answers metrics such as time saved and people helped, and the top content creator feature in campaign analytics; it lists none for conversation analytics.

## Open questions

- Do open rate, click-through rate, dwell time and video signals require Viva Engage Premium, or do they come with conversation analytics for all users? Watch the Viva Engage analytics page.
- Does any of the new metrics show which individual employees opened a post, clicked a link or watched a video, or only aggregates? Watch MC1574673 and the Learn analytics page.
- How is dwell time measured (for example, time in view on screen or time with the conversation open)? Watch the Learn analytics page.
- Will Microsoft add a setting in Manage analytics or Viva feature access management to turn the new metrics off for the network or for groups? Watch Message center.

<!-- rationale
risk: Low. The metrics are added to the existing conversation analytics view, and Microsoft's notice MC1574673 identifies no compliance considerations; dwell time does measure reading behaviour, so check how it is shown before staff ask.
cost: Low. The only cost shown is the time to brief communicators. The Viva Engage analytics page lists conversation analytics among what users without Viva Engage Premium can access; a licence for the new metrics is not separately published.
impact: Medium. Communicators and content creators who use conversation analytics see the new metrics; employees are measured but Microsoft names no change to what they see.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api / absence: No automation is documented for the network analytics feature controls, including AI features. | Found: Engage admins can create access policies in PowerShell to turn off AI summarization for the entire network, or for select groups and individuals. | Fix: Narrow controls[1].governs to 'Whether Answers advanced metrics and the campaign top content creator feature are enabled' and remove AI features from that row's note. Keep the existing UI path and API null for those settings; do not present the null as covering AI Summarization, which has documented PowerShell access policies at https://learn.microsoft.com/viva/manage-access-policies. | Source: https://learn.microsoft.com/viva/engage/engage-ai-summarization
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary / date: Conversation analytics gains the four metrics from December 2026. | Found: General Availability (Worldwide): Beginning in December 2026. | Fix: Replace the first summary sentence with 'Viva Engage plans a staged conversation analytics rollout beginning in December 2026, adding open rate, click-through rate, dwell time and video signals.'
- [supported, minor] What's changing / absence: Microsoft Learn does not describe the new metrics, so their behaviour is described only from the roadmap and notice. | Found: Post open rate measures how often people open a thread after seeing it, while click through rate measures how often viewers interact with shared links or attachments. | Fix: Narrow the statement to 'Microsoft Support documents post open rate and click through rate; the dwell time and video performance descriptions here come from the roadmap and notice.' Add https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895 to sources. | Source: https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895
- [supported, minor] front matter: licensing.notes; Cost and licensing; Scope; Open questions; rationale: cost / absence: The Premium boundary for the new metrics has not been published. | Found: All Engage users have access to conversation and community analytics. | Fix: Narrow the gap to 'Microsoft Support lists post open rate and click through rate among conversation metrics, separately from its Premium-only metrics. The Premium boundary for dwell time and video performance signals is not yet published.' Cite https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895. | Source: https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895
- [supported, minor] Scope: Who sees it / absence: Microsoft Learn does not describe which roles can open conversation analytics for a given post. | Found: Post creators, their delegates, and corporate communicators can view conversation analytics. | Fix: The Learn-specific gap is misleading because Microsoft Support supplies the answer. Replace it with 'Microsoft Support says post creators, their delegates and corporate communicators can view conversation analytics; community admins can view analytics for communities they manage.' Cite https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895. | Source: https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895
-->
