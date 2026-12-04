---
kind: "concept"
title: "Teams external access: which outside organisations can your users chat, call and meet with?"
slug: "external-access"
summary: "Teams external access (federation) lets users find, chat, call and meet with people in other organisations who use Microsoft identities. Administrators use it to decide which domains are trusted or blocked, and which users may communicate externally."
created: "2026-12-04"
updated: "2026-12-04"
version: 1
tags: ["external-access","teams","guest-access","tenant-allow-block-list","defender-for-office-365","powershell","cross-tenant","admin-controls"]
covers: []
sources:
  - title: "IT Admins - Manage external meetings and chat with people and organizations using Microsoft identities"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Set-CsTenantFederationConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    kind: "learn"
  - title: "Grant-CsExternalAccessPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csexternalaccesspolicy"
    kind: "learn"
  - title: "Set-CsExternalAccessPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csexternalaccesspolicy"
    kind: "learn"
  - title: "Set-CsTeamsExternalAccessConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration"
    kind: "learn"
  - title: "Block domains and addresses in Microsoft Teams using the Tenant Allow/Block List"
    url: "https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure"
    kind: "learn"
  - title: "About administrator roles in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/add-users/about-admin-roles"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Use guest access and external access to collaborate with people outside your organization"
    url: "https://learn.microsoft.com/microsoftteams/communicate-with-users-from-other-organizations"
    kind: "learn"
  - title: "Unified external collab settings management"
    url: "https://learn.microsoft.com/microsoftteams/unified-external-collab-settings-management-experience"
    kind: "learn"
related: ["guest-access","meeting-policy","auditing","microsoft-teams-external-group-chat-policy-enforcements-for-max-two-orgs","microsoft-teams-external-domains-anomalies-report","microsoft-teams-simplified-controls-to-manage-external-collaboration","microsoft-teams-share-file-in-chat-with-external-users"]
controls:
  - governs: "Whether and with which external domains users may communicate, tenant-wide (master switch)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -AllowFederatedUsers $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "False overrides every domain list and external access policy."
  - governs: "Which external domains the whole tenant may communicate with (allow list)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations > Allow only specific external domains > Add external domains"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -AllowedDomainsAsAList <List>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "Every domain not on the list is blocked."
  - governs: "Which external domains the whole tenant blocks (block list)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations > Block only specific external domains > Block external domains"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -BlockedDomains <List>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "Up to 4,000 domains. Subdomains are not blocked unless BlockAllSubdomains is True."
  - governs: "Whether subdomains of blocked domains are blocked too"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -BlockAllSubdomains $True"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "Microsoft's admin page directs administrators to PowerShell for this setting."
  - governs: "Whether users can communicate with Teams accounts not managed by an organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > People in my organization can communicate with unmanaged Teams accounts"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -AllowTeamsConsumer $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "-AllowTeamsConsumerInbound decides whether those accounts can start conversations. Not available in GCC, GCC High, DoD or private clouds."
  - governs: "Which users may chat and meet with other organisations (external access policy)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Policies > Add"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Grant-CsExternalAccessPolicy -Identity <user> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csexternalaccesspolicy"
    note: "Create the policy with EnableFederationAccess on, then assign it to users or groups; to limit access, turn the control off in the Global policy."
  - governs: "Which external domains the users under a custom policy may communicate with"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Policies > policy > Manage external domains for this policy > Allow or block external domains"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsExternalAccessPolicy -Identity <policy name> -CommunicationWithExternalOrgs <choice>"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    note: "Lists are set with -AllowedExternalDomains or -BlockedExternalDomains, up to 100 domains each. Works only while AllowFederatedUsers is True."
  - governs: "Which individual external users are blocked from chatting with your organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Block specific users from communicating with people in my organization > Block a user"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTeamsExternalAccessConfiguration -Identity Global -BlockedUsers <List>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration"
    note: "Off by default; up to 200 users. Blocked users are removed from existing chats."
confidence: "high"
dependents: 5
changes:
  - date: "2026-12-04"
    note: "New concept page explaining Teams external access: organisation settings, external access policies, domain lists, blocked users and their controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 78 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 74
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "6573bda0e7bf622a8ffd75c56ebbcfec"
---

## What it is

External access is the Teams feature that lets your users chat and meet with people outside the organisation who use Microsoft as an identity provider: people in other Microsoft 365 organisations (chat and meetings) and Teams users not managed by an organisation, such as Microsoft Teams (free). It is sometimes called federation, which is the name its PowerShell cmdlets use. People reached this way do not get access to your teams, sites or other Microsoft 365 resources; that is what [guest access](/concepts/guest-access/) is for.

### Two layers that must both allow it

Each external access option has an **organisation setting** that applies to the whole tenant and a **user policy** (an external access policy) that decides which users can use it. Microsoft states that both are turned on by default and that a user can use external access only when both allow it. The organisation settings can override the policies: Microsoft describes the tenant property `AllowFederatedUsers` as a master switch for federation that overrides all other policy settings: when it is False, users cannot communicate with other domains whatever the domain lists or policies say.

### Choosing domains

At organisation level there are four choices: allow all external domains (the default), allow only listed domains, block only listed domains, or block all external domains. An allow list blocks every domain not on it; a block list allows every domain not on it. A custom external access policy can instead keep the organisation's list or set its own allow or block list for the users and groups assigned to it; the Global (Org-wide default) policy always uses the organisation settings.

### Trust is mutual

The other organisation must also trust yours and enable its users for external access. Where it does not, its people cannot chat with your users and join your meetings as anonymous participants. Separate tenant-level controls cover Teams trial-only tenants (blocked by default) and individual external users you block by address.

## Why it matters

External access decides who outside the organisation can reach your users by chat, call and meeting under their real identities. Microsoft documents the default as open: all external domains are allowed and both the organisation setting and the user policy are on. A tenant that has never reviewed the page therefore lets any user talk to any Teams organisation that also allows it.

The settings are coarse at tenant level and fine-grained only through policies, so the practical decision is which of three shapes the tenant takes: open with a block list, closed with an allow list, or closed for most users with a custom policy for the groups that work with partners. Each choice also changes meetings: participants from organisations outside the trust join as anonymous, so the [meeting policy](/concepts/meeting-policy/) settings for anonymous join and the lobby decide whether they get in at all.

## Cost and licensing

External access is a setting of Microsoft Teams, which Microsoft says can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The Teams service description publishes no separate licence, price or meter for external access.

One related option has its own prerequisite: letting the security team manage blocked domains from the Microsoft Defender portal requires Microsoft Defender for Office 365 Plan 1 or Plan 2, and is in public preview. External access with Teams trial-only tenants (tenants with no purchased licences) is blocked by default, set by `-ExternalAccessWithTrialTenants`.

## Risks and limits

- **Blocking a domain does not keep its people out of meetings.** Microsoft notes that people from blocked domains can still join meetings anonymously if anonymous access is allowed.
- **Subdomains are not blocked by default.** Blocking contoso.com leaves marketing.contoso.com allowed until `-BlockAllSubdomains` is set to True.
- **Group chats check only the initiator by default.** With `EnableMutualFederationForChatParticipants` at its default of False, only the chat's initiator and the person being added need a mutual federation relationship, so your users can sit in group chats with external participants their own settings would not permit. When True, participants who lose a mutual relationship are removed from active group chats.
- **Policy domain lists do nothing while the master switch is off.** Granular domain controls in policies do not work when `AllowFederatedUsers` is False.
- **Documented limits.** The tenant block list supports up to 4,000 domains; each policy allow or block list is limited to 100 domains; the blocked users list takes up to 200 users.
- **Two Microsoft pages disagree on the policy default.** The Teams admin page says user policies are on by default; the `Set-CsExternalAccessPolicy` reference says the global policy does not allow federated communication by default. Check the actual value rather than assume either.
- **Cloud and Skype limits.** Chats and meetings with unmanaged Teams accounts are not available in GCC, GCC High, DoD or private cloud environments, and Skype consumer interoperability with Teams has not been supported since 5 May 2025.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether and with which external domains users may communicate, tenant-wide (master switch)</strong><br><small>Tenant</small><br><small class="controls__note">False overrides every domain list and external access policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -AllowFederatedUsers $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external domains the whole tenant may communicate with (allow list)</strong><br><small>Tenant</small><br><small class="controls__note">Every domain not on the list is blocked.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations › Allow only specific external domains › Add external domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -AllowedDomainsAsAList &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external domains the whole tenant blocks (block list)</strong><br><small>Tenant</small><br><small class="controls__note">Up to 4,000 domains. Subdomains are not blocked unless BlockAllSubdomains is True.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations › Block only specific external domains › Block external domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -BlockedDomains &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether subdomains of blocked domains are blocked too</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's admin page directs administrators to PowerShell for this setting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -BlockAllSubdomains $True</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can communicate with Teams accounts not managed by an organisation</strong><br><small>Tenant</small><br><small class="controls__note">-AllowTeamsConsumerInbound decides whether those accounts can start conversations. Not available in GCC, GCC High, DoD or private clouds.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › People in my organization can communicate with unmanaged Teams accounts <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -AllowTeamsConsumer $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users may chat and meet with other organisations (external access policy)</strong><br><small>User</small><br><small class="controls__note">Create the policy with EnableFederationAccess on, then assign it to users or groups; to limit access, turn the control off in the Global policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Policies › Add <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsExternalAccessPolicy -Identity &lt;user&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csexternalaccesspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which external domains the users under a custom policy may communicate with</strong><br><small>User</small><br><small class="controls__note">Lists are set with -AllowedExternalDomains or -BlockedExternalDomains, up to 100 domains each. Works only while AllowFederatedUsers is True.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Policies › policy › Manage external domains for this policy › Allow or block external domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsExternalAccessPolicy -Identity &lt;policy name&gt; -CommunicationWithExternalOrgs &lt;choice&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which individual external users are blocked from chatting with your organisation</strong><br><small>Tenant</small><br><small class="controls__note">Off by default; up to 200 users. Blocked users are removed from existing chats.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Block specific users from communicating with people in my organization › Block a user <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsExternalAccessConfiguration -Identity Global -BlockedUsers &lt;List&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsexternalaccessconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Managing these settings needs the Teams Administrator role, which Microsoft describes as able to manage all org-wide settings, including federation. Organisation settings can override external access policies, and `AllowFederatedUsers` set to False overrides all of them. Where a custom policy sets its own domain list, Microsoft states that list takes precedence over the organisation settings for the users assigned to it.

In public preview, a Teams administrator can turn on **Allow my security team to manage blocked domains** (Users > External access). Security Administrators can then add blocked domains in the Microsoft Defender portal (Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Teams senders > Block). Microsoft states the blocked domain list is the same in both portals, and this requires the tenant setting to be **Allow all external domains** or **Block only specific external domains**. Block entries for Teams never expire and should be active within 24 hours.

Changes made by a Teams admin through the admin centre or PowerShell are logged in the audit log as `TeamsAdminAction`; see [auditing](/concepts/auditing/). Users can also accept or block incoming chats from outside people themselves.

## What to check

- Open Users > External access in the Teams admin center and note which of the four domain choices is set for Teams and Skype for Business users in external organizations.
- Confirm that `AllowFederatedUsers`, the allowed and blocked domain lists and `BlockAllSubdomains` match what you intend.
- Run `Get-CsExternalAccessPolicy` to see the Global policy's `EnableFederationAccess` value and any custom policies, and which groups they are assigned to.
- Decide whether users may communicate with unmanaged Teams accounts, and whether those accounts may start conversations.
- Check the anonymous join and lobby settings in meeting policies, since blocked domains can still join meetings anonymously.
- Confirm who maintains the blocked domains list if the security team is allowed to manage it from the Defender portal.

## Open questions

- Which default should administrators rely on for the Global external access policy, given that the Teams admin page and the `Set-CsExternalAccessPolicy` reference describe it differently?
- How does `EnableMutualFederationForChatParticipants` treat users with different custom policy domain lists in the same group chat?
- When does the Defender portal option for managing Teams blocked domains leave public preview, and does its licensing prerequisite change?
- Does the External collaboration section in the Teams admin center replace the Users > External access path for these settings?

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: Defender delegation / applicability: After delegation is enabled, Security Administrators can add Defender Teams blocks with only the stated external-domain mode prerequisite. | Found: The following settings are required to create and manage block entries for domains and senders in Teams using the Tenant Allow/Block List: - Block specific users from communicating with people in my organization On. | Fix: Add to the existing Defender prerequisites sentence: 'The Organization settings tab must also have Block specific users from communicating with people in my organization turned on.' The cited Defender page lists this as required and warns that unmet prerequisites cause errors. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure
- [contradicted, blocker] What to check: Get-CsExternalAccessPolicy / command: Get-CsExternalAccessPolicy also shows which groups policies are assigned to. | Found: Returns information about the external access policies that have been configured for use in your organization. Outputs: Microsoft.Rtc.Management.WritableConfig.Policy.ExternalAccess.ExternalAccessPolicy | Fix: Delete ', and which groups they are assigned to' from the Get-CsExternalAccessPolicy checklist bullet. The command returns policy definitions, not group assignments; Microsoft's Get-CsGroupPolicyAssignment reference separately documents the assignment operation. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/get-csexternalaccesspolicy
- [contradicted, blocker] Open questions: different custom policy domain lists / absence: How EnableMutualFederationForChatParticipants handles participants with different custom policy domain lists is undocumented. | Found: Mutual federation relationships are determined by each user’s effective external access configuration (AllowedDomains, BlockedDomains, and ExternalAccessPolicy). All participants in the group chat must have mutual federation relationships with every other participant in the chat. | Fix: Remove the open question 'How does EnableMutualFederationForChatParticipants treat users with different custom policy domain lists in the same group chat?' The cited parameter reference explicitly includes each user's ExternalAccessPolicy in the effective configuration and describes both False and True behavior. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[5].ui; Governance controls table / admin-path: Users > External access > Policies > Add reaches the UI for configuring an external access policy. | Found: Select the Policies tab. 3. Select + Add. 4. Enter in a name and description for your policy. 5. Adjust the settings as you need. | Fix: The path stops on the policy-creation page. Extend controls[5].ui.path and its rendered counterpart to 'Users > External access > Policies > Add > Manage external domains for this policy', the federation control named in the cited page's granular federation instructions. | Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat
- [supported, minor] What it is; controls[4].governs / behaviour: External access includes chats and meetings with unmanaged Teams users such as Microsoft Teams (free). | Found: You can choose to enable or disable chats and meetings with external unmanaged Teams users (users not managed by an organization, such as Microsoft Teams (free)). | Fix: After this description, add: 'Microsoft's overview on the same admin page lists unmanaged accounts as chat-only, while its dedicated unmanaged-account section describes chats and meetings.' This acknowledges the conflicting introductory list without discarding the cited detailed guidance. | Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat
- [supported, minor] Risks and limits: Group chats / behaviour: When mutual-federation enforcement is True, participants losing required relationships are removed from active group chats. | Found: Participants are automatically removed from existing active group chats when required relationships are no longer valid. The user who initiated the chat is never removed from the group chat as a result of this setting. | Fix: Replace the final sentence of this bullet with: 'When True, participants who lose a required mutual relationship are removed from active group chats, except that this setting never removes the chat initiator.' The exception is stated in the cited parameter reference. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration
- [supported, minor] Governance controls: Defender portal path / admin-path: The Defender blocking path is Email & collaboration > Policies & rules > Threat policies > Rules > Tenant Allow/Block Lists > Teams senders > Block. | Found: Go to Email & collaboration > Policies & rules > Threat policies > Rules section > Tenant Allow/Block Lists. On the Tenant Allow/Block Lists page, select the Teams senders tab. On the Teams senders tab, select Block. | Fix: Keep the cited Defender path, but add: 'The Teams admin article calls this tab Teams domains; the dedicated Defender instructions call it Teams senders.' Both articles are already in sources. | Source: https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-teams-domains-configure
- [supported, minor] What to check: Get-CsExternalAccessPolicy / command: Get-CsExternalAccessPolicy returns Global and custom external access policies and their EnableFederationAccess values. | Found: Calling the Get-CsExternalAccessPolicy cmdlet without any additional parameters always returns the complete collection of external access policies. Get-CsExternalAccessPolicy | Where-Object {$_.EnableFederationAccess -eq $True} | Fix: Add https://learn.microsoft.com/powershell/module/microsoftteams/get-csexternalaccesspolicy to sources. This is the additional Microsoft reference relied on for the policy-inspection command and its limits. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/get-csexternalaccesspolicy
- [contradicted, minor] What to check: unmanaged inbound, meeting policies, Defender delegation / consistency: Every control the checklist asks readers to review has a corresponding controls-table row. | Found: What to check names whether unmanaged accounts may start conversations, anonymous join and lobby settings, and security-team management from Defender. The table has no dedicated row for these controls; inbound is mentioned only in a note. | Fix: Narrow the unmanaged-account checklist bullet to 'Decide whether users may communicate with unmanaged Teams accounts.' Remove the anonymous-join/lobby checklist bullet and the final Defender-maintenance checklist bullet. These are the checklist controls without rows; leave the explanatory prose intact.
-->
