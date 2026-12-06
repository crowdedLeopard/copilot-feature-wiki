---
title: "Microsoft Loop: policy to require an existing Microsoft 365 group for new shared workspaces"
slug: "m365-app-microsoft-loop-require-existing-m365-group-for-new-loop-workspaces"
roadmapId: 422725
topic: "modern-work"
products: ["Microsoft 365 app"]
summary: "An optional admin policy makes new shared Loop workspaces connect to an existing Teams-enabled Microsoft 365 group. The roadmap lists it as launched, but Microsoft Learn does not yet document the setting. Nothing to do unless you want it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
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
      path: "Home > Org settings > Services > Loop"
      docs: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    api: null
    note: "A checkbox sets the state; it writes Create Loop workspaces in Loop for All users. Office Apps Administrator, Security Administrator or Global Administrator."
confidence: "low"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-06T23:15:10"
changes:
  - date: "2026-12-06"
    note: "New briefing: optional policy requiring an existing Teams-enabled Microsoft 365 group for new shared Loop workspaces, with today's workspace creation controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 60
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "4d7054724cb861898dffa8ccb73fb5ca"
---

## What's changing

The roadmap item describes an optional IT admin policy that makes new shared Loop workspaces connect to, and be managed by, an existing Teams-enabled Microsoft 365 group. Microsoft Learn does not describe this policy at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Because the roadmap calls it optional, it applies where an administrator chooses to set it.

Today Microsoft documents two kinds of shared workspace. Shared workspaces created in the Loop app are managed in the Loop app by their owners; if all owners leave, the workspace becomes ownerless and stays in the tenant until an administrator assigns new owners. Workspaces created within a Teams channel are Microsoft 365 group-owned and access controlled by the group: the team's owners are the workspace owners, and the workspace members are the channel's members. The policy steers new shared workspaces towards the second kind. Personal workspaces (My workspace) are not part of this item.

The roadmap record lists the item as Launched, in General Availability, with a target of April CY2026, for the web, in the Worldwide (Standard Multi-Tenant) cloud. Learn's admin policies page for Loop lists the Cloud Policy settings for Loop and none that requires a Microsoft 365 group, so the record and Learn differ on whether the setting is available. No Message Center post was supplied for this item.

## Why it matters

A Loop workspace created in the Loop app is standalone, not tied to Teams, and its owners decide who joins. A workspace created from a Teams channel follows the membership, ownership and the governance standards of the group behind the team. This policy lets an organisation that already governs Microsoft 365 groups (naming, expiry, guest settings, ownership) keep new shared Loop workspaces under that regime instead of a parallel set of owner-managed containers.

Today's lever is blunt. The Cloud Policy setting **Create Loop workspaces in Loop** turns workspace creation on or off per user or group, and the page lists both Loop app workspaces and Teams channel workspaces as checking it, so turning it off stops group-connected workspaces too. If nobody applies the new policy, the roadmap gives no reason to expect existing behaviour to change: users who may create workspaces keep creating standalone ones.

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
- Assign new owners to ownerless standalone workspaces left by departed staff.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether new shared Loop workspaces must connect to an existing Teams-enabled Microsoft 365 group</strong><br><small class="controls__note">Described on the roadmap item as an optional IT admin policy; its scope (tenant or group) is not stated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can create Loop workspaces, including Teams channel workspaces</strong><br><small>Group</small><br><small class="controls__note">On or off for creation only; does not require a group. Also governs My workspace. Office Apps Administrator is the recommended role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create Loop workspaces in Loop <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Loop workspaces can be created anywhere in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">A checkbox sets the state; it writes Create Loop workspaces in Loop for All users. Office Apps Administrator, Security Administrator or Global Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Home › Org settings › Services › Loop <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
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
- Does a group-connected workspace take the group's sensitivity label or guest settings?

<!-- rationale
risk: Low. The roadmap describes an optional policy, so today's behaviour continues until an administrator applies it: shared workspaces made in the Loop app are managed by their owners rather than by a Microsoft 365 group.
cost: Low. The cost the sources show is admin time. Loop workspaces need the Loop with workspaces service plan, and Microsoft has published no separate licence or charge for this policy.
impact: Low. Administrators decide whether to apply it; once applied, it changes how people who create shared Loop workspaces set them up.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; What's changing; Why it matters; rationale: risk and impact / default: The policy is admin-opt-in and today's behaviour continues until an administrator applies it. | Found: Searched: "Loop" "require" "group" "policy" "default". Opened: Loop admin policies, Loop permissions, Cloud Policy overview; read roadmap. Optional policy is stated, but its unconfigured/default enforcement state is not. | Fix: Set defaultState to unknown. Replace claims that behaviour necessarily continues until an admin applies the policy with 'Microsoft has not stated what this policy does on arrival; no source says existing behaviour changes.' In the risk rationale, rate on today's behaviour continuing as an assessment assumption, not a documented default. Replace 'Nothing to do unless you want it' in the summary with 'Review the policy and confirm its default.'
- [contradicted, blocker] Open questions: last bullet / absence: Whether a group-connected workspace inherits the group's sensitivity label remains an open question. | Found: Workspace sensitivity label (MIP) | Workspace Microsoft Purview Information Protection (formerly Microsoft Information Protection) label is inherited from the team (M365 Group) | Fix: Replace the last open question with 'Does the new policy use the same sensitivity-label inheritance as Teams channel workspaces, whose workspace label Microsoft documents as inherited from the team, and how do guest settings apply?' This preserves the genuinely undocumented policy-specific behaviour without reporting existing Teams channel label inheritance as unknown. | Source: https://techcommunity.microsoft.com/blog/microsoft365insiderblog/collaborate-in-real-time-with-workspaces-in-teams/4414334
- [unsupported, major] What's changing: last paragraph / behaviour: The roadmap and Learn differ on whether the group-requirement setting is available. | Found: Searched: Loop require existing Teams enabled Microsoft 365 group new shared workspaces optional policy default scope administrator. Opened: Loop admin policies and Cloud Policy overview; read roadmap. Learn omits this setting but does not state that it is unavailable. | Fix: Replace 'so the record and Learn differ on whether the setting is available' with 'so the roadmap reports launch while Learn does not document how to configure this setting'. Documentation silence is not a conflicting availability statement.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; rendered controls table; Governance guidance / admin-path: The tenant workspace creation control is at Microsoft 365 admin center > Home > Org settings > Services > Loop. | Found: Navigate to Home > Org settings > Services > Loop. Choose your desired state for Loop workspaces via the checkbox. | Fix: Extend controls[2].ui.path to 'Home > Org settings > Services > Loop > Loop workspaces checkbox', and keep the rendered table consistent. The current path reaches the correct page but stops before its documented control. | Source: https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist tells administrators to assign new workspace owners, but the controls table has no ownership-management row. | Found: Assign new owners to ownerless standalone workspaces left by departed staff. The controls table contains only the group-requirement policy and two workspace-creation controls. | Fix: Remove the checklist bullet 'Assign new owners to ownerless standalone workspaces left by departed staff.' The ownership capability can remain as background in What's changing; this correction does not require adding a control row.
-->
