---
title: "Viva Engage: feature a public community conversation to all network members"
slug: "microsoft-viva-feature-conversations-to-all-network-members"
roadmapId: 558438
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "People who feature a conversation in a public Viva Engage community can now choose whether it is featured to all network members or only to community members. No tenant switch for the option is documented; review who holds the Corporate Communicator role."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Users receive a Viva Engage Core licence with bundled Microsoft 365 subscription plans such as Microsoft 365 Enterprise. Microsoft publishes no licence requirement specific to featuring a conversation to all network members."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","corporate-communicator","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 558438"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558438"
    kind: "roadmap"
  - title: "Feature a conversation in Viva Engage"
    url: "https://support.microsoft.com/office/feature-a-conversation-in-viva-engage-92469ece-8a63-424f-9ad6-802ad90fc5c4"
    kind: "docs"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create engagementRoleMember"
    url: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    kind: "learn"
  - title: "Manage Viva Engage Core user licenses in Microsoft 365"
    url: "https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365"
    kind: "learn"
  - title: "Microsoft Viva Engage Features service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-engage-features"
    kind: "learn"
  - title: "Configure conversation settings for the Viva Engage network"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
videos: []
related: ["microsoft-viva-advanced-moderation-access-control-for-corporate-communicators","microsoft-viva-engage-community-feed-improvements","content-moderation"]
controls:
  - governs: "Who holds the Corporate Communicator role, which includes the Feature conversations permission"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Admin roles > Corporate communicator > Add user"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api:
      kind: "graph"
      call: "POST /v1.0/employeeExperience/roles/{engagementRoleId}/members"
      docs: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    note: "Assignable by Engage admins, network admins, verified admins and other corporate communicators. Graph permission: EngagementRole.ReadWrite.All; native-mode networks only."
  - governs: "Network-wide switch for featuring conversations to all network members"
    scope: "tenant"
    ui: null
    api: null
    note: "Not listed in the Viva Engage conversation settings or the Viva feature access management feature table at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-08T22:15:03"
changes:
  - date: "2026-12-11"
    note: "New briefing: option to feature a public community conversation to all network members, with the Corporate Communicator role as the documented control."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: the page now gives Microsoft Support's description of where featured conversations appear and both audience choices, and drops an unchecked Graph removal call."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 41
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "27bdaceaf1a4393614884c95a38d9878"
---

## What's changing

When a conversation in a public Viva Engage community is featured, the person featuring it gets a choice of audience: all network members, or only the community's members. The roadmap item describes this as an option added to the existing featured conversation feature in public communities, on the web.

Microsoft Support documents both audience choices: **Feature to members of this community** and **Feature to entire network**. Learn's page on Viva Engage admin roles lists **Feature conversations** among the permissions of the Corporate Communicator role, the role that "creates and manages official campaigns, defines leaders, and manages content across the organization". Microsoft Support says featured conversations appear at the top of the Home feed and in discovery email until viewed; Feature to entire network includes non-members. Microsoft has not described which audience is selected when someone features a conversation.

The roadmap item is marked Launched, in General Availability, with a target of April CY2026, for the Worldwide (Standard Multi-Tenant) cloud and the Web platform.

## Why it matters

This widens the reach of a single post. A corporate communicator can now put a conversation from a public community in front of the whole network rather than just that community's members, which makes the role a broadcast channel as well as a moderation one. The change reaches people through the choices of the people who feature conversations, not through a tenant setting.

If nobody acts, the option is available to those who feature conversations, and each of them decides per conversation whether to use it. The governance question is therefore who holds the Corporate Communicator role, and whether those people know the difference between the two audiences before they pick one.

## Risk assessment

**Data exposure**
- The option is described for conversations in public communities. A conversation featured to all network members is aimed at people who are not members of that community, so a post written for a small audience can be put in front of the whole network by someone other than its author. The control is who holds the Corporate Communicator role.

**Security & identity**
- No change to sign-in or permissions is described. The featuring permission sits with the Corporate Communicator role, which Engage admins, network admins, verified admins and other corporate communicators can assign, so role sprawl is the exposure to watch.

**Autonomy & actions**
- No change: featuring is an action a person takes; nothing is described as happening automatically.

**Change & support**
- Community members and authors may ask why a community conversation appeared to people outside it. Expect questions to community admins and the Engage service owner after the first network-wide features.

## Cost and licensing

**Licence.** The Manage Viva Engage Core user licenses page states that users assigned a bundled Microsoft 365 subscription plan, such as Microsoft 365 Enterprise, receive a Viva Engage Core licence. That is what gives users access to Engage, and this option is part of Engage.

**Not yet published.** Microsoft publishes no licence requirement specific to featuring a conversation to all network members. The Viva Engage Features service description marks some elements, such as Social Campaigns and Leadership Corner, as licensed through Viva Suite, and does not list featured conversations.

**Indirect costs.** Administrator time to review Corporate Communicator assignments and to brief role holders.

## Scope

- **Who uses it:** people who can feature conversations. Microsoft Learn lists Feature conversations as a permission of the Corporate Communicator role.
- **Content in scope:** conversations in public Viva Engage communities, per the roadmap item.
- **Who assigns the role:** Engage admins, network admins, verified admins and other corporate communicators.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web, as the roadmap record lists.
- **Status:** Launched, General Availability, target April CY2026.

## Governance guidance

### Before rollout
- List current Corporate Communicator role holders in the Viva Engage admin center (Setup and configuration > Admin roles > Corporate communicator), or with Microsoft Graph in native-mode networks.
- Remove the role from people who no longer manage organisation-wide content.
- Agree with the communications team when a conversation should be featured to all network members rather than only to community members.

### At rollout
- Brief corporate communicators on the two audience choices before they next feature a conversation.
- Tell owners of busy public communities that a conversation from their community can now be featured to the whole network.

### After rollout
- Review Corporate Communicator assignments on a fixed schedule, including assignments made by other corporate communicators.
- Collect feedback from community admins on network-wide features and adjust the internal guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who holds the Corporate Communicator role, which includes the Feature conversations permission</strong><br><small>User</small><br><small class="controls__note">Assignable by Engage admins, network admins, verified admins and other corporate communicators. Graph permission: EngagementRole.ReadWrite.All; native-mode networks only.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Admin roles › Corporate communicator › Add user <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/employeeExperience/roles/{engagementRoleId}/members</code> <a href="https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Network-wide switch for featuring conversations to all network members</strong><br><small>Tenant</small><br><small class="controls__note">Not listed in the Viva Engage conversation settings or the Viva feature access management feature table at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or network setting that turns off featuring to all network members at the time of writing (December 2026): the Viva Engage conversation settings and the Viva feature access management feature table do not list featured conversations. The practical control is the Corporate Communicator role. Engage admins, network admins, verified admins and other corporate communicators can assign it, so a corporate communicator can add more. In Microsoft Graph, the Viva Engage API is supported only for networks in native mode; the same API lists holders with GET /employeeExperience/roles/{engagementRoleId}/members.

## Open questions

- Which audience is preselected when someone features a conversation in a public community?
- Can roles other than Corporate Communicator, such as community admins, feature a conversation to all network members?
- Is featuring a conversation to all network members recorded in the Microsoft Purview audit log, so administrators can see who amplified what?

<!-- rationale
risk: Low. The option applies to conversations in public communities, and Microsoft Learn lists featuring conversations as a permission of the Corporate Communicator role, which administrators assign.
cost: Low. The cost shown by the sources is administrator time to review role holders; users need the Viva Engage Core licence, and no licence specific to this option is published.
impact: Medium. Corporate communicators gain a choice of audience; when they pick all network members, people outside the community are the intended audience of the featured conversation.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] rationale: cost / licensing: Users need the Viva Engage Core licence without qualification. | Found: If you don't enforce Viva Engage licensing, users can still access the Viva Engage Core experience. If you do enforce Viva Engage licensing, users access the Viva Engage Core experience, but each user must have the following: a Microsoft 365 license. a Viva Engage Core Service Plan. | Fix: Replace the cost rationale with: 'Low. The cost shown by the sources is administrator time to review role holders; Viva Engage Core is bundled with Microsoft 365 subscription plans such as Microsoft 365 Enterprise, and no licence specific to this option is published.' | Source: https://learn.microsoft.com/viva/engage/setup
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls table / command: POST /v1.0/employeeExperience/roles/{engagementRoleId}/members assigns a Viva Engage role to a user. | Found: Create a new engagementRoleMember object that assigns a Viva Engage role to a user. POST https://graph.microsoft.com/v1.0/employeeExperience/roles/a40473a5-0fb4-a250-e029-f6fe33d07733/members | Fix: Keep the call unchanged and add to controls[0].note: 'The request body identifies the assignee with userId, the user's Microsoft Entra ID.' The property is documented at https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0
-->
