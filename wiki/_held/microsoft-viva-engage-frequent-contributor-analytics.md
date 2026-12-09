---
title: "Viva Engage: more metrics and a redesign for frequent contributor analytics"
slug: "microsoft-viva-engage-frequent-contributor-analytics"
roadmapId: 511814
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to add metrics and a new design to Viva Engage analytics about frequent contributors. Details, licence tier and default are not yet published; prepare analytics users and check privacy expectations."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published for this feature. Microsoft's analytics page says all Engage analytics features need Viva Engage Premium (bundled with Viva Suite and Employee Communications and Communities), while some community analytics are available without it."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","analytics","privacy","adoption"]
sources:
  - title: "View and manage analytics in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/analytics"
    kind: "learn"
  - title: "Filter Viva Engage analytics"
    url: "https://learn.microsoft.com/viva/engage/analytics-organizational-data-filtering"
    kind: "learn"
  - title: "Microsoft Viva Engage Features service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-engage-features"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Viva: Engage Frequent Contributor Analytics"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=511814"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-network-analytics-enhancements","microsoft-viva-conversation-analytics","microsoft-viva-engage-event-analytics"]
controls:
  - governs: "Community analytics feature settings for the Engage network"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & Configuration > Analytics and AI"
      docs: "https://learn.microsoft.com/viva/engage/analytics-organizational-data-filtering"
    api: null
    note: "Engage network admins. Not confirmed to include a frequent contributor setting."
  - governs: "Whether frequent contributor analytics is shown, and to whom"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this feature at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-11-05T00:00:26"
changes:
  - date: "2026-12-09"
    note: "New briefing: frequent contributor analytics in Viva Engage, known so far only from the roadmap item; target April CY2026 has passed with status In development."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 43
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "bf2f2190d8ca61b45f532b3b817d3cc2"
---

## What's changing

Microsoft plans to update the Viva Engage analytics that cover frequent contributors, adding more metrics and a redesigned layout. The roadmap item says only: "Updating analytics related to frequent contributors to include more metrics and an enhanced design." Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Which metrics are added, which analytics dashboard they sit in and who can see them are not yet published.

For context, Viva Engage already has several analytics dashboards (personal, community, audience, campaign, Global Answers and network analytics), each with its own audience, described on Microsoft's [analytics page](https://learn.microsoft.com/viva/engage/analytics). That page does not mention frequent contributors at the time of writing (December 2026). Microsoft has not stated whether the update arrives on its own or needs an administrator to turn it on.

The roadmap record lists the item as In development, targeted for April CY2026, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. That target month has passed while the status still reads In development, and the record was last modified on 5 November 2025, so expect the date to move.

## Why it matters

Analytics about who contributes most are about individual people, not only aggregate activity. If the redesigned view names or ranks employees, the people who open it may see more detail about colleagues' posting habits than they do today, which in some organisations needs a privacy or works council review before it is shown. Microsoft has not said whether the new metrics identify individuals.

Microsoft has not stated what happens on arrival, and no source says the update needs to be switched on. Because it changes analytics that already exist, plan on the basis that the redesign may simply appear, and brief the people who use these figures for community or adoption reporting so that a change in the numbers is not read as a change in activity.

## Risk assessment

**Data exposure**
- The roadmap describes more metrics about frequent contributors without saying which. Today the analytics page gives different audiences per dashboard: all licensed users have access to public community analytics, community members see analytics for their private communities, and network admins and corporate communicators use network analytics. Which of these rules will cover the new metrics is not yet published.

**Security & identity**
- No change described: the roadmap mentions no new permission, identity or connection.

**Autonomy & actions**
- No change: the item describes reporting, not actions taken for users.

**Change & support**
- A redesigned view with more metrics may change the figures community managers report on, which can prompt questions to the Engage admin team.
- Microsoft Learn documents no setting specific to frequent contributor analytics at the time of writing (December 2026). The nearest control is the network-wide **Analytics and AI** page in the Viva Engage admin center (row 1 of the table).

## Cost and licensing

**Licence.** Microsoft has not published which licence tier frequent contributor analytics needs. The general rule on Microsoft's [analytics page](https://learn.microsoft.com/viva/engage/analytics) is that to use all analytics features, users must have Viva Engage Premium, which is bundled with the Viva Suite and Employee Communications and Communities (C&C) licences, while users without those licences can still access conversations, live events and some community analytics. The [Viva Engage features service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-engage-features) marks Advanced Analytics as licensed through Viva Suite. Whether the new metrics sit in the premium or the base tier is not yet published.

**Meter.** The roadmap item describes no consumption charge.

**Indirect costs.** Admin time to check who sees the new metrics, any privacy review, and communication to community managers and communicators.

## Scope

- **Users:** not yet published; see Cost and licensing for the general Engage analytics licence rule.
- **Roles:** Engage network admins change community analytics feature settings on the **Analytics and AI** page; the network admin role's documented permissions include managing analytics for campaigns, answers and the overall network.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop and Web.
- **Release phase and timing:** General Availability, targeted for April CY2026, status In development.
- **Rollout mechanics and prerequisites:** not yet published.

## Governance guidance

### Before rollout
- Identify the teams that use Engage analytics for community or adoption reporting, and tell them the frequent contributor view is due to change.
- Ask your privacy or works council lead whether per-person contribution metrics shown to community admins or communicators need review, so a decision is ready when Microsoft publishes the metric list.
- Review the current settings on the Viva Engage admin center **Analytics and AI** page, which Engage network admins use for community analytics feature settings.

### At rollout
- Watch Message center for a post on roadmap item 511814 that names the metrics, the dashboard and any new setting.
- Open the redesigned view as a network admin and as a community admin to see what each role can see about individual colleagues.

### After rollout
- Compare the new figures with earlier reports before using them in adoption reporting.
- Revisit the **Analytics and AI** page for a new frequent contributor setting and record its default.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Community analytics feature settings for the Engage network</strong><br><small>Tenant</small><br><small class="controls__note">Engage network admins. Not confirmed to include a frequent contributor setting.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; Configuration › Analytics and AI <a href="https://learn.microsoft.com/viva/engage/analytics-organizational-data-filtering" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether frequent contributor analytics is shown, and to whom</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Engage network admins use the **Analytics and AI** page for community analytics feature settings; the same Learn page also reaches analytics settings as **Setup & configuration > Manage analytics**. Microsoft has not said whether a frequent contributor setting will appear there. Microsoft Learn documents no API for these analytics settings at the time of writing (December 2026): the Viva Engage API in Microsoft Graph manages communities and roles, and the Viva feature access management table lists AI Summarization as its Viva Engage feature. For comparison, campaign analytics has an organisation-wide switch on the **Manage analytics** interface for the top content creator feature, which displays employees and leaders who create the most campaign posts; that switch is documented for campaign analytics only.

## Open questions

- Which metrics will frequent contributor analytics add, and do they identify individual employees? Watch the roadmap item and Message center.
- Which dashboard holds it (community, network or another), and which roles can see it?
- Does it need Viva Engage Premium, or is it part of the analytics available without it?
- Will network admins get a switch, like the top content creator setting for campaigns, to turn it off or limit who sees it?
- Is the April CY2026 target still current, given the status still reads In development?

<!-- rationale
risk: Low. The roadmap describes an update to existing Engage analytics with no new data source or action; which per-person metrics are added and who sees them is not yet published.
cost: Low. The licence tier for this feature is not yet published; Engage needs Viva Engage Premium for all analytics features, and the known cost is admin and communication time.
impact: Medium. People who read Engage analytics, such as community admins, network admins and corporate communicators, will notice a redesigned view with more metrics.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui and .api; Risk assessment: Change & support; Governance controls; Open questions / absence: No feature-specific control over whether frequent contributor analytics is shown is documented. | Found: All metrics reflect the activity of each frequent contributor. Engage network admins can disable this feature through the Engage admin center. | Fix: Remove controls[1] and its rendered row: the absence of an exact navigation path does not establish that no UI control exists. Replace the corresponding no-setting statements in the prose with: 'Microsoft documents that Engage network admins can disable frequent contributors in network analytics through the Engage admin center. The precise navigation path and an API for that switch are not documented in the sources checked.' Cite https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895. Replace the switch question with: 'Will this update change the existing network frequent-contributors disable control or add audience scoping?' | Source: https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Contributor analytics concern individual people rather than only aggregate activity. | Found: Shows the top 100 leaders and employees across your network who post most often. | Fix: Cite https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895 and replace the opening sentence with: 'Microsoft already documents frequent contributors in community and network analytics; the network view shows the top 100 leaders and employees who post most often.' Keep questions about which metrics this planned update adds separate from these documented existing capabilities. | Source: https://support.microsoft.com/topic/0d9f6fd5-6b0c-45a2-a0aa-0576ae1f6895
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown. | Found: To use all analytics features, users must have Viva Engage Premium [...] Users without those licenses can still access conversations, live events, and some community analytics | Fix: Set licensing.model to 'included', retaining the existing general analytics licensing explanation and the caveat that the tier for this update's additions is not published. Under the standard, uncertainty about a new view's precise tier does not make the product's published entitlement model unknown. | Source: https://learn.microsoft.com/viva/engage/analytics
-->
