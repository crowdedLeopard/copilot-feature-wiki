---
title: "Microsoft Teams: channel owners can add apps to private channels"
slug: "microsoft-teams-apps-in-private-channels-for-microsoft-teams"
roadmapId: 518215
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Private channel owners can add tabs and agents to a single private channel, and the app gets permissions for that channel. Launched. Existing Teams app allow, block and availability settings decide which apps owners can add."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Teams Apps and Channels - Private as available in Teams Business and Enterprise plans. No licence specific to apps in private channels is published; paid third-party apps are priced by their publishers."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["teams","channels","app-management","third-party-apps","auditing","extensibility"]
sources:
  - title: "Microsoft 365 Roadmap 518215"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518215"
    kind: "roadmap"
  - title: "IT Admins - Private channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/private-channels"
    kind: "learn"
  - title: "Agents and tab apps for shared and private channels"
    url: "https://learn.microsoft.com/microsoftteams/platform/build-apps-for-shared-private-channels"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Manage channel policies in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-policies"
    kind: "learn"
  - title: "Set-CsTeamsChannelsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Search audit logs for app management activities and events"
    url: "https://learn.microsoft.com/microsoftteams/audit-app-management-activities"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Search-UnifiedAuditLog"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
  - title: "Disable Planner tab in shared and private channels"
    url: "https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels"
    kind: "learn"
videos: []
related: ["microsoft-teams-identify-custom-apps-that-need-updates-for-teams-private-and-shared-channe","app-management","microsoft-teams-private-channels-increased-limits-and-transition-to-group-complianc-500380","microsoft-teams-app-centric-management-for-app-deployment-in-teams-admin-center","auditing"]
controls:
  - governs: "Which users and groups can use each app (Everyone, Specific users or groups, No one)"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to"
      docs: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -AppAssignmentType Everyone"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Applies across Teams. Specific users or groups excludes guests even when assigned. Availability changes take up to 24 hours to take effect; in rare cases, changes might take up to six days to reflect in the client."
  - governs: "Whether an individual app is allowed or blocked for the organisation"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "The reference describes -IsBlocked as the app state, but its examples describe both $true and $false as unblocking; this row is not a verified blocking recipe."
  - governs: "Feature-wide tenant switch for apps in private channels"
    scope: "tenant"
    ui: null
    api: null
    note: "Private channel owners manage tabs and apps in their channel; members can manage tabs and apps when the channel owner permits."
  - governs: "Which users can create private channels, and so become the owners who add apps"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Create private channels"
      docs: "https://learn.microsoft.com/microsoftteams/teams-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowPrivateChannelCreation $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "Policy changes may take 24 hours to take effect. In the new experience, Microsoft gives Settings & policies > Custom Policies for users and groups > Teams as the route to this policy."
  - governs: "Audit search for apps installed and tabs added in Teams, including private channels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Audit > Activities"
      docs: "https://learn.microsoft.com/microsoftteams/audit-app-management-activities"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <start date> -EndDate <end date> -Operations AppInstalled"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Monitoring only. TabAdded records a user adding a tab to a channel. The cmdlet runs in Exchange Online PowerShell."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-24T23:15:55"
changes:
  - date: "2026-12-06"
    note: "New briefing: apps in private channels, with the app availability, private channel creation and audit controls that govern them."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 61 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected after the independent check: admin role wording, availability timing (up to six days in rare cases), member app management wording, the -IsBlocked call, the no-switch row narrowed, Planner tab disagreement noted, and action set to review."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected after the independent check: added that, until a tenant is migrated to unified app management, blocked-app and org-wide app settings must be kept in sync between Teams admin center and the Integrated apps page in Microsoft 365 admin center."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-06"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 71
  unconfirmed: 0
  contradicted: 2
  attempts: 3
  hash: "85906665c170ff1842a06759d0ecaa35"
---

## What's changing

Private channel owners in Microsoft Teams can add apps to a specific private channel, so the channel's members can use them without leaving it. The roadmap item names tabs, bots and message extensions. Microsoft's developer guidance for this change says that "agent and tab apps are supported in shared and private channels", and that an app installed in a team is not automatically available in the team's private channels: it must be added to each channel.

Microsoft's admin page for private channels lists **Manage tabs and apps** as something the private channel owner can do, on the condition that "apps must be installed for the team". For private channel members it is "Channel owner controlled", and private channel guests cannot. The developer page says an app might not appear if its manifest is missing the required support, such as `supportsChannelFeatures: tier1`. Microsoft's admin page for private channels says private channels don't support connectors and tabs in Stream, Planner, Tasks by Planner and To Do, and Forms. Microsoft's Planner documentation separately describes a Planner tab in shared and private channels that is enabled by default; the pages disagree on Planner availability.

The roadmap description says everyone collaborating in the channel, "including invited collaborators from other teams or organizations, subject to admin policy", can work with the apps. Microsoft Learn describes private channel membership more narrowly today: anyone, including guests, can be added to a private channel as long as they are existing members of the team. The Teams PowerShell reference lists policy settings for users and guests from outside the team in "Next Generation Private Channels", each marked as not fully released and having no effect.

The roadmap item's status is **Launched**, with a target of January CY2026, for General Availability and Targeted Release on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Private channels hold the conversations and files a team keeps from its wider membership, and each has its own SharePoint site that only the channel's owners and members can open; people in the parent team and admins can't unless they are also channel members. Microsoft's developer page says channel-related resource-specific consent (RSC) permissions extend only to the shared and private channels to which users explicitly add the app. So the decision about which app gains permissions in a confidential channel now sits with the private channel owner.

If nobody acts, private channel owners can add apps that support private channels, are installed for the team and are available to them under the tenant's app settings. Microsoft Learn documents no feature-wide tenant switch for apps in private channels at the time of writing (December 2026), so the lever is the app catalogue: which apps are allowed, and for whom.

## Risk assessment

**Data exposure**
- An app added to a private channel receives channel-related RSC permissions for that channel only. What it can then read depends on the permissions the app requests; Microsoft's developer guidance tells apps never to include private channel data in broader reports unless explicitly authorised, which is guidance to developers, not an enforced control.
- Private channel files live in the channel's own SharePoint site. Apps that work with files need that site rather than the team's, so expect some file-based apps to fail in private channels until their publishers update them.

**Security & identity**
- App availability set to **Everyone** covers all organisation users, new users and guests. **Specific users or groups** excludes guests even when they are assigned, which is the setting to use for apps that guests in a private channel should not reach.
- Private channel guests cannot manage tabs and apps, according to the admin page's actions table.

**Autonomy & actions**
- What an added agent can do is set by the app and its RSC permissions, such as `ChannelMember.Read.Group`, which the developer page names for agents that need channel membership information.

**Change & support**
- Expect questions about why an app is missing from a private channel: it may not be installed for the team, its manifest may lack private channel support, or it may be one of the unsupported tabs (Stream, Planner, Tasks by Planner and To Do, Forms). Custom apps may need manifest updates; see [/features/microsoft-teams-identify-custom-apps-that-need-updates-for-teams-private-and-shared-channe/](/features/microsoft-teams-identify-custom-apps-that-need-updates-for-teams-private-and-shared-channe/).

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Teams Apps and Channels - Private as available in Teams Business and Enterprise plans, with a footnote that Microsoft Planner isn't currently available to access in private channels. No licence specific to apps in private channels is published.

**Meter.** The service description publishes no meter for this feature. Third-party apps can carry their own charges: Microsoft's [app management page](https://learn.microsoft.com/microsoftteams/manage-apps) lists pricing details for paid apps among the information admins can get from app developers.

**Indirect costs.** Admin time to review which allowed apps support private channels, and developer time to update custom apps' manifests.

## Scope

- **Who adds apps:** private channel owners, from apps installed for the team. Members can manage tabs and apps when the channel owner permits; private channel guests cannot manage tabs and apps.
- **Which apps:** apps whose manifest declares private channel support (`supportsChannelFeatures: tier1` from manifest v1.25). Connectors and tabs in Stream, Planner, Tasks by Planner and To Do, and Forms are not supported in private channels.
- **Admin role:** use the Teams Administrator role for app governance; some higher-privilege admin roles can also perform these tasks, but Microsoft recommends the lower-privilege role where possible.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop and Mac, as the roadmap record lists.
- **Release:** General Availability and Targeted Release; status Launched.

## Governance guidance

### Before rollout
- List the apps available to **Everyone** in Teams admin center > Teams apps > Manage apps, and mark those that should not reach channels holding confidential content.
- Restrict those apps to specific users or groups with **Edit availability**, or block them, so private channel owners cannot add them for everyone. Until your tenant is migrated to unified app management, keep blocked-app and org-wide app settings synchronised between Teams admin center and the **Integrated apps** page in Microsoft 365 admin center; after migration, apps can be allowed or blocked in either centre.
- Decide who may create private channels with the **Create private channels** setting in Teams policies, because private channel owners are the people who add apps.

### At rollout
- Tell private channel owners that an app they add gets permissions in their channel, and that the private channels admin page lists Stream, Planner, Tasks by Planner and To Do, and Forms tabs as unsupported there (the Planner documentation disagrees for Planner).
- Ask the owners of custom apps to check that their manifests declare private channel support before users report them missing.

### After rollout
- Search the Purview audit log for **AppInstalled** and **TabAdded** events to see which apps are being added to channels.
- Recheck app availability whenever a new third-party app is allowed for **Everyone**.
- Watch the Set-CsTeamsChannelsPolicy reference and Message center for the Next Generation Private Channels settings for users and guests from outside the team.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and groups can use each app (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">Applies across Teams. Specific users or groups excludes guests even when assigned. Availability changes take up to 24 hours to take effect; in rare cases, changes might take up to six days to reflect in the client.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether an individual app is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">The reference describes -IsBlocked as the app state, but its examples describe both $true and $false as unblocking; this row is not a verified blocking recipe.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Feature-wide tenant switch for apps in private channels</strong><br><small>Tenant</small><br><small class="controls__note">Private channel owners manage tabs and apps in their channel; members can manage tabs and apps when the channel owner permits.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can create private channels, and so become the owners who add apps</strong><br><small>User</small><br><small class="controls__note">Policy changes may take 24 hours to take effect. In the new experience, Microsoft gives Settings &amp; policies &gt; Custom Policies for users and groups &gt; Teams as the route to this policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Create private channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowPrivateChannelCreation $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit search for apps installed and tabs added in Teams, including private channels</strong><br><small>Tenant</small><br><small class="controls__note">Monitoring only. TabAdded records a user adding a tab to a channel. The cmdlet runs in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Audit › Activities <a href="https://learn.microsoft.com/microsoftteams/audit-app-management-activities" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;start date&gt; -EndDate &lt;end date&gt; -Operations AppInstalled</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Use the Teams Administrator role for app governance; some higher-privilege admin roles can also perform these tasks, but Microsoft recommends the lower-privilege role where possible. The app allow, block and availability rows apply across Teams; the private channel creation row specifically controls who may create private channels, and the audit row monitors events. Allow, block and availability decide whether a user can use an app anywhere in Teams, and a private channel owner adds apps from those installed for the team. Until your tenant is migrated to unified app management, keep blocked-app and org-wide app settings synchronised between Teams admin center and the **Integrated apps** page in Microsoft 365 admin center; after migration, apps can be allowed or blocked in either centre ([Microsoft Learn](https://learn.microsoft.com/microsoftteams/manage-apps)). **Specific users or groups** excludes guests even when assigned; **Everyone** includes them. Availability changes take up to 24 hours to take effect; in rare cases, changes might take up to six days to reflect in the client. Teams policy changes may take 24 hours. Microsoft's audit page says app events from private channels are logged as they are in standard channels. See [/concepts/app-management/](/concepts/app-management/) and [/concepts/auditing/](/concepts/auditing/).

## Open questions

- Will the roadmap's invited collaborators from other teams or organisations arrive with the Next Generation Private Channels settings (`AllowUsersFromOutsideTeamInPrivateChannel`, `AllowGuestsFromOutsideTeamInPrivateChannel`), and will apps in the channel work for them? Watch the Set-CsTeamsChannelsPolicy reference and Message center.
- The roadmap names message extensions, while the developer page describes agent and tab apps: which message extension scenarios work inside a private channel? Watch the developer page.
- Will Microsoft add an admin setting that governs apps in private channels separately from their availability across Teams? Watch the Teams admin documentation.
- Do AppInstalled and TabAdded audit records identify which private channel an app was added to? Check sample records in your tenant and the Purview audit activities page.

<!-- rationale
risk: Medium. A channel owner, not IT, decides which app gets channel-level permissions in a space meant for confidential content; the existing app allow, block and availability settings cover which apps are eligible.
cost: Low. The Teams service description lists Teams Apps and private channels in Teams Business and Enterprise plans; the cost is admin time to review app availability, plus any charges a third-party app's publisher sets.
impact: Medium. Private channel owners and members notice: owners can add apps that support private channels, and members can manage tabs and apps when the channel owner permits.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls; Governance guidance: Before rollout / admin-path: Teams admin center > Teams apps > Manage apps > app > Users and groups > Select to manage who this app is installed for or available to in your organization > Availability > Edit availability > Available to is presented without an app centric management prerequisite. | Found: All organizations don't have the app centric management feature available. ... If you see policies on the permission policies page, continue to use app permission policies or migrate to this feature on your own. | Fix: Keep the route, whose labels and order are documented, but prepend to controls[0].note and the Before rollout availability instruction: 'Requires app centric management. If your tenant still shows app permission policies, continue using those policies or migrate to app centric management before using Edit availability.' Cite https://learn.microsoft.com/microsoftteams/app-centric-management. App centric management migration is distinct from the existing unified app management caveat. | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks administrators to synchronize org-wide app settings, but the controls table has no row for those settings. | Found: keep blocked-app and org-wide app settings synchronised ... Controls rows: app user/group availability; individual app allow/block; feature-wide switch absence; private-channel creation; audit search. | Fix: The Before rollout synchronization step names org-wide app settings, which have no corresponding controls-table row. Do not add a new row as part of this correction; this is a checklist/table coverage finding, not a challenge to Microsoft's synchronization requirement.
-->
