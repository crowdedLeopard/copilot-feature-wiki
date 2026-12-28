---
title: "Microsoft Loop: policy to require an existing Microsoft 365 group for new shared workspaces"
slug: "m365-app-microsoft-loop-require-existing-m365-group-for-new-loop-workspaces"
roadmapId: 422725
topic: "modern-work"
products: ["Microsoft 365 app"]
summary: "An optional admin policy makes new shared Loop workspaces connect to an existing Teams-enabled Microsoft 365 group. The roadmap lists it as launched, but Microsoft Learn does not yet document the setting. Review the policy and confirm its default."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn lists the Loop with workspaces service plan as the licence requirement for Loop workspaces. Nothing specific to this policy is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["microsoft-loop","microsoft-365-groups","cloud-policy","sharepoint-embedded","teams","information-barriers"]
sources:
  - title: "Microsoft 365 Roadmap 422725"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=422725"
    kind: "roadmap"
  - title: "Admin policies for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    kind: "learn"
  - title: "Overview of Loop workspaces and Loop components permissions"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-permission"
    kind: "learn"
  - title: "Requirements for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-requirements"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Loop"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-compliance-summary"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Collaborate in real time with workspaces in Teams"
    url: "https://techcommunity.microsoft.com/blog/microsoft365insiderblog/collaborate-in-real-time-with-workspaces-in-teams/4414334"
    kind: "blog"
videos: []
related: ["cloud-policy","m365-app-microsoft-loop-departed-user-content-workflows-for-user-owned-loop-workspaces","information-barriers"]
controls:
  - governs: "Whether new shared Loop workspaces must connect to an existing Teams-enabled Microsoft 365 group"
    scope: "other"
    ui: null
    api: null
    note: "Described on the roadmap item as an optional IT admin policy; its scope (tenant or group) is not stated."
  - governs: "Which users and groups can create Loop workspaces, including Teams channel workspaces"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create Loop workspaces in Loop"
      docs: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    api: null
    note: "On or off for creation only; does not require a group. Also governs My workspace. Office Apps Administrator is the recommended role."
  - governs: "Whether Loop workspaces can be created anywhere in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Home > Org settings > Services > Loop > Loop workspaces checkbox"
      docs: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    api: null
    note: "A checkbox sets the state; it writes Create Loop workspaces in Loop for All users. Office Apps Administrator, Security Administrator or Global Administrator."
confidence: "low"
created: "2026-12-06"
updated: "2026-12-07"
roadmapModified: "2026-05-06T23:15:10"
changes:
  - date: "2026-12-06"
    note: "New briefing: optional policy requiring an existing Teams-enabled Microsoft 365 group for new shared Loop workspaces, with today's workspace creation controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: default state is now Not stated rather than admin opt-in; label-inheritance open question narrowed; tenant control path extended to the checkbox; removed an ownership checklist item."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 68
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f79a92374d7c28f11d84c9090bb7e52f"
---

## What's changing

The roadmap item describes an optional IT admin policy that makes new shared Loop workspaces connect to, and be managed by, an existing Teams-enabled Microsoft 365 group. Microsoft Learn does not describe this policy at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not stated what this policy does on arrival; no source says existing behaviour changes.

Today Microsoft documents two kinds of shared workspace. Shared workspaces created in the Loop app are managed in the Loop app by their owners; if all owners leave, the workspace becomes ownerless and stays in the tenant until an administrator assigns new owners. Workspaces created within a Teams channel are Microsoft 365 group-owned and access controlled by the group: the team's owners are the workspace owners, and the workspace members are the channel's members. The policy steers new shared workspaces towards the second kind. Personal workspaces (My workspace) are not part of this item.

The roadmap record lists the item as Launched, in General Availability, with a target of April CY2026, for the web, in the Worldwide (Standard Multi-Tenant) cloud. Learn's admin policies page for Loop lists the Cloud Policy settings for Loop and none that requires a Microsoft 365 group, so the roadmap reports launch while Learn does not document how to configure this setting. No Message Center post was supplied for this item.

## Why it matters

A Loop workspace created in the Loop app is standalone, not tied to Teams, and its owners decide who joins. A workspace created from a Teams channel follows the membership, ownership and the governance standards of the group behind the team. This policy lets an organisation that already governs Microsoft 365 groups (naming, expiry, guest settings, ownership) keep new shared Loop workspaces under that regime instead of a parallel set of owner-managed containers.

Today's lever is blunt. The Cloud Policy setting **Create Loop workspaces in Loop** turns workspace creation on or off per user or group, and the page lists both Loop app workspaces and Teams channel workspaces as checking it, so turning it off stops group-connected workspaces too. Microsoft has not stated what this policy does on arrival; no source says existing behaviour changes.

## Risk assessment

**Data exposure**
- Workspace sharing adds owners and members to the workspace's container, and every member can edit every page in it. In a standalone workspace the owners decide who that is; in a group-owned workspace the Microsoft 365 group does. The policy moves new workspaces to the group model, so group membership reviews then cover them.

**Security & identity**
- Information Barriers are not supported for content in SharePoint Embedded containers, which hold Loop workspaces, and Microsoft suggests restricting workspace creation where Information Barriers are required. Teams channel workspaces are also stored in SharePoint Embedded shared containers, so connecting a workspace to a group does not bring it under Information Barriers.

**Autonomy & actions**
- No change: the roadmap describes a rule about how new workspaces are set up, not anything that acts on content.

**Change & support**
- People used to creating a workspace in the Loop app will need an existing Teams-enabled group once the policy applies to them; expect requests for new teams, or for workspaces added from a Teams channel instead.
- The roadmap speaks of new workspaces only. Microsoft documents that its existing Loop creation controls do not restrict access to existing workspaces; whether this policy touches existing standalone workspaces is not stated.

## Cost and licensing

**Licence.** Microsoft Learn's Loop requirements page lists the **Loop with workspaces service plan** as the licence for Loop workspaces, with eligible subscriptions on a linked support page. A licence specific to this policy is not yet published.

**Meter.** Microsoft publishes no meter or separate price for this policy at the time of writing.

**Indirect costs.** Each shared Loop workspace is its own SharePoint Embedded container, and that storage counts toward the organisation's overall SharePoint storage quota; this applies whichever way the workspace is created. Expect admin time to find the setting, decide its scope and brief workspace creators, and possibly more teams being requested.

## Scope

- **Users:** people who can create shared Loop workspaces, which requires the Loop with workspaces service plan. Full workspace sharing also needs an Exchange Online mailbox.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Learn's requirements page marks Loop workspaces as not available in the US government clouds (GCC, GCC High, DoD), the sovereign clouds and air-gapped clouds.
- **Platforms:** web, per the record.
- **Roles:** the Loop settings in the Microsoft 365 admin centre are managed as Office Apps Administrator, Security Administrator or Global Administrator. The role for this policy is not stated.
- **Out of scope:** My workspace, Copilot Pages and Copilot Notebooks, which are personal and not shared.

## Governance guidance

### Before rollout
- Look for the new setting among the Loop workspace controls you already manage (Cloud Policy and Org settings > Services > Loop) and in Message center, since Learn does not yet document where it lives.
- Take stock of existing policy configurations that set **Create Loop workspaces in Loop**, their group scopes and priorities, so the new rule does not conflict with them.
- Decide which Teams-enabled Microsoft 365 groups should host shared workspaces, and whether people without a suitable team should be given one or kept from creating workspaces.
- Decide, with compliance, whether Information Barriers requirements mean workspace creation should stay disabled for some groups regardless of this policy.

### At rollout
- Tell workspace creators that new shared workspaces will belong to a team, and show them how to add one from a channel (the plus sign at the top of the channel, then Loop).
- Recheck Cloud Policy after any change at Org settings > Services > Loop, because that checkbox writes **Create Loop workspaces in Loop** for all users.

### After rollout
- Ask workspace owners to move active standalone workspaces' work into group-connected ones where that matters, since the roadmap covers new workspaces only.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether new shared Loop workspaces must connect to an existing Teams-enabled Microsoft 365 group</strong><br><small class="controls__note">Described on the roadmap item as an optional IT admin policy; its scope (tenant or group) is not stated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can create Loop workspaces, including Teams channel workspaces</strong><br><small>Group</small><br><small class="controls__note">On or off for creation only; does not require a group. Also governs My workspace. Office Apps Administrator is the recommended role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create Loop workspaces in Loop <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Loop workspaces can be created anywhere in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">A checkbox sets the state; it writes Create Loop workspaces in Loop for All users. Office Apps Administrator, Security Administrator or Global Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Home › Org settings › Services › Loop › Loop workspaces checkbox <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The first row is the control this item promises; Microsoft Learn documents no admin path or API for it at the time of writing (December 2026). The other two rows are today's workspace controls. They switch creation on or off and do not distinguish standalone workspaces from group-connected ones.

- The Microsoft 365 admin centre checkbox writes the Cloud Policy setting **Create Loop workspaces in Loop** for All users, so it can overwrite a tenant-wide Cloud Policy configuration. Where several policy configurations apply to the same users, the higher priority wins, and lower numbers are evaluated first.
- Turning **Create Loop workspaces in Loop** off also stops My workspace for those users, and does not restrict access to existing workspaces.
- Microsoft Learn documents no PowerShell or Graph operation for Cloud Policy settings at the time of writing; the SharePoint PowerShell settings on the Loop page cover Loop in Teams chats, channels and meeting notes, not workspaces.

## Open questions

- Where is the setting, and can it be scoped to groups as Cloud Policy settings can, or only tenant-wide? Watch the Loop admin policies page on Learn.
- What counts as an existing Teams-enabled group: any group the creator belongs to, or only groups they own?
- Once applied, can users still start a workspace in the Loop app and pick a group, or only from a Teams channel?
- Does the policy affect existing standalone workspaces, and can those be connected to a group later?
- Does the new policy use the same sensitivity-label inheritance as Teams channel workspaces, whose workspace label Microsoft documents as inherited from the team, and how do guest settings apply?

<!-- rationale
risk: Low. Rated on today's behaviour continuing, as an assessment assumption: Microsoft has not stated what this optional policy does on arrival, and shared workspaces made in the Loop app are managed by their owners rather than by a Microsoft 365 group.
cost: Low. The cost the sources show is admin time. Loop workspaces need the Loop with workspaces service plan, and Microsoft has published no separate licence or charge for this policy.
impact: Low. The roadmap describes the policy as optional; once applied, it changes how people who create shared Loop workspaces set them up.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: naming example / behaviour: Microsoft 365 groups can be governed with naming policies. | Found: You can use a naming policy to enforce a consistent naming strategy for Microsoft 365 groups and teams created by users in your organization. | Fix: Add https://learn.microsoft.com/microsoft-365/enterprise/groups-naming-policy to sources for the group-naming example. | Source: https://learn.microsoft.com/microsoft-365/enterprise/groups-naming-policy
- [supported, minor] Why it matters: expiry example / behaviour: Microsoft 365 groups can be governed with expiration policies. | Found: You can configure group expiration policies to automatically manage the lifecycle of the group | Fix: Add https://learn.microsoft.com/microsoftteams/plan-teams-governance to sources for the group-expiration example. | Source: https://learn.microsoft.com/microsoftteams/plan-teams-governance
- [supported, minor] Why it matters: guest settings example / behaviour: Microsoft 365 groups have configurable guest settings. | Found: By default, members can invite guests, although that setting can be changed. | Fix: Add https://learn.microsoft.com/microsoft-365/admin/create-groups/office-365-groups to sources for the group guest-settings example. | Source: https://learn.microsoft.com/microsoft-365/admin/create-groups/office-365-groups
-->
