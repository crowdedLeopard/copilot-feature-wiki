---
kind: "concept"
title: "Content moderation in Viva Engage: who can find, mute and block posts, and what it needs"
slug: "content-moderation"
summary: "Viva Engage advanced moderation finds conversations by AI theme or keyword and lets admins and permitted corporate communicators mute, close, delete or block them. Administrators decide who holds that power, which themes block content and where user reports go."
created: "2026-12-03"
updated: "2026-12-14"
version: 3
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
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Add owners"
    url: "https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities#viva-engage-activities"
    kind: "learn"
  - title: "Create and manage Communication Compliance policies"
    url: "https://learn.microsoft.com/purview/communication-compliance-policies"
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
    note: "Graph permission EngagementRole.ReadWrite.All. Assigns the role, not the advanced moderation permission. The request body sets user@odata.bind to the Microsoft Graph URL of the user being assigned the role."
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
      path: "Settings > Manage Members and Admins > user > Make Admin"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{groupId}/owners/$ref"
      docs: "https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0"
    note: "Anyone who creates a community becomes its community admin automatically. For a Microsoft 365-connected community, use its associated group ID. The request body sets @odata.id to the user to add as owner."
confidence: "medium"
dependents: 14
changes:
  - date: "2026-12-03"
    note: "New page explaining Viva Engage content moderation: themes, keywords, reporting, roles, licensing and controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 81 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected: Mute user now notes that followers still see the muted user's posts; added the Graph group-owner call for community admins; named the documented audit events for mutes and deletions; noted that Purview routing of Engage reports is in preview."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Corrected: the Corporate Communicator role control now notes that the Graph request body sets user@odata.bind to the Graph URL of the user being assigned the role."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 86 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-14"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 86
  confirmed: 85
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "d4e31bae426b6d18ae10a38cbebb2c6c"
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

**Who moderates.** Verified admins, network admins and Engage admins can use advanced moderation. Corporate communicators can use it only once an admin grants them the separate advanced moderation permission. Outside the dashboard, network admins can delete conversations from the network, community admins can remove posts and delete conversations in their own communities, and Engage admins and network admins can use **Mute user** to take a person's thread starters out of the Home feed and digests. Followers still receive notifications and see the muted user's thread starters in the Home feed, storylines feed and email digests.

**The other sense.** Microsoft Purview Communication Compliance also detects harmful text, with classifiers that score it by severity; that is a compliance review process rather than Engage moderation. See [the Communication Compliance classifiers briefing](/features/microsoft-purview-compliance-portal-communication-compliance-advanced-trainable-classifier/).

## Why it matters

Advanced moderation lets a small group change what the whole network sees without telling the author: muting a conversation does not notify users, and a blocking theme stops posts before they publish. That makes the advanced moderation permission and the Corporate Communicator role the real decisions, because they set who can silence or delete content across the organisation.

Left at Microsoft's defaults, theme moderation is disabled, the advanced moderation permission is off for corporate communicators and user reporting is off. AI Summarization, which theme moderation depends on, is enabled by default and processes threads from all users. Until someone configures it, users have no way to report Engage conversations and no theme or keyword is watching the network.

## Cost and licensing

Theme moderation requires at least 50% of users in the organisation to have the Viva Suite licence or the Viva Employee Communications and Communities licence. Keyword monitoring, detected conversations and the advanced moderation destination are included in the Microsoft 365 enterprise plan. Microsoft states that admins do not need a Viva Engage licence to configure Viva Engage, core or premium.

Routing reported conversations to Microsoft Purview Communication Compliance depends on a licence that includes Communication Compliance; without one, reports go to an email address. The [Purview documentation](https://learn.microsoft.com/purview/communication-compliance-policies#user-reported-messages-policy) describes user-reported Viva Engage conversations as preview.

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
<tr><td data-label="Control"><strong>Who holds the Corporate Communicator role in Viva Engage</strong><br><small>User</small><br><small class="controls__note">Graph permission EngagementRole.ReadWrite.All. Assigns the role, not the advanced moderation permission. The request body sets user@odata.bind to the Microsoft Graph URL of the user being assigned the role.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Admin roles › Corporate communicator › Add user <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/employeeExperience/roles/{engagementRoleId}/members</code> <a href="https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a moderation theme blocks matching new posts, comments and replies</strong><br><small>Tenant</small><br><small class="controls__note">Can apply across the network or to storylines or specific communities. Does not apply to network admins, corporate communicators or designated leaders.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Communications dashboard › Advanced moderation › Add theme › Block new content <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a moderation theme auto-mutes matching conversations and who is emailed</strong><br><small>Tenant</small><br><small class="controls__note">The Email notification toggle and recipients are set on the same theme. Up to 30 themes at a time.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Communications dashboard › Advanced moderation › Add theme › Auto-mute <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which keywords are monitored and which address receives match alerts</strong><br><small>Tenant</small><br><small class="controls__note">One email address or alias receives all keyword monitoring notifications.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Communications dashboard › Advanced moderation › Keywords › Add keyword <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can report conversations and comments, and where reports go</strong><br><small>Tenant</small><br><small class="controls__note">Disabled by default. Without a Communication Compliance licence, reports go to one Microsoft Entra-backed email address.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; Configuration › Tenant settings › Conversation settings › Edit › Report conversations <a href="https://learn.microsoft.com/viva/engage/report-conversation-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether AI Summarization, which theme moderation is built on, processes Engage threads</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Disabling it for the tenant retroactively deletes all summarization history. Managed by the Engage admin.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; configuration › Manage analytics › Analytics settings › Feature access management <a href="https://learn.microsoft.com/viva/engage/analytics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId &lt;ModuleId&gt; -FeatureId &lt;FeatureId&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can remove posts and delete conversations in a community</strong><br><small>Group</small><br><small class="controls__note">Anyone who creates a community becomes its community admin automatically. For a Microsoft 365-connected community, use its associated group ID. The request body sets @odata.id to the user to add as owner.</small></td><td data-label="Admin UI"><strong>Viva Engage community</strong><br>Settings › Manage Members and Admins › user › Make Admin <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{groupId}/owners/$ref</code> <a href="https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Corporate communicators are assigned by Engage admins, network admins, verified admins and other corporate communicators, so a communicator can add further communicators; the advanced moderation permission is a separate grant. Microsoft's pages differ on who grants it: one names network admins and verified admins, another adds Engage admins. The Graph call needs the EngagementRole.ReadWrite.All permission and assigns the role only; Microsoft Learn documents no Graph or PowerShell operation for themes, keywords, the advanced moderation permission or reporting at the time of writing (December 2026). AI Summarization access policies are explained on the [Viva Feature Access Management page](/concepts/viva-feature-access-management/); user and group policies take priority over the tenant policy, and changes generally take effect within 24 hours. Matches and moderator actions appear in the **Detected conversations** table, where muted and dismissed conversations show with timestamps and actor information. In the [Microsoft Purview audit log](https://learn.microsoft.com/purview/audit-log-activities#viva-engage-activities), Microsoft documents AdminThreadMuted for administrator or system theme mutes, AdminThreadUnmuted for administrator unmutes, and MessageDeleted for message deletion.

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
- Are theme, keyword and advanced moderation permission changes recorded in the Microsoft Purview audit log?
- Will Microsoft publish a Graph or PowerShell surface for themes, keywords and the advanced moderation permission?

<!-- verifier-findings (2026-12-14, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: final sentence / default: Until someone configures keyword monitoring, no keyword is watching the network. | Found: Searched: Viva Engage keyword monitoring default keywords list empty configured no keywords default; opened Advanced moderation in Viva Engage and Advanced moderation: keyword monitoring for Viva Engage admins. Setup is documented, but no default keyword list or inactive default is stated. | Fix: Remove 'or keyword' from the final sentence of Why it matters. The resulting sentence is: 'Until someone configures it, users have no way to report Engage conversations and no theme is watching the network.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[5].ui / admin-path: Reporting is enabled in Viva Engage admin center through Setup & Configuration > Tenant settings > Conversation settings > Edit > Report conversations. | Found: In the **Setup & Configuration** tab, select **Tenant settings**. 3. In the Tenant settings page, under **Conversation settings**, select **Edit**. 4. In the Conversation settings page, enable the **Report conversations** toggle. | Fix: Keep the cited path. Add to the row note: 'Microsoft's Purview instructions instead give Viva Engage admin center > Settings > Report Conversations (https://learn.microsoft.com/purview/communication-compliance-policies#user-reported-messages-policy).' Both pages are already cited. | Source: https://learn.microsoft.com/viva/engage/report-conversation-overview
-->
