---
title: "Planner: add Planner as a tab in Teams shared and private channels"
slug: "planner-microsoft-planner-tab-support-for-shared-and-private-channels-in-microsoft-teams"
roadmapId: 558928
topic: "modern-work"
products: ["Microsoft Teams","Planner"]
summary: "Users can add Planner as a tab in Teams shared and private channels, and Microsoft Learn says the tab is enabled by default. Admins should decide whether to keep it on, as shared channels can include people from other organisations."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "August CY2026"
previewDate: null
risk: "medium"
cost: "none"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's Planner admin page says users with a Microsoft 365 licence are entitled to the Planner app, and the Planner service description says Teams integration requires a Microsoft Teams licence. Nothing specific to the channel tab is published."
audiences: ["m365-admin","service-owner","compliance","end-user"]
tags: ["planner","teams","channels","app-management","cross-tenant","ediscovery"]
sources:
  - title: "Microsoft 365 Roadmap 558928"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558928"
    kind: "roadmap"
  - title: "Disable Planner tab in shared and private channels"
    url: "https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels"
    kind: "learn"
  - title: "Security, privacy, and compliance in Microsoft Planner"
    url: "https://learn.microsoft.com/planner/planner-security-privacy-compliance"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Shared channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/shared-channels"
    kind: "learn"
  - title: "IT Admins - Private channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/private-channels"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Manage channel policies in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-policies"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Whether users can create private channels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    kind: "learn"
  - title: "Prerequisites for making Planner changes in Windows PowerShell"
    url: "https://learn.microsoft.com/planner/prerequisites-for-powershell"
    kind: "learn"
videos: []
related: ["planner-tab-support-for-shared-and-private-channels-in-microsoft-teams-in-gcc-gcc-h-and-do","planner-custom-templates-in-shared-and-private-channels-in-microsoft-teams","microsoft-teams-apps-in-shared-channels-for-microsoft-teams","microsoft-teams-apps-in-private-channels-for-microsoft-teams","app-management"]
controls:
  - governs: "Whether the Planner tab can be used in shared and private channels across the tenant"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false"
      docs: "https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels"
    note: "Enabled by default. Disabling blocks existing plans created from these channels and new ones. Needs Microsoft Entra credentials for a global admin in a local PowerShell window, not Azure Cloud Shell."
  - governs: "Whether the Planner app is available in Teams for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Coarse: turns Planner off across Teams, not only in these channels. The PowerShell switch covers basic plans in Teams and Web and all plans in other Planner endpoints."
  - governs: "Whether users can create private channels"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Create private channels"
      docs: "https://learn.microsoft.com/microsoftteams/teams-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowPrivateChannelCreation $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "Governs the channel type, not the Planner tab."
  - governs: "Whether team owners can create shared channels"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Create shared channels"
      docs: "https://learn.microsoft.com/microsoftteams/teams-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowSharedChannelCreation $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "Governs the channel type, not the Planner tab."
  - governs: "Whether shared channel owners and members can invite people from other organisations"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Invite external users to shared channels"
      docs: "https://learn.microsoft.com/microsoftteams/teams-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowChannelSharingToExternalUser $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "Applies to organisations where a cross-organisation trust has been configured. Governs who can join the channel, not the Planner tab."
confidence: "high"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-04T22:03:41"
changes:
  - date: "2026-12-08"
    note: "New briefing: Planner tab launched in Teams shared and private channels, on by default, with a tenant-wide PowerShell switch to turn it off."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 69 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: removed the claim that channel plan tasks reach external participants (Microsoft Learn does not say whether they can open the tab) and reworded the premium licensing clause from the Planner service description."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the role needed for the Planner tab disable command: it needs Microsoft Entra credentials for a global admin, per the Planner PowerShell prerequisites page."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 70 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-24"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 77
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "c6d2fe598d93bf3cbf5d40358008f7aa"
---

## What's changing

Users can now add Microsoft Planner as a tab in shared and private channels in Microsoft Teams, so channel members can create and manage tasks inside the channel, as the roadmap item describes. Microsoft's Planner admin page for Teams describes Planner as available both as an app and as a tab in a channel.

The Microsoft Learn page [Disable Planner tab in shared and private channels](https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels) states that the Planner tab is enabled by default and gives a tenant-wide PowerShell command to turn it off. Turning it off blocks access to any existing plans created from shared and private channels, as well as creation of new ones. Microsoft's [Planner security page](https://learn.microsoft.com/planner/planner-security-privacy-compliance) says plans can sit inside containers such as a channel and use the membership defined by that container.

Other Microsoft pages say otherwise at the time of writing (December 2026). The [private channels admin page](https://learn.microsoft.com/microsoftteams/private-channels) says 'Private channels don't support connectors and tabs in Stream, Planner, Tasks by Planner and To Do, and Forms', the [Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says 'Microsoft Planner isn't currently available to access in private channels', and Planner is not in the [shared channels page's](https://learn.microsoft.com/microsoftteams/shared-channels) list of apps supported in shared channels.

The roadmap item is **Launched**, release phase General Availability, with a target of **August CY2026**, for Worldwide (Standard Multi-Tenant) on Desktop, Mac and Web. GCC, GCC High and DoD are covered by a separate roadmap item: see [/features/planner-tab-support-for-shared-and-private-channels-in-microsoft-teams-in-gcc-gcc-h-and-do/](/features/planner-tab-support-for-shared-and-private-channels-in-microsoft-teams-in-gcc-gcc-h-and-do/).

## Why it matters

Private and shared channels exist to limit who sees their content, and a shared channel can include people outside the organisation through Microsoft Entra B2B direct connect. A plan in one of these channels uses the membership defined by that channel. Microsoft Learn does not state whether external participants can open or edit its Planner tab.

Because Microsoft Learn says the tab is enabled by default, users can create plans in these channels without an administrator acting. The decision for the service owner is whether to leave the tab on tenant-wide, and what to tell owners of shared channels with external participants before they put work there. Deciding early matters: turning the tab off later also blocks access to plans already created in these channels.

## Risk assessment

**Data exposure**
- A plan in a channel uses that channel's membership ([Planner security page](https://learn.microsoft.com/planner/planner-security-privacy-compliance)), and shared channels can include people outside the organisation through Microsoft Entra B2B direct connect. Microsoft Learn does not document at the time of writing whether external participants can open or edit a Planner tab in a shared channel. The Teams policy setting **Invite external users to shared channels** decides whether channel owners and members can invite them (controls table).
- The Planner security page says file attachments are stored in SharePoint and that some features, like attachments and conversations, are only available on certain container types. It does not say whether plans in channels support attachments. Each shared channel has its own SharePoint site.
- Compliance coverage is narrower than for group plans: the Planner security page says eDiscovery and history are supported for basic plans contained by groups, that non-group plans aren't currently supported, and that retention policy isn't currently supported. It lists channels as a container type alongside groups and meetings. Purview audit logs are supported across plan types and containers.

**Security & identity**
- Planner users authenticate through Microsoft Entra ID. The security page says there are no special administrative roles for Planner: to act on a plan, an admin uses Microsoft Entra controls to join the plan's container.

**Autonomy & actions**
- No change: the roadmap describes a tab in which people create and manage tasks.

**Change & support**
- Learn pages disagree about Planner in private and shared channels, so expect help-desk questions and update any internal guidance that sends users to a standard channel for Planner.
- Running the disable command after users have adopted the tab blocks access to their existing channel plans, which will surface as lost work.

## Cost and licensing

- **Licence:** the [Planner admin page for Teams](https://learn.microsoft.com/microsoftteams/manage-planner-app) says 'Users with a Microsoft 365 license are entitled to the Planner app'. Premium entitlements depend on the user's licence; the [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists Microsoft 365 Copilot alongside Planner Plan 1 and Planner and Project Plan 3. The Planner service description says Planner can be added as a tab in a channel or chat and that Teams integration requires a Microsoft Teams licence.
- **Meter:** Microsoft publishes no meter or separate price for the Planner tab in shared and private channels at the time of writing (December 2026).
- **Indirect costs:** admin time to decide on the tenant switch and brief shared channel owners. The Planner security page says Purview integration depends on an appropriate Purview licence (like the E5 licence).

## Scope

- **Users:** owners and members of shared and private channels in Teams. In shared channels, the shared channels page gives tab and app management to the channel owner (apps must be installed for the team); for members it is channel owner controlled, and external participants cannot manage tabs and apps.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Desktop, Mac and Web, per the record.
- **Prerequisites:** the Planner app must be allowed in Teams; the Planner admin page says Planner 'is enabled by default for all Teams users in your organization'.
- **Admin requirements:** the disable command needs Microsoft Entra credentials for a global admin and a local PowerShell window, not Azure Cloud Shell, after the steps in [Prerequisites for making Planner changes in Windows PowerShell](https://learn.microsoft.com/planner/prerequisites-for-powershell), which the disable page links to.

## Governance guidance

### Before rollout
- Decide whether the Planner tab stays on in shared and private channels; to turn it off, run `Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false` before plans accumulate there.
- Review which Teams policies have **Create shared channels** and **Invite external users to shared channels** on, in Teams admin center > Teams > Teams policies.
- Check the Planner app's status in Teams admin center > Teams apps > Manage apps.

### At rollout
- Brief owners of shared channels with external participants that a plan added there follows the channel's membership.
- Test in a pilot shared channel with an external participant whether they can open and edit the plan, and whether attachments work.
- Run `Get-PlannerConfiguration` after any change to confirm the tenant setting.

### After rollout
- Update internal guidance that says Planner cannot be used in private or shared channels.
- Confirm with the compliance team whether plans in these channels are reachable by eDiscovery before they hold regulated work.
- Watch Message center and the Planner admin pages for updates on permissions and storage for channel plans.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Planner tab can be used in shared and private channels across the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Disabling blocks existing plans created from these channels and new ones. Needs Microsoft Entra credentials for a global admin in a local PowerShell window, not Azure Cloud Shell.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false</code> <a href="https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Coarse: turns Planner off across Teams, not only in these channels. The PowerShell switch covers basic plans in Teams and Web and all plans in other Planner endpoints.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create private channels</strong><br><small>User</small><br><small class="controls__note">Governs the channel type, not the Planner tab.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Create private channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowPrivateChannelCreation $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether team owners can create shared channels</strong><br><small>User</small><br><small class="controls__note">Governs the channel type, not the Planner tab.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Create shared channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowSharedChannelCreation $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether shared channel owners and members can invite people from other organisations</strong><br><small>User</small><br><small class="controls__note">Applies to organisations where a cross-organisation trust has been configured. Governs who can join the channel, not the Planner tab.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Invite external users to shared channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowChannelSharingToExternalUser $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The switch for the Planner tab in shared and private channels is documented only as PowerShell: Microsoft Learn documents no Teams admin center setting for it at the time of writing (December 2026). It applies to the whole tenant and blocks existing channel plans as well as new ones; `$true` turns the experience back on.

Blocking Planner in **Manage apps** removes it from Teams for the organisation, not just from these channels. To allow or block Planner for specific users, the Planner admin page points to a custom app permission policy. `Set-PlannerConfiguration -IsPlannerAllowed $false` is addressed to a global admin and applies to basic plans in the Planner app in Teams and Web and to all plans in other Planner endpoints.

Teams policy changes may take 24 hours to take effect. In the new admin experience the same policies are under Settings & policies > Custom Policies for users and groups > Teams. With **Create shared channels** on, Teams apps that are available for the organisation are also available in shared channels. Sharing a channel with another organisation also needs cross-tenant access settings in Microsoft Entra ID, configured by each organisation.

## Open questions

- Can external participants in a shared channel open and edit a plan added there? Watch the Planner admin pages on Microsoft Learn.
- Do plans in shared and private channels support attachments, and if so are they stored in the channel's own SharePoint site?
- Are plans in these channels covered by Purview eDiscovery, given that the Planner security page lists non-group plans as not currently supported?
- Can premium plans be added as a tab in these channels, or only basic plans?
- When will the private channels page, the shared channels app list and the Teams service description be updated to match the roadmap's Launched status?

<!-- rationale
risk: Medium. The tab is enabled by default and a plan in a channel uses that channel's membership, which in a shared channel can include people from other organisations; a tenant-wide PowerShell switch turns it off.
cost: None. Microsoft's Planner admin page for Teams says users with a Microsoft 365 licence are entitled to the Planner app; Microsoft publishes no separate charge or meter for the channel tab.
impact: Medium. Owners and members of shared and private channels notice the new tab option; it is not a change for every Teams user.
-->

<!-- verifier-findings (2026-12-24, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: separate government-cloud roadmap item / record: GCC, GCC High and DoD are covered by a separate roadmap item. | Found: "id": 581866; "title": "Planner: Tab support for shared and private channels in Microsoft Teams in GCC, GCC-H and DoD"; "status": "Cancelled"; "description": "We are not releasing this feature at this time. | Fix: Replace the sentence with: 'A separate roadmap item covers GCC, GCC High and DoD, but it is now Cancelled and says, "We are not releasing this feature at this time."' Keep the existing related-page link and cite https://www.microsoft.com/microsoft-365/roadmap?id=581866.
- [supported, minor] Risk assessment: Data exposure; Governance guidance: After rollout; Open questions: eDiscovery / applicability: Non-group plans lack current eDiscovery support, so compliance coverage for channel plans is narrower than for group plans. | Found: eDiscovery content search and legal hold. ... Unsupported: Personal (roster) plans, plans in Loop components, premium plans (formerly projects), Shared and Private channel Plans (LWG backed Plans). | Fix: Cite https://learn.microsoft.com/planner/planner-in-purview and replace the eDiscovery open question with: 'Microsoft explicitly lists shared and private channel plans as unsupported for Purview eDiscovery content search and legal hold.' The existing risk statement is correct; this removes unnecessary uncertainty rather than changing its conclusion. | Source: https://learn.microsoft.com/planner/planner-in-purview
-->
