---
title: "Microsoft Purview: lifecycle status controls for adaptive scope recipients and site owners (Worldwide)"
slug: "microsoft-purview-adaptive-scope-evaluation-control-with-recipient-and-site-owner-lifecycl"
roadmapId: 568785
topic: "governance"
products: ["Microsoft Purview"]
summary: "In Worldwide tenants, new Purview adaptive scopes will evaluate only active recipients and site owners by default, with options to include inactive and soft-deleted ones. Existing scopes are unchanged; GA is targeted for January 2027."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "December CY2026"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "For retention policies and retention label policies that use an adaptive policy scope, the Microsoft Purview service description names Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, Office 365 E5/A5/G5 or Microsoft 365 E5/A5/F5/G5 Information Protection and Governance. Nothing specific to the lifecycle controls is published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","adaptive-scopes","retention","data-lifecycle-management","inactive-mailboxes","communication-compliance"]
sources:
  - title: "Microsoft 365 Roadmap item 568785"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568785"
    kind: "roadmap"
  - title: "MC1450128: (Updated) Microsoft Purview: Adaptive scopes add lifecycle status evaluation controls for recipients and site owners"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1450128"
    kind: "message-center"
  - title: "Adaptive scopes"
    url: "https://learn.microsoft.com/purview/purview-adaptive-scopes"
    kind: "learn"
  - title: "Use relative date filters in adaptive scopes"
    url: "https://learn.microsoft.com/purview/purview-adaptive-scopes-relative-date-filters"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "New-AdaptiveScope"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope"
    kind: "learn"
  - title: "Set-AdaptiveScope"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-adaptivescope"
    kind: "learn"
  - title: "Get-AdaptiveScopeMembers"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-adaptivescopemembers"
    kind: "learn"
videos: []
related: ["microsoft-purview-adaptive-scope-evaluation-control-with-recipient-and-site-us-government","role-groups","microsoft-purview-communication-compliance-support-for-adaptive-policy-scopes","microsoft-purview-data-lifecycle-management-ensure-regulatory-compliance-by-deletin-566527"]
controls:
  - governs: "Whether a scope evaluates active, inactive and soft-deleted recipients and site owners"
    scope: "other"
    ui: null
    api: null
    note: "Planned per MC1450128; the Adaptive scopes page and the New-AdaptiveScope and Set-AdaptiveScope references document no such setting at the time of writing (December 2026)."
  - governs: "Scope query, including excluding or targeting inactive mailboxes today"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Adaptive scopes > + Create scope > administrative unit > scope type > Advanced query builder"
      docs: "https://learn.microsoft.com/purview/purview-adaptive-scopes"
    api:
      kind: "powershell"
      call: "New-AdaptiveScope -Name <name> -LocationType User -RawQuery <OPATH query>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope"
    note: "Existing control, not a control over the new feature. Learn documents IsInactiveMailbox for inactive mailboxes only. Needs the Scope Manager role. Keep Full directory if not restricting by administrative unit; select Users."
  - governs: "Scope membership review, including added and removed members"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Adaptive scopes > scope > Details > Scope details"
      docs: "https://learn.microsoft.com/purview/purview-adaptive-scopes"
    api:
      kind: "powershell"
      call: "Get-AdaptiveScopeMembers -Identity <scope name> -State Added"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-adaptivescopemembers"
    note: "Existing control for checking who is in a scope. Learn says the member list can take up to five days to update."
confidence: "medium"
created: "2026-11-17"
updated: "2026-12-10"
roadmapModified: "2026-12-10T00:09:47"
changes:
  - date: "2026-11-17"
    note: "New briefing on the planned lifecycle status controls for Purview adaptive scopes, with preview in December 2026 and general availability in April 2027 per Microsoft's notice."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected licensing: retention policies using adaptive scopes need the Microsoft Purview service description licences; only any extra licence for the new controls is not yet published. Also corrected the create-scope path and separated Microsoft's recommendation from the wiki's step."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected: removed the open question on which date attributes take ISO 8601 durations, as Learn now lists them; added the Details step to the scope membership path; licensing model set to included."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-12-10"
    note: "General availability moved from April to January 2027 per the roadmap and MC1450128 (updated 9 December 2026); added Learn's note that a WhenSoftDeleted filter alone does not bring deleted recipients into a scope, and the Set-AdaptiveScope check."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 74
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "37c12cb9f2cf906ea03d4e4cc1b84484"
---

## What's changing

Microsoft plans to add lifecycle status evaluation controls to Microsoft Purview adaptive scopes. An adaptive scope is a query that defines a changing set of users, Microsoft 365 groups or sites, which a communication compliance policy, a policy for retention or an auto-labeling policy can then target. The roadmap item says administrators will get explicit control over lifecycle-state evaluation for recipients and site owners. Microsoft's notice MC1450128 adds that administrators will control whether active, inactive and soft-deleted recipients and site owners are included in adaptive scope membership.

Per MC1450128, newly created adaptive scopes will evaluate only active recipients and site owners by default; inactive and soft-deleted recipients or site owners are not included unless an administrator configures it. Existing adaptive scopes continue to function as they do today and are not automatically modified, and administrators will have the option to update existing scopes to use explicit lifecycle status criteria. The notice also lists support for ISO 8601 duration values for certain date-based attributes in the advanced query builder as part of this update. Microsoft Learn already documents these relative date filters, including a `WhenSoftDeleted` property for Users and Microsoft 365 Groups scopes.

The Adaptive scopes page on Microsoft Learn documents no lifecycle status setting at the time of writing (December 2026), and the notice says its Learn link will be updated closer to general availability. What this page says about the new behaviour is therefore the roadmap's and the notice's description.

The roadmap record lists the item as In development for Worldwide (Standard Multi-Tenant) on the Web, with a preview target of December CY2026 and general availability targeted for January CY2027. MC1450128, updated 9 December 2026, gives Public Preview beginning in December 2026 (previously mid-September) and expected to complete in December 2026 (previously early October), and general availability (Worldwide) beginning in early January 2027 and expected to complete in late January 2027 (both previously April). The notice sets no act-by date and says no action is required before rollout. Microsoft lists the same feature for GCC, GCC High and DoD under roadmap item 572676, which has its own page.

## Why it matters

A policy reaches the people and sites its adaptive scope contains, so a change to what a scope includes changes who a retention, auto-labeling or communication compliance policy covers. Under the planned default, scopes created after the change are described as evaluating active recipients and site owners only, while existing scopes keep today's behaviour. Expect scopes created before and after rollout to be able to give different membership for the same query, and plan for that when comparing them.

If nobody acts, MC1450128 says existing scopes are not modified and new scopes evaluate only active recipients and site owners. The decision that falls to administrators is whether future scope definitions should include inactive or soft-deleted recipients and site owners, which is the review the notice recommends. With general availability now targeted for January 2027 rather than April, make that decision per policy purpose in the next few weeks, before scope creation moves to the new default.

## Risk assessment

**Data exposure**

- A scope created under the planned default includes only active recipients and site owners, so a policy targeted through it may not reach inactive or soft-deleted ones. Microsoft has not described which policy outcomes follow, so check each policy's purpose against the scope's intended membership. The setting that includes them is not yet documented (see the controls table).
- The scope's details page lists members with an Added or Removed state, which shows who moved in or out after a change.

**Security & identity**

- The roadmap item and the notice describe no new identity or permission model. Creating a scope today needs a role group with the Scope Manager role; which role will change the lifecycle setting is not stated.

**Autonomy & actions**

- No agent or autonomous behaviour is described. Scope queries run daily, and Learn says query changes can take up to five days to be reflected; whether lifecycle changes follow the same timing is not stated.

**Change & support**

- Existing scopes keep their current behaviour, so the tenant will hold scopes created before and after the change. Record which are which and update creation checklists, as the notice recommends.
- Confirm whether scopes created by script receive the same default as scopes created in the portal; the notice does not say.
- Learn says a filter on `WhenSoftDeleted` does not by itself make a deleted recipient eligible for scope membership; the recipient must also meet the scope's other membership requirements. Do not treat that filter as a substitute for the planned lifecycle setting.

## Cost and licensing

For a retention policy that uses an adaptive policy scope, the Microsoft Purview service description says one of these licences is required to provide user rights: Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, Office 365 E5/A5/G5, or Microsoft 365 E5/A5/F5/G5 Information Protection and Governance. The same list provides user rights for using an adaptive policy scope in a retention label policy. The service description counts users, SharePoint sites and Microsoft 365 Groups included in an adaptive policy scope among the users who benefit from the service.

A licence requirement specific to the lifecycle status controls is not yet published at the time of writing (December 2026): the roadmap record and MC1450128 name none, and the Adaptive scopes page does not describe the controls. The Adaptive scopes page notes that users without a valid licence for adaptive scopes do not have the policy settings applied to them. The cost the sources show is administrator time to review scope configuration, decide what new scopes include, and update creation processes and documentation.

## Scope

The roadmap record lists Worldwide (Standard Multi-Tenant) and the Web platform; GCC, GCC High and DoD are covered by roadmap item 572676. The notice names Microsoft Purview administrators who create or manage adaptive scopes, and organisations that use adaptive scopes for Purview policy targeting.

Any role group with the Scope Manager role can create an adaptive scope; Learn lists Compliance Administrator, Compliance Data Administrator, Organization Management, Records Management, Communication Compliance and Communication Compliance Admins as built-in role groups that include it. Learn documents three scope types (Users, SharePoint sites, Microsoft 365 Groups). The notice refers to recipients and site owners and does not say how the controls map to each scope type. Rollout runs preview first, then general availability, on the dates above.

## Governance guidance

### Before rollout

- Review current adaptive scope configurations and governance requirements, as the notice recommends. As an additional step, list which policies use each scope.
- Decide, per policy purpose, whether inactive or soft-deleted recipients and site owners belong in future scope definitions.
- Find scopes that already filter on IsInactiveMailbox in the advanced query builder, because that is the documented way to exclude or target inactive mailboxes today.
- Update scope creation procedures and documentation to cover the lifecycle status settings once Microsoft documents them.

### At rollout

- Try the preview in a scope that no production policy uses, and compare the result with the scope's member list once the setting is documented for your tenant.
- Confirm whether scopes created with New-AdaptiveScope receive the active-only default before relying on scripted creation.
- Wait for the query to populate, which Learn says can take up to five days, before adding a new scope to a policy.

### After rollout

- Compare membership of older and newer scopes on the scope's details page or with Get-AdaptiveScopeMembers and the State parameter.
- Decide whether to move existing scopes to explicit lifecycle criteria; the notice says they are not changed automatically.
- Re-check the Adaptive scopes page on Microsoft Learn and the controls table once Microsoft publishes the lifecycle setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a scope evaluates active, inactive and soft-deleted recipients and site owners</strong><br><small class="controls__note">Planned per MC1450128; the Adaptive scopes page and the New-AdaptiveScope and Set-AdaptiveScope references document no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Scope query, including excluding or targeting inactive mailboxes today</strong><br><small class="controls__note">Existing control, not a control over the new feature. Learn documents IsInactiveMailbox for inactive mailboxes only. Needs the Scope Manager role. Keep Full directory if not restricting by administrative unit; select Users.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Adaptive scopes › + Create scope › administrative unit › scope type › Advanced query builder <a href="https://learn.microsoft.com/purview/purview-adaptive-scopes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AdaptiveScope -Name &lt;name&gt; -LocationType User -RawQuery &lt;OPATH query&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-adaptivescope" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Scope membership review, including added and removed members</strong><br><small class="controls__note">Existing control for checking who is in a scope. Learn says the member list can take up to five days to update.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Adaptive scopes › scope › Details › Scope details <a href="https://learn.microsoft.com/purview/purview-adaptive-scopes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-AdaptiveScopeMembers -Identity &lt;scope name&gt; -State Added</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/get-adaptivescopemembers" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The lifecycle status setting has no documented admin path or command at the time of writing (December 2026): the Adaptive scopes page describes none, and the New-AdaptiveScope and Set-AdaptiveScope references list no lifecycle parameter. The two rows below it are today's tools, not controls over the new feature. Learn says an advanced query can also be passed to the RawQuery parameter of Set-AdaptiveScope to change an existing scope.

The IsInactiveMailbox filter is documented for inactive mailboxes; the Adaptive scopes page documents no equivalent for soft-deleted recipients or site owners. Scope creation needs a role group with the Scope Manager role, and the cmdlet references say permissions must be assigned to use them in Security & Compliance PowerShell. The member list can take up to five days to reflect added or removed members.

## Open questions

- What will the lifecycle status settings be called, where will they sit in the Microsoft Purview portal, and will New-AdaptiveScope or Set-AdaptiveScope gain a parameter for them? Watch the Adaptive scopes page on Microsoft Learn and MC1450128.
- How do inactive and soft-deleted apply to each scope type (Users, SharePoint sites, Microsoft 365 Groups), and do the controls cover all three?
- Do scopes created with New-AdaptiveScope get the active-only default, or only scopes created in the portal?
- Does an existing query that filters on IsInactiveMailbox interact with the new lifecycle setting once an administrator moves that scope to explicit lifecycle criteria?

<!-- rationale
risk: Medium. Microsoft's notice MC1450128 says newly created scopes will evaluate only active recipients and site owners by default, so a policy targeted through a new scope may not reach inactive or soft-deleted ones unless an administrator includes them.
cost: Low. The cost the sources show is administrator time to review scope definitions and creation processes; any licence requirement specific to the new controls is not yet published.
impact: Low. Microsoft's notice names Purview administrators who create or manage adaptive scopes, and organisations that use them for policy targeting; it describes no end-user change.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing / licensing: Learn says users without a valid adaptive-scope licence do not have policy settings applied. | Found: it might be because it includes users who don't have a valid license for adaptive scopes. These users don't have the policy settings applied to them. | Fix: After this sentence, add: "The Microsoft Purview service description separately states that inactive mailboxes do not require a usage licence." The cited service description's Data Lifecycle & Records Management licensing section states: "Inactive mailboxes do not require a usage license." | Source: https://learn.microsoft.com/purview/purview-adaptive-scopes
- [supported, minor] What's changing; Scope / record: Roadmap item 572676 separately covers the same feature for GCC, GCC High and DoD. | Found: "id": 572676; "title": "Microsoft Purview: Adaptive Scope evaluation control with recipient and site owner lifecycle status"; "clouds": ["GCC", "GCC High", "DoD"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=572676 to sources as the roadmap source for the government-cloud statement.
- [contradicted, minor] front matter: action / consistency: The prepare action rating fits the page's verified default behavior, medium risk and imminent rollout. | Found: action: "prepare"; risk: "medium"; targetDate: "January CY2027". MC1450128 says new scopes evaluate only active recipients and site owners by default; the page asks admins to decide what future scopes should include before rollout. | Fix: Set action to "act-now": on the 30 December 2026 run date, the automatic default change is targeted within about 60 days, the page rates risk medium, and administrators have a scope-membership decision to take before it lands.
-->
