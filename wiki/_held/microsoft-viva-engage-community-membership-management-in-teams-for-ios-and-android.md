---
title: "Viva Engage: community admins add and remove members in Teams for iOS and Android"
slug: "microsoft-viva-engage-community-membership-management-in-teams-for-ios-and-android"
roadmapId: 532722
topic: "modern-work"
products: ["Microsoft Teams","Microsoft Viva"]
summary: "Viva Engage community admins can add and remove community members from the Teams app on iOS and Android. It uses an existing role and is part of communities in Teams, which is on by default. Admins need only tell community admins."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft 365, Teams and access to Viva Engage, according to the Teams page on Engage experiences. The Viva Engage Core service plan enables communities and comes with Microsoft 365. Microsoft names no premium Viva Engage licence for managing membership."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","teams","mobile","ios","android","microsoft-365-groups","microsoft-graph","powershell"]
sources:
  - title: "Manage Viva Engage experiences in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Add or remove members from Microsoft 365 groups using the admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/create-groups/add-or-remove-members-from-groups"
    kind: "learn"
  - title: "Viva Engage and Microsoft 365 Groups"
    url: "https://learn.microsoft.com/viva/engage/engage-microsoft-365-groups"
    kind: "learn"
  - title: "Work with Microsoft Entra B2B guests in Viva Engage communities"
    url: "https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/azure-ad-b2b-guests-viva-engage"
    kind: "learn"
  - title: "Limits in Viva Engage for Microsoft 365"
    url: "https://learn.microsoft.com/office365/servicedescriptions/limits-viva-engage"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 532722"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=532722"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-campaigns-hub-in-engage-and-engage-in-teams-mobile","microsoft-viva-engage-community-feed-improvements","guest-access","content-moderation"]
controls:
  - governs: "Whether Viva Engage communities, including membership management, appear in Teams"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Settings & policies > Global (Org-wide default) settings > Messaging > Messaging settings > Viva Engage > communities in Teams"
      docs: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -Communities Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "On by default. The cmdlet reference says the feature is not fully released, so -Communities has no effect yet. Turns off all of communities in Teams."
  - governs: "Who is a member of a community, through its connected Microsoft 365 group"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Active groups > group > Membership > Members > Add members"
      docs: "https://learn.microsoft.com/microsoft-365/admin/create-groups/add-or-remove-members-from-groups"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{groupId}/members/$ref"
      docs: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    note: "Exchange, Groups or user administrator in the admin center. Remove with DELETE /v1.0/groups/{groupId}/members/{userId}/$ref. The Graph API needs native mode."
  - governs: "Who is a community admin, through ownership of the connected group"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Active groups > group > Membership > Owners > Add owners"
      docs: "https://learn.microsoft.com/microsoft-365/admin/create-groups/add-or-remove-members-from-groups"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{groupId}/owners/$ref"
      docs: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    note: "Graph says a user added as group owner becomes an admin of the community. Community admins are who can add and remove members."
  - governs: "Separate switch for community membership management in Teams"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026). The communities in Teams setting turns off the whole experience."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-07"
    note: "New briefing: community membership management in Teams for iOS and Android, with the communities in Teams setting and the group membership controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: removed the claim that community admins previously needed a desktop or browser, narrowed the autonomy statement, completed the Make Admin path and cited the Viva Engage limits page."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 67 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 62 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-16"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 60
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "5e398b8b713ac28f78c6d4afe1ec53a3"
---

## What's changing

Viva Engage community admins can now add and remove members of their communities from Microsoft Teams on iOS and Android. The roadmap item gives no more detail than that.

On Microsoft Learn, the Teams page on Viva Engage experiences lists "Manage community settings, membership, admin, and expert roles" as part of the communities experience in Teams, for community admins only. The page does not mention iOS or Android. It says communities in Teams is enabled by default across the organisation. Learn's Graph overview says a community's membership follows its connected Microsoft 365 group.

The roadmap item lists the feature as Launched and General Availability, with a target of April CY2026, for the Worldwide (Standard Multi-Tenant) cloud. The two Learn pages disagree with that. At the time of writing (December 2026), the Teams page says the Engage communities experience in Teams is in public preview. The PowerShell reference for the communities setting says the feature has not been fully released yet.

## Why it matters

Community admins can manage membership from Teams on iOS and Android. That helps frontline and mobile-first organisations whose community admins work mainly from phones. The permission belongs to the existing community admin role. Learn already lists it among that role's rights.

The communities experience in Teams is on by default, so community admins who use Teams on iOS or Android will see these options without any admin action. For most tenants the only work is to tell community admins and to know where to check membership centrally. Expect a few support questions where the Learn pages and the roadmap item describe the release differently.

## Risk assessment

**Data exposure**
- Adding someone to a community gives them that community's membership, whether it is done from a phone or from the web. A mistaken tap on a small screen adds or removes a person from the Microsoft 365 group behind the community. Check membership centrally from the Microsoft 365 admin center or Microsoft Graph (rows 2 and 3).
- After someone is removed from a private group, the Microsoft 365 admin center page says it takes 5 minutes for the person to be blocked from the group.

**Security & identity**
- No new role. Learn's Viva Engage roles page lists adding and removing members as a community admin permission. Engage admins assign community admins, and anyone who creates a community becomes its admin automatically.

**Autonomy & actions**
- This change adds a manual membership-management surface for community admins.

**Change & support**
- The Learn pages and the roadmap item disagree about whether communities in Teams is generally available. That can confuse helpdesk staff who check the documentation.
- Learn says communities can be created only in the Viva Engage app or on the web, not in Teams.

## Cost and licensing

**Licence.** The Teams page on Viva Engage experiences lists what Teams users need for Engage features: a Microsoft 365 licence, a Microsoft Teams licence, and access to Viva Engage, with or without Viva Engage licence enforcement. The Viva Engage setup page says the Viva Engage Core plan enables core experiences, such as communities, and comes with Microsoft 365. It also says that where Viva Engage licensing is not enforced, users can still access the Core experience. On the Teams page, analytics is the item marked as requiring a premium Viva Engage licence. Membership management carries no such note.

**Meter.** Microsoft documents no meter or charge specific to this feature.

**Indirect cost.** Expect a short message to community admins and, possibly, a few helpdesk questions.

## Scope

- **Who:** community admins, for their own communities. Engage admins can assign community admins, and each community can have up to 100 of them.
- **Platforms:** Teams on iOS and Android, according to the roadmap item.
- **Cloud:** Worldwide (Standard Multi-Tenant), according to the roadmap item. The Teams page says Engage experiences in Teams are not available to EDU tenants or to GCC and GCC-H tenants.
- **Exclusions:** the Teams page says Engage experiences in Teams can't be used by organisations that use segmentation in their network. In multi-tenant organisations, members of spoke tenants can't see multi-tenant organisation communities.
- **Prerequisites:** the Teams page asks admins to make sure the tenant does not block Viva Engage's IP addresses and URLs. Sign-ins must also be enabled for the Viva Engage enterprise application in Microsoft Entra ID.

## Governance guidance

### Before rollout
- Confirm that the **communities in Teams** setting in the Teams admin center matches your plans. It is on by default (row 1).
- Review who holds the community admin role in sensitive private communities. In the Microsoft 365 admin center, check the owners of each connected group (row 3).
- Tell community admins that they can now add and remove members from Teams on iOS and Android, and that the change also applies in Viva Engage.

### At rollout
- Test with one community admin on iOS and one on Android. Check that each can add and remove a member. Then check that the change appears under the group's members in the Microsoft 365 admin center (row 2).

### After rollout
- Review the membership of sensitive private communities regularly through the Microsoft 365 admin center or Microsoft Graph (row 2).
- Check the **-Communities** parameter of Set-CsTeamsMessagingConfiguration again once the feature is fully released. The reference says it has no effect until then (row 1).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Viva Engage communities, including membership management, appear in Teams</strong><br><small>Tenant</small><br><small class="controls__note">On by default. The cmdlet reference says the feature is not fully released, so -Communities has no effect yet. Turns off all of communities in Teams.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Settings &amp; policies › Global (Org-wide default) settings › Messaging › Messaging settings › Viva Engage › communities in Teams <a href="https://learn.microsoft.com/microsoftteams/teams-viva-experiences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -Communities Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who is a member of a community, through its connected Microsoft 365 group</strong><br><small>Group</small><br><small class="controls__note">Exchange, Groups or user administrator in the admin center. Remove with DELETE /v1.0/groups/{groupId}/members/{userId}/$ref. The Graph API needs native mode.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Active groups › group › Membership › Members › Add members <a href="https://learn.microsoft.com/microsoft-365/admin/create-groups/add-or-remove-members-from-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{groupId}/members/$ref</code> <a href="https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who is a community admin, through ownership of the connected group</strong><br><small>Group</small><br><small class="controls__note">Graph says a user added as group owner becomes an admin of the community. Community admins are who can add and remove members.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Active groups › group › Membership › Owners › Add owners <a href="https://learn.microsoft.com/microsoft-365/admin/create-groups/add-or-remove-members-from-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{groupId}/owners/$ref</code> <a href="https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for community membership management in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026). The communities in Teams setting turns off the whole experience.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

At the time of writing (December 2026), the only Teams-side control documented on Microsoft Learn is the **communities in Teams** setting. It turns off the whole communities experience in Teams, not membership management alone. The Teams page offers this setting under the global settings and under custom policies for users and groups. The PowerShell reference describes it as tenant-wide.

Community membership and community admins follow the connected Microsoft 365 group. The Graph overview says that adding a user as a group owner makes them an admin of the community. It also says the Viva Engage API in Graph is supported only for networks in native mode. In the Microsoft 365 admin center, only an Exchange administrator, Groups administrator or user administrator can change group membership. Community admins can also assign other community admins from the community page in Viva Engage (community page > Settings > Manage Members and Admins > user > Make Admin).

## Open questions

- Can community admins invite Microsoft Entra B2B guests from Teams on iOS and Android? The Viva Engage guest page says guests must accept invitations on the desktop app or in a web browser. Watch the Teams page on Viva Engage experiences.
- When will the Teams page drop its public preview note for Engage communities in Teams, which the roadmap item lists as generally available?
- When will the **-Communities** parameter of Set-CsTeamsMessagingConfiguration take effect? Its reference says the setting currently has no effect.
- Will Microsoft offer a setting that turns off membership management in Teams without turning off communities in Teams? Watch Message center and the Teams page.

<!-- rationale
risk: Low. Community admins could already add and remove members in Viva Engage. This change only lets them do it from Teams on a phone, and the same role and group membership controls apply.
cost: None. Microsoft Learn lists a Microsoft 365 licence, a Teams licence and access to Viva Engage as what Teams users need for Engage features. The Viva Engage Core plan, which covers communities, comes with Microsoft 365.
impact: Low. Only community admins see the new options. Members notice only when an admin adds or removes them.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing; Risk assessment: Change & support; Open questions / availability: At the time of writing in December 2026, the Teams article says the Engage communities experience in Teams is in public preview. | Found: Searched: "teams-viva-experiences" "public preview"; read the current Teams article and its linked Getting started with Viva Engage Communities in Microsoft Teams page. Neither states that communities in Teams is in public preview. | Fix: Remove the sentence saying the Teams page calls communities a public preview and the open question about dropping that note. Replace 'The two Learn pages disagree with that' with 'The PowerShell reference still says its communities setting has no effect because the feature has not been fully released.' In the release-disagreement sentences in Why it matters and Change & support, name the PowerShell reference rather than the Learn pages collectively.
- [unsupported, blocker] Governance controls prose / applicability: The Teams article offers the communities setting under custom policies for users and groups as well as global settings. | Found: Searched: "Viva Engage" "communities" "custom policies"; "Communities" "CsTeamsMessagingPolicy". Read teams-viva-experiences and Set-CsTeamsMessagingConfiguration: global UI settings and whole-tenant automation, with no custom-policy route found. | Fix: Replace 'The Teams page offers this setting under the global settings and under custom policies for users and groups' with 'The Teams page documents this setting under Global (Org-wide default) settings.' Keep the following sentence that the PowerShell reference describes it as tenant-wide. Source: https://learn.microsoft.com/microsoftteams/teams-viva-experiences.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; Governance controls table / command: POST /v1.0/groups/{groupId}/members/$ref adds a member to the connected Microsoft 365 group and its community. | Found: POST https://graph.microsoft.com/v1.0/groups/{group-id}/members/$ref; When using the POST /groups/{group-id}/members/$ref syntax, supply a JSON object that contains an @odata.id property with a reference by ID to a supported group member object type. | Fix: Keep the call and its existing overview docs link. Add 'The request body sets @odata.id to the user reference.' to controls[1].note and the rendered note, and add https://learn.microsoft.com/graph/api/group-post-members?view=graph-rest-1.0 to sources. | Source: https://learn.microsoft.com/graph/api/group-post-members?view=graph-rest-1.0
- [supported, minor] controls[2].api; Governance controls table / command: POST /v1.0/groups/{groupId}/owners/$ref adds a user as an owner of the connected group and an admin of its community. | Found: POST https://graph.microsoft.com/v1.0/groups/{id}/owners/$ref; In the request body, supply a JSON representation with the @odata.id of a user or servicePrincipal object to be added | Fix: Keep the call and its existing overview docs link. Add 'The request body sets @odata.id to the user reference.' to controls[2].note and the rendered note, and add https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0 to sources. | Source: https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0
-->
