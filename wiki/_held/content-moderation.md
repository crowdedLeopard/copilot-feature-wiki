---
kind: "concept"
title: "Content moderation in Viva Engage: who can find, mute and block posts, and what it needs"
slug: "content-moderation"
summary: "Viva Engage advanced moderation finds conversations by AI theme or keyword and lets admins and permitted corporate communicators mute, close, delete or block them. Administrators decide who holds that power, which themes block content and where user reports go."
created: "2026-12-03"
updated: "2026-12-03"
version: 1
tags: ["content-moderation","viva-engage","communication-compliance","ai","admin-controls","viva-feature-access-management"]
covers: []
sources:
  - title: "Advanced moderation in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance"
    kind: "learn"
  - title: "Enable advanced moderation from the admin center"
    url: "https://learn.microsoft.com/viva/engage/comms-dashboard-advanced-moderation"
    kind: "learn"
  - title: "Admin roles for Advanced moderation and Keyword monitoring"
    url: "https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article"
    kind: "learn"
  - title: "Advanced moderation: keyword monitoring for Viva Engage admins"
    url: "https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-howto-for-admin-audience"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "Create engagementRoleMember"
    url: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    kind: "learn"
  - title: "engagementRoleMember resource type"
    url: "https://learn.microsoft.com/graph/api/resources/engagementrolemember?view=graph-rest-1.0"
    kind: "learn"
  - title: "Report a Viva Engage conversation"
    url: "https://learn.microsoft.com/viva/engage/report-conversation-overview"
    kind: "learn"
  - title: "AI summarization in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/engage-ai-summarization"
    kind: "learn"
  - title: "View and manage analytics in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/analytics"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Reduce visibility of a user's posts in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network"
    kind: "learn"
related: ["microsoft-viva-block-posts-with-theme-moderation","microsoft-viva-advanced-moderation-access-control-for-corporate-communicators","microsoft-purview-compliance-portal-communication-compliance-advanced-trainable-classifier","viva-feature-access-management","user-reported-messages"]
controls:
  - governs: "Whether a corporate communicator has the advanced moderation permission"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & Configuration > Admin Roles"
      docs: "https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article"
    api: null
    note: "Off by default. Granted to a user who already holds the Corporate Communicator role."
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
    note: "Graph permission EngagementRole.ReadWrite.All. Assigns the role, not the advanced moderation permission."
  - governs: "Whether a moderation theme blocks matching new posts, comments and replies"
    scope: "tenant"
    ui:
      surface: "Viva Engage"
      path: "Communications dashboard > Advanced moderation > Add theme > Block new content"
      docs: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance"
    api: null
    note: "Can apply across the network or to storylines or specific communities. Does not apply to network admins, corporate communicators or designated leaders."
  - governs: "Whether a moderation theme auto-mutes matching conversations and who is emailed"
    scope: "tenant"
    ui:
      surface: "Viva Engage"
      path: "Communications dashboard > Advanced moderation > Add theme > Auto-mute"
      docs: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance"
    api: null
    note: "The Email notification toggle and recipients are set on the same theme. Up to 30 themes at a time."
  - governs: "Which keywords are monitored and which address receives match alerts"
    scope: "tenant"
    ui:
      surface: "Viva Engage"
      path: "Communications dashboard > Advanced moderation > Keywords > Add keyword"
      docs: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance"
    api: null
    note: "One email address or alias receives all keyword monitoring notifications."
  - governs: "Whether users can report conversations and comments, and where reports go"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & Configuration > Tenant settings > Conversation settings > Edit > Report conversations"
      docs: "https://learn.microsoft.com/viva/engage/report-conversation-overview"
    api: null
    note: "Disabled by default. Without a Communication Compliance licence, reports go to one Microsoft Entra-backed email address."
  - governs: "Whether AI Summarization, which theme moderation is built on, processes Engage threads"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & configuration > Manage analytics > Analytics settings > Feature access management"
      docs: "https://learn.microsoft.com/viva/engage/analytics"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId <ModuleId> -FeatureId <FeatureId> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Enabled by default. Disabling it for the tenant retroactively deletes all summarization history. Managed by the Engage admin."
  - governs: "Who can remove posts and delete conversations in a community"
    scope: "group"
    ui:
      surface: "Viva Engage community"
      path: "Settings > Manage Members and Admins > Make Admin"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api: null
    note: "Anyone who creates a community becomes its community admin automatically."
confidence: "medium"
dependents: 5
changes:
  - date: "2026-12-03"
    note: "New page explaining Viva Engage content moderation: themes, keywords, reporting, roles, licensing and controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 81 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 78
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "3f31779a3906225b602a3a170a29e1e3"
---

## What it is

Content moderation in Viva Engage is the set of tools that find posts across the network and let a moderator reduce their reach, stop replies, delete them or stop them being published. Microsoft groups the network-wide tools as **advanced moderation**, in the **Communications dashboard**, alongside user reporting and the moderation rights that come with Engage roles.

### The parts

| Part | What it does |
|---|---|
| Theme moderation | A large language model matches conversations to themes you define, and can auto-mute them or block new matching posts, comments and replies |
| Keyword monitoring | Detects exact terms or phrases, including regular expressions, and emails one address on each match |
| Detected conversations | One table of matched threads, where moderators dismiss, close, mute or delete |
| Report conversations | Lets users report conversations and comments to an organisational mailbox, or to Microsoft Purview Communication Compliance where the licence includes it |

Theme moderation is built on the Viva Engage **AI Summarization** service, which processes Engage threads in the background. Up to 30 themes can run at a time, and new themes do not match conversations that already exist.

**Who moderates.** Verified admins, network admins and Engage admins can use advanced moderation. Corporate communicators can use it only once an admin grants them the separate advanced moderation permission. Outside the dashboard, network admins can delete conversations from the network, community admins can remove posts and delete conversations in their own communities, and Engage admins and network admins can use **Mute user** to take a person's thread starters out of the Home feed and digests.

**The other sense.** Microsoft Purview Communication Compliance also detects harmful text, with classifiers that score it by severity; that is a compliance review process rather than Engage moderation. See [the Communication Compliance classifiers briefing](/features/microsoft-purview-compliance-portal-communication-compliance-advanced-trainable-classifier/).

## Why it matters

Advanced moderation lets a small group change what the whole network sees without telling the author: muting a conversation does not notify users, and a blocking theme stops posts before they publish. That makes the advanced moderation permission and the Corporate Communicator role the real decisions, because they set who can silence or delete content across the organisation.

Left at Microsoft's defaults, theme moderation is disabled, the advanced moderation permission is off for corporate communicators and user reporting is off. AI Summarization, which theme moderation depends on, is enabled by default and processes threads from all users. Until someone configures it, users have no way to report Engage conversations and no theme or keyword is watching the network.

## Cost and licensing

Theme moderation requires at least 50% of users in the organisation to have the Viva Suite licence or the Viva Employee Communications and Communities licence. Keyword monitoring, detected conversations and the advanced moderation destination are included in the Microsoft 365 enterprise plan. Microsoft states that admins do not need a Viva Engage licence to configure Viva Engage, core or premium.

Routing reported conversations to Microsoft Purview Communication Compliance depends on a licence that includes Communication Compliance; without one, reports go to an email address.

## Risks and limits

- **Blocking themes exempt the most visible posters.** Blocks do not apply to content from network admins, corporate communicators and designated leaders, so a blocking theme does not stop their posts.
- **Muting is not removal.** Muted conversations leave the Home feed, storylines feed and email digests but remain discoverable through notifications, search and other feeds. Treat a mute as reduced reach, and delete content that must go.
- **Mute user does not stop posting.** It does not prevent the user creating content or hide their content in communities or storylines.
- **No retroactive detection.** A new theme only matches ongoing conversations, so content posted before the theme existed is not found.
- **Detections age out.** After 30 days conversations are no longer visible in the advanced moderation pages; investigate through network export, eDiscovery or search after that.
- **One mailbox per channel.** Keyword alerts go to one email address or alias, and user reports to one Microsoft Entra-backed address; use a group alias so alerts and reports do not depend on one person's mailbox.
- **Reporting has gaps.** Users cannot report private messages, and conversations in external networks cannot be reported.
- **Switching off AI Summarization deletes history.** Disabling it for the tenant stops all processing of Engage threads and retroactively deletes all history data in the tenant.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a corporate communicator has the advanced moderation permission</strong><br><small>User</small><br><small class="controls__note">Off by default. Granted to a user who already holds the Corporate Communicator role.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; Configuration › Admin Roles <a href="https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Corporate Communicator role in Viva Engage</strong><br><small>User</small><br><small class="controls__note">Graph permission EngagementRole.ReadWrite.All. Assigns the role, not the advanced moderation permission.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Admin roles › Corporate communicator › Add user <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/employeeExperience/roles/{engagementRoleId}/members</code> <a href="https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a moderation theme blocks matching new posts, comments and replies</strong><br><small>Tenant</small><br><small class="controls__note">Can apply across the network or to storylines or specific communities. Does not apply to network admins, corporate communicators or designated leaders.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Communications dashboard › Advanced moderation › Add theme › Block new content <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a moderation theme auto-mutes matching conversations and who is emailed</strong><br><small>Tenant</small><br><small class="controls__note">The Email notification toggle and recipients are set on the same theme. Up to 30 themes at a time.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Communications dashboard › Advanced moderation › Add theme › Auto-mute <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which keywords are monitored and which address receives match alerts</strong><br><small>Tenant</small><br><small class="controls__note">One email address or alias receives all keyword monitoring notifications.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Communications dashboard › Advanced moderation › Keywords › Add keyword <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can report conversations and comments, and where reports go</strong><br><small>Tenant</small><br><small class="controls__note">Disabled by default. Without a Communication Compliance licence, reports go to one Microsoft Entra-backed email address.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; Configuration › Tenant settings › Conversation settings › Edit › Report conversations <a href="https://learn.microsoft.com/viva/engage/report-conversation-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether AI Summarization, which theme moderation is built on, processes Engage threads</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Disabling it for the tenant retroactively deletes all summarization history. Managed by the Engage admin.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; configuration › Manage analytics › Analytics settings › Feature access management <a href="https://learn.microsoft.com/viva/engage/analytics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;ModuleId&gt; -FeatureId &lt;FeatureId&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can remove posts and delete conversations in a community</strong><br><small>Group</small><br><small class="controls__note">Anyone who creates a community becomes its community admin automatically.</small></td><td data-label="Admin UI"><strong>Viva Engage community</strong><br>Settings › Manage Members and Admins › Make Admin <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Corporate communicators are assigned by Engage admins, network admins, verified admins and other corporate communicators, so a communicator can add further communicators; the advanced moderation permission is a separate grant. Microsoft's pages differ on who grants it: one names network admins and verified admins, another adds Engage admins. The Graph call needs the EngagementRole.ReadWrite.All permission and assigns the role only; Microsoft Learn documents no Graph or PowerShell operation for themes, keywords, the advanced moderation permission or reporting at the time of writing (December 2026). AI Summarization access policies are explained on the [Viva Feature Access Management page](/concepts/viva-feature-access-management/); user and group policies take priority over the tenant policy, and changes generally take effect within 24 hours. Matches and moderator actions appear in the **Detected conversations** table, where muted and dismissed conversations show with timestamps and actor information.

## What to check

- List who holds the Corporate Communicator role and which of them have the advanced moderation permission.
- Review each theme's Auto-mute and Block new content settings, and whether blocking applies network-wide or to chosen communities.
- Confirm the keyword notification address is a monitored group alias.
- Decide whether to turn on Report conversations, and set its email to a monitored alias or route it through Communication Compliance.
- Check the AI Summarization state before relying on theme moderation, and before disabling it, because disabling deletes history.
- Confirm at least 50% of users hold Viva Suite or Viva Employee Communications and Communities before planning on themes.

## Open questions

- What happens to theme moderation when AI Summarization is disabled for the tenant or for some users?
- How is the 50% licence threshold for theme moderation measured, and what happens when a tenant falls below it?
- Are theme, keyword and permission changes, and moderator mutes and deletes, recorded in the Microsoft Purview audit log?
- Will Microsoft publish a Graph or PowerShell surface for themes, keywords and the advanced moderation permission?

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What it is: Who moderates / behaviour: Mute user takes a person's thread starters out of the Home feed and digests, without a follower exception. | Found: Followers of the muted user’s account continue to get notifications of the muted user’s posts and see their thread starters in the Home feed, storylines feed, and email digests. | Fix: Add to the Mute user sentence: 'Followers still receive notifications and see the muted user's thread starters in the Home feed, storylines feed and email digests.' The exception is documented at https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network. | Source: https://learn.microsoft.com/viva/engage/work-with-external-users/mute-user-in-network
- [contradicted, blocker] controls[7].api / absence: Microsoft has not documented automation for appointing a community admin. | Found: Add a community admin | POST /groups/{groupId}/owners/$ref | When a user is added as a group owner, they automatically become an admin of the associated community. | Fix: Replace controls[7].api null with kind 'graph', call 'POST /v1.0/groups/{groupId}/owners/$ref', docs 'https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0'. Add to its note: 'For a Microsoft 365-connected community, use its associated group ID. The request body sets @odata.id to the user to add as owner.' Add https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0 to sources; that page explicitly maps group ownership to community administration. | Source: https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0
- [contradicted, blocker] Open questions: audit log / absence: Whether moderator mutes and deletes are recorded in the Microsoft Purview audit log is an open documentation question. | Found: Thread Muted | AdminThreadMuted | A thread was muted by admin or watch alert (system user). Thread Unmuted | AdminThreadUnmuted | Admin unmuted a thread. Deleted message | MessageDeleted | User deletes a message. | Fix: Replace the audit question with 'Are theme, keyword and advanced moderation permission changes recorded in the Microsoft Purview audit log?' In Governance controls add: 'Microsoft documents AdminThreadMuted for administrator or system theme mutes, AdminThreadUnmuted for administrator unmutes, and MessageDeleted for message deletion.' Cite and add https://learn.microsoft.com/purview/audit-log-activities#viva-engage-activities to sources. Do not describe the documented message-deletion event as a separate advanced-moderation-specific event. | Source: https://learn.microsoft.com/purview/audit-log-activities#viva-engage-activities
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: The parts; Cost and licensing / licensing: Reporting routes through Communication Compliance with a licence that includes it, or to an email address without that licence. | Found: Licenses that do include communication compliance. When you enable communication compliance, reported conversations automatically route through communication compliance for investigation and remediation. | Fix: Qualify the Communication Compliance routing statement: 'The Purview documentation describes user-reported Viva Engage conversations as preview.' Cite https://learn.microsoft.com/purview/communication-compliance-policies#user-reported-messages-policy, which says 'user-reported messages in Microsoft Teams and Viva Engage (preview)'. The Engage reporting overview itself does not flag this qualification. | Source: https://learn.microsoft.com/viva/engage/report-conversation-overview
- [supported, minor] What it is: The other sense / behaviour: Purview Communication Compliance detects harmful text using classifiers that evaluate severity for compliance investigation. | Found: If the evaluated severity is 4 or higher, the solution displays the message as an alert and adds a Severity column to the Alerts dashboard to make it easier to prioritize alerts. Investigators can sort and filter on the Severity column. | Fix: Add https://learn.microsoft.com/purview/communication-compliance-policies to sources for the Communication Compliance classifier and severity statement; the linked wiki briefing is not evidence. | Source: https://learn.microsoft.com/purview/communication-compliance-policies
- [supported, minor] controls[1].api / command: POST /v1.0/employeeExperience/roles/{engagementRoleId}/members assigns a Viva Engage role to a user. | Found: Create a new engagementRoleMember object that assigns a Viva Engage role to a user. POST https://graph.microsoft.com/v1.0/employeeExperience/roles/a40473a5-0fb4-a250-e029-f6fe33d07733/members | Fix: Keep the call unchanged. Add to controls[1].note: 'The request body identifies the assignee using userId; the reference example binds the user relationship with user@odata.bind.' These are documented at https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0
- [supported, minor] controls[7].ui / admin-path: A community admin can be appointed through community Settings > Manage Members and Admins > Make Admin. | Found: On the community page, select Settings icon > Manage Members and Admins. Choose a user and select either Make Admin or Revoke Admin. | Fix: Include the user-selection step: 'Settings > Manage Members and Admins > user > Make Admin'. This is a scope-selection omission, not an incorrect route. | Source: https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions
-->
