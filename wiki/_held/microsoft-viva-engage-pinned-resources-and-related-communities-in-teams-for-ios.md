---
title: "Viva Engage: pinned resources and related communities in Teams for iOS"
slug: "microsoft-viva-engage-pinned-resources-and-related-communities-in-teams-for-ios"
roadmapId: 559107
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Teams for iOS users can see a Viva Engage community's pinned resources and related communities. It is launched, uses existing community content and Microsoft 365 licensing, and needs only a word with community admins."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Teams users need a Microsoft 365 licence, a Microsoft Teams licence and access to Viva Engage (Manage Viva Engage experiences in Microsoft Teams). The Viva Engage Core service plan, which comes with Microsoft 365, enables communities (Viva Engage setup requirements)."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","teams","mobile","ios","microsoft-365-groups","powershell","microsoft-graph"]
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
  - title: "community resource type"
    url: "https://learn.microsoft.com/graph/api/resources/community?view=graph-rest-1.0"
    kind: "learn"
  - title: "Work with Microsoft Entra B2B guests in Viva Engage communities"
    url: "https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/azure-ad-b2b-guests-viva-engage"
    kind: "learn"
  - title: "All Company community configuration"
    url: "https://learn.microsoft.com/viva/engage/manage-viva-engage-groups/all-company-community"
    kind: "learn"
  - title: "Viva Engage file storage overview"
    url: "https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/file-storage"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 559107"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559107"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-engage-community-membership-management-in-teams-for-ios-and-android","microsoft-viva-experts-and-verified-answers-in-communities-in-engage-and-teams-for-ios-and","microsoft-viva-campaigns-hub-in-engage-and-engage-in-teams-mobile","microsoft-viva-engage-community-feed-improvements"]
controls:
  - governs: "Whether the Viva Engage communities experience appears in Teams"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Settings & policies > Global (Org-wide default) settings > Messaging > Viva Engage > communities in Teams"
      docs: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -Communities Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "Custom policies for users & groups hold the same toggle. The cmdlet reference says the Communities parameter has no effect yet."
  - governs: "Who administers a community and its settings"
    scope: "group"
    ui:
      surface: "Viva Engage (community page)"
      path: "community > Settings > Manage Members and Admins > user > Make Admin"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{groupId}/owners/$ref"
      docs: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    note: "An owner of the community's Microsoft 365 group becomes a community admin. Learn lists adding pinned files or links and related groups among community settings."
  - governs: "Separate switch for pinned resources and related communities in Teams for iOS"
    scope: "tenant"
    ui: null
    api: null
    note: "Only the communities in Teams setting, which covers the whole communities experience, is documented."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-19T23:15:15"
changes:
  - date: "2026-12-07"
    note: "New briefing: pinned resources and related communities in Teams for iOS, with the communities in Teams setting and community admin controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 48 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 44
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "db076e784e6ddfe3dfc10968d6dbafe9"
---

## What's changing

Microsoft's roadmap item states that users will be able to see a community's pinned resources and related communities in Teams for iOS. Both already exist on Viva Engage community pages: in Engage, pinned links and files sit on the community's right panel, and adding related groups is a community setting.

Microsoft Learn does not describe this item yet, so what follows about its behaviour is the roadmap's description. It adds no new content: it shows on the iPhone and iPad Teams app what has already been pinned or linked on the community. It is part of the Engage communities experience in Teams, which the Teams Learn page says is enabled by default across the organisation and has its own setting in the Teams admin center.

The roadmap record lists the item as Launched, General Availability, with a target of June CY2026, for Worldwide (Standard Multi-Tenant) and the iOS platform. The sources differ on status: at the time of writing (December 2026), the Teams Learn page still says the Engage communities experience in Teams is in public preview, and that several right rail features, such as community campaigns and events, aren't currently supported in Teams.

## Why it matters

This is a small change in reach rather than in data. A link or file pinned to a community for desktop readers now sits one tap away for mobile Teams users, so stale links, links to retired sites and related communities that no longer fit become more visible. Expect the questions to land with community admins rather than with IT.

If nobody acts, Teams for iOS users who open a community see its pinned resources and related communities, because the communities in Teams setting is on by default and the roadmap item describes no admin step. The tenant-level control Microsoft documents is the communities in Teams setting, which turns off the whole communities experience from Teams rather than these two parts of it.

## Risk assessment

**Data exposure**
- No new data: the item displays pinned links and files and related communities that already exist on the community page.
- Guests in a community can view its pinned files and links but cannot add them (Work with Microsoft Entra B2B guests in Viva Engage communities), so guests in a community see what is pinned there.

**Security & identity**
- No change documented. Engage content in Teams supports Engage security and compliance standards, according to the Teams Learn page, and Teams users still need a Microsoft 365 licence, a Teams licence and access to Viva Engage.

**Autonomy & actions**
- No change: the feature displays content and takes no action on its own.

**Change & support**
- Users who see pinned resources on the web will now see them in Teams for iOS too, so community admins become the people who keep them current.
- The Teams Learn page labels communities in Teams as public preview while the roadmap item says General Availability; helpdesk staff should not promise every Engage right-panel feature in Teams, since the page lists community campaigns and events as unsupported there.

## Cost and licensing

- **Licence.** The Teams Learn page (Manage Viva Engage experiences in Microsoft Teams) says Teams users need a Microsoft 365 licence, a Microsoft Teams licence, and access to Viva Engage with or without Viva Engage licence enforcement. The Viva Engage setup requirements page lists the Viva Engage Core service plan, which comes with Microsoft 365, as enabling core experiences such as communities.
- **Premium.** The setup page names Microsoft Viva Suite or Microsoft Viva Employee Communications and Communities for premium experiences such as analytics and campaigns; it lists no premium requirement for pinned resources or related communities.
- **Meter.** Microsoft documents no charge or meter for this item at the time of writing.
- **Indirect cost.** Community admins' time to review what is pinned and linked.

## Scope

- **Users:** Teams users on iOS who can open Engage communities in Teams, as the roadmap item describes.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Teams Learn page says Engage experiences in Teams aren't available for educational (EDU) tenants or for tenants that don't support the Engage app, such as special clouds, GCC and GCC-H.
- **Exclusions:** Engage experiences in Teams aren't usable for organisations that configure and use segmentation in their network. In multi-tenant organisations, members of spoke tenants can't see multi-tenant organisation communities in Teams.
- **Roles:** community admins manage their community's settings. For the All Company community, only network admins can add, delete and reposition pinned resources, and the Related communities setting is not available there.
- **Platforms:** the roadmap record lists iOS only.

## Governance guidance

### Before rollout
- Check whether communities in Teams is on for your users in the Teams admin center (Settings & policies > Global (Org-wide default) settings > Messaging > Viva Engage), and for any custom messaging policies for users and groups.
- Ask admins of large and official communities to review their pinned links and files and related communities, removing links to retired sites and communities.
- Ask a network admin to review the All Company community's pinned resources, since only network admins can change them.

### At rollout
- Tell community admins that their pinned resources and related communities now appear to Teams for iOS users.
- Brief the helpdesk that Microsoft Learn still lists communities in Teams as public preview and lists community campaigns and events as unsupported in Teams.

### After rollout
- Review who holds the community admin role in communities with wide membership (community page > Settings > Manage Members and Admins), since community settings include pinned files or links and related groups.
- Check communities that include guests for pinned items that should not be visible to guests.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Viva Engage communities experience appears in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Custom policies for users &amp; groups hold the same toggle. The cmdlet reference says the Communities parameter has no effect yet.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Settings &amp; policies › Global (Org-wide default) settings › Messaging › Viva Engage › communities in Teams <a href="https://learn.microsoft.com/microsoftteams/teams-viva-experiences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -Communities Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who administers a community and its settings</strong><br><small>Group</small><br><small class="controls__note">An owner of the community's Microsoft 365 group becomes a community admin. Learn lists adding pinned files or links and related groups among community settings.</small></td><td data-label="Admin UI"><strong>Viva Engage (community page)</strong><br>community › Settings › Manage Members and Admins › user › Make Admin <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{groupId}/owners/$ref</code> <a href="https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for pinned resources and related communities in Teams for iOS</strong><br><small>Tenant</small><br><small class="controls__note">Only the communities in Teams setting, which covers the whole communities experience, is documented.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The communities in Teams setting removes the whole Engage communities experience from Teams; Microsoft Learn documents no setting that hides pinned resources or related communities in Teams for iOS alone at the time of writing (December 2026).
- The cmdlet reference for Set-CsTeamsMessagingConfiguration says the Communities parameter "has not been fully released yet, so the setting will have no effect"; use the Teams admin center setting until that note is removed.
- Pinned files or links and related groups are set per community. For All Company, only network admins can add, delete and reposition pinned resources. Adding a user as an owner of the community's Microsoft 365 group makes them a community admin. The Microsoft Graph community resource documents no property for pinned resources or related communities at the time of writing.

## Open questions

- Does the same view reach Teams for Android, which this roadmap item does not list? Watch the Microsoft 365 Roadmap and Message center.
- When will the Teams Learn page move the Engage communities experience in Teams from public preview to general availability and list pinned resources and related communities as supported?
- When will the Communities parameter of Set-CsTeamsMessagingConfiguration take effect, so the setting can be scripted? Watch the cmdlet reference.
- Does a custom Teams messaging policy that turns off communities in Teams also hide pinned resources and related communities on iOS for the users it covers? The Teams Learn page does not say per platform.

<!-- rationale
risk: Low. It shows content already pinned or linked on a community page, on one more surface; it reads nothing new and takes no action.
cost: None. Communities are part of the Viva Engage Core service plan, which Microsoft's setup page says comes with Microsoft 365; Teams users also need a Teams licence.
impact: Low. Only people who open Engage communities in Teams on iOS notice an extra part of the community page; community admins may get questions about what is pinned.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing; Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The feature adds no new content or data and reads nothing new. | Found: Searched: 'Viva Engage Teams iOS pinned resources related communities separate enable disable admin setting PowerShell Graph licensing meter default'; read Teams Viva experiences and file storage. Neither describes this item's data reads or establishes these absolute negatives. | Fix: Replace the absolute 'adds no new content', 'No new data' and 'reads nothing new' assertions with 'The roadmap describes displaying a community's pinned resources and related communities in Teams for iOS.' Retain the risk judgement as analysis of that display capability.
- [contradicted, blocker] controls[0].api / command: Set-CsTeamsMessagingConfiguration -Communities Disabled is automation that disables the communities experience. | Found: Disabled: Viva Engage Communities integration is disabled for the tenant. ... This feature has not been fully released yet, so the setting will have no effect. | Fix: Set controls[0].api to null and remove the command from the rendered table. Retain the existing note and prose explaining that the documented Communities parameter currently has no effect and that administrators should use the Teams admin center. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: The feature takes no action on its own. | Found: Searched: 'Viva Engage Teams iOS pinned resources related communities separate enable disable admin setting PowerShell Graph licensing meter default'; read Teams Viva experiences and the roadmap. The record describes viewing content, not whether background actions occur. | Fix: Replace 'takes no action on its own' and 'takes no action' with 'is described by the roadmap as a display capability'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: first paragraph / behaviour: Pinned links and files already appear on the community's right panel in Engage. | Found: Access the document library by selecting View all under Pinned links and files on the right panel. This module is only available if the community admin has enabled this feature. | Fix: Qualify the sentence as: 'In Engage, pinned links and files sit on the community's right panel where the community admin has enabled that module.' | Source: https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/file-storage
- [supported, minor] What's changing: second paragraph / availability: The Teams iOS client covers iPhone and iPad. | Found: iOS: Compatible with iPhone, iPad, and iPod touch. | Fix: Add https://learn.microsoft.com/microsoftteams/teams-client-system-requirements to sources for the device names, or replace 'the iPhone and iPad Teams app' with 'Teams for iOS'. | Source: https://learn.microsoft.com/microsoftteams/teams-client-system-requirements#teams-client-for-mobile-devices
- [supported, minor] controls[1].api / command: POST /v1.0/groups/{groupId}/owners/$ref adds an owner of the community's Microsoft 365 group. | Found: Add a community admin | POST /groups/{groupId}/owners/$ref | When a user is added as a group owner, they automatically become an admin of the associated community. | Fix: Keep the call. Add to its note: 'For Microsoft 365-connected communities in native-mode networks; the request body sets @odata.id to the user to add.' The native-mode restriction is on the cited overview; @odata.id and the v1.0 call are documented at https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0
- [contradicted, minor] Governance guidance: Before rollout and After rollout / consistency: The governance checklist's pinned-resource and related-community management instructions have corresponding control rows. | Found: Checklist: 'review their pinned links and files and related communities, removing links'; table: 'Whether ... experience appears', 'Who administers a community', 'Separate switch'. No row covers managing the pinned or related items themselves. | Fix: The Before rollout instructions to review/remove pinned links and related communities and review All Company pinned resources, plus the After rollout pinned-item check, have no resource-management control row. Remove those control-setting checklist instructions rather than adding unverified controls.
-->
