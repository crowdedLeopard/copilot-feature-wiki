---
title: "Microsoft Teams: channel owners can add apps to shared channels"
slug: "microsoft-teams-apps-in-shared-channels-for-microsoft-teams"
roadmapId: 505791
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Shared channel owners can add tabs, bots and message extensions to one shared channel, where participants from other organisations can use them. Launched. Existing app availability, channel policies and cross-tenant settings govern it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "October CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Teams Apps and Channels - Shared as available in Teams Business and Enterprise plans. No licence or meter specific to apps in shared channels is published; paid third-party apps are priced by their developers."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["teams","channels","app-management","third-party-apps","cross-tenant","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 505791"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=505791"
    kind: "roadmap"
  - title: "Shared channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/shared-channels"
    kind: "learn"
  - title: "Agents and tab apps for shared and private channels"
    url: "https://learn.microsoft.com/microsoftteams/platform/build-apps-for-shared-private-channels"
    kind: "learn"
  - title: "Manage channel policies in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-policies"
    kind: "learn"
  - title: "Collaborate with external participants in a shared channel (IT Admins)"
    url: "https://learn.microsoft.com/microsoft-365/solutions/collaborate-teams-direct-connect"
    kind: "learn"
  - title: "Use app centric management to manage access to apps"
    url: "https://learn.microsoft.com/microsoftteams/app-centric-management"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Set-CsTeamsChannelsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Update crossTenantAccessPolicyConfigurationPartner"
    url: "https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationpartner-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Search audit logs for app management activities and events"
    url: "https://learn.microsoft.com/microsoftteams/audit-app-management-activities"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Search-UnifiedAuditLog"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["microsoft-teams-apps-in-private-channels-for-microsoft-teams","microsoft-teams-identify-custom-apps-that-need-updates-for-teams-private-and-shared-channe","app-management","microsoft-teams-app-centric-management-for-app-deployment-in-teams-admin-center","auditing"]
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
    note: "Requires app centric management. Applies across Teams; apps available to the organisation are also available in shared channels. Specific users or groups excludes guests."
  - governs: "Whether an individual app is allowed or blocked for the organisation"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "The reference's examples describe -IsBlocked $true as unblocking an app; test before scripting a block."
  - governs: "Tenant or policy switch for apps in shared channels"
    scope: "tenant"
    ui: null
    api: null
    note: "Shared channel owners manage tabs and apps in their channel; members only where the owner allows."
  - governs: "Which users can create shared channels, and so become the owners who add apps"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Create shared channels"
      docs: "https://learn.microsoft.com/microsoft-365/solutions/collaborate-teams-direct-connect"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowSharedChannelCreation $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "Policy changes may take 24 hours to take effect."
  - governs: "Whether shared channel owners can invite people from other organisations"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Invite external users to shared channels"
      docs: "https://learn.microsoft.com/microsoft-365/solutions/collaborate-teams-direct-connect"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowChannelSharingToExternalUser $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "External members or teams already in a channel keep access when this is set to FALSE."
  - governs: "Which users from a partner organisation can be invited to your shared channels (B2B direct connect inbound)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "External Identities > Cross-tenant access settings > Organizational settings > organization's inbound access > B2B direct connect > Customize settings > External users and groups"
      docs: "https://learn.microsoft.com/microsoft-365/solutions/collaborate-teams-direct-connect"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/crossTenantAccessPolicy/partners/{id}"
      docs: "https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationpartner-update?view=graph-rest-1.0"
    note: "The request body sets b2bDirectConnectInbound. B2B direct connect is disabled by default. Changes may take up to six hours."
  - governs: "Audit search for apps installed and tabs added in Teams"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Audit > Activities"
      docs: "https://learn.microsoft.com/microsoftteams/audit-app-management-activities"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <start date> -EndDate <end date> -Operations AppInstalled"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Monitoring only. TabAdded records a user adding a tab to a channel."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-24T00:15:57"
changes:
  - date: "2026-12-07"
    note: "New briefing: apps in shared channels, with the app availability, shared channel policy, B2B direct connect and audit controls that govern them."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 78 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 75
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "8fe1cf14d2759b79adfeee64f12dff9c"
---

## What's changing

Owners of a shared channel in Microsoft Teams can add apps to that one channel. The roadmap item names tabs, bots and message extensions, and says everyone collaborating in the channel, including invited collaborators from other organisations subject to admin policy, can use them without switching context.

Microsoft Learn describes how it works. An app must be installed in the host team and then added to each shared channel; installing it in the team does not make it available in the channel. In the shared channels admin article, managing tabs and apps is "Yes, apps must be installed for the team" for the shared channel owner, "Channel owner controlled" for members and "No" for external participants. An app cannot be added from a team the channel has been shared into; the owner switches to the host team to add it. The channel policies article states that Teams apps available for your organisation are also available in shared channels.

What works depends on the app. Microsoft's developer page says agent and tab apps are currently supported in shared and private channels, and that message extension-only apps working only in personal scope need no update. The shared channels admin article says only the tab capability of the apps on its allowlist is supported by default, and that developers must validate their apps and modify the app manifest for all capabilities to work.

The roadmap item is Launched, with a target of October CY2025, for General Availability and Targeted Release on desktop and Mac in the Worldwide cloud.

## Why it matters

A shared channel is where people from other Microsoft 365 organisations work beside your users through Microsoft Entra B2B direct connect, without guest accounts. Microsoft's B2B direct connect article states that once shared channels are enabled with another organisation, your organisation's custom (line of business) apps and its apps list are available in shared channels and external participants can access them. With this change a channel owner, not an administrator, decides which of the apps already available to the organisation goes into each shared channel, and so which apps those participants can use.

Shared channels are enabled by default in Teams, but no app appears in a shared channel until someone adds it there, and channel permissions granted through resource-specific consent reach only the shared channels an app is explicitly added to. B2B direct connect is disabled by default, so in a tenant that has not configured it the people using these apps are internal members from other teams. The governance that applies is what the tenant has already set for app availability, shared channels and cross-tenant access, which makes this the moment to check those settings.

## Risk assessment

**Data exposure**
- Channel-related resource-specific consent (RSC) permissions extend only to the shared channels a user explicitly adds the app to, not automatically from the team. Each addition gives that app its declared channel permissions in a channel that may include people from other organisations. Which apps are available at all is set under Manage apps (first two rows of the table).
- Your organisation's custom apps and apps list are available in shared channels and external participants can access them once B2B direct connect is set up with their organisation. Treat app availability as a decision about partner organisations as well as your own users.

**Security & identity**
- The host organisation's supported Conditional Access policies apply to B2B direct connect users in shared channels; the external organisation's policies are not used. Microsoft's developer guidance has apps request tokens from an external user's home tenant, so app sign-in for these users depends on each app being built that way.
- App centric management's **Specific users or groups** option excludes guests even if they are assigned. Microsoft has not documented how app availability applies to B2B direct connect participants, who are not guests.

**Autonomy & actions**
- A bot added to a shared channel answers external participants in the channel. Microsoft's testing guidance notes that a direct message from an agent to a user outside your tenant fails, and the activity feed notification API does not support cross-tenant notifications for apps in a shared channel, so bots act only in the channel for those users.

**Change & support**
- Owners who expect a team's apps to appear in a shared channel will not find them: each app is added per channel, from the host team. Custom apps need manifest updates (supportsChannelFeatures: tier1, in app manifest v1.25 and later); see /features/microsoft-teams-identify-custom-apps-that-need-updates-for-teams-private-and-shared-channe/.

## Cost and licensing

The Microsoft Teams service description lists Teams Apps and Channels - Shared as available in Teams Business and Enterprise plans; it lists shared channels as not available in GCC High and DoD, and notes that shared channels aren't supported with Class teams. Microsoft publishes no licence, meter or charge specific to apps in shared channels at the time of writing (December 2026).

Third-party apps may carry their own charges: the Teams app management article lists pricing details for paid apps among the information admins can get from app developers. The indirect cost is admin time: reviewing which apps are available to everyone, and maintaining B2B direct connect settings with each partner organisation, which must complete the same configuration on its side.

## Scope

- **Who adds apps:** shared channel owners; members only where the owner allows; external participants cannot manage tabs and apps.
- **Roles:** the Teams admin center requires the Teams Administrator role. Microsoft's B2B direct connect procedure signs in to the Microsoft Entra admin center with a Security administrator account.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Microsoft's developer page states tab apps in shared channels are available in GCC, GCC High, DoD and Teams operated by 21Vianet, while the Teams service description lists shared channels as not available in GCC High and DoD. Shared channels between Commercial and GCC clouds are not supported.
- **Platforms:** Desktop and Mac, per the roadmap record.
- **Prerequisites for external participants:** cross-tenant access settings for B2B direct connect in both organisations, guest access in Teams enabled, and guest access turned on for SharePoint and Microsoft 365 Groups.

## Governance guidance

### Before rollout
- Review which apps are available to **Everyone** under Teams apps > Manage apps, since apps available to your organisation are also available in shared channels.
- Decide which users may create shared channels and invite external participants, using **Create shared channels** and **Invite external users to shared channels** in Teams policies.
- List the partner organisations with inbound B2B direct connect access in cross-tenant access settings; their participants can use apps your owners add.
- Ask owners of custom apps to declare supportsChannelFeatures: tier1 (app manifest v1.25 and later) and test with an external participant before offering the app in shared channels.

### At rollout
- Tell shared channel owners that apps are added per channel from the host team, and that external participants can use what they add.
- Set apps that handle sensitive data to **Specific users or groups** or **No one** in app availability, and test how that affects an external participant, which Microsoft has not documented.

### After rollout
- Search the audit log in the Microsoft Purview portal for AppInstalled and TabAdded activities to see which apps owners add.
- Remove partner organisations from cross-tenant access settings when collaboration ends; turning off **Invite external users to shared channels** does not remove external members already in a channel.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and groups can use each app (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">Requires app centric management. Applies across Teams; apps available to the organisation are also available in shared channels. Specific users or groups excludes guests.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether an individual app is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">The reference's examples describe -IsBlocked $true as unblocking an app; test before scripting a block.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or policy switch for apps in shared channels</strong><br><small>Tenant</small><br><small class="controls__note">Shared channel owners manage tabs and apps in their channel; members only where the owner allows.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can create shared channels, and so become the owners who add apps</strong><br><small>User</small><br><small class="controls__note">Policy changes may take 24 hours to take effect.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Create shared channels <a href="https://learn.microsoft.com/microsoft-365/solutions/collaborate-teams-direct-connect" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowSharedChannelCreation $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether shared channel owners can invite people from other organisations</strong><br><small>User</small><br><small class="controls__note">External members or teams already in a channel keep access when this is set to FALSE.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Invite external users to shared channels <a href="https://learn.microsoft.com/microsoft-365/solutions/collaborate-teams-direct-connect" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowChannelSharingToExternalUser $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users from a partner organisation can be invited to your shared channels (B2B direct connect inbound)</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets b2bDirectConnectInbound. B2B direct connect is disabled by default. Changes may take up to six hours.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>External Identities › Cross-tenant access settings › Organizational settings › organization's inbound access › B2B direct connect › Customize settings › External users and groups <a href="https://learn.microsoft.com/microsoft-365/solutions/collaborate-teams-direct-connect" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/crossTenantAccessPolicy/partners/{id}</code> <a href="https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationpartner-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit search for apps installed and tabs added in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Monitoring only. TabAdded records a user adding a tab to a channel.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Audit › Activities <a href="https://learn.microsoft.com/microsoftteams/audit-app-management-activities" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;start date&gt; -EndDate &lt;end date&gt; -Operations AppInstalled</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting specific to apps in shared channels at the time of writing (December 2026): the channel policies in Teams policies cover creating shared channels, inviting external users and joining external shared channels, not apps. Control is indirect, through which apps are available, who can create and share shared channels, and which organisations have B2B direct connect access.

The Teams admin center requires the Teams Administrator role; the Entra procedure uses a Security administrator account. Changes take time: Teams policy changes may take 24 hours, app availability up to 24 hours (in rare cases up to six days), and cross-tenant access settings up to six hours.

App availability uses app centric management; if your tenant still shows app permission policies, Microsoft says to keep using them or migrate. Until a tenant is migrated to unified app management, allow or block an app in both the Teams admin center and the Integrated apps page of the Microsoft 365 admin center. When your users join another organisation's shared channel, that organisation's Teams policies apply there.

## Open questions

- Does app centric management's **Specific users or groups** setting decide whether a B2B direct connect participant can use an app in your shared channel, given that it excludes guests? Watch the app centric management article.
- Which bot and message extension capabilities work for external participants in a shared channel, beyond the tab capability the admin article supports by default? Watch the shared channels admin article's supported apps list.
- Will Microsoft add a policy that limits which apps owners can add to shared channels, separate from organisation-wide app availability? Watch Message center.
- When your users join another organisation's shared channel, whose app availability decides which apps they can use there? Watch the shared channels admin article.

<!-- rationale
risk: Medium. An app added to a shared channel can be used by participants from other organisations and gets channel permissions there. Existing app availability, shared channel policies and cross-tenant access cover it, but no setting specific to apps in shared channels is documented.
cost: Low. The Teams service description lists Teams Apps and shared channels in Teams Business and Enterprise plans; the known cost is admin time to review apps and cross-tenant settings. Paid third-party apps are a matter for their developers.
impact: Medium. Shared channel owners, members and external participants see apps in the channels where an owner adds them; people outside shared channels see no change.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Risk assessment: Autonomy & actions / behaviour: Bots act only in the channel for external users. | Found: Searched: 'Teams shared channel bots external users only channel direct message limitations'; '"shared channels" "bots" "only" "external"'. Read build-apps-for-shared-private-channels and apps-external-users. Neither states that these messaging restrictions confine all bot actions to the channel. | Fix: Delete ', so bots act only in the channel for those users'. Retain the two individually documented direct-message and activity-feed restrictions; they do not establish a general action or data boundary.
- [contradicted, blocker] Risk assessment: Change & support; Governance guidance: Before rollout / behaviour: Custom apps need manifest updates to declare supportsChannelFeatures: tier1. | Found: Replace `supportedChannelTypes` with `supportsChannelFeatures` when you update your app manifest to v1.25 or later. Apps already published with an earlier app manifest version continue to work. | Fix: Replace the blanket requirement with: 'When updating an app manifest to v1.25 or later, replace supportedChannelTypes with supportsChannelFeatures: tier1. Apps already published with an earlier manifest version continue to work.' Use this qualification wherever manifest updates are requested. Source: https://learn.microsoft.com/microsoftteams/platform/build-apps-for-shared-private-channels. | Source: https://learn.microsoft.com/microsoftteams/platform/build-apps-for-shared-private-channels
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: What works depends on the app / behaviour: The developer page says agent and tab apps are currently supported in shared and private channels. | Found: Currently, agent and tab apps are supported in shared and private channels. | Fix: Add: 'The Teams limits article still says bots, connectors and message extensions are not supported in shared channels, which conflicts with the developer guidance.' Cite https://learn.microsoft.com/microsoftteams/limits-specifications-teams#teams-and-channels, whose limitations state 'Bots, connectors, and message extensions aren't supported.' | Source: https://learn.microsoft.com/microsoftteams/platform/build-apps-for-shared-private-channels
- [supported, minor] controls[5].ui / admin-path: Inbound B2B direct connect users are configured at External Identities > Cross-tenant access settings > Organizational settings > organization's inbound access > B2B direct connect > Customize settings > External users and groups. | Found: Select the inbound access link for the organization that you want to modify. 3. On the **B2B direct connect** tab, choose **Customize settings**. 4. On the **External users and groups** tab, choose **Allow access** and **All external users and groups**. | Fix: The organization's inbound access wording is a valid placeholder, not a wrong label. The route reaches the correct tab but stops before its controls. Extend it to 'External Identities > Cross-tenant access settings > Organizational settings > organization's inbound access > B2B direct connect > Customize settings > External users and groups > Allow access > All external users and groups'. Source: https://learn.microsoft.com/microsoft-365/solutions/collaborate-teams-direct-connect. | Source: https://learn.microsoft.com/microsoft-365/solutions/collaborate-teams-direct-connect
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist instructs setting the custom-app manifest's channel-readiness control without a corresponding controls-table row. | Found: Checklist: 'Ask owners of custom apps to declare supportsChannelFeatures: tier1'. Controls table: app availability, app blocking, missing tenant switch, channel creation, invitations, B2B direct connect and audit; no manifest-setting row. | Fix: Remove the manifest-setting instruction from the checklist, leaving 'Ask owners of custom apps to test with an external participant before offering the app in shared channels.' Keep the corrected manifest explanation in Risk assessment. Do not add a control row.
-->
