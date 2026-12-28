---
title: "Microsoft Purview Insider Risk Management: exclude users and groups from a policy"
slug: "microsoft-purview-compliance-portal-insider-risk-management-user-exclusion"
roadmapId: 412942
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management policies gain an optional page for excluding specific users and groups from a policy's scope. Nothing is excluded until a policy administrator adds people there; review who may do so and audit changes."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Insider Risk Management as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite plans and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. Microsoft publishes no separate charge for exclusions."
audiences: ["security","compliance","m365-admin"]
tags: ["insider-risk-management","purview","role-groups","administrative-units","adaptive-scopes","gcc","gcc-high","dod"]
sources:
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Create and manage Insider Risk Management policies"
    url: "https://learn.microsoft.com/purview/insider-risk-management-policies"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Review activities with the Insider Risk Management audit log"
    url: "https://learn.microsoft.com/purview/insider-risk-management-audit-log"
    kind: "learn"
  - title: "Set up global exclusions for Insider Risk Management policies"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 412942"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=412942"
    kind: "roadmap"
  - title: "Who can configure Insider Risk Management policies, including their exclusions (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["insider-risk-management","microsoft-purview-compliance-portal-insider-risk-management-adaptive-scopes","microsoft-purview-compliance-portal-insider-risk-management-administrative-units-support","microsoft-purview-compliance-portal-enhancements-to-global-exclusions-in-irm-settings","role-groups"]
controls:
  - governs: "Which users and groups a new Insider Risk Management policy excludes"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > Create policy > Policy template > policy category > template > Name and description > Admin units (if shown) > Users and groups > inclusion option > Exclude users and groups (optional) (preview)"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "Per policy; there, select Add users to exclude or Add groups to exclude. Labelled preview on Learn. In policies scoped by admin units, only users or groups within the admin unit scope can be excluded."
  - governs: "Which users and groups an existing Insider Risk Management policy excludes"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > policy > Edit policy > Name and description > Admin units (if shown) > Users and groups > inclusion option > Exclude users and groups (optional) (preview) > Add users to exclude or Add groups to exclude"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "Per policy. Edit policy leads back into the same policy workflow; the policy template and name cannot be changed."
  - governs: "Who can configure Insider Risk Management policies, including their exclusions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Roles groups > Insider Risk Management > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Insider Risk Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "The Insider Risk Management Admins role group can also configure policies and settings. Run in Security & Compliance PowerShell."
  - governs: "Record of who changed an Insider Risk Management policy"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Insider risk audit log"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-audit-log"
    api: null
    note: "Always on; kept for 180 days. Viewing and export need the Insider Risk Management or Insider Risk Management Auditors role group."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-02-06T23:15:31"
changes:
  - date: "2026-11-30"
    note: "New briefing: per-policy user and group exclusions in Insider Risk Management, who can set them and how changes are audited."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 63 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: full admin paths for adding exclusions to new and existing policies and for listing role-group members; removed unsupported statements about self-exclusion, group membership changes and the option taking no action."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 72
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6b6616322fe4fb0b75f916295accfdae"
---

## What's changing

Insider Risk Management (the Microsoft Purview solution that scores user activity for signs of data theft, leaks and security violations) lets administrators exclude named users and groups from an individual policy. The roadmap item describes it as "the ability to exclude users and groups from IRM policies".

In the policy workflow, after the **Users and groups** page, Microsoft Learn documents an **Exclude users and groups (optional) (preview)** page. Administrators select **Add users to exclude** or **Add groups to exclude**. Microsoft's example is a policy that covers the whole organisation but leaves out executive-level sales managers. Where a policy is scoped by one or more admin units, only users or groups within the admin unit scope can be excluded. The same page is reached when editing an existing policy.

The page is optional, so a policy leaves out only the users and groups an administrator adds. This is separate from the **Global exclusions** setting, which Microsoft describes as excluding items, such as file types or domains, from being scored by Insider Risk Management policies.

The roadmap record shows the item as Launched, General Availability, with a June CY2025 target, for Worldwide, GCC, GCC High and DoD. Its description says Microsoft continued the rollout "after further review". At the time of writing (November 2026) the Learn page still labels the exclusion page "(preview)", so the record and Learn disagree on its status.

## Why it matters

Exclusions let a broad policy leave out named people without replacing it with a list of included users. That helps where a group, such as executives or a team with its own oversight, generates noise or is covered elsewhere. It also creates a blind spot: anyone excluded from a policy is outside that policy's scope, and expect no alerts from that policy for them.

If nobody acts, existing policies keep their current scope: the page is optional and excludes nobody until an administrator fills it in. The real decision is who may add exclusions and how each one is justified and reviewed, because the people who can edit policies can also exclude colleagues.

## Risk assessment

**Data exposure**
- An excluded user's activity falls outside that policy's scope, so expect no alerts from that policy for data theft or leaks by that person. Keep a record of each exclusion and the policy it applies to; the Insider risk audit log records policy changes (see controls).

**Security & identity**
- Members of the *Insider Risk Management* and *Insider Risk Management Admins* role groups can configure policies, and so their exclusions; Global Administrator, Compliance Administrator and Organization Management holders have the same solution permissions. Keep these role groups small.
- Review who manages an excluded group's membership. Microsoft does not document whether or how quickly membership changes to an excluded group take effect (see Open questions).

**Autonomy & actions**
- The option changes which users and groups are in the policy scope.

**Change & support**
- The Learn page labels the exclusion page preview while the roadmap shows General Availability, so expect wording or behaviour to change.
- Admin units narrow what scoped administrators can exclude to users and groups within their admin unit scope.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists Insider Risk Management as "Included" for Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5/A5/F5/G5 Insider Risk Management, and states that policies must be assigned to users. The *Get started with Insider Risk Management* page asks administrators to verify a supported subscription and assign the appropriate licences to users. Exclusions are a page in the same policy workflow.

**Meter.** The same page says some Insider Risk Management indicators are only available with the pay-as-you-go billing model. Microsoft publishes no separate charge or meter for exclusions, and does not say whether excluding users changes pay-as-you-go usage.

**Indirect cost.** Admin time to agree an exclusion policy, document each exclusion and review the audit log.

## Scope

- **Who configures it:** members of the *Insider Risk Management* or *Insider Risk Management Admins* role groups, and holders of the roles with the same solution permissions. Members restricted by admin units can configure policies only within their scope.
- **What can be excluded:** users and groups. For policies, Learn lists Microsoft 365 groups, Distribution groups and Security groups (mail-enabled and non-mail-enabled), except that non-mail-enabled Security groups cannot be selected when a policy is scoped by admin units.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record.
- **Platform:** Web (Microsoft Purview portal).
- **Status:** Launched, General Availability on the roadmap; labelled preview on the Learn page.

## Governance guidance

### Before rollout
- Decide which reasons justify an exclusion (for example, people covered by another policy) and who approves each one.
- List the members of the *Insider Risk Management* and *Insider Risk Management Admins* role groups under Settings > Roles and groups > Roles groups > role group > Edit > Choose users, and remove anyone who does not need to edit policies.
- Check which policies are scoped by admin units, because scoped administrators can exclude only users and groups inside their admin unit scope.

### At rollout
- Add exclusions on the policy's **Exclude users and groups (optional) (preview)** page, preferring named users or tightly managed groups over large or self-service groups.
- Record each exclusion, the policy it applies to and its approver outside the portal, so it can be reviewed later.

### After rollout
- Review the **Insider risk audit log** with the *Policies* category filter for policy edits; it keeps entries for 180 days, so export it before then if you need a longer record.
- Re-check each policy's exclusion list on a schedule and remove exclusions whose reason has lapsed.
- Confirm the owners of any excluded group and how membership changes affect its exclusions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and groups a new Insider Risk Management policy excludes</strong><br><small class="controls__note">Per policy; there, select Add users to exclude or Add groups to exclude. Labelled preview on Learn. In policies scoped by admin units, only users or groups within the admin unit scope can be excluded.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Create policy › Policy template › policy category › template › Name and description › Admin units (if shown) › Users and groups › inclusion option › Exclude users and groups (optional) (preview) <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups an existing Insider Risk Management policy excludes</strong><br><small class="controls__note">Per policy. Edit policy leads back into the same policy workflow; the policy template and name cannot be changed.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › policy › Edit policy › Name and description › Admin units (if shown) › Users and groups › inclusion option › Exclude users and groups (optional) (preview) › Add users to exclude or Add groups to exclude <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies, including their exclusions</strong><br><small>Tenant</small><br><small class="controls__note">The Insider Risk Management Admins role group can also configure policies and settings. Run in Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Record of who changed an Insider Risk Management policy</strong><br><small>Tenant</small><br><small class="controls__note">Always on; kept for 180 days. Viewing and export need the Insider Risk Management or Insider Risk Management Auditors role group.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Insider risk audit log <a href="https://learn.microsoft.com/purview/insider-risk-management-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Exclusions are set in each policy's workflow. The **Global exclusions** setting is a different control, described as excluding items such as file types or domains from being scored.

The Insider Risk Management audit log is separate from the Microsoft 365 unified audit log: Microsoft states that disabling Microsoft 365 auditing does not affect it, and that it cannot be disabled. Viewing and exporting it needs the *Insider Risk Management* or *Insider Risk Management Auditors* role group.

Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph API for setting a policy's excluded users and groups, or for reading the Insider risk audit log, at the time of writing (November 2026). Role-group membership can be scripted with Add-RoleGroupMember.

## Open questions

- When does the Learn page drop the "(preview)" label, and does anything change at that point? Watch the *Get started with Insider Risk Management* page.
- How long does an exclusion take to apply, and what happens to an excluded user's existing alerts and activation window? Learn documents a processing delay for removal from an included security group but says nothing about exclusions.
- Is membership of an excluded group re-evaluated as it changes, or fixed when the policy is saved?
- Can **Start scoring activity for users** add a user to a policy that excludes them, and which setting wins?
- Does excluding users reduce pay-as-you-go usage for indicators billed that way?

<!-- rationale
risk: Low. Exclusions are optional and apply only to people an administrator adds, but each one is a monitoring blind spot, so who can set them and the audit trail matter.
cost: Low. The option is part of the Insider Risk Management policy workflow, which Microsoft lists as included in Microsoft 365 E5/A5/G5 and related plans; the cost shown is admin time.
impact: Low. The change is to policy configuration, done by Insider Risk Management administrators in the Microsoft Purview portal.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; rendered Governance controls table / admin-path: The new-policy path reaches the exclusion page through the template choices, name, optional admin units and user inclusion choice. | Found: On the **Policy template** page, choose a policy category and then select the template for the new policy. ... Select **Add users to exclude** or **Add groups to exclude** to select the users or groups that you want to exclude. | Fix: Set controls[0].ui.path and its rendered path to 'Insider Risk Management > Policies > Create policy > Policy template > policy category > template > Name and description > Admin units (if shown) > Users and groups > inclusion option > Exclude users and groups (optional) (preview) > Add users to exclude or Add groups to exclude', as documented at https://learn.microsoft.com/purview/insider-risk-management-configure. The lower-case inclusion option is a placeholder for the documented choice, not an invented label. | Source: https://learn.microsoft.com/purview/insider-risk-management-configure
-->
