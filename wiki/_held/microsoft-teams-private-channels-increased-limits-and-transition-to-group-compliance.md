---
title: "Microsoft Teams: private channels move to group compliance, with higher limits and meetings (GCC, GCC High and DoD)"
slug: "microsoft-teams-private-channels-increased-limits-and-transition-to-group-compliance"
roadmapId: 500381
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "In GCC, GCC High and DoD, private channel messages move from members' mailboxes to the team's group mailbox, so team-level compliance policies apply. Compliance admins should rescope retention, hold and DLP policies now."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Channels - Private as available in GCC, GCC High and DoD. Microsoft publishes no separate licence or charge for the new limits or the storage change. eDiscovery holds need an eligible licence on every user whose content is preserved."
audiences: ["compliance","m365-admin","service-owner","change-adoption"]
tags: ["teams","channels","retention","ediscovery","purview","data-lifecycle-management","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 500381"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500381"
    kind: "roadmap"
  - title: "IT Admins - Private channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/private-channels"
    kind: "learn"
  - title: "Learn about retention for Microsoft Teams"
    url: "https://learn.microsoft.com/purview/retention-policies-teams"
    kind: "learn"
  - title: "Create and configure retention policies"
    url: "https://learn.microsoft.com/purview/create-retention-policies"
    kind: "learn"
  - title: "Finding content in Microsoft Teams in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-teams"
    kind: "learn"
  - title: "Create holds in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-hold-create"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "New enhancements in Private Channels in Microsoft Teams unlock their full potential"
    url: "https://techcommunity.microsoft.com/blog/microsoftteamsblog/new-enhancements-in-private-channels-in-microsoft-teams-unlock-their-full-potent/4438767"
    kind: "blog"
  - title: "Add-TeamChannelUser"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/add-teamchanneluser"
    kind: "learn"
  - title: "Which teams a Teams channel messages retention policy covers, and so their private channel messages after migration (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-retentioncompliancepolicy"
    kind: "learn"
  - title: "Which users can create private channels (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/teams-policies"
    kind: "learn"
  - title: "Which users can create private channels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    kind: "learn"
  - title: "Tenant progress of the private channel migration, including ownerless channels skipped (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/get-tenantprivatechannelmigrationstatus"
    kind: "learn"
videos: []
related: ["ediscovery","microsoft-purview-compliance-portal-data-loss-prevention-m365-groups-scoping-in-teams-dlp","microsoft-teams-identify-custom-apps-that-need-updates-for-teams-private-and-shared-channe","planner-tab-support-for-shared-and-private-channels-in-microsoft-teams-in-gcc-gcc-h-and-do"]
controls:
  - governs: "Which teams a Teams channel messages retention policy covers, and so their private channel messages after migration"
    scope: "group"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Static > Teams channel message"
      docs: "https://learn.microsoft.com/purview/create-retention-policies"
    api:
      kind: "powershell"
      call: "Set-RetentionCompliancePolicy -Identity <policy name> -AddTeamsChannelLocation <team>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-retentioncompliancepolicy"
    note: "Security & Compliance PowerShell. Covers private channel messages post-migration only; pre-migration messages stay under Teams private channel messages policies."
  - governs: "Which users can create private channels"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams policies > policy > Edit > Create private channels"
      docs: "https://learn.microsoft.com/microsoftteams/teams-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsChannelsPolicy -Identity <policy name> -AllowPrivateChannelCreation $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy"
    note: "Changes can take up to 24 hours. Team owners can further control member creation in each team's Settings tab."
  - governs: "Tenant progress of the private channel migration, including ownerless channels skipped"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Get-TenantPrivateChannelMigrationStatus"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/get-tenantprivatechannelmigrationstatus"
    note: "Read-only status check. Requires tenant administrator permissions."
  - governs: "Tenant-wide switch to defer or opt out of the private channel migration"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents the migration as a service-side rollout with a status cmdlet only."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-27T23:15:13"
changes:
  - date: "2026-12-01"
    note: "New briefing for the GCC, GCC High and DoD roadmap item on private channels moving to group compliance, with retention, channel policy and migration status controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the Teams admin center path for the private channel creation setting to include Edit, and noted that Add-TeamChannelUser is a Public Preview cmdlet."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 70 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 68
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "7a756634cf970b36dd1a18f5650e80e5"
---

## What's changing

Microsoft is moving where Teams stores private channel messages for compliance. Until the migration, compliance copies of private channel messages sit in each member's mailbox; afterwards they go to the team's group mailbox, as standard and shared channel messages already do. The [private channels admin page](https://learn.microsoft.com/microsoftteams/private-channels) states that compliance copies "are now delivered to the group mailbox (instead of mailbox of all private channel members)", and that newly created private channels are no longer created with a folder by default.

The roadmap item pairs the storage change with new limits: more than 30 private channels per team, up to the team's limit of 1,000 channels in total; up to 5,000 members per private channel instead of 250; and meetings scheduled in private channels. The Learn page says private channels now support channel meetings and count towards the 1,000-channel limit, but adds that this "excludes tenants in special cloud environments - for those tenants, the enhanced functionality comes later this year". Microsoft's [Teams blog post](https://techcommunity.microsoft.com/blog/microsoftteamsblog/new-enhancements-in-private-channels-in-microsoft-teams-unlock-their-full-potent/4438767) says special cloud migration "will happen in early 2026".

The migration runs without admin action. The blog says private channel data "will gradually move from user mailboxes to the team's group mailbox" and that migration can start and end at different times for each tenant. Private channels remain usable throughout, according to the reference for `Get-TenantPrivateChannelMigrationStatus`, the cmdlet that reports a tenant's progress.

This roadmap item (500381) covers GCC, GCC High and DoD, on Android, Desktop, iOS, Mac and Web. Its status is Rolling out, with a target of April CY2026. Microsoft lists the same feature for the Worldwide cloud under item 500380, targeted for October CY2025, without Web among its platforms.

## Why it matters

This change alters which compliance policies govern private channel conversations, and it happens whether or not anyone acts. Microsoft's retention documentation says that after migration the **Teams channel messages** location covers all channel messages, and private channels inherit retention settings from their parent team. A team whose standard channels keep messages for one year will apply that to its private channels too, whatever the user-scoped **Teams private channel messages** policy said. Older policies on that location keep applying to messages already in user mailboxes, so for a time two sets of rules cover one channel's history.

For government tenants the timing matters as much as the mechanism. The Learn page still says the higher limits come later for special clouds, and the record's April CY2026 target has passed. Check your own tenant's migration status rather than relying on dates, and rescope policies before the status reads Completed.

## Risk assessment

**Data exposure**
- A private channel can grow from 250 to 5,000 members, all of whom see the channel's full history; the private channels page says new members "can see all conversations (even old conversations)". Channel owners decide membership; no admin limit below 5,000 is documented.
- Retention policies scoped to users stop governing new private channel data. Microsoft's blog says "post-migration, new private channel data will be governed by policies of the group mailbox".

**Security & identity**
- The **Create private channels** setting in Teams policies decides who can create private channels. With up to 1,000 channels per team, it is the admin's main brake on their growth.
- Microsoft's blog asks compliance admins to update data loss prevention (DLP) policies, and the DLP policy used for optical character recognition, to include the team's group before migration. A DLP policy scoped only to users may miss new private channel messages until it is rescoped.

**Autonomy & actions**
- No change: the feature adds no automated action. Private channels with no owner are skipped by the migration, and the cmdlet reference says a tenant admin or Teams service admin can add an owner to unblock them.

**Change & support**
- Microsoft's pages describe the destination differently. The private channels and retention pages say group mailbox. The eDiscovery pages say compliance copies go to "the dedicated private channel mailbox", and the hold page says edits and deleted messages of users on hold stay in the user's preserved library folder until the hold expires. Expect eDiscovery managers to search both user and group mailboxes, as the blog advises, for any matter that spans the migration.
- Channel owners who were refused new private channels at 30 may now ask for more, and users will start scheduling private channel meetings.

## Cost and licensing

- **Licence:** the [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists **Channels - Private** as available in GCC, GCC High and DoD, as in the Business and Enterprise plans. Neither the roadmap item nor the private channels page names a separate licence for the higher limits or the storage change.
- **Meter:** Microsoft documents no meter or charge for this change.
- **Related compliance licensing:** the [Create holds in eDiscovery](https://learn.microsoft.com/purview/edisc-hold-create) page says eDiscovery holds "require an eligible license on every user whose content you preserve". Check that before extending holds to the members of larger private channels.
- **Indirect cost:** compliance admin time to create or rescope retention policies on the Teams channel messages location, update hold and DLP policies, and brief eDiscovery staff on where to search.

## Scope

- **Clouds:** this roadmap item lists GCC, GCC High and DoD. Worldwide is item 500380.
- **Platforms:** Android, Desktop, iOS, Mac and Web, per the record.
- **Release phase:** General Availability, status Rolling out, target April CY2026.
- **Who is affected:** every team with private channels. By default, any team owner or member can create a private channel; guests can't.
- **Rollout mechanics:** migration starts and ends at different times for each tenant. `Get-TenantPrivateChannelMigrationStatus` reports NotStarted, InProgress, Completed or RequiresAdminAttention, and needs tenant administrator permissions.
- **Files:** each private channel has its own SharePoint site, and the private channels page points to SharePoint retention for those sites.

## Governance guidance

### Before rollout
- Run `Get-TenantPrivateChannelMigrationStatus` (Teams admin) to see whether migration has started in your tenant.
- List the retention policies on the **Teams private channel messages** location and note their retention type and duration (compliance admin).
- Create a retention policy on the **Teams channel messages** location for the parent teams whose private channels need different retention, and exclude those teams from the existing channel policy (compliance admin).
- Decide whether the **Create private channels** setting in Teams policies should stay on for everyone, now that teams can hold many more of them (Teams admin).

### At rollout
- Re-run `Get-TenantPrivateChannelMigrationStatus` and, if it reports RequiresAdminAttention, add an owner to each ownerless channel still in use with `Add-TeamUser` and `Add-TeamChannelUser`. The [Add-TeamChannelUser reference](https://learn.microsoft.com/powershell/module/microsoftteams/add-teamchanneluser) marks this cmdlet as part of the Public Preview version of the Teams PowerShell module.
- Tell eDiscovery managers to search both members' mailboxes and the team's group mailbox for private channel content that spans the migration.
- Tell channel owners about the new limits and channel meetings, and that new members see the full channel history.

### After rollout
- Confirm that `Get-TenantPrivateChannelMigrationStatus` reports Completed, and record the MigrationCompletionTimeStamp as the cut-over date for compliance work.
- Review the parent teams' **Teams channel messages** retention policies with private channels in mind.
- Keep the old **Teams private channel messages** policies until the content they cover has expired, since they still apply to pre-migration messages.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which teams a Teams channel messages retention policy covers, and so their private channel messages after migration</strong><br><small>Group</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Covers private channel messages post-migration only; pre-migration messages stay under Teams private channel messages policies.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Policies › Retention policies › New retention policy › Static › Teams channel message <a href="https://learn.microsoft.com/purview/create-retention-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-RetentionCompliancePolicy -Identity &lt;policy name&gt; -AddTeamsChannelLocation &lt;team&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-retentioncompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can create private channels</strong><br><small>User</small><br><small class="controls__note">Changes can take up to 24 hours. Team owners can further control member creation in each team's Settings tab.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Create private channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowPrivateChannelCreation $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant progress of the private channel migration, including ownerless channels skipped</strong><br><small>Tenant</small><br><small class="controls__note">Read-only status check. Requires tenant administrator permissions.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-TenantPrivateChannelMigrationStatus</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/get-tenantprivatechannelmigrationstatus" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to defer or opt out of the private channel migration</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents the migration as a service-side rollout with a status cmdlet only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Retention:** after migration, the **Teams channel messages** location covers private channel messages and private channels inherit the parent team's settings. A different rule for private channels means a separate policy for their parent teams. Because of the principles of retention, those teams may also need excluding from the existing policy.
- **Holds and DLP:** Microsoft's blog asks compliance admins to update hold policies to include the team's Microsoft 365 group mailbox as well as user mailboxes, and to update DLP policies to include the team's group. The [Create holds in eDiscovery](https://learn.microsoft.com/purview/edisc-hold-create) page documents placing a hold on the mailbox associated with a team or Microsoft 365 group.
- **Roles:** Set-RetentionCompliancePolicy runs in Security & Compliance PowerShell and needs Purview permissions. Get-TenantPrivateChannelMigrationStatus needs tenant administrator permissions. Teams policy changes can take up to 24 hours to apply.
- **Membership:** team owners can turn member creation of private channels on or off in each team's **Settings** tab, within the limits the admin policy sets.

## Open questions

- When does migration start and finish for GCC, GCC High and DoD tenants, given that the Learn page still says special clouds get the higher limits later? Watch Message center and the [private channels page](https://learn.microsoft.com/microsoftteams/private-channels).
- Do the higher channel and member limits and channel meetings arrive as soon as a tenant's migration status reads Completed, or separately? The Learn page does not say.
- Which mailbox should eDiscovery target for post-migration private channel messages: the group mailbox the private channels and retention pages name, or the dedicated private channel mailbox the eDiscovery pages name?
- How do adaptive retention scopes treat private channels after migration? Microsoft's retention page describes inheritance only for the parent team.

<!-- rationale
risk: Medium. After migration, new private channel messages fall under the parent team's Teams channel messages retention policy, not the user-scoped policies that covered them before, so coverage changes unless compliance admins rescope.
cost: Low. Private channels are part of the Teams plans for GCC, GCC High and DoD; Microsoft publishes no separate charge. The cost is compliance admin time to rescope policies and brief eDiscovery staff.
impact: Medium. Compliance, eDiscovery and Teams admins carry the work; channel owners notice the higher channel and member limits and channel meetings.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: adaptive retention scopes / absence: The treatment of private channel messages under adaptive retention scopes after migration remains an unanswered governance question. | Found: Microsoft 365 Groups - applies to: ... Teams channel messages (standard, shared, and private post-migration) | Fix: Remove the final Open questions bullet: Microsoft's Adaptive scopes page explicitly lists post-migration private channel messages under the Microsoft 365 Groups adaptive scope type. | Source: https://learn.microsoft.com/purview/purview-adaptive-scopes
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope / record: Microsoft lists the same feature for Worldwide under roadmap item 500380. | Found: Record 500380: "title": "Microsoft Teams: Private channels increased limits and transition to group compliance"; "clouds": ["Worldwide (Standard Multi-Tenant)"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=500380 to sources for the Worldwide item, target and platform comparison.
- [supported, minor] controls[0].ui / admin-path: The printed Purview route reaches the static Teams channel message retention location. | Found: If you chose Static: On the Choose locations to apply the policy page, select one or more locations: ... Teams channel message ... By default, all teams and all users are selected, but you can refine this by selecting the Choose and Exclude options. | Fix: Expand the route to Microsoft Purview portal > Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Assign admin units > Full directory > Choose the type of retention policy to create > Static > Choose locations to apply the policy > Teams channel message > Choose > team. The current route reaches the correct location but omits wizard page labels and stops before selecting the teams the row says it governs. | Source: https://learn.microsoft.com/purview/create-retention-policies
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist tells administrators to inventory existing Teams private channel messages retention policies, but the table has no control row covering that location. | Found: List the retention policies on the Teams private channel messages location ... [Table:] Which teams a Teams channel messages retention policy covers ... Covers private channel messages post-migration only | Fix: The Before rollout step beginning 'List the retention policies on the Teams private channel messages location' has no corresponding control row; the existing retention row explicitly covers the post-migration location only.
-->
