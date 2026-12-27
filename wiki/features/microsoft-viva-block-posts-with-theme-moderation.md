---
title: "Viva Engage: theme moderation can block new posts that match a theme"
slug: "microsoft-viva-block-posts-with-theme-moderation"
roadmapId: 513277
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Admins and corporate communicators can set a moderation theme in Viva Engage to block matching posts, comments and replies before they publish. Nothing is blocked until someone configures a theme; theme moderation needs Viva licences."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS","Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "high"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Theme moderation, which includes blocking, requires at least 50% of users in the organisation to have the Viva Suite licence or the Viva Employee Communications and Communities licence. Keyword monitoring and detected conversations are included in the Microsoft 365 enterprise plan."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["viva-engage","content-moderation","ai"]
sources:
  - title: "Microsoft 365 Roadmap 513277"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513277"
    kind: "roadmap"
  - title: "Advanced moderation in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance"
    kind: "learn"
  - title: "Enable advanced moderation from the admin center"
    url: "https://learn.microsoft.com/viva/engage/comms-dashboard-advanced-moderation"
    kind: "learn"
  - title: "Admin roles for Advanced moderation and Keyword monitoring"
    url: "https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article"
    kind: "learn"
  - title: "AI summarization in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/engage-ai-summarization"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft Viva plans and pricing"
    url: "https://www.microsoft.com/microsoft-viva/pricing"
    kind: "docs"
  - title: "Who holds the Corporate Communicator role in Viva Engage (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
videos: []
related: ["microsoft-viva-advanced-moderation-access-control-for-corporate-communicators","viva-feature-access-management"]
controls:
  - governs: "Whether a moderation theme blocks matching new posts, comments and replies, and where"
    scope: "tenant"
    ui:
      surface: "Viva Engage"
      path: "Communications dashboard > Advanced moderation > Add theme > Block new content"
      docs: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance"
    api: null
    note: "The page shows a Block new content setting in theme configuration; blocking can apply across the network, including storylines or specific communities. Theme moderation is disabled by default."
  - governs: "Whether a corporate communicator has the advanced moderation permission to create and manage themes"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & Configuration > Admin Roles"
      docs: "https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article"
    api: null
    note: "Off by default. Verified Admins, Network Admins and Engage Admins can assign it to corporate communicator accounts."
  - governs: "Who holds the Corporate Communicator role in Viva Engage"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Admin roles > Corporate communicator > Add user"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api:
      kind: "graph"
      call: "POST /v1.0/employeeExperience/roles/{engagementRoleId}/members"
      docs: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    note: "Assigns a Viva Engage role; corporate communicators are exempt from blocks and need the separate advanced moderation permission to manage themes. Native mode networks only. The request body sets userId."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-03"
    note: "New briefing: theme moderation in Viva Engage can block matching posts, with licence threshold, roles and controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 50 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: added the admin centre path for assigning the Corporate Communicator role, removed the claim that tenants meeting the licence threshold pay nothing more, and stated that disabling AI Summarization stops all Engage thread processing."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 66 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 66
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "04c3fc0ae8b0362fa6aa5cd0701182a1"
---

## What's changing

Theme moderation in Viva Engage can now block a new post, comment or reply when its content matches a theme, rather than only monitoring or muting it after publication. Theme moderation is the part of Engage's advanced moderation tools, in the Communications dashboard, that uses a large language model (LLM) to match conversations against themes that admins describe in plain words, such as "offensive language".

The Learn page for advanced moderation describes the behaviour: a theme can be configured to block any new content that matches it, and blocking can apply across the network, including storylines or specific communities. A user whose message is blocked sees a message that their content can't be published, and can then edit or discard it. Blocked messages do not appear in the moderation dashboard; published messages that match appear in the **Detected conversations** table. Blocks do not apply to content from network admins, corporate communicators and designated leaders. The roadmap item gives a slightly wider list: leaders, corporate communicators, and network, verified and Engage admins.

The roadmap item is **Launched**, in General Availability, with a target of January CY2026, on Web, Android and iOS, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This turns theme moderation from an after-the-fact tool into a pre-publication filter on employee speech. The decision about what to block rests with an LLM's reading of a theme phrase, with no person reviewing a post before it is stopped, and the blocked text never reaches the dashboard where moderators triage. A broadly worded theme can therefore stop legitimate posts across the whole network without moderators seeing what was stopped.

If nobody acts, nothing changes: theme moderation is disabled by default and a block applies only to a theme someone configures to block. The decisions for a service owner are who may create blocking themes (admins and corporate communicators granted the advanced moderation permission), how blocks are scoped, and how employees are told that some posts can be refused.

## Risk assessment

**Data exposure**
- Blocking is an action of theme moderation, which already monitors Engage conversations and is built on the Viva Engage AI Summarization service, which is enabled by default and processes threads from all users in the network.
- Blocked messages are not published, so blocking reduces what reaches feeds rather than widening it.

**Security & identity**
- Corporate communicators with the advanced moderation permission can create and manage moderation themes, so that permission now carries the power to stop posts network-wide. It is off by default and assigned in the Viva Engage admin center (see controls).
- Network admins, corporate communicators and designated leaders are exempt, so a block theme does not stop content from those accounts.

**Autonomy & actions**
- The LLM decides automatically whether a new post matches a blocking theme; Microsoft's page notes a single theme phrase can carry many concept matches and advises experimenting to find the best results. Expect false positives on broad themes.
- Blocked messages don't appear in the dashboard, so moderators cannot review what a theme stopped from the Advanced moderation pages.

**Change & support**
- Users who are blocked see a message and can edit or discard their post. Expect questions to the helpdesk and to community admins about why a post was refused, especially in communities covered by a network-wide block.

## Cost and licensing

**Licence.** The advanced moderation Learn page states that theme moderation requires at least 50% of users in the organisation to have the Viva Suite licence or the Viva Employee Communications and Communities licence. Blocking is a theme moderation action, so the same requirement applies. Keyword monitoring, detected conversations and the advanced moderation destination are included in the Microsoft 365 enterprise plan.

**Meter.** Microsoft publishes no consumption meter for theme moderation on the Learn pages for advanced moderation at the time of writing (December 2026).

**Indirect costs.** Moderator time to design and test themes, and helpdesk time when posts are refused. A tenant that does not already meet the 50% threshold faces an add-on licence decision for at least half its users; prices are on Microsoft's [Viva plans and pricing](https://www.microsoft.com/microsoft-viva/pricing) page.

## Scope

- **Who configures it:** verified admins, network admins and corporate communicators with the advanced moderation permission can set themes; the Learn page says admins can configure blocking, and the roadmap item says admins and corporate communicators can control where blocks happen.
- **Who is affected:** anyone posting, commenting or replying in the network, storylines or communities a block covers, except the exempt accounts listed under What's changing.
- **Limit:** Viva Engage supports up to 30 themes in use at a time.
- **Platforms:** Web, Android and iOS, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap item.
- **Prerequisite:** the theme moderation licence threshold above.

## Governance guidance

### Before rollout
- Decide which corporate communicators, if any, should hold the advanced moderation permission, and record that in Viva Engage admin center > Setup & Configuration > Admin Roles.
- Agree with HR, legal and communications which themes justify blocking rather than auto-mute, and who approves a new blocking theme.
- Check the tenant meets the theme moderation licence threshold of 50% of users with Viva Suite or Viva Employee Communications and Communities.

### At rollout
- Run a new theme as monitor or auto-mute first and review its matches in Detected conversations before switching on Block new content.
- Scope each blocking theme to the storylines or communities that need it rather than the whole network where possible.
- Tell employees and community admins that some posts may be refused, what the message looks like and where to raise a wrongful block.

### After rollout
- Review blocking themes regularly with the moderators who own them, and remove or narrow any that draw complaints about wrongful blocks.
- Review the Admin Roles assignments so the advanced moderation permission stays with the people who should hold it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a moderation theme blocks matching new posts, comments and replies, and where</strong><br><small>Tenant</small><br><small class="controls__note">The page shows a Block new content setting in theme configuration; blocking can apply across the network, including storylines or specific communities. Theme moderation is disabled by default.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Communications dashboard › Advanced moderation › Add theme › Block new content <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a corporate communicator has the advanced moderation permission to create and manage themes</strong><br><small>User</small><br><small class="controls__note">Off by default. Verified Admins, Network Admins and Engage Admins can assign it to corporate communicator accounts.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; Configuration › Admin Roles <a href="https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Corporate Communicator role in Viva Engage</strong><br><small>User</small><br><small class="controls__note">Assigns a Viva Engage role; corporate communicators are exempt from blocks and need the separate advanced moderation permission to manage themes. Native mode networks only. The request body sets userId.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Admin roles › Corporate communicator › Add user <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/employeeExperience/roles/{engagementRoleId}/members</code> <a href="https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Learn page describes blocking as a setting on each theme in the Communications dashboard, so control rests largely on who can create themes. Verified, Network and Engage Admins assign the advanced moderation permission to corporate communicators; it is off by default. Microsoft Graph can assign Viva Engage roles such as Corporate Communicator; its Viva Engage API is documented for managing communities and roles, and lists no operation for themes or the advanced moderation permission at the time of writing (December 2026). Theme moderation is built on the AI Summarization service, which Engage admins can turn off through [Viva feature access policies](https://learn.microsoft.com/viva/engage/engage-ai-summarization); turning it off for the tenant deletes all summarisation history. The [theme moderation setup page](https://learn.microsoft.com/viva/engage/comms-dashboard-advanced-moderation) says AI Summarization controls all AI data processing for the network; its Disabled state stops all processing of Engage threads.

## Open questions

- Is any record kept of blocked attempts (an audit event or report), given that blocked messages don't appear in the moderation dashboard? Watch the advanced moderation Learn page.
- Which accounts are exempt: the Learn page lists network admins, corporate communicators and designated leaders, while the roadmap item also names verified and Engage admins?
- What happens to configured blocking themes if the tenant falls below the 50% licence threshold?
- Do blocks apply to replies sent by email and posts made from Engage surfaces in Teams, Outlook or SharePoint web parts?

<!-- rationale
risk: Low. Theme moderation is disabled by default and a block applies only once an admin configures it on a theme; the exposure to manage is wrongly blocked posts after it is switched on.
cost: High for tenants without Viva licences. Theme moderation requires at least 50% of users to hold Viva Suite or Viva Employee Communications and Communities; the advanced moderation Learn pages publish no consumption meter for theme moderation.
impact: Low until configured. Only moderators see the option; once a block theme covers the network, any non-exempt user whose post matches it is stopped from publishing.
-->
