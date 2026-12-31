---
title: "Microsoft Teams: private channels move to group compliance, with higher limits and meetings (Worldwide)"
slug: "microsoft-teams-private-channels-increased-limits-and-transition-to-group-complianc-500380"
roadmapId: 500380
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "In the Worldwide cloud, private channel messages move from members' mailboxes to the team's group mailbox, so team-level retention, hold and DLP policies govern them. Compliance admins should rescope those policies and check migration status."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "October CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Channels - Private as available in Teams Business and Enterprise plans. Microsoft publishes no separate licence or charge for the new limits or the storage change."
audiences: ["compliance","m365-admin","service-owner","change-adoption"]
tags: ["teams","channels","retention","ediscovery","purview","data-lifecycle-management","microsoft-365-groups","dlp"]
sources:
  - title: "IT Admins - Private channels in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/private-channels"
    kind: "learn"
  - title: "Limits and specifications for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/limits-specifications-teams"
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
  - title: "Feature reference for Content search"
    url: "https://learn.microsoft.com/purview/ediscovery-content-search-reference"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "New enhancements in Private Channels in Microsoft Teams unlock their full potential"
    url: "https://techcommunity.microsoft.com/blog/microsoftteamsblog/new-enhancements-in-private-channels-in-microsoft-teams-unlock-their-full-potent/4438767"
    kind: "blog"
  - title: "Microsoft 365 Roadmap item 500380"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=500380"
    kind: "roadmap"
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
related: ["microsoft-teams-private-channels-increased-limits-and-transition-to-group-compliance","ediscovery","microsoft-purview-compliance-portal-data-loss-prevention-m365-groups-scoping-in-teams-dlp","microsoft-teams-identify-custom-apps-that-need-updates-for-teams-private-and-shared-channe"]
controls:
  - governs: "Which teams a Teams channel messages retention policy covers, and so their private channel messages after migration"
    scope: "group"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Full directory > Static > Choose locations to apply the policy > Teams channel message > Choose"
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
    note: "Changes may take 24 hours. Team owners can further control member creation in each team's Settings tab."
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
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-10-28T23:15:02"
changes:
  - date: "2026-12-03"
    note: "New briefing for the Worldwide roadmap item on private channels moving to group compliance, with retention, channel policy and migration status controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 70
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "797cb837b4220b195ff382941b08f99b"
---

## What's changing

Microsoft is moving where Teams keeps compliance copies of private channel messages, from each member's mailbox to the team's group mailbox. The [private channels admin page](https://learn.microsoft.com/microsoftteams/private-channels) states that compliance copies "are now delivered to the group mailbox (instead of mailbox of all private channel members)", and that newly created private channels "will not be created with a folder by default". The roadmap item describes the destination as "a dedicated, internal mailbox per channel like shared channels"; Microsoft's retention documentation calls it the group mailbox.

The roadmap item pairs the storage change with new limits: more than 30 private channels per team, up to the team's limit of 1,000 channels in total; up to 5,000 members per private channel instead of 250; and meetings scheduled in private channels. The [Teams limits page](https://learn.microsoft.com/microsoftteams/limits-specifications-teams) now lists 5000 members per private channel, and private channels as included in the overall limit of 1,000 per team. The private channels page says private channels now support channel meetings, and excludes only tenants in special cloud environments from this.

The migration runs without admin action. Microsoft's [Teams blog post](https://techcommunity.microsoft.com/blog/microsoftteamsblog/new-enhancements-in-private-channels-in-microsoft-teams-unlock-their-full-potent/4438767) says migration was scheduled to begin in early October 2025 and expected to complete by the end of December 2025 for the worldwide cloud, that it can start or end at different times for each tenant, and that private channels can be used throughout.

This roadmap item (500380) covers the Worldwide cloud on Android, Desktop, iOS and Mac, released to General Availability and Targeted Release. Its status is Rolling out, with a target of October CY2025. Microsoft lists the same feature for GCC, GCC High and DoD under item 500381, targeted for April CY2026 and with Web among its platforms.

## Why it matters

This change alters which compliance policies govern private channel conversations, and it happens whether or not anyone acts. Microsoft's retention documentation says that after migration the **Teams channel messages** location applies to all channel messages, and private channels inherit retention settings from their parent team. A team whose standard channels keep messages for one year applies that to its private channels too, whatever the user-scoped **Teams private channel messages** policy said. Older policies on that location keep enforcing their settings, so for a time two sets of rules cover one channel's history.

The Teams blog asks compliance admins to apply retention, legal hold, DLP, eDiscovery and OCR policies to the team's group scope before migration begins. With the Worldwide target now more than a year past, many tenants will already be migrated: check your own status with the PowerShell cmdlet and rescope anything still scoped only to users.

## Risk assessment

**Data exposure**
- A private channel can grow to 5,000 members, and the private channels page says new members "can see all conversations (even old conversations)". Channel owners decide membership; Microsoft documents no admin limit on member count below 5,000.
- Retention policies scoped to users stop governing new private channel data. The blog says "post-migration, new private channel data will be governed by policies of the group mailbox".

**Security & identity**
- The **Create private channels** setting in Teams policies decides who can create private channels. With up to 1,000 channels per team, it is the admin's main brake on their growth.
- The blog asks compliance admins to update DLP policies, and the DLP policy used for optical character recognition (OCR), to include the team's group. A DLP policy scoped only to users may miss new private channel messages until it is rescoped.

**Autonomy & actions**
- No change: the feature adds no automated action. Private channels with no owner are skipped by the migration, and the cmdlet reference says a tenant admin or Teams service admin can add an owner to unblock migration.

**Change & support**
- Microsoft's pages describe the destination differently. The private channels and retention pages say group mailbox. The [eDiscovery Teams page](https://learn.microsoft.com/purview/edisc-search-teams) says compliance copies "go to the dedicated private channel mailbox", and the Content search reference still says private channel content "is stored in each user's mailbox". The blog advises searching both user and group mailboxes for full eDiscovery.
- Channel owners who hit the 30 private channel limit may now ask for more, and users will start scheduling private channel meetings.

## Cost and licensing

- **Licence:** the [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists **Channels - Private** as available in Teams Business plans and Teams Enterprise plans. Neither the roadmap item nor the private channels page names a separate licence for the higher limits or the storage change.
- **Meter:** Microsoft documents no meter or charge for this change at the time of writing (December 2026).
- **Indirect cost:** compliance admin time to create or rescope retention policies on the Teams channel messages location, update hold and DLP policies, and brief eDiscovery staff on where to search.

## Scope

- **Clouds:** this roadmap item lists Worldwide (Standard Multi-Tenant). GCC, GCC High and DoD are item 500381.
- **Platforms:** Android, Desktop, iOS and Mac, per the record.
- **Release phase:** General Availability and Targeted Release; status Rolling out; target October CY2025.
- **Who is affected:** every team with private channels. By default, any team owner or team member can create a private channel; guests can't.
- **Rollout mechanics:** migration starts and ends at different times for each tenant. `Get-TenantPrivateChannelMigrationStatus` reports NotStarted, InProgress, Completed or RequiresAdminAttention, and requires tenant administrator permissions.
- **Files:** each private channel has its own SharePoint site, and the private channels page points to SharePoint retention for those sites.

## Governance guidance

### Before rollout
- Run `Get-TenantPrivateChannelMigrationStatus` (Teams admin) to see whether migration has started or completed in your tenant.
- Create a retention policy on the **Teams channel messages** location for the parent teams whose private channels need different retention, and exclude those teams from the existing channel policy (compliance admin).
- Decide whether the **Create private channels** setting in Teams policies should stay on for everyone, now that teams can hold many more private channels (Teams admin).

### At rollout
- Re-run `Get-TenantPrivateChannelMigrationStatus` and review any channels reported under RequiresAdminAttention.
- Tell eDiscovery managers to search both members' mailboxes and the team's group mailbox for private channel content that spans the migration.
- Tell channel owners about the new limits and channel meetings, and that new members see the full channel history.

### After rollout
- Confirm that `Get-TenantPrivateChannelMigrationStatus` reports Completed, and record the MigrationCompletionTimeStamp as the cut-over date for compliance work.
- Review the parent teams' **Teams channel messages** retention policies with private channels in mind.
- Keep the old **Teams private channel messages** policies in place, since they continue to enforce their settings on pre-migration messages.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which teams a Teams channel messages retention policy covers, and so their private channel messages after migration</strong><br><small>Group</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Covers private channel messages post-migration only; pre-migration messages stay under Teams private channel messages policies.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Policies › Retention policies › New retention policy › Full directory › Static › Choose locations to apply the policy › Teams channel message › Choose <a href="https://learn.microsoft.com/purview/create-retention-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-RetentionCompliancePolicy -Identity &lt;policy name&gt; -AddTeamsChannelLocation &lt;team&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-retentioncompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can create private channels</strong><br><small>User</small><br><small class="controls__note">Changes may take 24 hours. Team owners can further control member creation in each team's Settings tab.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams policies › policy › Edit › Create private channels <a href="https://learn.microsoft.com/microsoftteams/teams-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsChannelsPolicy -Identity &lt;policy name&gt; -AllowPrivateChannelCreation $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamschannelspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant progress of the private channel migration, including ownerless channels skipped</strong><br><small>Tenant</small><br><small class="controls__note">Read-only status check. Requires tenant administrator permissions.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-TenantPrivateChannelMigrationStatus</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/get-tenantprivatechannelmigrationstatus" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to defer or opt out of the private channel migration</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents the migration as a service-side rollout with a status cmdlet only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Retention:** after migration, the **Teams channel messages** location covers private channel messages and private channels inherit the parent team's settings. Microsoft's retention page says a different rule for private channels needs a separate policy for their parent teams and, because of the principles of retention, you might also need to exclude those teams from the existing channel policy (`Set-RetentionCompliancePolicy` has an `-AddTeamsChannelLocationException` parameter for this).
- **Holds and DLP:** Microsoft's blog asks compliance admins to update hold policies to include the team's Microsoft 365 group mailbox as well as user mailboxes, and DLP policies to include the team's group.
- **Roles:** `Set-RetentionCompliancePolicy` runs in Security & Compliance PowerShell and needs Purview permissions. `Get-TenantPrivateChannelMigrationStatus` requires tenant administrator permissions. Teams policy changes may take 24 hours to take effect.
- **Team owners:** within the admin policy, team owners can turn member creation of private channels on or off in each team's **Settings** tab.

## Open questions

- Do the higher channel and member limits and channel meetings arrive as soon as a tenant's migration status reads Completed, or separately? The private channels page does not say; watch Message center and the [private channels page](https://learn.microsoft.com/microsoftteams/private-channels).
- Which mailbox should eDiscovery target for post-migration private channel messages: the group mailbox the private channels and retention pages name, or the dedicated private channel mailbox the eDiscovery page names?
- When will Microsoft mark this Worldwide item as Launched, given that its October CY2025 target and the blog's December 2025 completion estimate have passed?

<!-- rationale
risk: Medium. After migration, new private channel messages fall under the parent team's Teams channel messages retention policy rather than the user-scoped policies that covered them before, so coverage changes unless compliance admins rescope.
cost: Low. Private channels are listed in the Teams Business and Enterprise plans, and Microsoft publishes no separate charge for this change. The cost is compliance admin time to rescope retention, hold and DLP policies.
impact: Medium. Compliance, eDiscovery and Teams admins carry the work; channel owners notice the higher channel and member limits and channel meetings.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Security & identity / behaviour: Private channels count within the overall limit of 1,000 channels per team. | Found: | Number of Private channels per team | Included into the overall support limit of 1,000 (includes deleted channels) | Fix: Add to the limits sentence: 'Deleted channels count toward this total during their 30-day recovery window.' | Source: https://learn.microsoft.com/microsoftteams/limits-specifications-teams
- [supported, minor] What's changing; Risk assessment: Change & support; Governance guidance / behaviour: The private channels page says private channels now support channel meetings. | Found: Private channels now support channel meetings and are no longer limited to 30 channels per team. | Fix: After the meeting-support sentence add: 'The channel comparison table still lists scheduled meetings as unsupported for private channels; Microsoft documentation is inconsistent.' Cite https://learn.microsoft.com/microsoftteams/teams-channels-overview, whose Scheduled meetings row says Yes / No / Yes. Add that page to sources; it also supports the Teams administrator role mentioned in the guidance. | Source: https://learn.microsoft.com/microsoftteams/private-channels
- [supported, minor] What's changing; Scope: Clouds / record: Separate roadmap item 500381 covers these enhancements for GCC, GCC High and DoD. | Found: "id": 500381; "title": "Microsoft Teams: Private channels increased limits and transition to group compliance"; "clouds": ["GCC", "GCC High", "DoD"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=500381 to sources for the government-cloud statements, their April CY2026 target and their Web platform.
- [supported, minor] Why it matters; Risk assessment: Security & identity / applicability: The blog asks administrators to update the DLP policy used for OCR to include groups before migration. | Found: Before migration, modify the corresponding DLP policy that needs be applied for OCR to private channels and change locations to all users and groups. | Fix: Replace the OCR clause with: 'For OCR, the blog asks administrators to modify the corresponding DLP policy before migration and change locations to all users and groups.' | Source: https://techcommunity.microsoft.com/blog/microsoftteamsblog/new-enhancements-in-private-channels-in-microsoft-teams-unlock-their-full-potent/4438767
- [supported, minor] Risk assessment: Change & support / behaviour: The Content search reference says private channel content is stored in each user's mailbox. | Found: The guidance in this article only applies to organizations hosted in Microsoft 365 operated by 21Vianet (China). ... Content from private channels is stored in each user's mailbox, not the team mailbox. | Fix: Replace the Content search clause with: 'The legacy Content search reference, whose guidance now applies only to Microsoft 365 operated by 21Vianet (China), says private channel content is stored in each user's mailbox.' | Source: https://learn.microsoft.com/purview/ediscovery-content-search-reference
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Purview route reaches the team selector for a static Teams channel message retention policy. | Found: For the Assign admin units page, keep the default of Full directory. ... For the Choose the type of retention policy to create page, select Adaptive or Static ... refine this by selecting the Choose and Exclude options. | Fix: Use 'Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy > Assign admin units > Full directory > Choose the type of retention policy to create > Static > Choose locations to apply the policy > Teams channel message > Choose'. The omitted steps are wizard page headings. | Source: https://learn.microsoft.com/purview/create-retention-policies
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Teams admin center > Teams > Teams policies > policy > Edit > Create private channels reaches the private channel creation setting. | Found: go to Teams > Teams policies. ... Select the policy by clicking to the left of the policy name, and then click Edit. ... To access this policy in the new experience, navigate to Settings & policies -> Custom Policies for users and groups -> Teams. | Fix: Keep the documented existing route, and add to controls[1].note: 'In the new Teams admin experience, the policy is under Settings & policies > Custom Policies for users and groups > Teams.' | Source: https://learn.microsoft.com/microsoftteams/teams-policies
-->
