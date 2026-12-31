---
kind: "concept"
title: "Teams channels: who can create private and shared channels, and who can reach them?"
slug: "channels"
summary: "Channels are the sections inside a Teams team. Their type (standard, private or shared) decides who sees the conversation and files, where they are stored and whether other organisations can join. Admins govern creation and external sharing through the channels policy."
created: "2026-12-09"
updated: "2026-12-09"
version: 2
tags: ["channels","teams","guest-access","cross-tenant","sharepoint","retention","admin-controls","powershell","entra-id"]
covers: []
sources:
  - title: "Overview of teams and channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-channels-overview"
    kind: "learn"
  - title: "IT Admins - Private channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/private-channels"
    kind: "learn"
  - title: "Shared channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/shared-channels"
    kind: "learn"
  - title: "Manage channel policies in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-policies"
    kind: "learn"
  - title: "Set-CsTeamsChannelsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    kind: "docs"
  - title: "Grant-CsTeamsChannelsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamschannelspolicy?view=teams-ps"
    kind: "docs"
  - title: "Get-CsTeamsChannelsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/get-csteamschannelspolicy?view=teams-ps"
    kind: "docs"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Agents and tab apps for shared and private channels"
    url: "https://learn.microsoft.com/microsoftteams/platform/build-apps-for-shared-private-channels"
    kind: "learn"
  - title: "IT Admins - Overview of external collaboration options in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/external-guest-access?view=o365-worldwide"
    kind: "learn"
  - title: "B2B direct connect overview"
    url: "https://learn.microsoft.com/entra/external-id/b2b-direct-connect-overview"
    kind: "learn"
  - title: "Configure cross-tenant access settings for B2B direct connect"
    url: "https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect"
    kind: "learn"
  - title: "Update crossTenantAccessPolicyConfigurationPartner"
    url: "https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationpartner-update?view=graph-rest-1.0"
    kind: "docs"
  - title: "Manage site storage limits in SharePoint in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/manage-site-collection-storage-limits"
    kind: "learn"
related: ["external-access","app-management","microsoft-teams-private-channels-increased-limits-and-transition-to-group-complianc-500380","microsoft-teams-apps-in-shared-channels-for-microsoft-teams","planner-microsoft-planner-tab-support-for-shared-and-private-channels-in-microsoft-teams","microsoft-teams-channel-agent"]
controls:
  - governs: "Who can create private channels"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Create private channels"
      docs: "https://learn.microsoft.com/microsoftteams/teams-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowPrivateChannelCreation $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "Team owners can also turn member creation off per team in the team's Settings tab."
  - governs: "Who can create shared channels"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Create shared channels"
      docs: "https://learn.microsoft.com/microsoftteams/teams-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowSharedChannelCreation $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "Only team owners can create shared channels."
  - governs: "Whether shared channel owners and members can invite external participants"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Invite external users to shared channels"
      docs: "https://learn.microsoft.com/microsoftteams/teams-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowChannelSharingToExternalUser $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "Existing external members or teams keep access when set to off."
  - governs: "Whether users can join shared channels hosted by other organisations"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Join external shared channels"
      docs: "https://learn.microsoft.com/microsoftteams/teams-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowUserToParticipateInExternalSharedChannel $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "The other organisation's Teams policies apply in its channels."
  - governs: "Which external organisations can connect to shared channels through B2B direct connect"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > External Identities > Cross-tenant access settings > Organizational settings > organization > Inbound access > B2B direct connect > Customize settings > External users and groups > Access status"
      docs: "https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/crossTenantAccessPolicy/partners/{tenant-id}"
      docs: "https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationpartner-update?view=graph-rest-1.0"
    note: "Body properties b2bDirectConnectInbound and b2bDirectConnectOutbound. Both organisations must allow it. At least Security Administrator."
confidence: "high"
dependents: 37
changes:
  - date: "2026-12-09"
    note: "New page explaining standard, private and shared Teams channels, the channels policy and B2B direct connect for shared channels."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 87 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected: channel sites draw from pooled SharePoint storage by default (storage open question removed); the Entra B2B direct connect path now reaches the setting; removed a checklist item with no control row."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 92 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 97 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 100
  confirmed: 99
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "fff6861baa5a031fb040d52778675c3f"
---

## What it is

A **channel** is a section inside a Microsoft Teams team where the conversation, files and apps for one topic or project sit. Every channel belongs to one parent team, and its type decides who can see it, where its files are stored and whether people outside the team can join.

### Three types

| | Standard | Private | Shared |
|---|---|---|---|
| Who can see it | All team members | Channel members, who must already be team members | Channel members, who need not be in the team |
| Guests (Microsoft Entra guest accounts) | Yes | Yes | No |
| External participants (B2B direct connect) | No | No | Yes |
| Files | The team's SharePoint site | The channel's own SharePoint site | The channel's own SharePoint site |
| Who can create it | As the team owner sets in team settings | Team owners and members, not guests | Team owners only |

The type is fixed when the channel is created: private and shared channels stay linked to their parent team, cannot be moved to another team and cannot be converted to another type. Teams manages the SharePoint site of a private or shared channel: site membership is kept in sync with the channel, and site permissions can't be managed independently through SharePoint. Messages are stored differently too: compliance copies of private channel messages go to the team's group mailbox, while shared channel messages are stored in a dedicated system mailbox for that channel.

Admins decide who may create private and shared channels, and whether users may invite or join people from other organisations, through the **channels policy** (Teams policies in the Teams admin center, `CsTeamsChannelsPolicy` in PowerShell). Team owners then decide, per team, whether members can create private channels. Shared channels with other organisations also depend on **Microsoft Entra B2B direct connect**, a trust that both organisations set in their cross-tenant access settings. Chats, calls and meetings with other organisations are a separate mechanism: see [Teams external access](/concepts/external-access/).

Some briefings use the tag for the surfaces a Copilot Studio agent is published to, as in [this Copilot Studio briefing](/features/copilot-studio-purview-information-protection-labelled-files/). This page does not cover that sense.

## Why it matters

The channel type is the access boundary for a channel's conversation and files, so the channels policy decides how many separately permissioned spaces and SharePoint sites a tenant accumulates, and whether any of them reach other organisations. Every user gets the global (Org-wide default) policy unless a custom one is assigned. Out of the box, any team owner or member can create a private channel and shared channels are enabled, but external collaboration in shared channels stays off until both organisations allow B2B direct connect.

Private and shared channels take content out of sight of the people who run the team: team owners can't see a shared channel's files, conversations or member list unless they are members, and admins have no access to a private channel's site unless they are channel members. Compliance follows the storage model, which differs by type, so retention, DLP and eDiscovery scoping has to account for the channel types in use. The move of private channels to group compliance is covered in [the Worldwide briefing](/features/microsoft-teams-private-channels-increased-limits-and-transition-to-group-complianc-500380/).

## Cost and licensing

Channels are part of Microsoft Teams, which can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The Teams service description lists standard, private and shared channels as features of both Teams Business and Teams Enterprise plans rather than as add-ons. Shared channels are listed as not available in GCC High and DoD. By default, private and shared channel sites draw from the organisation's pooled SharePoint storage, like other SharePoint sites ([Manage site storage limits](https://learn.microsoft.com/sharepoint/manage-site-collection-storage-limits)).

## Risks and limits

- **The type cannot be changed later.** A private or shared channel can't be converted to a standard channel or moved to another team, so a wrong choice means creating a new channel and moving content by hand.
- **Turning off external sharing does not remove existing access.** With `AllowChannelSharingToExternalUser` set to FALSE, external members or teams already in a shared channel keep their access; with `AllowUserToParticipateInExternalSharedChannel` set to FALSE, new members of a team that is part of an external shared channel still get access.
- **File links outlive membership.** If someone is granted access to a file, folder or notebook in a private or shared channel through SharePoint, removing them from the team or channel does not remove that access.
- **Ownerless shared channels.** If the last owner leaves and no member from your organisation can be promoted, the shared channel stays ownerless until a Teams admin assigns an owner.
- **Guests and external participants are different identities.** Guests can't be added to shared channels; external participants come in through B2B direct connect, and guest access in Teams must still be enabled to invite them.
- **Compliance reach ends at your tenant.** Admins can't place an external participant on hold, and information barrier policies don't apply when your users are external participants in another organisation's shared channel.
- **Labels and Conditional Access are inherited from the host.** Shared channels and their sites inherit the parent team's sensitivity label; IP-based Conditional Access policies apply at the SharePoint file level, not to the channel.
- **Limits.** Private channels count towards the support limit of up to 1,000 channels per team; tenants in special cloud environments are currently excluded from this change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can create private channels</strong><br><small>User</small><br><small class="controls__note">Team owners can also turn member creation off per team in the team's Settings tab.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Create private channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowPrivateChannelCreation $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can create shared channels</strong><br><small>User</small><br><small class="controls__note">Only team owners can create shared channels.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Create shared channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowSharedChannelCreation $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether shared channel owners and members can invite external participants</strong><br><small>User</small><br><small class="controls__note">Existing external members or teams keep access when set to off.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Invite external users to shared channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowChannelSharingToExternalUser $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can join shared channels hosted by other organisations</strong><br><small>User</small><br><small class="controls__note">The other organisation's Teams policies apply in its channels.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Join external shared channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowUserToParticipateInExternalSharedChannel $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external organisations can connect to shared channels through B2B direct connect</strong><br><small>Tenant</small><br><small class="controls__note">Body properties b2bDirectConnectInbound and b2bDirectConnectOutbound. Both organisations must allow it. At least Security Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › External Identities › Cross-tenant access settings › Organizational settings › organization › Inbound access › B2B direct connect › Customize settings › External users and groups › Access status <a href="https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/crossTenantAccessPolicy/partners/{tenant-id}</code> <a href="https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationpartner-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- All four Teams admin center settings live in one channels policy. Assign a custom policy with `Grant-CsTeamsChannelsPolicy`, review existing policies with `Get-CsTeamsChannelsPolicy`, and allow up to 24 hours for changes to take effect. In the new admin centre experience the policy is under Settings & policies > Custom Policies for users and groups > Teams.
- Inviting and joining external shared channels work only where a cross-organisation trust exists. B2B direct connect is blocked by default for all external tenants and works only when both organisations allow it, inbound and outbound. Microsoft's steps for adding an organisation in cross-tenant access settings start with signing in as at least a Security Administrator.
- Team owners can turn member creation of private channels on or off in the team's Settings tab, within what the policy allows.
- The `CsTeamsChannelsPolicy` parameters for Next Generation channels (such as `AllowCreateChannel` and `DefaultChannelTypeOnCreation`) have no effect yet.
- Which apps channel owners can add is governed by [agent and app management](/concepts/app-management/); only the tab capability of allowlisted apps is supported by default in shared channels.
- Watching: `Get-TenantPrivateChannelMigrationStatus` reports whether private channels have moved to the new compliance model, and actions covered by existing audit events are audited in shared channels.

## What to check

- Review the global channels policy and any custom ones for Create private channels, Create shared channels, Invite external users to shared channels and Join external shared channels.
- List the organisations in Entra cross-tenant access settings that allow B2B direct connect, inbound or outbound.
- Ask owners of shared channels to add a second owner from your organisation, so a departure does not leave the channel ownerless.
- Run `Get-TenantPrivateChannelMigrationStatus` to see whether private channels have moved to group compliance.

## Open questions

- Is there an admin report that lists every shared channel with external participants across the tenant?
- When will the Next Generation channel settings in `CsTeamsChannelsPolicy` take effect, and how will they relate to the current creation settings?

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: type is fixed; Risks and limits: The type cannot be changed later / behaviour: A channel's membership type cannot be changed after creation. | Found: You cannot update the `membershipType` value for an existing channel. | Fix: Add https://learn.microsoft.com/graph/api/channel-patch?view=graph-rest-1.0 to sources for membership-type immutability and https://learn.microsoft.com/microsoft-copilot-studio/guidance/channels for the separate meaning of Copilot Studio publishing channels. These are the supporting Microsoft pages relied on but not cited. | Source: https://learn.microsoft.com/graph/api/channel-patch?view=graph-rest-1.0
- [supported, minor] Cost and licensing: GCC High / availability: The Teams service description lists shared channels as unavailable in GCC High. | Found: | Channels - Shared | Yes | Yes | Yes | No | No | Yes^4^ | | Fix: Replace the cloud-availability sentence with: 'The Teams service description lists shared channels as unavailable in GCC High and DoD, while the app-development documentation says tab apps in shared channels are available in those environments.' Cite both the service description and https://learn.microsoft.com/microsoftteams/platform/build-apps-for-shared-private-channels, whose note states: 'Tab apps in shared channels are available in Government Community Cloud (GCC), GCC High, Department of Defense (DoD), and Teams operated by 21Vianet environments.' | Source: https://learn.microsoft.com/office365/servicedescriptions/teams-service-description
- [supported, minor] controls[4].note; Governance controls: Security Administrator / role: Microsoft's Entra portal instructions require at least Security Administrator to configure B2B direct connect cross-tenant settings. | Found: To configure cross-tenant access settings in the Microsoft Entra admin center, you need an account with at least the Security Administrator role. Teams administrators can read cross-tenant access settings, but they can't update these settings. | Fix: Replace 'At least Security Administrator.' in controls[4].note and the rendered row with 'The Entra portal guide requires at least Security Administrator; the Graph update reference also lists Teams Administrator, excluding identity synchronization settings.' Both statements are documented at https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect and https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationpartner-update?view=graph-rest-1.0. | Source: https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect
- [contradicted, minor] What to check: second owner; Governance controls table / consistency: The ownership control the checklist tells readers to set has a corresponding controls-table row. | Found: Ask owners of shared channels to add a second owner from your organisation, so a departure does not leave the channel ownerless. The table covers creation, external invitations, external participation and B2B direct connect, but not ownership. | Fix: Remove the What to check bullet beginning 'Ask owners of shared channels to add a second owner'. Keep the Ownerless shared channels explanation in Risks and limits; do not add a control row.
-->
