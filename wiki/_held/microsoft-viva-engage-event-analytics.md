---
title: "Viva Engage: analytics for the new Engage events"
slug: "microsoft-viva-engage-event-analytics"
roadmapId: 511812
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans analytics experiences for the new Viva Engage events. Learn does not describe them yet, so who sees them, the licence and any admin setting are not yet published. No action is needed now beyond watching for documentation."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Viva Engage Core comes with Microsoft 365; full Engage analytics need Viva Engage Premium, bundled with Viva Suite and Employee Communications and Communities, though live event analytics are open without it. Which tier event analytics falls in is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","engage-events","analytics"]
sources:
  - title: "Microsoft 365 Roadmap 511812"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=511812"
    kind: "roadmap"
  - title: "View and manage analytics in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/analytics"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Leadership connection: Use Microsoft 365 to connect leaders and teams"
    url: "https://learn.microsoft.com/sharepoint/leadership-connection"
    kind: "learn"
  - title: "Benchmarks in Viva Engage analytics"
    url: "https://learn.microsoft.com/viva/engage/benchmarking"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-viva-engage-event-broadcast-meetings-and-custom-events-with-moderated-feed-annoy","microsoft-viva-conversation-analytics","microsoft-viva-network-analytics-enhancements","microsoft-viva-anonymous-comments-in-engage-events","microsoft-viva-organizers-reply-privately-to-individuals"]
controls:
  - governs: "Whether Engage event analytics are available in the tenant"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch for this feature at the time of writing (December 2026)."
  - governs: "Engage analytics settings, such as benchmarks for network and audience analytics"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & Configuration > Analytics and AI"
      docs: "https://learn.microsoft.com/viva/engage/benchmarking"
    api: null
    note: "Verified and Network admins. Documented for network and audience analytics; no event analytics setting is documented here yet."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-09"
    note: "New briefing: analytics planned for the new Viva Engage events, with today's Engage analytics licensing and settings for context."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 52 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 50
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "042358572632b5041be8713ae34c1e21"
---

## What's changing

Microsoft plans new analytics experiences to go with the new Viva Engage events. The roadmap item's whole description is: "New analytics experiences available that complement the new Viva Engage Events." Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description: which metrics it shows, where it appears and who can open it are not yet documented.

For context, Viva Engage already has an analytics area, opened from the Analytics icon on the top navigation bar, with personal, community, audience, campaign, Answers and network analytics ([View and manage analytics in Viva Engage](https://learn.microsoft.com/viva/engage/analytics)). For the earlier live events in Viva Engage, Microsoft's [leadership connection guide](https://learn.microsoft.com/sharepoint/leadership-connection) says a dashboard covers event reach, engagement during the event and top conversations, and that insights are only available to event organizers and producers. Whether the new event analytics keep that audience is not stated.

The roadmap record lists the item as In development for General Availability, on the Web, in the Worldwide (Standard Multi-Tenant) cloud, with a target of April CY2026. That target has passed and the record, last modified on 10 April 2026, still shows In development.

## Why it matters

Event analytics give communications teams figures on how town halls and leadership events land, so expect requests from them once it appears. The service-owner questions are who can see the figures (organisers only, or also corporate communicators and Engage admins) and whether the views need Viva Engage Premium licences that only part of the organisation holds.

Microsoft has not stated whether the analytics appear automatically for organisers or need an admin to turn them on. No source says existing event behaviour changes, so there is nothing to configure today; the decision comes when Microsoft documents the feature.

## Risk assessment

**Data exposure**
- The analytics report on activity in Engage events. Which metrics are shown, whether any name individual attendees, and who can open them are not yet documented. Today's Engage analytics give Engage admins and network admins access to all Analytics tabs, per the analytics page.

**Security & identity**
- No change described: the roadmap item mentions no new identity, connection or permission.

**Autonomy & actions**
- No change: the item describes reporting, not anything that acts on content or users.

**Change & support**
- Organisers may expect the same figures regardless of licence. Engage analytics are split between Core and Premium, so expect questions if event analytics follow the Premium split; which tier applies is not yet published.

## Cost and licensing

- **Licence:** Viva Engage Core comes with Microsoft 365, and Engage premium experiences, which include analytics, come with Microsoft Viva Suite and Microsoft Viva Employee Communications and Communities ([Viva Engage setup requirements](https://learn.microsoft.com/viva/engage/setup)). The [analytics page](https://learn.microsoft.com/viva/engage/analytics) says users need Viva Engage Premium to use all analytics features, and that users without those licences can still access conversations, live events and some community analytics. Which of these tiers the new event analytics needs is not yet published.
- **Admins:** Viva Engage licences aren't required for admins to configure Viva Engage core or premium (setup requirements page).
- **Indirect costs:** admin time to confirm visibility and licensing once Microsoft documents the feature, and communication to event organisers.

## Scope

- **Users:** not yet documented. Today's live event insights are described as available to event organisers and producers.
- **Licences:** see Cost and licensing; the tier for this feature is not yet published.
- **Roles:** Engage admins and network admins have access to all Analytics tabs in today's Engage analytics; roles for event analytics are not yet documented.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platforms:** Web, per the roadmap record.
- **Rollout:** In development, General Availability, target April CY2026.

## Governance guidance

### Before rollout
- Check which Engage users hold Viva Engage Premium through Viva Suite or Employee Communications and Communities, so you know who would see Premium analytics if event analytics follow that tier.
- Identify the teams that organise Engage events and tell them event analytics are planned but not yet documented.
- Watch Message center and the Viva Engage analytics page for a post or section on event analytics.

### At rollout
- Open the Analytics and AI page in the Viva Engage admin center and check whether an event analytics setting has appeared.
- Confirm from Microsoft's documentation who can see event analytics before telling organisers what they will get.

### After rollout
- Review with organisers whether the figures shown match what they were told, and correct the guidance where it differs.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Engage event analytics are available in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Engage analytics settings, such as benchmarks for network and audience analytics</strong><br><small>Tenant</small><br><small class="controls__note">Verified and Network admins. Documented for network and audience analytics; no event analytics setting is documented here yet.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; Configuration › Analytics and AI <a href="https://learn.microsoft.com/viva/engage/benchmarking" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for event analytics at the time of writing (December 2026). The Analytics and AI page in the Viva Engage admin center holds today's analytics settings, such as benchmarks for network and audience analytics; it is listed as the place to check, not as a control over this feature. Viva Feature Access Management lists AI Summarization as its only Viva Engage feature. The Viva Engage API in Microsoft Graph covers communities and roles, not analytics settings. Today, Engage admins and network admins have access to all Analytics tabs.

## Open questions

- Who can open event analytics: organisers and co-organisers only, or also corporate communicators and Engage admins? Watch the Viva Engage analytics page.
- Do event analytics need Viva Engage Premium, or are they part of Core like today's live event analytics? Watch the Viva Engage setup requirements page.
- Do the analytics name individual attendees or show only totals?
- Is there an admin setting to turn event analytics off, and does it appear on the Analytics and AI page? Watch Message center for a notice.
- When will the item move from In development, given the April CY2026 target has passed?

<!-- rationale
risk: Low. The roadmap describes reporting on events that already run in Viva Engage, and no source describes new data reach; who sees the figures is not yet documented.
cost: Low. Engage analytics sit partly in Viva Engage Premium (Viva Suite or Employee Communications and Communities); which tier event analytics needs is not yet published, so the known cost is admin time.
impact: Medium. Event organisers and communications teams who run Engage events are the people likely to notice; no source says other users see a change.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: earlier live events / behaviour: The earlier live event dashboard covers top conversations. | Found: Searched: Viva Engage live event insights analytics dashboard reach top conversations organizers producers only. Opened leadership-connection (Viva overview redirect), Organize a live event in Viva Engage, and Track engagement in Viva Engage with analytics; no live-event top-conversations passage. | Fix: Remove 'and top conversations' from the earlier-live-events sentence. The replacement sentence may say only that Live Events Insights contains Reach and Engagement sections, citing https://support.microsoft.com/en-us/office/schedule-and-produce-a-live-event-in-viva-engage-d891bff6-eda2-493f-8b0d-d87932e7937d.
- [unsupported, blocker] What's changing: earlier live events / role: Earlier live event insights are available only to event organizers and producers. | Found: Searched: Viva Engage live events insights organizers producers dashboard top conversations reach. Opened leadership-connection (Viva overview redirect), Organize a Microsoft Teams live event in Viva Engage, and Organize a live event in Viva Engage; access is stated without 'only'. | Fix: Replace 'insights are only available to event organizers and producers' with 'Microsoft Support says organizers and producers have access to data for live events.' Cite https://support.microsoft.com/en-us/office/schedule-and-produce-a-live-event-in-viva-engage-d891bff6-eda2-493f-8b0d-d87932e7937d; do not infer an exclusive access list.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: earlier live events / behaviour: Earlier Viva Engage live event insights report reach. | Found: **Live Events Insights** contains two sections: Reach and Engagement. | Fix: Replace the leadership connection citation, which redirects to the general Viva overview, with https://support.microsoft.com/en-us/office/schedule-and-produce-a-live-event-in-viva-engage-d891bff6-eda2-493f-8b0d-d87932e7937d. Use: 'For earlier Viva Engage live events, Microsoft Support documents Reach and Engagement sections in Live Events Insights.' | Source: https://support.microsoft.com/en-us/office/schedule-and-produce-a-live-event-in-viva-engage-d891bff6-eda2-493f-8b0d-d87932e7937d
- [supported, minor] What's changing: earlier live events / behaviour: Earlier Viva Engage live event insights report engagement during the event. | Found: The organizer insights dashboard is updated in real-time, before, during and after the event. **Live Events Insights** contains two sections: Reach and Engagement. | Fix: Use the replacement earlier-live-events sentence and Microsoft Support citation specified for the reach claim, rather than attributing this to the redirected leadership connection guide. | Source: https://support.microsoft.com/en-us/office/schedule-and-produce-a-live-event-in-viva-engage-d891bff6-eda2-493f-8b0d-d87932e7937d
- [supported, minor] Scope: Users / role: Organizers and producers have access to earlier live event insights. | Found: Organizers and producers have access to data for live events. | Fix: Cite https://support.microsoft.com/en-us/office/schedule-and-produce-a-live-event-in-viva-engage-d891bff6-eda2-493f-8b0d-d87932e7937d for this historical access statement, replacing the leadership connection attribution in What's changing. | Source: https://support.microsoft.com/en-us/office/schedule-and-produce-a-live-event-in-viva-engage-d891bff6-eda2-493f-8b0d-d87932e7937d
- [supported, minor] controls[1].ui; Governance controls table and prose; Governance guidance: At rollout / admin-path: Viva Engage admin center > Setup & Configuration > Analytics and AI leads to existing analytics settings including benchmarks. | Found: On the **Setup & Configuration** tab, select **Analytics and AI**. - To enable benchmarks for Network analytics, go to **Network Analytics** and turn on **Benchmarks**. | Fix: Keep the cited route and append to the existing row note: 'For network benchmarks, continue to Network Analytics > Benchmarks; for audience benchmarks, continue to Audience Analytics > Benchmarks. The analytics overview gives Setup & configuration > Manage analytics, while the benchmarking guide gives Setup & Configuration > Analytics and AI.' Both https://learn.microsoft.com/viva/engage/analytics and https://learn.microsoft.com/viva/engage/benchmarking are already cited. | Source: https://learn.microsoft.com/viva/engage/benchmarking
-->
