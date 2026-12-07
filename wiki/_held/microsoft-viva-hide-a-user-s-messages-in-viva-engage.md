---
title: "Viva Engage: users can hide another user's messages from their own view"
slug: "microsoft-viva-hide-a-user-s-messages-in-viva-engage"
roadmapId: 513276
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Engage users can hide a colleague's messages so they see fewer of them. It is on by default; leaders, corporate communicators and Engage admins cannot be hidden. Admins can turn it off per network and should tell users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Where Viva Engage licensing is enforced, each user needs a Microsoft 365 licence and the Viva Engage Core Service Plan; premium experiences need Viva Suite or Employee Communications and Communities. Which tier covers hiding a user is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","content-moderation","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Viva: Hide a user's messages in Viva Engage"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513276"
    kind: "roadmap"
  - title: "Reduce visibility of a user's posts in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "The role of leaders"
    url: "https://learn.microsoft.com/viva/engage/leadership-identification"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Configure conversation settings for the Viva Engage network"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Who holds the Corporate Communicator role, whose messages users cannot hide (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["content-moderation","microsoft-viva-block-posts-with-theme-moderation","microsoft-viva-advanced-moderation-access-control-for-corporate-communicators","auditing"]
controls:
  - governs: "Whether users in the network can hide other users' messages"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap item states admins can turn the feature off for their network in the Engage admin center; Microsoft Learn gives no path or API at the time of writing (December 2026)."
  - governs: "Who holds the Corporate Communicator role, whose messages users cannot hide"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Admin roles > Corporate communicator > Add user"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api:
      kind: "graph"
      call: "POST /v1.0/employeeExperience/roles/{engagementRoleId}/members"
      docs: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    note: "Assigned by Engage admins, network admins, verified admins and other corporate communicators. The Graph API needs EngagementRole.ReadWrite.All and native-mode networks."
  - governs: "Which users are designated leaders, whose messages users cannot hide"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Feature management > Leadership identification and audiences > Manage leaders > Add leaders"
      docs: "https://learn.microsoft.com/viva/engage/leadership-identification"
    api: null
    note: "Group imports do not update automatically when group membership changes; re-add the group to pick up new members."
  - governs: "Admin mute of a user's thread starters across the network (separate from user-level hide)"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Governance and compliance > User management > Mute user > Add a user"
      docs: "https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network"
    api: null
    note: "Engage admins and network admins. Removes thread starters from the Home feed, storylines feed and email digests; does not govern the hide user feature."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-06T00:00:43"
changes:
  - date: "2026-12-07"
    note: "New briefing: user-level hide in Viva Engage, its exemptions for leaders, corporate communicators and admins, and the related admin controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 56 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 48
  unconfirmed: 5
  contradicted: 3
  attempts: 1
  hash: "92899bbdf1cba2cb90f5838f6cff376e"
---

## What's changing

Viva Engage users can now hide another user's messages, so that they see fewer messages from that person. The roadmap item calls it a user-level moderation control, intended to reduce interactions a user finds unwanted or inappropriate. Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

Three groups are exempt: users cannot hide designated leaders, corporate communicators, or network, verified or Engage admins. The roadmap states the feature is on by default and that admins can turn it off for their network in the Engage admin center. Microsoft Learn gives no path for that switch yet.

This is separate from the admin-applied **Mute user** option that Microsoft Learn already documents. Mute user is set by Engage admins and network admins, removes a user's thread starters from the network's Home feed, storylines feed and future email digests, and does not hide that user's content from communities or storylines. Hide user, as the roadmap describes it, is each user's own choice about what they see.

The roadmap item is **Launched**, general availability, with a target of February CY2026, for Worldwide (Standard Multi-Tenant) on Android, iOS and Web.

## Why it matters

Because the feature is on by default, every user in the network already has a way to filter out a colleague, and no admin chose to give it to them. That is useful for people facing unwanted contact, but it can also mean a user stops seeing a manager's or teammate's posts without anyone knowing. The exemptions for leaders, corporate communicators and admins keep organisation-wide communications visible, so the identification of leaders and the Corporate Communicator role assignments now also decide whose messages can never be hidden.

If nobody acts, the feature stays on. The decision for a service owner is whether to keep it, and how to explain to users when to hide someone and when to report a conversation or ask an admin to mute a user instead.

## Risk assessment

**Data exposure**
- No change described: the roadmap presents the feature as reducing what a user sees, and it reads or shares nothing new.

**Security & identity**
- Who cannot be hidden depends on role assignments. Users cannot hide designated leaders or corporate communicators (roadmap), so check the leaders list and the Corporate Communicator role before relying on that exemption for key senders.

**Autonomy & actions**
- No automated action: each hide is a choice a user makes for themselves.

**Change & support**
- A user who hides a colleague may miss work-relevant posts from them, and may raise this with the help desk later. Microsoft has not said how a user undoes a hide, or whether the hidden person is told.
- Hiding is not a moderation report. The admin **Mute user** option and conversation reporting remain the routes by which admins see and act on a problem; Microsoft Purview's list of Viva Engage audit activities names no activity for a user hiding another user at the time of writing.

## Cost and licensing

Microsoft has not published a licence specific to hiding a user. The Viva Engage setup requirements page states that, where Viva Engage licensing is enforced, each user must have a Microsoft 365 licence and a Viva Engage Core Service Plan, and that the Core Service Plan comes with Microsoft 365. The same page lists premium experiences (leadership corner, AMAs, storyline announcements, delegation, analytics and campaigns) that come with Microsoft Viva Suite or Microsoft Viva Employee Communications and Communities. Hide user is in neither list, so which tier covers it is not yet published.

Microsoft documents no meter for this feature at the time of writing (December 2026). The indirect cost is admin time to decide on the network setting, review leader and role assignments, and brief users and the help desk.

## Scope

- **Users:** all Viva Engage users in the network while the feature is on (roadmap: on by default).
- **Who cannot be hidden:** designated leaders, corporate communicators, and network, verified and Engage admins (roadmap).
- **Who can turn it off:** admins, in the Engage admin center (roadmap); the role required is not stated.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Android, iOS and Web.
- **Status:** Launched, general availability; target February CY2026.

## Governance guidance

### Before rollout

- Decide, as the Viva Engage service owner, whether the network keeps hide user on; the roadmap says it is on by default and admins can turn it off in the Engage admin center.
- Review the designated leaders list in the Engage admin center (Feature management > Leadership identification and audiences), since leaders' messages cannot be hidden.
- Check who holds the Corporate Communicator role (Setup and configuration > Admin roles), since corporate communicators cannot be hidden either.

### At rollout

- Tell users that hiding a colleague is a personal choice to see fewer of their messages, and that leaders, corporate communicators and admins cannot be hidden.
- Explain to users that hiding someone does not report them, and give the route for reporting conduct that breaks the usage policy.
- Brief the help desk that a user who stops seeing a colleague's posts may have hidden that person.

### After rollout

- Use the admin **Mute user** option (Governance and compliance > User management > Mute user) where a user's thread starters should leave the Home feed for the whole network, not one person's view.
- Watch Message center and the Viva Engage documentation for the admin switch's path and for any audit activity for hides.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users in the network can hide other users' messages</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap item states admins can turn the feature off for their network in the Engage admin center; Microsoft Learn gives no path or API at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Corporate Communicator role, whose messages users cannot hide</strong><br><small>User</small><br><small class="controls__note">Assigned by Engage admins, network admins, verified admins and other corporate communicators. The Graph API needs EngagementRole.ReadWrite.All and native-mode networks.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Admin roles › Corporate communicator › Add user <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/employeeExperience/roles/{engagementRoleId}/members</code> <a href="https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users are designated leaders, whose messages users cannot hide</strong><br><small>User</small><br><small class="controls__note">Group imports do not update automatically when group membership changes; re-add the group to pick up new members.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Feature management › Leadership identification and audiences › Manage leaders › Add leaders <a href="https://learn.microsoft.com/viva/engage/leadership-identification" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Admin mute of a user's thread starters across the network (separate from user-level hide)</strong><br><small>User</small><br><small class="controls__note">Engage admins and network admins. Removes thread starters from the Home feed, storylines feed and email digests; does not govern the hide user feature.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Governance and compliance › User management › Mute user › Add a user <a href="https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The network-wide switch for hide user is stated on the roadmap item only; Microsoft Learn documents neither its admin centre path nor an API for it at the time of writing (December 2026).
- Leader identification and the Corporate Communicator role do not govern the feature directly, but they decide who is exempt from being hidden. The leadership identification page lists Engage admins, corporate communicators, Engage verified admins and Engage network admins as able to identify leaders.
- **Mute user** is an admin action and is not a control over hide user. It is listed because it is the documented way for admins to reduce a problem user's reach across the network. Muted users are not notified, and Microsoft records mute activity in the user audit logs.
- The Viva Engage API in Microsoft Graph manages communities and roles and is supported only for networks in native mode.

## Open questions

- Which admin role can turn hide user off for the network, and where in the Engage admin center is the switch? Watch the Viva Engage admin documentation.
- Is the hidden user notified, and can they tell that a colleague has hidden them?
- Which surfaces does a hide apply to (Home feed, communities, storylines, email digests, notifications, Engage in Teams), and how does a user undo it?
- Will hides, or an admin turning the feature off, be recorded in the Microsoft Purview audit log?
- Is hide user part of the Viva Engage core experience, or does it need a premium licence?

<!-- rationale
risk: Low. The roadmap describes a personal control that lets a user see fewer messages from someone else; it reads no new data, and leaders, corporate communicators and admins cannot be hidden.
cost: Low. The only cost the sources show is admin time to decide on the network setting and brief users; Microsoft has not published whether the feature sits in the Viva Engage core or premium tier.
impact: Medium. Every user in the network gets the option by default, but only people who choose to hide someone, and the colleagues they hide, notice a difference.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; controls[3].governs and note; Governance guidance: After rollout; Governance controls / behaviour: Mute user removes thread starters from Home feeds, storylines feeds and future email digests for the whole network. | Found: Followers of the muted user's account continue to get notifications of the muted user's posts and see their thread starters in the Home feed, storylines feed, and email digests. | Fix: Qualify the mute description and controls[3].note: 'Mute user removes thread starters from nonfollowers' Home feed, storylines feed and future email digests; followers continue to see them and receive post notifications.' Replace 'for the whole network' in After rollout with 'for nonfollowers', and remove unqualified whole-network removal wording elsewhere. Cite https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network. | Source: https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network
- [contradicted, blocker] Scope: Who can turn it off; Open questions / absence: No administrator role is documented as able to configure the network setting. | Found: Engage Administrator | Configures and manages all aspects of Viva Engage including tenant settings, core and premium features, badges enablement, and compliance. | Fix: Replace 'the role required is not stated' with 'Microsoft documents Engage administrators as able to configure tenant settings and core and premium features.' Cite https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions. Narrow the corresponding open question to 'Where in the Engage admin center is the hide-user switch?' | Source: https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The hide feature reads no new data. | Found: Searched: 'Viva Engage hide user messages unhide notification data sharing report hide users'. Read the roadmap description and opened the cited admin mute, conversation settings and setup pages; none states what data hide user reads. | Fix: Remove 'it reads no new data' from the risk rationale and 'it reads' from the Data exposure assertion. Retain the narrower statement: 'The roadmap describes hide user as reducing the messages a user sees.'
- [unsupported, major] Risk assessment: Data exposure / behaviour: The hide feature shares no new data. | Found: Searched: 'Viva Engage hide user messages unhide notification data sharing report hide users'. Read the roadmap and opened the cited admin mute, conversation settings and setup pages; none describes hide-user data sharing. | Fix: Remove 'shares nothing new'. Use only 'The roadmap describes hide user as reducing the messages a user sees' in the Data exposure bullet.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Hide user performs no automated action. | Found: Searched: 'Viva Engage hide user messages unhide notification data sharing report hide users'. The roadmap calls hide user a user-level moderation control; the opened admin mute and conversation settings pages do not describe hide-user automation. | Fix: Replace 'No automated action: each hide is a choice a user makes for themselves' with 'The roadmap describes hide user as a user-level moderation control.'
- [unsupported, major] Risk assessment: Change & support; Governance guidance: At rollout / behaviour: Hiding a user does not report them for moderation. | Found: Searched: 'Viva Engage hide user messages unhide notification data sharing report hide users'. Opened /viva/engage/report-conversation-overview and the cited conversation settings and mute pages; none states whether hide user generates a report. | Fix: Remove 'Hiding is not a moderation report' and 'hiding someone does not report them'. Keep the advice to give users a route for reporting conduct, without asserting an undocumented relationship between hide user and reporting.
- [contradicted, blocker] Risk assessment: Change & support / availability: Conversation reporting is already an available route for users to bring problems to administrators. | Found: Report conversations | Off by default. Admins can enable network users to report conversations and comments that don't follow organizational guidelines or policies. | Fix: Replace the unqualified reporting statement with 'Where an administrator has enabled Report conversations, users can report conversations and comments that do not follow organisational guidelines or policies.' The existing cited conversation settings page supports this qualification. | Source: https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings
- [unsupported, major] Why it matters / behaviour: A user can stop seeing a colleague's posts without anyone knowing. | Found: Searched: 'Viva Engage hide user messages unhide notification data sharing report hide users'. Read the roadmap and opened the admin mute and conversation reporting pages. No source describes visibility of personal hides to other users or administrators. | Fix: Remove 'without anyone knowing' from the sentence. Keep the analysis that a user may miss a manager's or teammate's posts, without assuming that hides are secret.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown despite a published product-level licensing requirement. | Found: If you do enforce Viva Engage licensing, users access the Viva Engage Core experience, but each user must have the following: a Microsoft 365 license. a Viva Engage Core Service Plan. | Fix: Set licensing.model to included under the standard's product-level licensing rule. Keep the notes naming Microsoft 365 and the Viva Engage Core Service Plan where licensing is enforced, and retain the narrower statement that Microsoft has not published a requirement specific to hiding a user. | Source: https://learn.microsoft.com/viva/engage/setup
- [supported, minor] controls[1].api; Governance controls table / command: POST /v1.0/employeeExperience/roles/{engagementRoleId}/members assigns a Viva Engage role to a user. | Found: Create a new engagementRoleMember object that assigns a Viva Engage role to a user. POST https://graph.microsoft.com/v1.0/employeeExperience/roles/a40473a5-0fb4-a250-e029-f6fe33d07733/members | Fix: Keep the call unchanged. Add to controls[1].note: 'The request body identifies the assignee using userId, the user's Microsoft Entra ID.' The cited reference documents userId; the current note does not name the deciding request-body property. | Source: https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0
- [supported, minor] Governance controls: leader identification roles / role: Engage admins, corporate communicators, verified admins and network admins can identify leaders. | Found: Engage admins, corporate communicators, Engage verified admins, and Engage network admins can identify leaders, who can be identified individually or by importing groups of leaders. | Fix: Remove the sentence listing leader-identification roles to avoid unresolved licensing qualifications. The leadership page's FAQ mentions a Viva Engage Communities and Communication service plan, while https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions says admin roles can administer premium features without a premium licence. | Source: https://learn.microsoft.com/viva/engage/leadership-identification
- [supported, minor] Governance guidance: Before rollout, leaders list / admin-path: Feature management > Leadership identification and audiences reaches the leader-management page in the Engage admin center. | Found: On the Feature management tab, select Leadership identification and audiences to go to the Manage leaders page. | Fix: Expand the parenthetical route for reviewing the list to 'Feature management > Leadership identification and audiences > Manage leaders', naming the page reached. No Add leaders step is needed just to review the list. | Source: https://learn.microsoft.com/viva/engage/leadership-identification
- [supported, minor] Governance guidance: Before rollout, Corporate Communicator assignments / admin-path: Setup and configuration > Admin roles reaches the page used to review Corporate Communicator assignments. | Found: on the Setup and configuration tab, select Admin roles. Select the Corporate communicator tab > Add user | Fix: Expand the review route to 'Setup and configuration > Admin roles > Corporate communicator'. This names the tab for the assignments the checklist asks the reader to inspect. | Source: https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions
- [supported, minor] Governance guidance: After rollout, Mute user / admin-path: Governance and compliance > User management > Mute user reaches the admin-muting page. | Found: From the Governance and compliance tab, select User management. Select Mute user. Select Add a user. | Fix: Expand the route for applying a mute to 'Governance and compliance > User management > Mute user > Add a user', as already printed in controls[3].ui. | Source: https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network
-->
