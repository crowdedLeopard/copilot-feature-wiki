---
kind: "concept"
title: "Microsoft Purview Information Barriers: who in your organisation is kept from reaching whom?"
slug: "information-barriers"
summary: "Information Barriers are Purview policies that stop defined segments of users from finding, chatting, calling and sharing with each other in Teams, SharePoint and OneDrive. Administrators use them to build ethical walls inside one tenant."
created: "2026-12-02"
updated: "2026-12-02"
version: 1
tags: ["information-barriers","purview","teams","sharepoint","onedrive","exchange","powershell"]
covers: []
sources:
  - title: "Learn about Information Barriers"
    url: "https://learn.microsoft.com/purview/information-barriers"
    kind: "learn"
  - title: "Get started with Information Barriers"
    url: "https://learn.microsoft.com/purview/information-barriers-policies"
    kind: "learn"
  - title: "Manage Information Barriers policies"
    url: "https://learn.microsoft.com/purview/information-barriers-edit-segments-policies"
    kind: "learn"
  - title: "Use multi-segment support in Information Barriers"
    url: "https://learn.microsoft.com/purview/information-barriers-multi-segment"
    kind: "learn"
  - title: "Use Information Barriers with SharePoint"
    url: "https://learn.microsoft.com/purview/information-barriers-sharepoint"
    kind: "learn"
  - title: "Information Barriers and moderated meetings"
    url: "https://learn.microsoft.com/purview/information-barriers-teams-moderated-meetings"
    kind: "learn"
  - title: "Set-PolicyConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig?view=exchange-ps"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Limit who users can see when searching the directory in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-scoped-directory-search"
    kind: "learn"
  - title: "Set-CsTeamsClientConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration?view=teams-ps"
    kind: "learn"
related: ["m365-information-barriers-ib-upgrading-from-ib-v1-to-ib-v2-with-new-capabilities","microsoft-purview-compliance-portal-information-barriers-v2-support-for-all-new-onboarding","role-groups","auditing","oversharing","guest-access"]
controls:
  - governs: "Which users belong to each segment"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Barriers > Segments > New segment > User group filter > Add"
      docs: "https://learn.microsoft.com/purview/information-barriers-policies"
    api:
      kind: "powershell"
      call: "New-OrganizationSegment -Name <segment name> -UserGroupFilter <attribute filter>"
      docs: "https://learn.microsoft.com/purview/information-barriers-policies"
    note: "Security & Compliance PowerShell. A segment can't be renamed after it is created."
  - governs: "Which segments a segment is blocked from, or limited to, communicating with"
    scope: "group"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Barriers > Policies > Create policy > Communication and collaboration"
      docs: "https://learn.microsoft.com/purview/information-barriers-policies"
    api:
      kind: "powershell"
      call: "New-InformationBarrierPolicy -Name <policy name> -AssignedSegment <segment name> -SegmentsBlocked <segment names>"
      docs: "https://learn.microsoft.com/purview/information-barriers-policies"
    note: "Use -SegmentsAllowed for an Allow policy. The Block or Allow type can't be changed after creation. One policy per segment, one direction per policy."
  - governs: "Whether active policies are put into effect for users"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Barriers > Policy application > Apply all policies"
      docs: "https://learn.microsoft.com/purview/information-barriers-policies"
    api:
      kind: "powershell"
      call: "Start-InformationBarrierPoliciesApplication"
      docs: "https://learn.microsoft.com/purview/information-barriers-policies"
    note: "Applies policies set to active (Set-InformationBarrierPolicy -Identity <GUID> -State Active). Starts after about 30 minutes; about 5,000 user accounts per hour."
  - governs: "Whether Teams scopes directory search, a prerequisite before the first IB policy"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams > Teams settings > Search by name > Scope directory search using an Exchange address book policy"
      docs: "https://learn.microsoft.com/microsoftteams/teams-scoped-directory-search"
    api:
      kind: "powershell"
      call: "Set-CsTeamsClientConfiguration -Identity Global -AllowScopedPeopleSearchandAccess $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration?view=teams-ps"
    note: "The reference describes the parameter as using the Exchange address book policy for each user's view of the address book. The change may take a few hours."
  - governs: "Organisation IB mode: one segment or up to 10 segments per user"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PolicyConfig -InformationBarrierMode MultiSegment"
      docs: "https://learn.microsoft.com/purview/information-barriers-multi-segment"
    note: "Only from SingleSegment mode with no segments or policies defined. Not supported in Legacy mode. Do not revert once IB is configured."
  - governs: "Whether IB hides restricted users in the people picker"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PolicyConfig -InformationBarrierPeopleSearchRestriction Disabled"
      docs: "https://learn.microsoft.com/purview/information-barriers-edit-segments-policies"
    note: "Enabled by default for IB policies. Accepted values Enabled and Disabled. Not available in Legacy mode."
  - governs: "Whether IB is enforced in SharePoint and OneDrive"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -InformationBarriersSuspension $false"
      docs: "https://learn.microsoft.com/purview/information-barriers-sharepoint"
    note: "SharePoint Administrator or Global Administrator. $true suspends IB in SharePoint and OneDrive. Takes about 1 hour."
  - governs: "Which segments are associated with a SharePoint site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Active sites > site > Settings > Edit"
      docs: "https://learn.microsoft.com/purview/information-barriers-sharepoint"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site URL> -AddInformationSegment <segment GUID>"
      docs: "https://learn.microsoft.com/purview/information-barriers-sharepoint"
    note: "Up to 100 compatible segments per site. Remove with -RemoveInformationSegment."
  - governs: "A SharePoint site's IB mode (who can be added to and open the site)"
    scope: "site"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site URL> -InformationBarriersMode <mode>"
      docs: "https://learn.microsoft.com/purview/information-barriers-sharepoint"
    note: "The page shows OwnerModerated and Implicit as values. Owner Moderated can't be set on a site with segments."
  - governs: "Whether apps running in app-only mode can access IB-protected sites"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -AppBypassInformationBarriers $true"
      docs: "https://learn.microsoft.com/purview/information-barriers-sharepoint"
    note: "Opt-in. Lets app-only apps past the barrier on IB sites."
confidence: "high"
dependents: 5
changes:
  - date: "2026-12-02"
    note: "New concept page: how Information Barriers segments, policies and modes work, the licence statement, and the Purview, SharePoint and PowerShell controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 107 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 107
  confirmed: 104
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "74aa6a38095fa9fde47d72d14b9684f1"
---

## What it is

Microsoft Purview Information Barriers (IB) are policies that stop defined groups of users from communicating and collaborating with each other in Microsoft Teams, SharePoint and OneDrive. Microsoft describes IB as a compliance solution that restricts two-way communication and collaboration, often used in regulated industries to avoid conflicts of interest.

### How it works

- **Segments** are sets of users chosen by a filter on a directory attribute (such as Department) held in Microsoft Entra ID or Exchange Online. As groups, IB supports only Microsoft 365 Groups; distribution lists and security groups are treated as non-IB groups.
- **Policies** are assigned to one segment. A *Block* policy prevents that segment from communicating with the segments listed; an *Allow* policy lets it communicate only with the segments listed. Each policy works in one direction, so a barrier between two segments needs two policies.
- **Policy application** puts active policies into effect. Defining or editing a policy changes nothing for users until it is set to active and applied.

In Teams, an applied policy prevents searching for a user, adding a member to a team, starting a chat or group chat, inviting someone to a meeting, sharing a screen, placing a call and sharing a file. In SharePoint and OneDrive it governs adding members, access, sharing and searching a site. Planner and Agent Builder honour IB policies in the people picker.

### Organisation modes

Each tenant has an IB mode, reported by `Get-PolicyConfig` as `InformationBarrierMode`:

| Mode | Segments in the tenant | Segments per user |
| --- | --- | --- |
| Legacy | up to 250 | one |
| SingleSegment | up to 5,000 | one |
| MultiSegment | up to 5,000 | up to 10 |

Legacy mode relies on Exchange Online address book policies (ABPs); SingleSegment and MultiSegment do not. Separately, each Microsoft 365 group, team, SharePoint site and OneDrive has its own IB mode (Open, Owner Moderated, Implicit, Explicit, and Mixed for OneDrive only) that decides who can be added to it and who can open it.

## Why it matters

IB is how an organisation enforces an ethical wall inside one tenant: research kept apart from sales, one client team from another, one school from another. Segments are built from directory attributes, so the barrier is only as accurate as the Department or group data behind each segment; a user with a wrong or empty attribute lands in the wrong segment or in none.

IB also bears on what search and Copilot surface, but not completely. Microsoft's SharePoint page says that on Implicit and Owner Moderated sites a user who had access before the policy was applied continues to see the site and its contents in search and Copilot results, and is denied only on opening the content. A tenant relying on IB to keep segments apart should review existing site permissions as well as the policies; see [Oversharing](/concepts/oversharing/).

## Cost and licensing

The Microsoft Purview service description states that, when an IB policy is defined, users belonging to the segments under "Assigned Segments" require licences. Its Information Barriers section does not name the qualifying plans; the Get started with Information Barriers page points to Microsoft's subscription requirements for Information Barriers (aka.ms/M365EnterprisePlans) for them.

The service description names no meter for Information Barriers. The indirect costs are admin time and directory clean-up: segments depend on populated attributes, and Microsoft says policy application starts after about 30 minutes and processes about 5,000 user accounts per hour, so a large tenant should treat each application as a change window.

## Risks and limits

- **Email is outside the barrier.** IB policies can't restrict communication in email, including Exchange Online; Microsoft points to Exchange mail flow rules for that.
- **Two-way only.** A one-way restriction (Marketing can reach Day Traders but not the reverse) is not supported.
- **Team files are not covered until SharePoint IB is on.** IB in SharePoint and OneDrive is enabled separately (`Set-SPOTenant -InformationBarriersSuspension $false`). Microsoft says that by default IB policies don't apply to the SharePoint site created with a new team.
- **Address book visibility.** Microsoft warns that enabling IB in environments without configured ABPs can result in the loss of Address List visibility between all users. In Legacy mode, all existing ABPs must be removed before IB policies are defined.
- **Policy type is fixed.** A policy can't be switched between Block and Allow; it has to be replaced. Microsoft also says not to assign more than one policy to a segment.
- **Multi-segment needs allow lists.** Microsoft says to define all policies with an allow list in MultiSegment mode, and that multi-segment doesn't work if any Block policies are configured. The switch requires that no segments or policies exist, and Microsoft says not to revert to single segment afterwards.
- **Existing chats change.** Users affected by a policy who share a team or group chat might be removed from it.
- **App-only apps.** IB policies might affect apps that access sites in app-only mode; the opt-in `AppBypassInformationBarriers` lets them reach IB-protected sites.
- **Legacy tenants are limited.** Legacy mode caps the tenant at 250 segments and one segment per user, and cannot change the people picker restriction. See the [upgrade briefing](/features/m365-information-barriers-ib-upgrading-from-ib-v1-to-ib-v2-with-new-capabilities/).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users belong to each segment</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. A segment can't be renamed after it is created.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Barriers › Segments › New segment › User group filter › Add <a href="https://learn.microsoft.com/purview/information-barriers-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-OrganizationSegment -Name &lt;segment name&gt; -UserGroupFilter &lt;attribute filter&gt;</code> <a href="https://learn.microsoft.com/purview/information-barriers-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which segments a segment is blocked from, or limited to, communicating with</strong><br><small>Group</small><br><small class="controls__note">Use -SegmentsAllowed for an Allow policy. The Block or Allow type can't be changed after creation. One policy per segment, one direction per policy.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Barriers › Policies › Create policy › Communication and collaboration <a href="https://learn.microsoft.com/purview/information-barriers-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-InformationBarrierPolicy -Name &lt;policy name&gt; -AssignedSegment &lt;segment name&gt; -SegmentsBlocked &lt;segment names&gt;</code> <a href="https://learn.microsoft.com/purview/information-barriers-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether active policies are put into effect for users</strong><br><small>Tenant</small><br><small class="controls__note">Applies policies set to active (Set-InformationBarrierPolicy -Identity &lt;GUID&gt; -State Active). Starts after about 30 minutes; about 5,000 user accounts per hour.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Barriers › Policy application › Apply all policies <a href="https://learn.microsoft.com/purview/information-barriers-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Start-InformationBarrierPoliciesApplication</code> <a href="https://learn.microsoft.com/purview/information-barriers-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Teams scopes directory search, a prerequisite before the first IB policy</strong><br><small>Tenant</small><br><small class="controls__note">The reference describes the parameter as using the Exchange address book policy for each user's view of the address book. The change may take a few hours.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams › Teams settings › Search by name › Scope directory search using an Exchange address book policy <a href="https://learn.microsoft.com/microsoftteams/teams-scoped-directory-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsClientConfiguration -Identity Global -AllowScopedPeopleSearchandAccess $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Organisation IB mode: one segment or up to 10 segments per user</strong><br><small>Tenant</small><br><small class="controls__note">Only from SingleSegment mode with no segments or policies defined. Not supported in Legacy mode. Do not revert once IB is configured.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PolicyConfig -InformationBarrierMode MultiSegment</code> <a href="https://learn.microsoft.com/purview/information-barriers-multi-segment" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether IB hides restricted users in the people picker</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default for IB policies. Accepted values Enabled and Disabled. Not available in Legacy mode.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PolicyConfig -InformationBarrierPeopleSearchRestriction Disabled</code> <a href="https://learn.microsoft.com/purview/information-barriers-edit-segments-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether IB is enforced in SharePoint and OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Administrator or Global Administrator. $true suspends IB in SharePoint and OneDrive. Takes about 1 hour.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -InformationBarriersSuspension $false</code> <a href="https://learn.microsoft.com/purview/information-barriers-sharepoint" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which segments are associated with a SharePoint site</strong><br><small>Site</small><br><small class="controls__note">Up to 100 compatible segments per site. Remove with -RemoveInformationSegment.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Active sites › site › Settings › Edit <a href="https://learn.microsoft.com/purview/information-barriers-sharepoint" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site URL&gt; -AddInformationSegment &lt;segment GUID&gt;</code> <a href="https://learn.microsoft.com/purview/information-barriers-sharepoint" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A SharePoint site's IB mode (who can be added to and open the site)</strong><br><small>Site</small><br><small class="controls__note">The page shows OwnerModerated and Implicit as values. Owner Moderated can't be set on a site with segments.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site URL&gt; -InformationBarriersMode &lt;mode&gt;</code> <a href="https://learn.microsoft.com/purview/information-barriers-sharepoint" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether apps running in app-only mode can access IB-protected sites</strong><br><small>Tenant</small><br><small class="controls__note">Opt-in. Lets app-only apps past the barrier on IB sites.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -AppBypassInformationBarriers $true</code> <a href="https://learn.microsoft.com/purview/information-barriers-sharepoint" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Managing IB segments and policies needs one of these roles: Microsoft 365 global administrator, Office 365 global administrator, Compliance administrator or IB Compliance Management (see [Purview role groups](/concepts/role-groups/)). Enabling IB in SharePoint and OneDrive, and managing segments on sites, is done by a SharePoint Administrator or Global Administrator.

The controls run in sequence: segments, then policies (kept inactive until ready), then policy application, then SharePoint and OneDrive. Microsoft's Get started page says scoped directory search in Teams must be enabled, and at least 24 hours allowed, before the first policy is defined. To undo, stop an application in progress with `Stop-InformationBarrierPoliciesApplication -Identity <GUID>`, or set a policy inactive with `Set-InformationBarrierPolicy -Identity <GUID> -State Inactive`.

**Monitoring.** Audit logging must be on to look up the status of a policy application; `Get-InformationBarrierPoliciesApplicationStatus` shows whether it completed, failed or is in progress. `Get-ExoInformationBarrierRelationship` shows the IB policies applied between two users. SharePoint records audit events for enabling or disabling IB, segment changes on a site and site IB mode changes, viewable in the Microsoft Purview portal ([Audit](/concepts/auditing/)).

## What to check

- Run `Get-PolicyConfig | fl "Information*"` in Security & Compliance PowerShell to see your IB mode and people search restriction.
- Run `Get-InformationBarrierPoliciesApplicationStatus -All` to confirm the last policy application completed.
- Check with `Get-InformationBarrierPolicy` that each barrier has a policy in both directions and that no segment has two policies.
- Confirm the directory attribute each segment filters on is populated for every user meant to be in it.
- Confirm IB is enabled for SharePoint and OneDrive if Teams is in scope, and review the Segments column on Active sites in the SharePoint admin center.
- Check whether `AppBypassInformationBarriers` is set and which app-only apps depend on it.
- Check that Scope directory search using an Exchange address book policy is On in the Teams admin center.

## Open questions

- Do users who appear only as the target of a policy, not in its assigned segment, need a licence? The service description mentions only assigned segments.
- Is scoped directory search in Teams still required in SingleSegment and MultiSegment modes? The Get started page requires it before the first policy, while the Teams page says IB V1 is respected in people search without the setting.
- When and how will Legacy-mode tenants move to the current version, and what happens to the ABPs IB created? Watch the IB roadmap entries and Message center.
- Will the organisation mode and people picker restriction get a setting in the Microsoft Purview portal, or stay PowerShell only?

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What it is: Planner and Agent Builder / applicability: Planner honours IB policies in the people picker without a qualification about plan type. | Found: IB support in Microsoft Planner is available only for basic plans in the following applications: Planner Web; Planner in Teams web; Planner in Teams desktop; Planner in Teams mobile app | Fix: Replace 'Planner and Agent Builder honour IB policies in the people picker.' with 'Planner honours IB policies in the people picker for basic plans in Planner Web and Planner in Teams web, desktop and mobile. Agent Builder also honours IB policies in the people picker.' | Source: https://learn.microsoft.com/purview/information-barriers
- [contradicted, blocker] Governance controls: To undo / behaviour: Stopping a policy application is presented as an option to undo enforcement. | Found: Stopping a policy application isn't instant, and it doesn't undo policies that are already applied to users. | Fix: Replace the sentence beginning 'To undo' with 'To stop an application in progress, use Stop-InformationBarrierPoliciesApplication -Identity <GUID>; stopping is not instant and does not undo policies already applied. To deactivate a policy, run Set-InformationBarrierPolicy -Identity <GUID> -State Inactive, then Start-InformationBarrierPoliciesApplication to apply the change.' | Source: https://learn.microsoft.com/purview/information-barriers-edit-segments-policies
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: Policy communication restrictions are configured through Information Barriers > Policies > Create policy > Communication and collaboration. | Found: On Communication and collaboration, select the policy type in the Communication and collaboration field. The policy options are either Allowed or Blocked. | Fix: The path reaches the correct wizard page but stops before choosing the restriction and its targets. Extend it to 'Information Barriers > Policies > Create policy > Communication and collaboration > Blocked > Choose segment', with a note to use Allowed instead of Blocked for an Allow policy. | Source: https://learn.microsoft.com/purview/information-barriers-policies
- [supported, minor] controls[2].ui / admin-path: All policies are applied through Information Barriers > Policy application > Apply all policies. | Found: Select Policy application. On the Policies application page, select Apply all policies to apply all IB policies in your organization. | Fix: Keep the cited path, but add this qualification to the row note: 'Microsoft's moderated meetings guide instead gives Information Barriers > Policies > Policy applications > Apply all policies (https://learn.microsoft.com/purview/information-barriers-teams-moderated-meetings).' | Source: https://learn.microsoft.com/purview/information-barriers-policies
- [contradicted, minor] What to check: policy application status; Governance controls table / consistency: The checklist instructs readers to review policy application status, but the table has no monitoring control row. | Found: Run `Get-InformationBarrierPoliciesApplicationStatus -All` to confirm the last policy application completed. / The policy application row governs whether active policies are put into effect, not application-status monitoring. | Fix: The policy application status checklist step has no corresponding monitoring row. Remove that checklist bullet; the existing Monitoring paragraph already documents the status command.
-->
