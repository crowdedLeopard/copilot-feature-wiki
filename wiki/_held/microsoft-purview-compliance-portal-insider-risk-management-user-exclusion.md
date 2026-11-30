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
      path: "Insider Risk Management > Policies > Create policy > Exclude users and groups (optional) (preview)"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    api: null
    note: "Per policy. Labelled preview on Learn. In policies scoped by admin units, only users or groups within the admin unit scope can be excluded."
  - governs: "Which users and groups an existing Insider Risk Management policy excludes"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Insider Risk Management > Policies > policy > Edit policy > Exclude users and groups (optional) (preview)"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-policies"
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
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 57
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "948b25aeef8ef62980ecd9f25f015f69"
---

## What's changing

Insider Risk Management (the Microsoft Purview solution that scores user activity for signs of data theft, leaks and security violations) lets administrators exclude named users and groups from an individual policy. The roadmap item describes it as "the ability to exclude users and groups from IRM policies".

In the policy workflow, after the **Users and groups** page, Microsoft Learn documents an **Exclude users and groups (optional) (preview)** page. Administrators select **Add users to exclude** or **Add groups to exclude**. Microsoft's example is a policy that covers the whole organisation but leaves out executive-level sales managers. Where a policy is scoped by one or more admin units, only users or groups within the admin unit scope can be excluded. The same page is reached when editing an existing policy.

The page is optional, so a policy leaves out only the users and groups an administrator adds. This is separate from the **Global exclusions** setting, which Microsoft describes as excluding items, such as file types or domains, from being scored by Insider Risk Management policies.

The roadmap record shows the item as Launched, General Availability, with a June CY2025 target, for Worldwide, GCC, GCC High and DoD. Its description says Microsoft continued the rollout "after further review". At the time of writing (November 2026) the Learn page still labels the exclusion page "(preview)", so the record and Learn disagree on its status.

## Why it matters

Exclusions let a broad policy leave out named people without replacing it with a list of included users. That helps where a group, such as executives or a team with its own oversight, generates noise or is covered elsewhere. It also creates a blind spot: anyone excluded from a policy is outside that policy's scope, and expect no alerts from that policy for them.

If nobody acts, existing policies keep their current scope: the page is optional and excludes nobody until an administrator fills it in. The real decision is who may add exclusions and how each one is justified and reviewed, because the people who can edit policies can also exclude colleagues, or themselves.

## Risk assessment

**Data exposure**
- An excluded user's activity falls outside that policy's scope, so expect no alerts from that policy for data theft or leaks by that person. Keep a record of each exclusion and the policy it applies to; the Insider risk audit log records policy changes (see controls).

**Security & identity**
- Members of the *Insider Risk Management* and *Insider Risk Management Admins* role groups can configure policies, and so their exclusions; Global Administrator, Compliance Administrator and Organization Management holders have the same solution permissions. Keep these role groups small.
- Excluding a group hands part of the decision to whoever manages that group's membership. Microsoft does not document how quickly membership changes to an excluded group take effect (see Open questions).

**Autonomy & actions**
- No change: the option changes which users a policy scores and takes no action of its own.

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
- List the members of the *Insider Risk Management* and *Insider Risk Management Admins* role groups in Settings > Roles and groups, and remove anyone who does not need to edit policies.
- Check which policies are scoped by admin units, because scoped administrators can exclude only users and groups inside their admin unit scope.

### At rollout
- Add exclusions on the policy's **Exclude users and groups (optional) (preview)** page, preferring named users or tightly managed groups over large or self-service groups.
- Record each exclusion, the policy it applies to and its approver outside the portal, so it can be reviewed later.

### After rollout
- Review the **Insider risk audit log** with the *Policies* category filter for policy edits; it keeps entries for 180 days, so export it before then if you need a longer record.
- Re-check each policy's exclusion list on a schedule and remove exclusions whose reason has lapsed.
- Confirm the owners of any excluded group, since membership changes alter who the policy leaves out.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and groups a new Insider Risk Management policy excludes</strong><br><small class="controls__note">Per policy. Labelled preview on Learn. In policies scoped by admin units, only users or groups within the admin unit scope can be excluded.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › Create policy › Exclude users and groups (optional) (preview) <a href="https://learn.microsoft.com/purview/insider-risk-management-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups an existing Insider Risk Management policy excludes</strong><br><small class="controls__note">Per policy. Edit policy leads back into the same policy workflow; the policy template and name cannot be changed.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Insider Risk Management › Policies › policy › Edit policy › Exclude users and groups (optional) (preview) <a href="https://learn.microsoft.com/purview/insider-risk-management-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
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

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls table / admin-path: The new-policy exclusion route goes directly from Create policy to Exclude users and groups (optional) (preview). | Found: On the Policy template page, choose a policy category and then select the template for the new policy. ... On the Users and groups page, select one of the following options: | Fix: Replace controls[0].ui.path and the rendered route with 'Insider Risk Management > Policies > Create policy > Policy template > policy category > template > Name and description > Admin units (if shown) > Users and groups > inclusion option > Exclude users and groups (optional) (preview) > Add users to exclude or Add groups to exclude'. Keep the configure docs URL. The category/template and inclusion-option selections cannot be omitted as if the exclusion page immediately follows Create policy. | Source: https://learn.microsoft.com/purview/insider-risk-management-configure
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: The existing-policy route goes directly from Edit policy to the exclusion page, documented at the policies URL. | Found: On the policy details page, select Edit policy. ... On the Name and description page ... Follow the remaining steps to configure your Insider Risk Management policy. | Fix: Replace controls[1].ui.path and the rendered route with 'Insider Risk Management > Policies > policy > Edit policy > Name and description > Admin units (if shown) > Users and groups > inclusion option > Exclude users and groups (optional) (preview) > Add users to exclude or Add groups to exclude'. Set controls[1].ui.docs and the corresponding table link to https://learn.microsoft.com/purview/insider-risk-management-configure. Retain the policies source for the entry route: it links to the remaining workflow but does not itself show the exclusion control. | Source: https://learn.microsoft.com/purview/insider-risk-management-policies
- [unsupported, major] Risk assessment: Security & identity; Governance guidance: After rollout / behaviour: Changes to an excluded group's membership alter who the policy leaves out. | Found: Searched: IRM excluded groups membership; IRM excluded groups changes. Read configure, policies and policy-timeframes excerpts; no excluded-group reevaluation rule. Open questions also asks whether membership is reevaluated or fixed when saved. | Fix: Replace 'Confirm the owners of any excluded group, since membership changes alter who the policy leaves out' with 'Confirm the owners of any excluded group and how membership changes affect its exclusions'. Replace 'Excluding a group hands part of the decision to whoever manages that group's membership' with 'Review who manages an excluded group's membership'. Keep the existing open question; do not assert dynamic reevaluation.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The exclusion option takes no action of its own. | Found: Searched: Insider Risk Management exclude users action. Read configure and policies; the exclusion step describes selecting users outside scope, not a statement that the feature takes no action of its own. | Fix: Replace 'No change: the option changes which users a policy scores and takes no action of its own' with 'The option changes which users and groups are in the policy scope'.
- [unsupported, major] Why it matters / behaviour: Policy editors can exclude themselves. | Found: Searched: Insider Risk Management exclude themselves. Read configure, policies and permissions; they establish policy-editor permissions and user selection but do not state a self-exclusion rule. | Fix: Remove ', or themselves' from 'the people who can edit policies can also exclude colleagues, or themselves'.
- [contradicted, blocker] Governance guidance: Before rollout / admin-path: Role-group members can be listed using the abbreviated Settings > Roles and groups route. | Found: select Roles and groups, then select Roles groups in the left navigation pane. ... Select the Insider Risk Management role group, then select Edit. ... Select Choose users | Fix: Replace 'in Settings > Roles and groups' with 'under Settings > Roles and groups > Roles groups > role group > Edit > Choose users'. The current abbreviated route stops before the role-group list and omits the selectable Roles groups page. | Source: https://learn.microsoft.com/purview/insider-risk-management-permissions
-->
