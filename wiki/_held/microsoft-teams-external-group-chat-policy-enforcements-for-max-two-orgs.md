---
title: "Microsoft Teams: bilateral chat policy limits external group chats to two organisations"
slug: "microsoft-teams-external-group-chat-policy-enforcements-for-max-two-orgs"
roadmapId: 490566
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "A new external access policy setting limits assigned users to external group chats with at most two organisations and removes them from larger ones. Nothing changes until an admin creates and assigns the policy."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "The bilateral chat policy page names external access as its only prerequisite and names no licence. Microsoft's Teams deployment guidance says Teams is provided as part of many Microsoft 365 licences; nothing specific to this setting is published."
audiences: ["m365-admin","security","compliance","service-owner"]
tags: ["teams","external-access","policy","gcc","gcc-high","dod"]
sources:
  - title: "Set up a bilateral chat policy"
    url: "https://learn.microsoft.com/microsoftteams/bilateral-chat-enforcement"
    kind: "learn"
  - title: "Set-CsExternalAccessPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csexternalaccesspolicy"
    kind: "learn"
  - title: "New-CsExternalAccessPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csexternalaccesspolicy"
    kind: "learn"
  - title: "IT Admins - Manage external meetings and chat with people and organizations using Microsoft identities"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Chat, teams, channels, & apps in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/deploy-chat-teams-channels-microsoft-teams-landing-page"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 490566"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=490566"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-simplified-controls-to-manage-external-collaboration","microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from","microsoft-teams-external-domains-anomalies-report","microsoft-teams-share-file-in-chat-with-external-users"]
controls:
  - governs: "Whether users under an external access policy are limited to external group chats with at most two organisations"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "External access > Policies > Add > Communication with Teams and Skype for Business users from trusted organizations in group chats is limited to two orgs max"
      docs: "https://learn.microsoft.com/microsoftteams/bilateral-chat-enforcement"
    api:
      kind: "powershell"
      call: "New-CsExternalAccessPolicy -Identity <policy name> -FederatedBilateralChats $True"
      docs: "https://learn.microsoft.com/microsoftteams/bilateral-chat-enforcement"
    note: "Applies only to users assigned the policy. Does not apply to meetings, meeting chats or channels. Default value of -FederatedBilateralChats is False."
  - governs: "Which users the bilateral chat policy applies to"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "External access > Policies > policy > Assign users"
      docs: "https://learn.microsoft.com/microsoftteams/bilateral-chat-enforcement"
    api:
      kind: "powershell"
      call: "Grant-CsExternalAccessPolicy -PolicyName <policy name> -Identity <email address>"
      docs: "https://learn.microsoft.com/microsoftteams/bilateral-chat-enforcement"
    note: "The PowerShell steps assign the policy to a user or distribution list. Assigned users are removed from existing external group chats with more than two organisations."
  - governs: "Whether users can chat and meet with other Teams organisations, and which domains (external access, the prerequisite)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -AllowFederatedUsers $true"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    note: "Organisation-wide external access setting. The bilateral chat policy requires external access to be set up and turned on."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-06-03T23:15:26"
changes:
  - date: "2026-12-03"
    note: "New briefing on the Teams bilateral chat policy that limits assigned users' external group chats to two organisations."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 38 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-17"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 34
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "aa68e59f3153479954eab2fd14e081c8"
---

## What's changing

Teams administrators can now set a **bilateral chat policy**: an external access policy setting that limits the users it is assigned to so that they chat only with other internal users and users in one other organisation. Microsoft Learn describes it as restricting external group chats to a maximum of two organisations for users who are assigned the policy.

The setting is called **Communication with Teams and Skype for Business users from trusted organizations in group chats is limited to two orgs max** in the Teams admin center, and `-FederatedBilateralChats` in Teams PowerShell, where its default value is False. Once it is on for a user, that user can only be in external group chats with at most two organisations, and is removed from existing external group chats with more than two. The policy does not apply to meetings, meeting chats or channels.

The roadmap item (490566) is **Rolling out** for General Availability, with a target of June CY2025, in Worldwide, GCC, GCC High and DoD, on desktop, Mac, web, Android and iOS. Microsoft Learn already documents the setting and its PowerShell commands.

## Why it matters

Organisations that must keep conversations with one partner separate from conversations with others (regulated industries, joint ventures, firms working for competing clients) gain a per-user way to stop external group chats from pulling in a third organisation. Microsoft's page notes that organisations have always been able to limit users to internal chats only; this setting allows one other organisation as well.

If nobody acts, nothing is enforced: the policy applies only to users assigned it, and the PowerShell setting defaults to False. The risk sits in switching it on. Users under the policy are taken out of existing external group chats with more than two organisations, so a policy assigned to a broad group without warning will remove people from live partner conversations.

## Risk assessment

**Data exposure**
- No new data is read or shared. The setting narrows which external group chats assigned users can be in; it does not touch meetings, meeting chats or channels, which stay governed by their own settings.

**Security & identity**
- The policy rests on external access: it only works once external access is set up and turned on, and the domains your organisation trusts are still decided by the tenant's external access settings (row 3 of the controls table).

**Autonomy & actions**
- Enforcement removes assigned users from existing external group chats with more than two organisations. Microsoft Learn does not describe what those users or the other chat members see when this happens.

**Change & support**
- Expect help desk calls from users who drop out of multi-party partner chats after assignment. Plan the assignment list and the message to those users before turning the policy on.

## Cost and licensing

The bilateral chat policy page lists external access as the only prerequisite and names no licence. Microsoft's Teams deployment guidance says Teams is provided as part of many Microsoft 365 licences and points to the Microsoft Teams service description for licensing requirements. No licence, add-on or meter specific to this setting is published at the time of writing (December 2026).

The cost is admin time: deciding which users need the restriction, creating an external access policy with the setting turned on, assigning it, and handling the support load from users removed from existing chats.

## Scope

- **Users:** only users assigned an external access policy with the setting turned on. The PowerShell steps on the policy page assign it to "a user / DL".
- **Configured in:** the Teams admin center (External access > Policies) or Teams PowerShell.
- **Prerequisite:** external access set up and turned on for the organisation.
- **Out of scope:** meetings, meeting chats and channels.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap item lists them.
- **Platforms:** desktop, Mac, web, Android and iOS.

## Governance guidance

### Before rollout
- Identify the users or distribution lists who must only chat with one external organisation, and the partner organisation each works with.
- Confirm external access is turned on and the partner's domain is allowed under Users > External access in the Teams admin center.
- Tell the users concerned that they will be removed from existing external group chats that include more than two organisations.

### At rollout
- Create an external access policy with **Communication with Teams and Skype for Business users from trusted organizations in group chats is limited to two orgs max** turned on, or run New-CsExternalAccessPolicy with -FederatedBilateralChats $True.
- Assign the policy to the chosen users with Assign users, or with Grant-CsExternalAccessPolicy.
- Check each assignment with Get-CsUserPolicyAssignment.

### After rollout
- Review support tickets from assigned users who lost access to partner group chats, and move those conversations to a chat with one external organisation.
- Re-check assignments when users change role, so the restriction follows the people whose work requires it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users under an external access policy are limited to external group chats with at most two organisations</strong><br><small>User</small><br><small class="controls__note">Applies only to users assigned the policy. Does not apply to meetings, meeting chats or channels. Default value of -FederatedBilateralChats is False.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>External access › Policies › Add › Communication with Teams and Skype for Business users from trusted organizations in group chats is limited to two orgs max <a href="https://learn.microsoft.com/microsoftteams/bilateral-chat-enforcement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsExternalAccessPolicy -Identity &lt;policy name&gt; -FederatedBilateralChats $True</code> <a href="https://learn.microsoft.com/microsoftteams/bilateral-chat-enforcement" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users the bilateral chat policy applies to</strong><br><small>User</small><br><small class="controls__note">The PowerShell steps assign the policy to a user or distribution list. Assigned users are removed from existing external group chats with more than two organisations.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>External access › Policies › policy › Assign users <a href="https://learn.microsoft.com/microsoftteams/bilateral-chat-enforcement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsExternalAccessPolicy -PolicyName &lt;policy name&gt; -Identity &lt;email address&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/bilateral-chat-enforcement" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can chat and meet with other Teams organisations, and which domains (external access, the prerequisite)</strong><br><small>Tenant</small><br><small class="controls__note">Organisation-wide external access setting. The bilateral chat policy requires external access to be set up and turned on.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -AllowFederatedUsers $true</code> <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The bilateral setting is one property of an external access policy, and it is enforced per user: a user is restricted only while assigned a policy with it turned on. The tenant's external access settings (row 3) must allow the external organisation as well; Microsoft's external access page says that for a user to use external access, both the organisation setting and a user policy must allow it.

The bilateral chat page reaches the policies under External access > Policies, while Microsoft's external access page reaches the organisation settings under Users > External access; use the route your Teams admin center shows. To change an existing policy, Set-CsExternalAccessPolicy also takes -FederatedBilateralChats.

## Open questions

- What do users removed from an existing external group chat, and the remaining members, see when the policy takes effect? Watch the bilateral chat policy page on Microsoft Learn.
- Can the setting be turned on in the Global external access policy to apply it organisation-wide, and what happens if the other organisation applies a different policy? Watch the same page.
- Can the policy be assigned to Microsoft Entra security groups as well as users and distribution lists, as the roadmap's "users and groups" suggests?
- Is the policy change or the removal of a user from a chat recorded in the audit log?

<!-- rationale
risk: Low. This is a new restriction that applies only to users an administrator assigns a policy with it turned on; the PowerShell setting defaults to False, so external group chats carry on as today if nobody acts.
cost: Low. The only cost the sources show is admin time to create and assign external access policies; Microsoft publishes no licence statement specific to the bilateral chat policy.
impact: Low. Only users assigned the policy notice it, but they are removed from existing external group chats that span more than two organisations.
-->

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: No new data is read. | Found: Searched: "bilateral" "chat" "data" "read" "shared"; Teams bilateral chat FederatedBilateralChats license pricing meter default False removed users notification data read shared. Opened bilateral-chat-enforcement and New-/Set-CsExternalAccessPolicy; none states this assurance. | Fix: Delete 'No new data is read or shared.' Retain the documented description of the external group chat restriction.
- [unsupported, major] Risk assessment: Data exposure / behaviour: No new data is shared. | Found: Searched: "bilateral" "chat" "data" "read" "shared"; Teams bilateral chat FederatedBilateralChats license pricing meter default False removed users notification data read shared. Opened bilateral-chat-enforcement and New-/Set-CsExternalAccessPolicy; none states this assurance. | Fix: Delete 'No new data is read or shared.' Retain the documented description of the external group chat restriction.
- [contradicted, blocker] Risk assessment: Security & identity; Governance controls; Governance guidance: Before rollout / applicability: The tenant's domain settings always decide which organisations assigned users can contact, so the tenant domain list must allow the external organisation as well. | Found: Custom policy assigned to user: The value for Allow or block external domains setting in the custom policy takes precedence over organization settings. No custom policy assigned: The user inherits the organization settings | Fix: Replace the claim that tenant domain settings always decide trusted domains, and the sentence 'The tenant's external access settings (row 3) must allow the external organisation as well', with 'Tenant-wide external access must be enabled. For domain lists, a custom policy's Allow or block external domains setting takes precedence over organisation settings; without a custom policy, the user inherits organisation settings.' Change the Before rollout domain check to 'Confirm tenant-wide external access is turned on and the effective domain settings allow the partner: check the custom policy when assigned, otherwise the organisation settings.' Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat. | Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance guidance; rendered controls table / admin-path: Organisation-level external domain controls are reached through Users > External access > Teams and Skype for Business users in external organizations. | Found: In the Teams admin center, go to Users > External access. 2. Next to Teams and Skype for Business users in external organizations, choose Allow only specific external domains. 3. Select Add external domains. | Fix: The path stops in the correct section. Set controls[2].ui.path and its rendered counterpart to 'Users > External access > Teams and Skype for Business users in external organizations > Allow only specific external domains > Add external domains', as documented at https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat. | Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown because no feature-specific entitlement is published. | Found: Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. | Fix: Set licensing.model to 'included'. Set licensing.notes to 'Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. No licence, add-on or meter specific to the bilateral chat setting is published at the time of writing (December 2026).' Add https://learn.microsoft.com/office365/servicedescriptions/teams-service-description to sources. | Source: https://learn.microsoft.com/office365/servicedescriptions/teams-service-description
-->
