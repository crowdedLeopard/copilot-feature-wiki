---
title: "Microsoft Purview Information Barriers: opt-in upgrade from IB v1 to IB v2"
slug: "m365-information-barriers-ib-upgrading-from-ib-v1-to-ib-v2-with-new-capabilities"
roadmapId: 115482
topic: "modern-work"
products: ["Exchange","Microsoft Teams","OneDrive","SharePoint","Microsoft 365"]
summary: "Tenants on the original Information Barriers (IB v1) can opt in to IB v2 for more segments, multi-segment users and people-search control. Nothing changes until they upgrade; the upgrade steps are not yet documented."
status: "in-development"
releasePhase: ["Current Channel","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "January CY2027"
previewDate: "October CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "per-user"
  notes: "The Microsoft Purview service description states that users in segments defined under Assigned Segments require licences, and Learn points to the subscription requirements for Information Barriers. A licence or price specific to the v2 upgrade is not yet published."
audiences: ["compliance","m365-admin","service-owner"]
tags: ["information-barriers","purview","teams","sharepoint","onedrive","exchange"]
sources:
  - title: "Microsoft 365 Roadmap 115482"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=115482"
    kind: "roadmap"
  - title: "Get started with Information Barriers"
    url: "https://learn.microsoft.com/purview/information-barriers-policies"
    kind: "learn"
  - title: "Use multi-segment support in Information Barriers"
    url: "https://learn.microsoft.com/purview/information-barriers-multi-segment"
    kind: "learn"
  - title: "Manage Information Barriers policies"
    url: "https://learn.microsoft.com/purview/information-barriers-edit-segments-policies"
    kind: "learn"
  - title: "Information Barriers and moderated meetings"
    url: "https://learn.microsoft.com/purview/information-barriers-teams-moderated-meetings"
    kind: "learn"
  - title: "Set-PolicyConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig?view=exchange-ps"
    kind: "docs"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Resolve communication issues in Information Barriers"
    url: "https://learn.microsoft.com/troubleshoot/microsoft-365/information-barriers/information-barriers-troubleshooting"
    kind: "learn"
videos: []
related: ["teams-premium"]
controls:
  - governs: "Upgrade of a Legacy-mode organisation to IB v2"
    scope: "tenant"
    ui: null
    api: null
    note: "Learn says Legacy organisations are eligible to upgrade in the future and documents no procedure at the time of writing (December 2026)."
  - governs: "Information Barriers organisation mode (SingleSegment or MultiSegment)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PolicyConfig -InformationBarrierMode MultiSegment"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig?view=exchange-ps"
    note: "Security & Compliance PowerShell. Accepted values are SingleSegment and MultiSegment; Learn says multi-segment isn't supported for a Legacy organisation. Get-PolicyConfig shows the current mode."
  - governs: "Whether IB policies hide restricted users in the people picker"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PolicyConfig -InformationBarrierPeopleSearchRestriction Disabled"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig?view=exchange-ps"
    note: "Enabled by default for IB policies. Learn says Legacy organisations can't enable or disable it."
  - governs: "Which users belong to each Information Barriers segment"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Barriers > Segments > New segment"
      docs: "https://learn.microsoft.com/purview/information-barriers-policies"
    api:
      kind: "powershell"
      call: "New-OrganizationSegment -Name <segment name> -UserGroupFilter <filter>"
      docs: "https://learn.microsoft.com/purview/information-barriers-multi-segment"
    note: "Legacy mode: up to 250 segments, one per user. Other modes: up to 5,000 segments and up to 10 per user (multi-segment needs MultiSegment mode)."
  - governs: "Applying active Information Barriers policies across the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Barriers > Policies > Policy applications > Apply all policies"
      docs: "https://learn.microsoft.com/purview/information-barriers-teams-moderated-meetings"
    api:
      kind: "powershell"
      call: "Start-InformationBarrierPoliciesApplication"
      docs: "https://learn.microsoft.com/purview/information-barriers-multi-segment"
    note: "Learn says applying all policies might take several hours, depending on the size of the organisation."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-04-15T23:00:31"
changes:
  - date: "2026-12-01"
    note: "New briefing on the opt-in upgrade from Legacy Information Barriers to IB v2, with the documented differences between modes."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 62 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 59
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "15a5bf25e5f75257532d7b0d6b1a833a"
---

## What's changing

Microsoft plans to let organisations that use Microsoft Purview Information Barriers (IB, the policies that stop named groups of users from finding, chatting with or sharing files with each other) in its original form move to the current version, IB v2. The roadmap item says IB v2 brings larger segment scale, multi-segment support and flexible people discoverability, that existing IB v1 tenants need an upgrade to get them, and that the upgrade will be opt-in. Tenants that turn IB on for the first time already get IB v2.

Microsoft Learn describes three IB modes, *Legacy*, *SingleSegment* and *MultiSegment*, which depend on when IB was enabled, and links its note on upgrading Legacy organisations to the Information Barriers roadmap. It documents the limits of Legacy mode: at most 250 segments, one segment per user, and no way to turn the people picker search restriction on or off. Outside Legacy mode, an organisation can have up to 5,000 segments and assign a user to up to 10. Learn says only that Legacy organisations "are eligible to upgrade to the newest version of Information Barriers in the future"; it documents no upgrade procedure at the time of writing (December 2026).

The roadmap item is In development, with a preview date of October CY2025 and a target of January CY2027 for Exchange, Microsoft Teams, OneDrive, SharePoint and Microsoft 365, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

For a regulated firm on IB v1, this is the route to features it cannot use today: users in several segments, more than 250 segments, turning off the people picker restriction, and moderated meetings, which Learn says need the IBv2 architecture and MultiSegment mode. On the roadmap's description, a tenant that does nothing stays in Legacy mode.

The upgrade is not cosmetic. Learn documents behaviour that differs by mode: in Legacy mode, users under *allow* policies cannot see users and groups outside IB, while in SingleSegment or MultiSegment mode they can; in Legacy mode IB is not enforced in Teams for hidden or disabled accounts and guests, while in the newer modes it is; and Legacy IB is built on Exchange Online address book policies, which the newer modes no longer use. If an upgraded tenant behaves as Learn documents for SingleSegment and MultiSegment mode, expect the upgrade to change who can find whom, so treat it as a policy redesign that compliance signs off, not a switch.

## Risk assessment

**Data exposure**
- If an upgraded tenant follows the documented SingleSegment and MultiSegment behaviour, users under *allow* policies would see users and groups outside IB, which Learn says Legacy mode hides from them. Check what that visibility means for your barrier design before opting in.
- Learn says the people picker restriction is enabled by default for IB policies; turning it off (row 3) stops IB from hiding restricted users in the people picker.

**Security & identity**
- In Legacy mode, IB policies are not enforced in Teams for accounts hidden from address lists, which Learn says includes disabled accounts and guests; in SingleSegment or MultiSegment mode they are. If an upgrade brings the newer behaviour, it would close that gap and could block conversations that work today.

**Autonomy & actions**
- No change: the feature adds no automated actions; policies still take effect only when an administrator applies them (row 5).

**Change & support**
- Learn says multi-segment doesn't work if any Block policies are configured, so a tenant built on Block policies faces a rewrite to Allow policies before it can use multi-segment.
- Learn says that once multiple segments are enabled and IB is configured, the organisation should not revert to single segment support. How reversible the Legacy upgrade is has not been published.

## Cost and licensing

**Licence.** The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) states that, when defining an IB policy, users belonging to segments defined under "Assigned Segments" require licences. [Get started with Information Barriers](https://learn.microsoft.com/purview/information-barriers-policies) points to the subscription requirements for Information Barriers. A tenant already running Legacy IB already holds that entitlement; a licence, price or meter specific to the v2 upgrade is not yet published.

**Licences for v2-only features.** Moderated meetings, which need IB v2, have their own prerequisites on [Information Barriers and moderated meetings](https://learn.microsoft.com/purview/information-barriers-teams-moderated-meetings): all users and the admin must have a Microsoft 365 E5 licence, and users scheduling a moderated meeting in Teams must have a Microsoft Teams Premium licence.

**Indirect cost.** Compliance and legal time to redesign segments and policies, re-apply policies (which Learn says can take several hours depending on organisation size), and test Teams, SharePoint and OneDrive behaviour.

## Scope

- **Who:** the roadmap item says it is only for IB v1 customers; other tenants get IB v2 when they enable IB. Run `Get-PolicyConfig` in Security & Compliance PowerShell and read `InformationBarrierMode` to see whether you are in Legacy mode.
- **Workloads:** Exchange, Microsoft Teams, OneDrive, SharePoint and Microsoft 365, per the record.
- **Roles:** Learn lists Microsoft 365 global administrator, Office 365 global administrator, Compliance administrator and IB Compliance Management as the roles that manage IB policies.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap record.
- **Platforms and release:** Desktop and Web; release phase Current Channel and Preview.
- **Rollout:** opt-in, per the roadmap; how a tenant opts in is not yet documented.

## Governance guidance

### Before rollout
- Run `Get-PolicyConfig` in Security & Compliance PowerShell to confirm the tenant's `InformationBarrierMode` is Legacy (row 2).
- List every Block policy with `Get-InformationBarrierPolicy`, and plan Allow-only replacements if you want multi-segment users.
- Map which users under allow policies would start to see users and groups outside IB, and get compliance sign-off on that visibility.
- Identify guests and accounts hidden from address lists that talk to IB users in Teams today, since newer modes enforce IB for them.
- Draft the segment design you want (up to 5,000 segments, up to 10 per user) in Microsoft Purview portal > Information Barriers > Segments (row 4).

### At rollout
- Follow Microsoft's upgrade procedure once it appears on the Information Barriers Learn pages or in Message center; none is documented yet.
- Decide whether the people picker restriction stays on, and set it with `Set-PolicyConfig -InformationBarrierPeopleSearchRestriction` (row 3).
- Apply all policies from Information Barriers > Policies > Policy applications (row 5), and allow several hours in a large organisation.

### After rollout
- Check the latest policy application with `Get-InformationBarrierPoliciesApplicationStatus` and fix any validation errors.
- Test chat, people search and sharing between segments in Teams, SharePoint and OneDrive with pilot users from each segment.
- Move users into additional segments only after the Allow policies are in place.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Upgrade of a Legacy-mode organisation to IB v2</strong><br><small>Tenant</small><br><small class="controls__note">Learn says Legacy organisations are eligible to upgrade in the future and documents no procedure at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Information Barriers organisation mode (SingleSegment or MultiSegment)</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Accepted values are SingleSegment and MultiSegment; Learn says multi-segment isn't supported for a Legacy organisation. Get-PolicyConfig shows the current mode.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PolicyConfig -InformationBarrierMode MultiSegment</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether IB policies hide restricted users in the people picker</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default for IB policies. Learn says Legacy organisations can't enable or disable it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PolicyConfig -InformationBarrierPeopleSearchRestriction Disabled</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users belong to each Information Barriers segment</strong><br><small>Tenant</small><br><small class="controls__note">Legacy mode: up to 250 segments, one per user. Other modes: up to 5,000 segments and up to 10 per user (multi-segment needs MultiSegment mode).</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Barriers › Segments › New segment <a href="https://learn.microsoft.com/purview/information-barriers-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-OrganizationSegment -Name &lt;segment name&gt; -UserGroupFilter &lt;filter&gt;</code> <a href="https://learn.microsoft.com/purview/information-barriers-multi-segment" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Applying active Information Barriers policies across the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Learn says applying all policies might take several hours, depending on the size of the organisation.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Barriers › Policies › Policy applications › Apply all policies <a href="https://learn.microsoft.com/purview/information-barriers-teams-moderated-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Start-InformationBarrierPoliciesApplication</code> <a href="https://learn.microsoft.com/purview/information-barriers-multi-segment" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **No upgrade switch is documented.** The `-InformationBarrierMode` parameter of `Set-PolicyConfig` accepts SingleSegment and MultiSegment; Learn says enabling multi-segment isn't supported for a Legacy organisation. Row 1 records the missing control.
- **PowerShell only for mode and discoverability.** `Set-PolicyConfig` is available only in Security & Compliance PowerShell. Learn gives no portal steps for the IB mode or the people picker restriction.
- **Order matters.** For a SingleSegment organisation, Learn says to enable multi-segment only when no IB segments or policies are defined, and not to revert to single segment support afterwards. Whether the Legacy upgrade carries the same condition is not published.
- **Roles.** Microsoft 365 global administrator, Office 365 global administrator, Compliance administrator or IB Compliance Management.

## Open questions

- How will a Legacy tenant opt in to IB v2: a cmdlet, a Microsoft Purview portal option or a request to Microsoft? Watch the Information Barriers pages on Learn and Message center.
- Will existing segments and policies carry over, or must a Legacy tenant remove them first, as Learn requires before switching a SingleSegment organisation to MultiSegment?
- What happens to the Exchange Online address book policies that Legacy IB created, and to the global address list views users have today?
- Can a tenant return to Legacy mode if the new visibility rules break a barrier?
- Will users lose access to chats, teams or sites while policies are re-applied after the upgrade?

<!-- rationale
risk: Low. The roadmap item states the IB v2 upgrade will be opt-in; the documented differences between Legacy and v2 modes in who can see whom only matter once a tenant chooses to upgrade.
cost: Low. The cost shown is admin time to re-plan segments and policies; Information Barriers already needs licences for users in assigned segments, and no separate licence or price for the upgrade is published.
impact: Low. Only tenants in Legacy mode are in scope, and the compliance administrators who run Information Barriers notice it first; users notice only if the tenant upgrades and changes its policies.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The upgrade adds no automated actions. | Found: Searched: "Information Barriers" "automatically" "attributes" policies applied. Opened Get started and Learn about Information Barriers; neither states that the future upgrade adds no automated actions. | Fix: Remove 'No change: the feature adds no automated actions;'. Retain only the documented statement: 'IB policies take effect when an administrator sets them to active status and applies them (row 5).'
- [unsupported, blocker] Cost and licensing: Licence / licensing: A tenant already running Legacy IB already holds the required entitlement. | Found: Searched: Information Barriers existing Legacy tenants already licensed entitlement verify subscriptions upgrade IB v2. Opened Get started, Use multi-segment support and the Purview service description. They require supporting licences, but do not establish entitlement from deployment alone. | Fix: Replace 'A tenant already running Legacy IB already holds that entitlement' with 'Verify the supporting subscriptions or add-ons before using IB, including for a tenant already running Legacy IB'. The cited prerequisite at https://learn.microsoft.com/purview/information-barriers-policies requires confirming the subscription rather than assuming it from existing deployment.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: definition of Information Barriers / behaviour: IB policies can stop specified groups from finding, chatting with or sharing files with each other. | Found: When you create IB policies, users who can't communicate or share files with other specific users can't find, select, chat, or call those users. | Fix: Add https://learn.microsoft.com/purview/information-barriers to sources for the introductory description of IB's communication and file-sharing restrictions. | Source: https://learn.microsoft.com/purview/information-barriers
- [supported, minor] controls[3].ui; Governance guidance: Before rollout / admin-path: In Microsoft Purview portal, Information Barriers > Segments > New segment leads to segment configuration. | Found: On the Segments page, select New segment to create and configure a new segment. | Fix: Extend controls[3].ui.path to 'Information Barriers > Segments > New segment > User group filter > Add'. The existing route reaches the correct wizard; the cited page locates membership filtering on its User group filter page. | Source: https://learn.microsoft.com/purview/information-barriers-policies
- [supported, minor] controls[4].ui; Governance guidance: At rollout / admin-path: In Microsoft Purview portal, Information Barriers > Policies > Policy applications > Apply all policies applies policies. | Found: To apply these changes in your organization, go to Information Barriers > Policies > Policy applications and select Apply all policies. | Fix: Keep the cited route, but add this qualification to controls[4].note: 'Get started with Information Barriers gives an alternative route: Information Barriers > Policy application > Apply all policies (https://learn.microsoft.com/purview/information-barriers-policies#step-4-apply-ib-policies).' | Source: https://learn.microsoft.com/purview/information-barriers-teams-moderated-meetings
- [supported, minor] Why it matters / behaviour: The newer IB modes no longer use Exchange Online address book policies. | Found: For organizations in SingleSegment or MultiSegment mode: Information Barriers no longer uses Exchange Online Address Book Policies (ABPs). | Fix: Replace 'which the newer modes no longer use' with 'which the newer modes no longer rely on'. Cite https://learn.microsoft.com/purview/information-barriers#information-barriers-and-exchange-online, which also says the system automatically creates an ABP with empty address lists for users without an ABP defined with associated IB segments and policies; this qualifies the cited configuration page's broader 'no longer uses' wording. | Source: https://learn.microsoft.com/purview/information-barriers-policies
- [contradicted, minor] Governance guidance versus Governance controls / consistency: The governance checklist's policy inventory and policy-status checks are both represented in the controls table. | Found: Checklist: 'List every Block policy with Get-InformationBarrierPolicy' and 'Check the latest policy application with Get-InformationBarrierPoliciesApplicationStatus'. The table covers upgrade, mode, people search, segment definition and policy application, not these two read-only checks. | Fix: The checklist's Get-InformationBarrierPolicy inventory step and Get-InformationBarrierPoliciesApplicationStatus status step have no corresponding controls-table rows. Record this as a checklist/table coverage gap; do not add rows as part of this correction.
-->
