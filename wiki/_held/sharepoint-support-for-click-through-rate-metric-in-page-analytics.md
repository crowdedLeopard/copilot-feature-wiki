---
title: "SharePoint: click-through rate card in page analytics for news posts"
slug: "sharepoint-support-for-click-through-rate-metric-in-page-analytics"
roadmapId: 496374
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft plans a page analytics card showing the percentage of unique viewers of a SharePoint news post who clicked a link in it. Expect no admin set-up, but tell news authors and check privacy notices."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "none"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item names no licence, and Microsoft Learn does not describe this card or its licensing at the time of writing (December 2026)."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["sharepoint","sharepoint-news","sharepoint-pages","analytics","privacy"]
sources:
  - title: "SharePoint: Support for click through rate metric in page analytics"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496374"
    kind: "roadmap"
  - title: "Set-SPOTenant (Microsoft.Online.SharePoint.PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["sharepoint-ai-citations-analytics-for-documents-and-pages","sharepoint-updates-to-news-page-in-sharepoint-sites"]
controls:
  - governs: "Whether the click-through rate card is shown in page analytics, tenant-wide or per site"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or Set-SPOTenant parameter for page analytics or this card at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-06-16T23:15:08"
changes:
  - date: "2026-12-09"
    note: "New briefing on the planned click-through rate card in SharePoint news post analytics; Microsoft Learn documents no control for it yet."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 30 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 30
  confirmed: 25
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "4594df2873f360a394d04634eefd4c73"
---

## What's changing

Microsoft plans to add a click-through rate metric to SharePoint page analytics. According to the roadmap item, a new card will show the percentage of unique viewers who clicked on a link from a news post, as a measure of how people engage with the post.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The item does not say which links count (links in the body text, buttons, web parts), over what period the rate is calculated, or who can see the card. Microsoft has not stated whether the card appears automatically or needs to be turned on.

The roadmap item lists the status as In development, with a General Availability target of July CY2025, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform. That target month has passed while the record still shows In development, and the record has not been modified since June 2025, so treat the date as out of date rather than as a guide to when the card arrives.

## Why it matters

For communications teams this is a more useful signal than page views: it says whether readers went on to the content a news post points to. Expect news authors and intranet owners to start quoting the figure in reports on campaigns and announcements.

For the service owner the change is mainly one of expectations and privacy wording. The card measures link clicks by viewers, which some organisations treat as user activity monitoring that must appear in an employee privacy notice or be discussed with a works council, even when it is shown only as a percentage. Microsoft has not stated what happens on arrival, and no source says existing page analytics change beyond the addition of this card.

## Risk assessment

**Data exposure**
- The roadmap item describes a percentage of unique viewers who clicked a link, not a list of who clicked. Microsoft has not described who can see the card; confirm this when it appears before telling authors it is safe to share screenshots.

**Security & identity**
- No change described: the roadmap item adds a reporting card and describes no new permission, sign-in or identity.

**Autonomy & actions**
- No change: the card reports engagement and takes no action on content or users.

**Change & support**
- Microsoft Learn documents no admin setting or PowerShell parameter for this card at the time of writing (December 2026), so if a privacy review objects to link-click measurement there is no documented way to switch the card off.
- Expect questions from news authors on how the rate is calculated, which Microsoft has not yet documented.

## Cost and licensing

**Licence.** Not yet published. The roadmap item names no licence or plan, and Microsoft Learn does not describe this card or its licensing at the time of writing (December 2026).

**Meter.** The roadmap item describes no meter or consumption charge.

**Indirect costs.** Admin and communications time: briefing news authors on what the figure means and, where required, updating employee privacy notices.

## Scope

- **Who sees it:** the roadmap item places the card in SharePoint page analytics for news posts. Which roles can open page analytics, and so see the card, is not described for this feature.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it. The record lists no US Government clouds.
- **Platform:** Web.
- **Release phase:** General Availability, targeted for July CY2025; status In development.
- **Prerequisites:** none stated in the roadmap item.

## Governance guidance

### Before rollout
- Tell communications teams and news authors that Microsoft plans a click-through rate card in news post analytics, and that it reports a percentage of unique viewers, not names.
- Ask the privacy or works council contact whether measuring link clicks on news posts needs a line in the employee privacy notice.
- Watch Message center for a post on roadmap item 496374, which is likely to give the rollout window and any default.

### At rollout
- Open the analytics of a test news post on a communication site to confirm the card appears and which site roles can see it.
- Check the SharePoint admin center and the Set-SPOTenant reference for any new setting that hides the card, since none is documented today.

### After rollout
- Agree with news authors how the click-through rate will be quoted, so that a low figure on a post with no links is not read as poor engagement.
- Record any user or works council concern about link-click measurement and raise it with Microsoft support if a switch is needed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the click-through rate card is shown in page analytics, tenant-wide or per site</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or Set-SPOTenant parameter for page analytics or this card at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin centre setting and no PowerShell parameter that governs page analytics or this click-through rate card at the time of writing (December 2026). The Set-SPOTenant reference lists a DisableVivaConnectionsAnalytics parameter, which by its name concerns Viva Connections and is not a control over SharePoint page analytics; do not use it as one.

## Open questions

- Will the click-through rate card appear automatically for every news post, or does a site owner or administrator have to turn it on? Watch Message center for a post on item 496374.
- Which site roles can see the card, and is it limited to the post's author, site owners or anyone who can view page analytics?
- Which links count towards the rate (body text, buttons, Quick links and other web parts), and over what period is it calculated?
- Will Microsoft offer a tenant or site setting to hide the card where link-click measurement is not wanted?
- Is the card included with the SharePoint licence users already hold, and does it reach the US Government clouds later?

<!-- rationale
risk: Low. The roadmap item describes a percentage of unique viewers, an aggregate engagement figure, added to existing page analytics; no new data access or action is described.
cost: Low. The only cost the sources show is the time to brief news authors and privacy teams; licensing for the card is not yet published.
impact: Medium. The people who notice are those who read page analytics for news posts, typically communications teams and news authors, not most users.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing; Cost and licensing: Licence; Open questions; rationale: cost / licensing: The licensing model is unknown and licensing for the card has not been published. | Found: A Microsoft Viva suite or Viva Communications and Communities license is required to view hourly trends (24h), daily data for 365 days, and metrics such as Reactions, Promotions, and Unique viewers who clicked a link | Fix: Set licensing.model to 'add-on'. Replace the unpublished-licensing statements and the corresponding open question with: 'Microsoft Support states that a Microsoft Viva suite or Viva Communications and Communities licence is required to view the Unique viewers who clicked a link metric.' Cite https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee. | Source: https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee
- [contradicted, blocker] Risk assessment: Data exposure; Scope: Who sees it; Open questions / role: Microsoft has not described who can open page analytics and see this card. | Found: If you are a page owner or member of the site where the page resides, you can view analytics for your page or news post by selecting Analytics at the top of the page. Visitors of the site can view analytics by selecting Views at the bottom of the page. | Fix: Replace the claims that access roles are undocumented with: 'Microsoft Support says page owners and site members can open page or news analytics through Analytics at the top of the page, and site visitors through Views at the bottom. Viewing the Unique viewers who clicked a link metric requires a Microsoft Viva suite or Viva Communications and Communities licence.' Cite https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee. Remove the open question asking which roles can open page analytics; retain advice to verify actual tenant access. | Source: https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee
- [contradicted, blocker] Risk assessment: Change & support; Open questions: calculation period / absence: Microsoft has not documented how the rate is calculated or over what period it is calculated. | Found: In the example below, during the last 7-days, of the 8 unique users who viewed the page, 3 users also clicked on a link in the page indicating a click rate of 37.5%. | Fix: Replace the blanket undocumented-calculation claim with: 'Microsoft Support describes CTR as the number and percentage of unique news-post viewers who clicked a link, with selectable time periods; its example is 3 clickers out of 8 viewers over seven days, or 37.5%. The metric is available for SharePoint and Outlook distribution channels only.' Cite https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee. Narrow the corresponding open question to which link types count. | Source: https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee
- [contradicted, blocker] What's changing; Governance guidance: Before rollout; front matter: confidence / availability: The briefing presents the card solely as a future capability whose behaviour is known only from the roadmap. | Found: Represents CTR (click through rate), showing the number and percentage of unique viewers of the news post who have also clicked a link on the news post. You can select different time periods, view a breakdown by distribution channel, and enable or disable specific endpoints from showing. | Fix: Retain the roadmap status and target exactly, but replace the roadmap-only framing with: 'The roadmap record still lists In development and a July CY2025 target. Microsoft Support already documents the CTR card under Unique viewers who clicked a link, so the record and product documentation differ; confirm availability in your tenant.' Cite https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee. Set confidence to 'medium': Microsoft documents the feature and its licensing, but not an explicit rollout default or a card-specific admin switch. | Source: https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: Cost is low because only indirect costs are known and licensing is unpublished. | Found: A Microsoft Viva suite or Viva Communications and Communities license is required to view hourly trends (24h), daily data for 365 days, and metrics such as Reactions, Promotions, and Unique viewers who clicked a link | Fix: Set cost to 'medium' and replace the cost rationale with: 'Medium. Viewing this metric requires a Microsoft Viva suite or Viva Communications and Communities licence; readers who do not already hold one need additional entitlement.' Remove the assertion that admin time is the only known cost. | Source: https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: second paragraph; front matter: licensing.notes / absence: Microsoft Learn does not describe the click-through rate card at the time of writing. | Found: Searched: '"SharePoint" "page analytics" "click"' and 'SharePoint click through rate page analytics licensing license requirements'; opened SharePoint documentation, SharePoint service description and Set-SPOTenant. Feature-specific documentation was found on Microsoft Support instead. | Fix: Replace the absence-of-Learn sentence with: 'Microsoft Support documents the card as Unique viewers who clicked a link, although the roadmap record still lists In development and a July CY2025 target.' Add https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee to sources.
-->
