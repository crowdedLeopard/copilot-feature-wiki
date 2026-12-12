---
kind: "concept"
title: "Teams messaging policy: which chat and channel messaging features does each user get?"
slug: "messaging-policy"
summary: "A Teams messaging policy is a named set of Teams admin centre settings that turns chat and channel messaging features, such as chat itself, deleting and editing sent messages, custom emojis and Viva Engage experiences, on or off for the users and groups it is assigned to."
created: "2026-12-12"
updated: "2026-12-12"
version: 1
tags: ["messaging-policy","teams","policy","admin-controls","powershell","emoji","viva-engage"]
covers: []
sources:
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Grant-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Assign policies to users and groups"
    url: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Custom emojis in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-custom-emojis"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "Manage Viva Engage experiences in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    kind: "learn"
related: ["microsoft-viva-engage-communities-in-microsoft-teams","microsoft-teams-add-emoji-updated-keyboard-shortcut","meeting-policy","calling-policy","user-reported-messages"]
controls:
  - governs: "Settings held in a messaging policy (global or custom)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Edit"
      docs: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -<parameter> <value>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "Teams Administrator. Without -Identity the cmdlet modifies the global policy."
  - governs: "Whether users can chat"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Edit > Chat"
      docs: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -AllowUserChat $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "Applies to users holding the policy."
  - governs: "Whether users can delete their own sent messages"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Edit > Delete sent messages"
      docs: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -AllowUserDeleteMessage $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "Edit sent messages (-AllowUserEditMessage) and Owners can delete sent messages (-AllowOwnerDeleteMessage) are separate settings."
  - governs: "Which group receives a messaging policy, and its rank"
    scope: "group"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > Group policy assignment > Add group"
      docs: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    api:
      kind: "powershell"
      call: "Grant-CsTeamsMessagingPolicy -Group <group> -PolicyName <policy name> -Rank <rank>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsmessagingpolicy"
    note: "Direct members only; a direct user assignment overrides it. Rank 1 is highest."
  - governs: "Which messaging policy an individual user holds"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Assign users"
      docs: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    api:
      kind: "powershell"
      call: "Grant-CsTeamsMessagingPolicy -Identity <user> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsmessagingpolicy"
    note: "Takes precedence over group and global assignments."
  - governs: "Which users can upload (create) custom emojis"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Edit > Upload custom emojis"
      docs: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity <policy name> -CreateCustomEmojis $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "On by default. Delete custom emojis (-DeleteCustomEmojis) is off by default except for admins."
  - governs: "Whether custom emojis and reactions can be used across the tenant"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging Settings > Custom emojis > use custom emojis"
      docs: "https://learn.microsoft.com/microsoftteams/teams-custom-emojis"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -CustomEmojis $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "A Messaging settings switch, not a policy setting. On by default."
  - governs: "Whether users can use Viva Engage experiences in their chats"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Messaging policies > policy > Edit > Viva Engage experiences in Teams"
      docs: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    api: null
    note: "No parameter for this setting is listed in the Set-CsTeamsMessagingPolicy reference."
  - governs: "Whether Viva Engage communities appear in Teams for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Settings & policies > Global (Org-wide default) settings > Messaging > Viva Engage > communities in Teams"
      docs: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -Communities Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "Messaging settings, not policy. The reference says the parameter is not fully released and has no effect yet. Storylines in Teams has its own toggle in the same section."
confidence: "high"
dependents: 7
changes:
  - date: "2026-12-12"
    note: "New concept page explaining Teams messaging policies, how they are assigned, and how they differ from tenant-wide Messaging settings."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 80 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 75
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "f8f513be9ebcbbce0e7692a6b2e2bd6d"
---

## What it is

A Teams messaging policy decides which chat and channel messaging features a user has in Microsoft Teams: whether they can chat at all, whether they can edit or delete what they sent, and whether extras such as Giphys, read receipts, voice and video messages, custom emojis and Viva Engage experiences are available. Every user holds exactly one.

### How it works

Teams creates a **Global (Org-wide default)** policy automatically, and every user gets it unless an administrator assigns a custom policy. Administrators edit the global policy or create custom ones under **Messaging policies** in the Teams admin center, or with `Set-CsTeamsMessagingPolicy` in the Teams PowerShell module.

A custom policy reaches users in one of three ways:

| Assignment | How it is made | Precedence |
| --- | --- | --- |
| Direct, to a user | Assign users on the policy, or `Grant-CsTeamsMessagingPolicy -Identity` | Wins over any group assignment |
| To a group | Group policy assignment tab, with a rank | Highest rank (1) wins among a user's groups |
| Global | Applies to anyone with neither | Fallback |

Group assignments reach direct members only, not members of nested groups.

### Policy settings and messaging settings

The briefings that carry this tag use it for two different things. The **messaging policy** is per user. The **Messaging settings** page (under Settings & policies > Global (Org-wide default) settings) holds tenant-wide switches, scripted with `Set-CsTeamsMessagingConfiguration`. Some features have a switch in both: custom emojis are turned on or off for the whole tenant in Messaging settings, while the policy decides who can upload and delete them. Viva Engage communities and storylines in Teams are turned on or off in Messaging settings; the policy carries a separate **Viva Engage experiences in Teams** setting. An example is [Viva Engage communities in Teams](/features/microsoft-viva-engage-communities-in-microsoft-teams/).

## Why it matters

The messaging policy is where an organisation decides how chat behaves for different populations: whether sent messages can be altered or removed, whether some users cannot start chats, and which consumer-style extras appear. Microsoft's own example is a custom policy that keeps sent messages intact by turning off owner deletion, user deletion and editing.

Left alone, everyone holds the global policy, so one change to it reaches every user without a direct or group assignment. Several features arrive switched on: Delete chat and Upload custom emojis are on by default, and Viva Engage communities and storylines are enabled by default across the organisation.

## Cost and licensing

Microsoft documents no separate licence or charge for messaging policies themselves. Some settings depend on other licences:

- **Report a security concern** works in organisations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR.
- **Viva Engage experiences in Teams** need, per user, a Microsoft 365 licence, a Microsoft Teams licence and access to Viva Engage; storyline announcements and analytics need a Viva Engage Premium licence.

## Risks and limits

- **One policy per user.** A user can hold only one messaging policy, so a setting cannot be layered on from a second policy; a direct assignment also blocks any group assignment until it is removed.
- **Nested groups are ignored.** Group assignments reach direct members only, so users in nested groups silently keep the global policy.
- **Unranked group assignments come last.** An assignment made without a rank gets the lowest ranking.
- **Changes may not show at once.** Microsoft notes a reboot may be necessary for a policy change to sync.
- **Policies in use cannot be deleted.** Every assigned user must be moved to another policy first.
- **Read receipts "on for everyone" needs uniform policies.** It holds tenant-wide only if there is one policy or all policies use the same read receipts setting.
- **eDiscovery gaps.** Read receipts and audio messages are not captured in eDiscovery reporting, so allowing voice messages creates content that eDiscovery does not report.
- **Giphys and URL previews also need Optional Connected Experiences**; turning on the policy setting alone does not enable them.
- **Team and channel owners can override some settings**, such as Giphys, at team or channel level.
- **Custom emojis** are capped at 5,000 per tenant, are not available to EDU tenants, can take up to 24 hours to disappear after deletion, and can be opened by any Entra-authenticated user who has the content URL and image ID.
- **Viva Engage experiences in Teams** are not available for EDU tenants, GCC or GCC-H, or for organisations using Engage segmentation.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Settings held in a messaging policy (global or custom)</strong><br><small>Tenant</small><br><small class="controls__note">Teams Administrator. Without -Identity the cmdlet modifies the global policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Edit <a href="https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -&lt;parameter&gt; &lt;value&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can chat</strong><br><small>User</small><br><small class="controls__note">Applies to users holding the policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Edit › Chat <a href="https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -AllowUserChat $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can delete their own sent messages</strong><br><small>User</small><br><small class="controls__note">Edit sent messages (-AllowUserEditMessage) and Owners can delete sent messages (-AllowOwnerDeleteMessage) are separate settings.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Edit › Delete sent messages <a href="https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -AllowUserDeleteMessage $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which group receives a messaging policy, and its rank</strong><br><small>Group</small><br><small class="controls__note">Direct members only; a direct user assignment overrides it. Rank 1 is highest.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › Group policy assignment › Add group <a href="https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsMessagingPolicy -Group &lt;group&gt; -PolicyName &lt;policy name&gt; -Rank &lt;rank&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which messaging policy an individual user holds</strong><br><small>User</small><br><small class="controls__note">Takes precedence over group and global assignments.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Assign users <a href="https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsMessagingPolicy -Identity &lt;user&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can upload (create) custom emojis</strong><br><small>User</small><br><small class="controls__note">On by default. Delete custom emojis (-DeleteCustomEmojis) is off by default except for admins.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Edit › Upload custom emojis <a href="https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity &lt;policy name&gt; -CreateCustomEmojis $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether custom emojis and reactions can be used across the tenant</strong><br><small>Tenant</small><br><small class="controls__note">A Messaging settings switch, not a policy setting. On by default.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging Settings › Custom emojis › use custom emojis <a href="https://learn.microsoft.com/microsoftteams/teams-custom-emojis" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -CustomEmojis $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use Viva Engage experiences in their chats</strong><br><small>User</small><br><small class="controls__note">No parameter for this setting is listed in the Set-CsTeamsMessagingPolicy reference.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging policies › policy › Edit › Viva Engage experiences in Teams <a href="https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Viva Engage communities appear in Teams for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Messaging settings, not policy. The reference says the parameter is not fully released and has no effect yet. Storylines in Teams has its own toggle in the same section.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Settings &amp; policies › Global (Org-wide default) settings › Messaging › Viva Engage › communities in Teams <a href="https://learn.microsoft.com/microsoftteams/teams-viva-experiences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -Communities Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's role table lists "Manage messaging, including messaging policies" under Teams Administrator; Teams Reader can read the Teams admin center but not change it. The Teams Communications Administrator's listed tasks are meetings and calling, not messaging.

The tenant-wide Messaging settings switches sit above the policy: with custom emojis turned off there, the Upload custom emojis policy setting has nothing to grant. Turning off storylines in Teams removes them from Teams only; they stay in Viva Engage unless turned off in the Viva Engage admin settings. The `-Communities` parameter of `Set-CsTeamsMessagingConfiguration` is documented as not yet fully released and having no effect, so use the admin centre toggle. The Teams PowerShell reference for `Set-CsTeamsMessagingPolicy` lists no parameter for the Viva Engage experiences setting.

See [Teams meeting policy](/concepts/meeting-policy/) and [Teams calling policy](/concepts/calling-policy/) for the policies that govern meetings and calls, which use the same assignment rules.

## What to check

- Review the Global (Org-wide default) messaging policy, because it applies to every user without another assignment.
- List direct assignments that stop group assignments from taking effect, and remove those that are not intended.
- Confirm group assignment ranks and that target users are direct members of the assigned groups.
- Decide whether Delete sent messages, Edit sent messages and Owners can delete sent messages suit your record-keeping needs.
- Check who can upload custom emojis, and whether custom emojis should be on for the tenant at all.
- Check the Viva Engage communities and storylines toggles in Messaging settings, and the Viva Engage experiences in Teams policy setting.

## Open questions

- The admin centre says turning off Chat disables new one-on-one and group chats, while the PowerShell reference says `-AllowUserChat $false` prohibits all chat. Which describes existing chats and meeting chat?
- When will the `-Communities` parameter take effect, and will the Viva Engage experiences policy setting get a PowerShell parameter?
- How long does a messaging policy change take to reach clients when no reboot is done?

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[8].api; Governance controls table / command: Set-CsTeamsMessagingConfiguration -Communities Disabled is the automation operation that controls whether communities appear in Teams. | Found: This feature has not been fully released yet, so the setting will have no effect. | Fix: Set controls[8].api to null and render that side as Not yet documented. Retain the note that the documented -Communities parameter has no effect yet and that the admin-centre toggle is the available control; a no-effect parameter is not working automation for this setting. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration
- [contradicted, blocker] What it is, How it works, second sentence / command: Administrators can create custom messaging policies with Set-CsTeamsMessagingPolicy. | Found: This cmdlet updates a Teams messaging policy. | Fix: Replace the sentence with: 'Administrators edit the global policy or create custom ones under Messaging policies in the Teams admin center. Set-CsTeamsMessagingPolicy in the Teams PowerShell module updates an existing messaging policy.' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy
- [contradicted, blocker] Risks and limits, Nested groups are ignored / behaviour: Users in nested groups necessarily keep the global policy when a parent-group assignment does not propagate to them. | Found: A policy that's directly assigned to a user takes precedence over any other policy of the same type that's assigned to a group. | Fix: Replace the bullet with: 'Nested groups are ignored. Group assignments reach direct members only, not members of nested groups.' Remove the unconditional statement that nested-group members keep the global policy; their effective policy still follows direct-assignment and other qualifying group-assignment precedence. | Source: https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups
- [unsupported, blocker] Risks and limits, Team and channel owners / role: Team and channel owners can override messaging-policy settings such as Giphys. | Found: Searched: "Giphy" "override" "messaging policy". Read messaging-policies-in-teams and Set-CsTeamsMessagingPolicy. Microsoft says owners can also configure some settings, not that they can override the administrator's messaging policy. | Fix: Replace the bullet with: 'Some settings, such as using Giphys, can also be configured at the team level by team owners and at the private or shared channel level by channel owners.' This is the narrower statement at https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] What to check, fourth and sixth bullets; Governance controls table / consistency: Every control the checklist asks readers to review has its own controls-table row. | Found: What to check names 'Edit sent messages', 'Owners can delete sent messages' and 'storylines toggles'. The table mentions these only in other rows' notes, not as their own control rows. | Fix: Narrow the fourth checklist bullet to 'Decide whether Delete sent messages suits your record-keeping needs.' Narrow the final bullet to 'Check the Viva Engage communities toggle in Messaging settings, and the Viva Engage experiences in Teams policy setting.' Do not add control rows as part of this correction.
-->
