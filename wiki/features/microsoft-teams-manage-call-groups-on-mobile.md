---
title: "Microsoft Teams: manage call groups from Teams on Mobile"
slug: "microsoft-teams-manage-call-groups-on-mobile"
roadmapId: 578860
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Users with a Teams Phone licence can create and edit their call group, and forward or ring calls to it, from Teams on Android and iOS. Rolling out now; no admin action is required, and the calling policy that allows call groups still applies."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's notice MC1552390 says the feature is available to users with a Teams Phone licence. The Learn page on call groups says users must be assigned a Microsoft Teams Phone licence to set up and use them. The notice names no other licence or meter."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-phone","mobile","calling-policy","call-routing","powershell"]
sources:
  - title: "Microsoft 365 Roadmap 578860"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578860"
    kind: "roadmap"
  - title: "MC1552390: Microsoft Teams: Manage call groups on Mobile"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1552390"
    kind: "message-center"
  - title: "Call sharing and group call pickup"
    url: "https://learn.microsoft.com/microsoftteams/call-sharing-and-group-call-pickup"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Configure call forwarding and delegation settings"
    url: "https://learn.microsoft.com/microsoftteams/user-call-settings"
    kind: "learn"
  - title: "Routing inbound calls"
    url: "https://learn.microsoft.com/microsoftteams/inbound-call-routing"
    kind: "learn"
  - title: "Whether users can use call groups and route inbound calls to them (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy?view=teams-ps"
    kind: "learn"
  - title: "A user's call group members and ring order (today's admin-side route) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csusercallingsettings?view=teams-ps"
    kind: "learn"
videos: []
related: ["calling-policy","microsoft-teams-enhanced-delegated-calling-with-delegate-call-access-restrictions-and-join","microsoft-teams-multi-line-call-history-tabs-in-the-calls-app"]
controls:
  - governs: "Whether users can use call groups and route inbound calls to them"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Edit > Inbound calls can be routed to call groups"
      docs: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowCallGroups $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy?view=teams-ps"
    note: "MC1552390 says users with call groups turned off in their calling policy cannot use the feature on Mobile. Assign the policy to users or groups."
  - governs: "A user's call group members and ring order (today's admin-side route)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Users > Manage users > user > Voice > Call answering rules > Ring user's devices > Also allow > Group call pickup > Manage call group"
      docs: "https://learn.microsoft.com/microsoftteams/call-sharing-and-group-call-pickup"
    api:
      kind: "powershell"
      call: "Set-CsUserCallingSettings -Identity <user SIP address or ObjectId> -CallGroupOrder InOrder -CallGroupTargets <array of members>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csusercallingsettings?view=teams-ps"
    note: "Edits one user's call group; it does not turn the Mobile screen on or off. CallGroupTargets overwrites the current membership with the full set given. InOrder only with 5 or fewer members."
  - governs: "A separate switch for call group management on Teams on Mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1552390 says Manage call groups on Mobile uses the same controls as the desktop experience."
confidence: "medium"
created: "2026-11-19"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:18:46"
changes:
  - date: "2026-11-19"
    note: "New briefing: call group management on Teams on Mobile, rolling out from early December 2026 per MC1552390, governed by the existing calling policy."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 54 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected the two Teams admin center paths to the full routes Learn documents, and removed the claim that the Manage call group screen is hidden for ineligible users."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected: removed the unsupported five-member ordering gap and its open question, extended the After rollout admin path, and removed the licence checklist step that had no control row."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-08"
    note: "Status moved from In development to Rolling out; added the calling policy's default for call groups and the InOrder five-member limit on the PowerShell row."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 57
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "327a745060efb4ff446a2866b9940f3a"
---

## What's changing

Teams on Mobile (Android and iOS) lets users create and manage their own call group without going to the desktop. The roadmap item and Microsoft's notice MC1552390 say users can add or remove members, choose how the group rings, and forward incoming calls to the group or ring it at the same time as their own devices.

According to MC1552390, users open Settings, then Calling, and select **Manage call group** to see their current group or create one. The notice lists these actions: view the group and its members, create a group, add or remove members, choose **Everyone at once** or **In the order below**, reorder members, and forward calls to the group or have the group ring alongside their own devices. It says changes made on Mobile apply to the same call group settings users manage on desktop, and that Mobile does not introduce a separate call group.

The roadmap record now gives the status as Rolling out, with a target of December CY2026, for General Availability in Worldwide (Standard Multi-Tenant) on Android and iOS. MC1552390 (published 2026-11-13) says rollout begins in early December 2026 and is expected to finish by mid December 2026, and sets no act-by date. The Learn page on call groups describes the desktop and admin-centre experience and has no mobile-specific steps at the time of writing (December 2026), so what follows about mobile behaviour is the roadmap's and the notice's description.

## Why it matters

Call groups let colleagues answer calls on a user's behalf, and the notice says changing one today means going to the desktop. With this rolling out, call routing can be changed from a phone at any moment, so expect group membership and ring order to change more often and with less notice to the colleagues involved.

The notice says no admin action is required before rollout and that the feature uses the existing calling policy that controls call groups. If nobody acts, eligible users see the new screen as the rollout reaches them in early to mid December 2026. The practical work is to confirm that the right users have call groups allowed and a Teams Phone licence, and to tell people who depend on call groups for backup cover.

## Risk assessment

**Data exposure**
- Call groups share incoming calls with colleagues so that they can answer them while the user is unavailable (Learn, *Call sharing and group call pickup*). A wrong or stale member added from a phone receives those calls, so the exposure is the member list itself. Admins can check a user's call group in the Teams admin center (second row of the controls table).

**Security & identity**
- No new identity or permission is described. The notice says the feature uses the existing calling policy that controls call groups, and that users with call groups turned off in their calling policy cannot use it on Mobile.

**Autonomy & actions**
- Forwarding to the call group can be set from the phone. Learn describes **Be immediately forwarded** as the option under which calls to the user don't ring their devices, so a user who forwards to a group by mistake stops their own devices ringing until they change it back.
- Setting a user's call group through PowerShell overwrites the current membership with the full set of members given, so a scripted change and a phone edit can replace each other.

**Change & support**
- Expect help desk questions about where **Manage call group** is, and why some users do not have it: the notice says it needs a Teams Phone licence and call groups allowed in the user's calling policy.
- Learn says a call group can have up to 25 users, a user can own only one call group, and adding more than five members switches the ring order to **Everyone at once**.

## Cost and licensing

Microsoft's notice MC1552390 says the feature is available to users with a Teams Phone licence. The Learn page *Call sharing and group call pickup* says users must be assigned a Microsoft Teams Phone licence to set up and use call sharing and group call pickup.

The notice names no other licence, meter or charge for the Mobile experience. The costs the sources show are indirect: checking calling policies and licences, and telling users where the new setting is.

## Scope

- **Users:** users with a Teams Phone licence and with call groups allowed in their calling policy, according to MC1552390. Learn also requires users, the call group owner and members to be in Teams Only deployment mode.
- **Platforms:** Android and iOS, per the roadmap record.
- **Cloud:** the roadmap record lists Worldwide (Standard Multi-Tenant) only.
- **Rollout:** status Rolling out, target December CY2026 per the roadmap; MC1552390 gives early December 2026 to mid December 2026 for General Availability in Worldwide.
- **Admin prerequisites:** the notice lists none beyond the calling policy and licence above.

## Governance guidance

### Before rollout
- Check which calling policy each call group user has and confirm that **Inbound calls can be routed to call groups** is on (Teams admin center > Voice > Calling policies > policy > Edit).
- Tell users who rely on call groups for backup cover and often work away from their desk that Manage call group is arriving in Teams on Mobile.

### At rollout
- Watch Message center for updates to MC1552390, whose rollout window is early to mid December 2026.
- Tell the help desk that MC1552390 says eligible users will see **Manage call group** under Settings > Calling on Teams on Mobile.

### After rollout
- Review a sample of users' call groups in the Teams admin center (Users > Manage users > user > Voice > Call answering rules > Ring user's devices > Also allow > Group call pickup > Manage call group) for stale or unexpected members.
- Clean up call group relationships in the Teams admin center if you turn call groups off for a group of users, as Learn directs, to avoid incorrect call routing.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use call groups and route inbound calls to them</strong><br><small>User</small><br><small class="controls__note">MC1552390 says users with call groups turned off in their calling policy cannot use the feature on Mobile. Assign the policy to users or groups.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Edit › Inbound calls can be routed to call groups <a href="https://learn.microsoft.com/microsoftteams/teams-calling-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowCallGroups $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A user's call group members and ring order (today's admin-side route)</strong><br><small>User</small><br><small class="controls__note">Edits one user's call group; it does not turn the Mobile screen on or off. CallGroupTargets overwrites the current membership with the full set given. InOrder only with 5 or fewer members.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › Manage users › user › Voice › Call answering rules › Ring user's devices › Also allow › Group call pickup › Manage call group <a href="https://learn.microsoft.com/microsoftteams/call-sharing-and-group-call-pickup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsUserCallingSettings -Identity &lt;user SIP address or ObjectId&gt; -CallGroupOrder InOrder -CallGroupTargets &lt;array of members&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csusercallingsettings?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A separate switch for call group management on Teams on Mobile</strong><br><small>Tenant</small><br><small class="controls__note">MC1552390 says Manage call groups on Mobile uses the same controls as the desktop experience.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The calling policy setting decides whether a user can use call groups at all, on desktop and, according to the notice, on Mobile. The Teams settings and policies reference lists **Inbound calls can be routed to call groups** as On by default. Learn says that when you turn off call groups for users, you must clean up their call group relationships in the Teams admin center to avoid incorrect call routing.

The second row is today's admin-side route to the same call group data. It does not switch the Mobile screen on or off. Microsoft Learn documents no separate setting for call group management on Teams on Mobile at the time of writing (December 2026).

Learn also says that if **Use unanswered settings** or **Send to voicemail** is used for **Routing for PSTN calls**, either setting takes precedence over other call forwarding settings, call groups included, so call group changes made on Mobile may not affect PSTN calls under those settings.

## Open questions

- Will Microsoft add a setting that governs call group management on Teams on Mobile separately from the calling policy? Watch MC1552390 and the Learn page *Call sharing and group call pickup*.
- Will the Learn call group page gain mobile-specific steps, including how the five-member limit on ordered ringing appears on the phone?
- The roadmap lists only Worldwide (Standard Multi-Tenant). Will a later notice cover US Government clouds?

<!-- rationale
risk: Low. Mobile edits the same call group settings as desktop and is governed by the existing calling policy, so the exposure is users changing call routing quickly from a phone.
cost: Low. Microsoft's notice names a Teams Phone licence as the requirement and no other licence or meter; the remaining cost is checking calling policies and telling users.
impact: Medium. Users with a Teams Phone licence who rely on call groups for backup cover will notice a new Manage call group screen in Calling settings on their phones.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls table / applicability: Calling policies can be assigned to groups. | Found: Assigns a specific Teams Calling Policy to a user, a group of users, or sets the Global policy instance. | Fix: Add https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy?view=teams-ps to sources for 'Assign the policy to users or groups.' The cited calling-policy overview qualifies group assignment by policy-type support; this reference confirms it for calling policies. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy?view=teams-ps
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: After rollout / admin-path: Users > Manage users > user > Voice > Call answering rules > Ring user's devices > Also allow > Group call pickup > Manage call group reaches the user's group-management screen. | Found: go to Users > Manage users and select a user. ... go to the Voice tab. ... Ring user's devices ... Group call pickup from the Also allow dropdown. ... Select Manage call group and select Add people ... From the dropdown, select the appropriate call group order. | Fix: Set controls[1].ui.path and its rendered table path to 'Users > Manage users > user > Voice > Call answering rules > Ring user's devices > Also allow > Group call pickup > Manage call group > Add people'. Append to controls[1].note and the rendered note: 'In Manage call group, select the appropriate call group order from the dropdown.' Keep the After rollout review path unchanged. | Source: https://learn.microsoft.com/microsoftteams/call-sharing-and-group-call-pickup
-->
