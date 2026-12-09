---
title: "Viva Engage: keep the list of leaders in step with a group's membership"
slug: "microsoft-viva-viva-engage-leaders-updated-via-group-sync"
roadmapId: 420946
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to let Viva Engage admins name a group whose members are treated as leaders, gaining or losing leader privileges as membership changes. Manual leader management stays. Nothing to do yet beyond choosing the group."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's leadership page says admins who identify leaders need a licence to the Viva Engage Communities and Communication service plan, and leaders without that plan get only their storyline and stories. No licence specific to group sync is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","leadership-identification","microsoft-365-groups","auditing"]
sources:
  - title: "The role of leaders"
    url: "https://learn.microsoft.com/viva/engage/leadership-identification"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-beta"
    kind: "learn"
  - title: "List roles"
    url: "https://learn.microsoft.com/graph/api/employeeexperience-list-roles?view=graph-rest-beta"
    kind: "learn"
  - title: "Create engagementRoleMember"
    url: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 420946"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=420946"
    kind: "roadmap"
videos: []
related: ["viva-engage-my-team-audiences-and-flexible-targeting-for-leader-communications","microsoft-viva-advanced-moderation-access-control-for-corporate-communicators"]
controls:
  - governs: "Which users are leaders in Viva Engage (manual or one-off group import, today's method)"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Feature management > Leadership identification and audiences > Manage leaders > Add leaders"
      docs: "https://learn.microsoft.com/viva/engage/leadership-identification"
    api: null
    note: "A group imported here is a one-off copy: later membership changes don't update the leader list."
  - governs: "Setting that keeps leaders in sync with a group's membership"
    scope: "tenant"
    ui: null
    api: null
    note: "Planned on the roadmap (In development); not yet documented on Microsoft Learn."
  - governs: "Who holds the Corporate Communicator role, which can identify leaders"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Admin roles > Corporate communicator > Add user"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api:
      kind: "graph"
      call: "POST /v1.0/employeeExperience/roles/{engagementRoleId}/members"
      docs: "https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0"
    note: "Engage admins, network admins, verified admins and other corporate communicators can assign it."
  - governs: "Whether a leader can reach the entire organisation"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Feature management > Leadership identification and audiences > Manage leaders > leader > Entire organization"
      docs: "https://learn.microsoft.com/viva/engage/leadership-identification"
    api: null
    note: "Leaders and delegate managers can't enable this toggle; Engage, verified and network admins and corporate communicators can."
  - governs: "Record of leaders and audiences added, edited or removed"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Feature management > Leadership identification and audiences > Manage leaders"
      docs: "https://learn.microsoft.com/viva/engage/leadership-identification"
    api: null
    note: "The activity log on the Manage leaders page covers the past 30 days."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-04-14T16:45:06"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned group sync for Viva Engage leaders, with today's leader controls and the gaps Microsoft has yet to document."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 54 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 51
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "137f6f2be31176ce432760d33d113cc1"
---

## What's changing

Microsoft plans to let Viva Engage admins define a group whose members are designated as leaders, so that adding someone to the group makes them a leader and removing them takes the leader privileges away. The roadmap item states that the manual method of adding and removing leaders will continue to be available.

Today, leaders are identified in the Viva Engage admin center, individually or by importing a group. Microsoft's [leadership page](https://learn.microsoft.com/viva/engage/leadership-identification) says that "subsequent changes to group memberships don't automatically update who is identified as a leader"; an admin has to re-add the group or add and remove leaders by hand. Leader *audiences* already work differently: when a group is added as an audience, membership changes update the audience within 24 hours. This feature would bring leader identification closer to that model. Microsoft Learn does not yet describe the new setting, so what follows about its behaviour is the roadmap's description.

The roadmap item is **In development**, with a target of **May CY2025**, for General Availability on the web in Worldwide (Standard Multi-Tenant). That target has passed and the record was last modified in April 2025; at the time of writing (December 2026) the Learn page still says group membership changes do not update the leader list. Microsoft has not stated whether group sync is on by default or must be switched on.

## Why it matters

Being a leader in Viva Engage is a privilege, not a label. Microsoft's page says identified leaders can define audiences, send storyline announcements, sponsor campaigns and see audience analytics, and a storyline announcement can notify audience members through Outlook, Teams or Viva Engage. Once leader status follows a group, the people who can change that group's membership decide who holds those privileges, rather than an Engage admin adding each leader.

The practical gain is fewer stale leader lists after reorganisations, which today need a manual re-import. Microsoft has not stated what happens on arrival; no source says existing leaders or imported groups will change, so plan on today's behaviour continuing until an admin chooses a group.

## Risk assessment

**Data exposure**
- Leaders see audience analytics for their audiences; a person added to the synced group gains that view without an Engage admin acting. Microsoft has not said whether a synced leader inherits any audience automatically.

**Security & identity**
- Group owners, and anyone delegated to manage the group in Microsoft Entra ID, effectively gain the power to create Viva Engage leaders. Use a group with a short, known owner list.
- Reaching the entire organisation stays an admin decision: the page says leaders and delegate managers can't enable the **Entire organization** toggle, and only Engage admins, verified admins, network admins and corporate communicators can.

**Autonomy & actions**
- Removing someone from the group removes their leader privileges, according to the roadmap item. Microsoft has not said what happens to a removed leader's audiences, delegates or scheduled announcements.

**Change & support**
- Two ways of keeping the list (manual and group) will coexist. Expect questions when a leader added by hand is not in the group, or the reverse, until Microsoft documents which wins.

## Cost and licensing

**Licence.** Microsoft's [leadership page](https://learn.microsoft.com/viva/engage/leadership-identification) says verified admins, network admins, Engage admins and corporate communications managers with a licence to the Viva Engage Communities and Communication service plan can identify leaders. Any user licensed for Viva Engage, Viva Engage Core or that service plan can be identified as a leader, but leaders without the Communities and Communications plan only get their storyline and stories.

**Meter.** Microsoft documents no meter for leader identification at the time of writing (December 2026).

**Indirect costs.** Admin time to choose and govern the group, and to reconcile it with leaders added by hand.

**Not yet published.** A licence or plan requirement specific to group sync.

## Scope

- **Who configures it:** the roadmap item does not say. Today Engage admins, corporate communicators, verified admins and network admins can identify leaders.
- **Who is affected:** users in the synced group (who become leaders) and the audiences of those leaders.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Platforms:** Web.
- **Release phase:** General Availability; status In development; target May CY2025.
- **Group types:** not yet documented for leader sync. For audiences, the page lists security, distribution and Microsoft 365 groups.

## Governance guidance

### Before rollout
- Record the current leader list from the **Manage leaders** page, so later group-driven changes can be compared against it.
- Choose the group you would sync and list who can change its membership in Microsoft Entra ID; prefer one managed by the communications or HR team.
- Decide who holds the Corporate Communicator role in Viva Engage, since that role can identify leaders and grant entire-organisation reach.

### At rollout
- Confirm in the Viva Engage admin center whether group sync arrives switched off, and read the Learn page for which group types it accepts.
- Check that leaders added by hand and leaders from the group appear as you expect on the **Manage leaders** page.

### After rollout
- Review the activity log on the **Manage leaders** page, which covers the past 30 days, for leaders added or removed through the group.
- Check monthly which leaders have the **Entire organization** toggle on, as new leaders from the group may need it set or withheld.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users are leaders in Viva Engage (manual or one-off group import, today's method)</strong><br><small>Tenant</small><br><small class="controls__note">A group imported here is a one-off copy: later membership changes don't update the leader list.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Feature management › Leadership identification and audiences › Manage leaders › Add leaders <a href="https://learn.microsoft.com/viva/engage/leadership-identification" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Setting that keeps leaders in sync with a group's membership</strong><br><small>Tenant</small><br><small class="controls__note">Planned on the roadmap (In development); not yet documented on Microsoft Learn.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Corporate Communicator role, which can identify leaders</strong><br><small>User</small><br><small class="controls__note">Engage admins, network admins, verified admins and other corporate communicators can assign it.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Admin roles › Corporate communicator › Add user <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/employeeExperience/roles/{engagementRoleId}/members</code> <a href="https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a leader can reach the entire organisation</strong><br><small>User</small><br><small class="controls__note">Leaders and delegate managers can't enable this toggle; Engage, verified and network admins and corporate communicators can.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Feature management › Leadership identification and audiences › Manage leaders › leader › Entire organization <a href="https://learn.microsoft.com/viva/engage/leadership-identification" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Record of leaders and audiences added, edited or removed</strong><br><small>Tenant</small><br><small class="controls__note">The activity log on the Manage leaders page covers the past 30 days.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Feature management › Leadership identification and audiences › Manage leaders <a href="https://learn.microsoft.com/viva/engage/leadership-identification" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Leader identification is managed in the Viva Engage admin center, reached from the Engage app in Microsoft Teams through the ellipsis menu and **Admin**. The Microsoft Graph Viva Engage API documents role assignment for Network Admin, Verified Admin and Corporate Communicator, but no operation to identify leaders, at the time of writing (December 2026). The activity log keeps 30 days, so export it if you need a longer record. The setting that will name the synced group is not yet documented on any surface.

## Open questions

- Will group sync be off until an Engage admin chooses a group, or will groups already imported as leaders start syncing? Watch the Learn leadership page and Message center.
- Which group types (security, Microsoft 365, distribution, dynamic, nested) will the leader sync accept, and how often will it run?
- When someone leaves the synced group, what happens to their audiences, delegates and the **Entire organization** setting?
- If a leader is both added by hand and a member of the synced group, does removing them from the group remove their leader status?
- With the May CY2025 target passed and the item still In development, is the feature still planned?

<!-- rationale
risk: Low. The roadmap item describes an option an admin points at a group, with the manual method kept; the main exposure is that whoever manages that group's membership then decides who can send leader announcements.
cost: Low. Leader identification already sits with the Viva Engage Communities and Communications service plan; Microsoft has published no separate licence for group sync, so the known cost is admin time to pick and govern the group.
impact: Low. Engage admins and corporate communicators notice the change in how the leader list is kept; leaders and their audiences see no change unless the group adds or removes leaders.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / applicability: A person added to the synced leader group gains the audience analytics view without an Engage administrator acting. | Found: Audience analytics are visible for leaders with one or more primary assigned audiences (minimum audience size of 5), and for their delegates. | Fix: Remove 'a person added to the synced group gains that view without an Engage admin acting.' Replace the bullet's first sentence with: 'Audience analytics require a leader to have at least one primary assigned audience, with a minimum audience size of five.' Cite https://learn.microsoft.com/viva/engage/analytics. Keep the existing sentence saying audience inheritance is not stated. | Source: https://learn.microsoft.com/viva/engage/analytics
- [unsupported, blocker] Governance controls / applicability: The leader activity log can be exported to preserve a longer record. | Found: Searched: "Viva Engage" "leader" "activity log" "export". Read leadership-identification and eac-as-manage-data, plus User Data Export API and Network Data Export API excerpts; none establishes export of the leader-and-audience change log. | Fix: Replace 'The activity log keeps 30 days, so export it if you need a longer record.' with 'The activity log covers the past 30 days.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: The leadership page says administrators identifying leaders have the Viva Engage Communities and Communication service plan. | Found: Verified admins, Network admins, Engage admins, and corporate communications managers with a license to the Viva Engage Communities and Communication service plan can identify leaders. | Fix: After this statement add: 'Microsoft's administrator-roles page, however, says Viva Engage licences are not required for admins to configure core or premium features, and other Engage admin roles can administer premium features without a premium licence.' Cite https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions. | Source: https://learn.microsoft.com/viva/engage/leadership-identification
- [supported, minor] Risk assessment: Security & identity; Why it matters / behaviour: Group owners and delegated membership managers control membership, making their access relevant to the planned leader designation. | Found: The owner of the group can approve or deny membership requests and delegate control of group membership. | Fix: Add https://learn.microsoft.com/entra/identity/users/groups-self-service-management to sources for the group-owner and delegated-membership-management premise. | Source: https://learn.microsoft.com/entra/identity/users/groups-self-service-management#overview
- [supported, minor] controls[2].api / command: POST /v1.0/employeeExperience/roles/{engagementRoleId}/members assigns a Viva Engage role to a user. | Found: Create a new engagementRoleMember object that assigns a Viva Engage role to a user. ... POST https://graph.microsoft.com/v1.0/employeeExperience/roles/a40473a5-0fb4-a250-e029-f6fe33d07733/members | Fix: Keep the call unchanged. Add to controls[2].note: 'The request body identifies the assignee using userId, documented as the Microsoft Entra ID of the user who has the role assigned.' | Source: https://learn.microsoft.com/graph/api/engagementrole-post-members?view=graph-rest-1.0
- [supported, minor] controls[3].ui / admin-path: Entire organization is reached through Feature management > Leadership identification and audiences > Manage leaders > leader > Entire organization. | Found: On the Manage leaders list, find the leader’s row and select the pencil icon next in it to edit. ... The Manage audiences page appears, where you configure the leader’s audiences. | Fix: Use 'Feature management > Leadership identification and audiences > Manage leaders > leader > Manage audiences > Entire organization' in the Viva Engage admin center, and say to use the pencil icon on the leader's row. The omitted page label and unlabelled edit icon are minor omissions, not a wrong route. | Source: https://learn.microsoft.com/viva/engage/leadership-identification
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist asks the reader to review group membership-management access in Microsoft Entra ID, but no controls row covers that review. | Found: Choose the group you would sync and list who can change its membership in Microsoft Entra ID; ... Controls cover leader identification, sync, Corporate Communicator, Entire organization and the leader activity log. | Fix: The checklist instruction to list who can change group membership has no corresponding row. Remove 'and list who can change its membership in Microsoft Entra ID' from that bullet; do not add an unverified control row.
-->
