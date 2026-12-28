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
  model: "included"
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
  - title: "Create engagementRoleMember"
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
  - governs: "Admin mute of a user's thread starters for nonfollowers (separate from user-level hide)"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Governance and compliance > User management > Mute user > Add a user"
      docs: "https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network"
    api: null
    note: "Engage and network admins. Removes thread starters from nonfollowers' Home feed, storylines feed and future email digests; followers still see them and get post notifications. Not a hide user control."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-06T00:00:43"
changes:
  - date: "2026-12-07"
    note: "New briefing: user-level hide in Viva Engage, its exemptions for leaders, corporate communicators and admins, and the related admin controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 56 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: Mute user now notes followers still see muted posts; named the Engage administrator role; Report conversations is off by default; removed unsupported claims on data, reporting and automation; licensing set to included."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 53
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "38605dc125fec915537cbddccf216aa1"
---

## What's changing

Viva Engage users can now hide another user's messages, so that they see fewer messages from that person. The roadmap item calls it a user-level moderation control, intended to reduce interactions a user finds unwanted or inappropriate. Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

Three groups are exempt: users cannot hide designated leaders, corporate communicators, or network, verified or Engage admins. The roadmap states the feature is on by default and that admins can turn it off for their network in the Engage admin center. Microsoft Learn gives no path for that switch yet.

This is separate from the admin-applied **Mute user** option that Microsoft Learn already documents. Mute user is set by Engage admins and network admins, removes a user's thread starters from nonfollowers' Home feed, storylines feed and future email digests (followers continue to see them and receive post notifications), and does not hide that user's content from communities or storylines. Hide user, as the roadmap describes it, is each user's own choice about what they see.

The roadmap item is **Launched**, general availability, with a target of February CY2026, for Worldwide (Standard Multi-Tenant) on Android, iOS and Web.

## Why it matters

Because the feature is on by default, every user in the network already has a way to filter out a colleague, and no admin chose to give it to them. That is useful for people facing unwanted contact, but it can also mean a user stops seeing a manager's or teammate's posts. The exemptions for leaders, corporate communicators and admins keep organisation-wide communications visible, so the identification of leaders and the Corporate Communicator role assignments now also decide whose messages can never be hidden.

If nobody acts, the feature stays on. The decision for a service owner is whether to keep it, and how to explain to users when to hide someone and when to report a conversation or ask an admin to mute a user instead.

## Risk assessment

**Data exposure**
- The roadmap describes hide user as reducing the messages a user sees.

**Security & identity**
- Who cannot be hidden depends on role assignments. Users cannot hide designated leaders or corporate communicators (roadmap), so check the leaders list and the Corporate Communicator role before relying on that exemption for key senders.

**Autonomy & actions**
- The roadmap describes hide user as a user-level moderation control.

**Change & support**
- A user who hides a colleague may miss work-relevant posts from them, and may raise this with the help desk later. Microsoft has not said how a user undoes a hide, or whether the hidden person is told.
- The admin **Mute user** option is the documented way for admins to reduce a problem user's reach. Where an administrator has enabled Report conversations, users can report conversations and comments that do not follow organisational guidelines or policies. Microsoft Purview's list of Viva Engage audit activities names no activity for a user hiding another user at the time of writing.

## Cost and licensing

Microsoft has not published a licence specific to hiding a user. The Viva Engage setup requirements page states that, where Viva Engage licensing is enforced, each user must have a Microsoft 365 licence and a Viva Engage Core Service Plan, and that the Core Service Plan comes with Microsoft 365. The same page lists premium experiences (leadership corner, AMAs, storyline announcements, delegation, analytics and campaigns) that come with Microsoft Viva Suite or Microsoft Viva Employee Communications and Communities. Hide user is in neither list, so which tier covers it is not yet published.

Microsoft documents no meter for this feature at the time of writing (December 2026). The indirect cost is admin time to decide on the network setting, review leader and role assignments, and brief users and the help desk.

## Scope

- **Users:** all Viva Engage users in the network while the feature is on (roadmap: on by default).
- **Who cannot be hidden:** designated leaders, corporate communicators, and network, verified and Engage admins (roadmap).
- **Who can turn it off:** admins, in the Engage admin center (roadmap). Microsoft documents Engage administrators as able to configure tenant settings and core and premium features.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Android, iOS and Web.
- **Status:** Launched, general availability; target February CY2026.

## Governance guidance

### Before rollout

- Decide, as the Viva Engage service owner, whether the network keeps hide user on; the roadmap says it is on by default and admins can turn it off in the Engage admin center.
- Review the designated leaders list in the Engage admin center (Feature management > Leadership identification and audiences > Manage leaders), since leaders' messages cannot be hidden.
- Check who holds the Corporate Communicator role (Setup and configuration > Admin roles > Corporate communicator), since corporate communicators cannot be hidden either.

### At rollout

- Tell users that hiding a colleague is a personal choice to see fewer of their messages, and that leaders, corporate communicators and admins cannot be hidden.
- Give users the route for reporting conduct that breaks the usage policy.
- Brief the help desk that a user who stops seeing a colleague's posts may have hidden that person.

### After rollout

- Use the admin **Mute user** option (Governance and compliance > User management > Mute user > Add a user) where a user's thread starters should leave the Home feed for nonfollowers, not one person's view.
- Watch Message center and the Viva Engage documentation for the admin switch's path and for any audit activity for hides.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users in the network can hide other users' messages</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap item states admins can turn the feature off for their network in the Engage admin center; Microsoft Learn gives no path or API at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Corporate Communicator role, whose messages users cannot hide</strong><br><small>User</small><br><small class="controls__note">Assigned by Engage admins, network admins, verified admins and other corporate communicators. The Graph API needs EngagementRole.ReadWrite.All and native-mode networks.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Admin roles › Corporate communicator › Add user <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/employeeExperience/roles/{engagementRoleId}/members</code> <a href="https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users are designated leaders, whose messages users cannot hide</strong><br><small>User</small><br><small class="controls__note">Group imports do not update automatically when group membership changes; re-add the group to pick up new members.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Feature management › Leadership identification and audiences › Manage leaders › Add leaders <a href="https://learn.microsoft.com/viva/engage/leadership-identification" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Admin mute of a user's thread starters for nonfollowers (separate from user-level hide)</strong><br><small>User</small><br><small class="controls__note">Engage and network admins. Removes thread starters from nonfollowers' Home feed, storylines feed and future email digests; followers still see them and get post notifications. Not a hide user control.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Governance and compliance › User management › Mute user › Add a user <a href="https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The network-wide switch for hide user is stated on the roadmap item only; Microsoft Learn documents neither its admin centre path nor an API for it at the time of writing (December 2026).
- Leader identification and the Corporate Communicator role do not govern the feature directly, but they decide who is exempt from being hidden.
- **Mute user** is an admin action and is not a control over hide user. It is listed because it is the documented way for admins to reduce a problem user's reach with nonfollowers. Muted users are not notified, and Microsoft records mute activity in the user audit logs.
- The Viva Engage API in Microsoft Graph manages communities and roles and is supported only for networks in native mode.

## Open questions

- Where in the Engage admin center is the hide-user switch? Watch the Viva Engage admin documentation.
- Is the hidden user notified, and can they tell that a colleague has hidden them?
- Which surfaces does a hide apply to (Home feed, communities, storylines, email digests, notifications, Engage in Teams), and how does a user undo it?
- Will hides, or an admin turning the feature off, be recorded in the Microsoft Purview audit log?
- Is hide user part of the Viva Engage core experience, or does it need a premium licence?

<!-- rationale
risk: Low. The roadmap describes a personal control that lets a user see fewer messages from someone else; leaders, corporate communicators and admins cannot be hidden.
cost: Low. The only cost the sources show is admin time to decide on the network setting and brief users; Microsoft has not published whether the feature sits in the Viva Engage core or premium tier.
impact: Medium. Every user in the network gets the option by default, but only people who choose to hide someone, and the colleagues they hide, notice a difference.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; controls[1].note; Governance controls table / command: POST /v1.0/employeeExperience/roles/{engagementRoleId}/members assigns the selected Viva Engage role to a user. | Found: POST https://graph.microsoft.com/v1.0/employeeExperience/roles/a40473a5-0fb4-a250-e029-f6fe33d07733/members userId | String | The Microsoft Entra ID of the user who has the role assigned. | Fix: Keep the call unchanged. Append to controls[1].note and the corresponding rendered note: 'The request body identifies the assignee through userId.' The property is documented at https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0#request-body. | Source: https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0
-->
