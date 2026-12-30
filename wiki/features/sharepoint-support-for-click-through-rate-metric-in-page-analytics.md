---
title: "SharePoint: click-through rate card in page analytics for news posts"
slug: "sharepoint-support-for-click-through-rate-metric-in-page-analytics"
roadmapId: 496374
topic: "modern-work"
products: ["SharePoint"]
summary: "Microsoft plans a page analytics card showing the percentage of unique viewers of a SharePoint news post who clicked a link in it. Microsoft has not stated what happens on arrival; tell news authors and check privacy notices."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "none"
licensing:
  model: "add-on"
  notes: "Microsoft Support states that a Microsoft Viva suite or Viva Communications and Communities licence is required to view the Unique viewers who clicked a link metric."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["sharepoint","sharepoint-news","sharepoint-pages","analytics","privacy"]
sources:
  - title: "SharePoint: Support for click through rate metric in page analytics"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496374"
    kind: "roadmap"
  - title: "View usage data for SharePoint pages and news"
    url: "https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee"
    kind: "docs"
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
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-10"
roadmapModified: "2025-06-16T23:15:08"
changes:
  - date: "2026-12-09"
    note: "New briefing on the planned click-through rate card in SharePoint news post analytics; Microsoft Learn documents no control for it yet."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 30 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected licensing (Viva suite or Viva Communications and Communities licence required to view the metric), who can open analytics, how the rate is calculated, and noted that Microsoft Support already documents the card."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 33 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the summary to say Microsoft has not stated what happens on arrival, and noted that guest users cannot open page analytics."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 38 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 34 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 35 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 35
  confirmed: 33
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "bbeaa3ced028e035269aae1bde77203f"
---

## What's changing

Microsoft plans to add a click-through rate metric to SharePoint page analytics. According to the roadmap item, a new card will show the percentage of unique viewers who clicked on a link from a news post, as a measure of how people engage with the post.

Microsoft Support describes CTR as the number and percentage of unique news-post viewers who clicked a link, with selectable time periods; its example is 3 clickers out of 8 viewers over seven days, or 37.5%. The metric is available for SharePoint and Outlook distribution channels only. Microsoft has not stated which links count (links in the body text, buttons, web parts), or whether the card appears automatically or needs to be turned on.

The roadmap record still lists In development and a July CY2025 target, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on the Web platform. Microsoft Support already documents the CTR card under Unique viewers who clicked a link, so the record and product documentation differ; confirm availability in your tenant.

## Why it matters

For communications teams this is a more useful signal than page views: it says whether readers went on to the content a news post points to. Expect news authors and intranet owners to start quoting the figure in reports on campaigns and announcements.

For the service owner the change is mainly one of expectations and privacy wording. The card measures link clicks by viewers, which some organisations treat as user activity monitoring that must appear in an employee privacy notice or be discussed with a works council, even when it is shown only as a percentage. Microsoft has not stated what happens on arrival, and no source says existing page analytics change beyond the addition of this card.

## Risk assessment

**Data exposure**
- The roadmap item describes a percentage of unique viewers who clicked a link, not a list of who clicked. Microsoft Support says page owners and site members can open page or news analytics through Analytics at the top of the page, and site visitors, except guest users, through Views at the bottom. Viewing the Unique viewers who clicked a link metric requires a Microsoft Viva suite or Viva Communications and Communities licence. Confirm who can see the card in your tenant before telling authors it is safe to share screenshots.

**Security & identity**
- No change described: the roadmap item adds a reporting card and describes no new permission, sign-in or identity.

**Autonomy & actions**
- No change: the card reports engagement and takes no action on content or users.

**Change & support**
- Microsoft Learn documents no admin setting or PowerShell parameter for this card at the time of writing (December 2026), so if a privacy review objects to link-click measurement there is no documented way to switch the card off.
- Expect questions from news authors on how the rate is calculated. Microsoft Support describes CTR as the number and percentage of unique news-post viewers who clicked a link, with selectable time periods; its example is 3 clickers out of 8 viewers over seven days, or 37.5%. The metric is available for SharePoint and Outlook distribution channels only.

## Cost and licensing

**Licence.** Microsoft Support states that a Microsoft Viva suite or Viva Communications and Communities licence is required to view the Unique viewers who clicked a link metric ([View usage data for SharePoint pages and news](https://support.microsoft.com/en-us/office/view-usage-data-for-sharepoint-pages-and-news-e3186199-ccc8-4445-9162-bb1bcec8b7ee)).

**Meter.** The roadmap item describes no meter or consumption charge.

**Indirect costs.** Admin and communications time: briefing news authors on what the figure means and, where required, updating employee privacy notices.

## Scope

- **Who sees it:** the roadmap item places the card in SharePoint page analytics for news posts. Microsoft Support says page owners and site members can open page or news analytics through Analytics at the top of the page, and site visitors, except guest users, through Views at the bottom. Viewing the Unique viewers who clicked a link metric requires a Microsoft Viva suite or Viva Communications and Communities licence.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it. The record lists no US Government clouds.
- **Platform:** Web.
- **Release phase:** General Availability, targeted for July CY2025; status In development.
- **Prerequisites:** none stated in the roadmap item.

## Governance guidance

### Before rollout
- Tell communications teams and news authors that Microsoft Support documents a click-through rate card (Unique viewers who clicked a link) in news post analytics, and that it reports the number and percentage of unique viewers who clicked a link, not names.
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
- Which links count towards the rate (body text, buttons, Quick links and other web parts)?
- Will Microsoft offer a tenant or site setting to hide the card where link-click measurement is not wanted?
- Does the card reach the US Government clouds later?

<!-- rationale
risk: Low. The roadmap item describes a percentage of unique viewers, an aggregate engagement figure, added to existing page analytics; no new data access or action is described.
cost: Medium. Viewing this metric requires a Microsoft Viva suite or Viva Communications and Communities licence; readers who do not already hold one need additional entitlement.
impact: Medium. The people who notice are those who read page analytics for news posts, typically communications teams and news authors, not most users.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The card takes no action on content or users. | Found: Searched: SharePoint news CTR/page analytics with names, clicked users, actions and content; read the roadmap and Support usage article. They describe reporting, not an absolute absence of actions. | Fix: Replace the Autonomy & actions bullet with 'The card reports engagement.'
- [unsupported, major] Why it matters; Governance guidance: Before rollout / behaviour: The CTR card shows only aggregate figures and not the names of people who clicked. | Found: Searched: '"SharePoint" "page analytics" "clicked" "names"'; read the full Support usage article. Its CTR section documents number and percentage but no passage explicitly excludes a named-clicker view. | Fix: Remove ', not names' from the first Before rollout bullet. Replace 'even when it is shown only as a percentage' in Why it matters with 'even when discussing aggregate figures'. Keep the narrower statement about what the roadmap describes.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; rationale: cost / licensing: The required Viva entitlement is an add-on to an existing enterprise subscription. | Found: Contact your Microsoft representative to add Viva to your existing enterprise subscription. | Fix: Add https://www.microsoft.com/en-us/microsoft-viva/pricing to sources to support the add-on classification. | Source: https://www.microsoft.com/en-us/microsoft-viva/pricing
-->
