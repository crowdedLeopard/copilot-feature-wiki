---
title: "Viva Engage: Recent feed in Home alongside the personalised For you feed"
slug: "microsoft-viva-recent-feed-in-viva-engage"
roadmapId: 559482
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Engage Home gains a Recent feed for followed and priority communications, next to the existing For you feed. No admin setting is documented; tell users and communicators what changes."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS","Teams and Surface Devices","Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Viva Engage service description lists Viva Engage feeds as available in its Small Business, Enterprise and Education plan columns. Nothing specific to the Recent feed is published."
audiences: ["m365-admin","change-adoption","service-owner"]
tags: ["viva-engage","personalisation","user-experience","adoption"]
sources:
  - title: "Microsoft 365 Roadmap item 559482"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559482"
    kind: "roadmap"
  - title: "Viva Engage service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-viva-engage-community-feed-improvements","m365-copilot-catchup-skill-copilot-in-engage","microsoft-viva-hide-a-user-s-messages-in-viva-engage"]
controls:
  - governs: "Whether the Recent feed is available, and which Home feed users see first"
    scope: "tenant"
    ui: null
    api: null
    note: "No Viva Engage admin center setting, Viva feature access management feature or Microsoft Graph operation for this feed is documented at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-23T21:59:27"
changes:
  - date: "2026-12-07"
    note: "New briefing on the Recent feed in Viva Engage Home, launched per the roadmap; no admin control is documented."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 34 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 34
  confirmed: 33
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "94e92991ceb7c6582231a9df8e1f3b9a"
---

## What's changing

Viva Engage adds a feed called **Recent** to Home. The roadmap item states that it gives users "a more predictable view of followed and priority communications", while the existing personalised **For you** feed stays in place.

Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not said which posts count as "priority communications", how Recent orders them, or whether Recent or For you is the feed Home opens on.

The roadmap record lists the item as **Launched**, in General Availability, with a target of August CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Android, iOS, Teams and Surface Devices, and Web. No Message Center post was supplied for this item.

## Why it matters

The Home feed is where many employees meet Viva Engage, and it is where leaders' and communicators' posts are meant to be seen. A second feed alongside the personalised For you feed changes where users look for posts. Communicators who rely on Home to reach people will want to know how their posts appear in each feed.

Microsoft has not stated what happens on arrival: whether every user sees Recent without an administrator doing anything, or which feed is shown first. The Viva Engage service description says Engage users are subject to A/B testing, so users in the same network may see different versions for a time. Expect questions from users who see the Home feed differently from colleagues.

## Risk assessment

**Data exposure**
- No new data source is described. The roadmap presents Recent as another view in Home of followed and priority communications. Which posts it includes is not described on Microsoft Learn.

**Security & identity**
- No change described: the roadmap item mentions no new permissions, roles or sign-in behaviour.

**Autonomy & actions**
- No change: the item describes a feed view. It does not describe anything posting, sending or acting for users.

**Change & support**
- Users gain a second Home feed, and A/B testing means colleagues in the same network may see different experiences at the same time. Microsoft Learn documents no setting to turn Recent off or to choose the default feed at the time of writing (December 2026), so the response is communication, not configuration.

## Cost and licensing

- **Licence:** the [Viva Engage service description](https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description) lists **Viva Engage feeds** as available in its Small Business, Enterprise and Education plan columns, and points to the Microsoft 365 plan comparisons for the plans that enable users for Viva Engage.
- **Meter:** neither the roadmap item nor the service description sets a separate licence or charge for the Recent feed.
- **Indirect costs:** time to update user guidance, brief the helpdesk and talk to corporate communicators.
- **Not yet published:** any licensing statement specific to the Recent feed.

## Scope

- **Users:** Viva Engage users who use Home. The roadmap does not limit it to a role or licence tier.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Android, iOS, Teams and Surface Devices, and Web, as the roadmap record lists.
- **Rollout:** the service description says Viva Engage doesn't use Targeted release to roll out some Microsoft 365 updates, and that Engage users are subject to A/B feature testing or flighting that customers can't opt out of.
- **Roles:** no admin role is involved, because no setting for this feature is documented.

## Governance guidance

### Before rollout
- Open Viva Engage Home on the web, in Teams and on a phone with a test account to see whether Recent appears and which feed opens first.
- Brief the helpdesk that Home can show a Recent feed next to For you, and that colleagues may see different versions during A/B testing.
- Tell corporate communicators and community admins about the new feed so they can check where their announcements appear.

### At rollout
- Update Viva Engage user guidance and adoption material to explain the difference between Recent and For you, in the roadmap's terms.
- Ask communicators to compare how one leadership post appears in Recent and in For you, and record what they find for users' questions.

### After rollout
- Collect helpdesk tickets about posts missing from Home and check whether the user was in For you rather than Recent.
- Watch Message center and the Viva Engage service description for a setting that chooses or turns off the Recent feed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Recent feed is available, and which Home feed users see first</strong><br><small>Tenant</small><br><small class="controls__note">No Viva Engage admin center setting, Viva feature access management feature or Microsoft Graph operation for this feed is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant setting for the Recent feed at the time of writing (December 2026). The Viva Engage tenant and conversation settings in the Engage admin center include no feed setting. The Viva feature access management table lists AI Summarization as its only Viva Engage feature. The Microsoft Graph Viva Engage API covers communities and roles, not feed settings. The service description adds that customers can't opt out of A/B testing in Viva Engage.

## Open questions

- Does Home open on Recent or on For you for a user who has not chosen, and can an administrator set that default? Watch Message center and the Viva Engage pages on Microsoft Learn.
- Which posts count as "priority communications" in Recent: announcements, Leadership corner posts, posts from corporate communicators, or something else?
- Is Recent ordered by posting time, by latest activity, or another rule?
- Does a user's choice between Recent and For you persist across web, Teams and mobile?

<!-- rationale
risk: Low. The roadmap describes a new view of communications in Home, not new data access, sharing or actions, and the existing For you feed is kept.
cost: Low. The Viva Engage service description lists Viva Engage feeds in its Small Business, Enterprise and Education plans; the known cost is the time to brief users and the helpdesk.
impact: Medium. People who read the Viva Engage Home feed and the communicators who post to them notice a second feed; Microsoft has not stated which feed opens first.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Scope: Roles / role: No administrator role is involved because no setting for Recent is documented. | Found: Searched: 'Viva Engage "Recent feed" administrator role permissions enable'. Read tenant settings and returned administrator-role and setup excerpts. None establishes that no administrator role is involved with Recent; absence of a documented switch does not establish that fact. | Fix: Replace the Roles bullet with: '**Roles:** Microsoft has not documented a Recent-specific configuration role at the time of writing (December 2026).'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: tenant settings / absence: The documented Viva Engage tenant settings do not include a setting for the Recent feed. | Found: Searched: 'Viva Engage Recent feed default home disable admin settings PowerShell Microsoft Graph API'. Read Configure the Viva Engage tenant: tenant name, usage policy, tenant logo, notification settings, language, conversation settings and content management; no Recent control. | Fix: Cite 'Configure the Viva Engage tenant' at https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/configure-viva-engage in sources for this statement.
- [supported, minor] Governance controls: conversation settings / absence: The documented conversation settings do not include a setting to select or disable Recent. | Found: Searched: 'Viva Engage Recent feed default home disable admin settings PowerShell Microsoft Graph API'. Read Configure conversation settings for the Viva Engage network; its file, GIF, URL, translation, mention, messaging, comment, move and reporting controls do not select or disable Recent. | Fix: Cite 'Configure conversation settings for the Viva Engage network' at https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings in sources for this statement.
-->
