---
title: "Microsoft Teams: choose between several phone lines when calling from Teams mobile"
slug: "microsoft-teams-multi-line-calling-on-teams-mobile"
roadmapId: 565131
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Phone users with alternate lines can pick which number to call from on iOS and Android. Only users an admin has given alternate lines are affected; check the per-number policies on those lines."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "July CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn says alternate lines have the same licensing requirements as the user's primary number, and lists Teams Phone and Teams Phone with Calling Plan as the supported licence combinations. No mobile-specific licence is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","teams-phone","multi-line-calling","mobile","pstn","emergency-calling","powershell"]
sources:
  - title: "Configure Multi-line in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/multi-line"
    kind: "learn"
  - title: "Set-CsPhoneNumberAssignment"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment"
    kind: "learn"
  - title: "Set-CsPhoneNumberPolicyAssignment"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberpolicyassignment"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 565131"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565131"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-teams-phone-user-multi-line","microsoft-teams-multi-line-call-history-tabs-in-the-calls-app","microsoft-teams-teams-phone-device-user-multi-line","calling-policy"]
controls:
  - governs: "Whether a user has alternate phone lines, and which numbers"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Users > Manage users > user > Account > Assigned phone number > Assign alternate phone number"
      docs: "https://learn.microsoft.com/microsoftteams/multi-line"
    api:
      kind: "powershell"
      call: "Set-CsPhoneNumberAssignment -Identity <user> -TelephoneNumber <number> -NumberType <type> -AssignmentCategory Alternate"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment"
    note: "Teams Administrator, Teams Communications Administrator or Teams Telephony Administrator. User needs a primary line first. Module 7.6.0 or later."
  - governs: "Caller ID, dial-out restriction, voice routing and emergency policies on each alternate number"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Users > Manage users > user > Account > Assigned phone number > alternate number > Policies > Assign policy"
      docs: "https://learn.microsoft.com/microsoftteams/multi-line"
    api:
      kind: "powershell"
      call: "Set-CsPhoneNumberPolicyAssignment -TelephoneNumber <number> -PolicyType <policy type> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberpolicyassignment"
    note: "Policies do not fall back to the user's. OnlineDialOutPolicy and Shared Call Routing are PowerShell only. Cmdlet documented for commercial cloud only."
  - governs: "Inventory of numbers assigned as alternate lines"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Voice > Phone Numbers > Assigned as"
      docs: "https://learn.microsoft.com/microsoftteams/multi-line"
    api:
      kind: "powershell"
      call: "Get-CsPhoneNumberAssignment -AssignedPstnTargetId <user>"
      docs: "https://learn.microsoft.com/microsoftteams/multi-line"
    note: "Monitoring only: shows the assignment category (Primary, Alternate, Private) of each number."
  - governs: "Tenant-wide or mobile-only switch for multi-line on Teams mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "Per-user alternate-line assignment is today's control."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-02T22:56:59"
changes:
  - date: "2026-12-08"
    note: "New briefing: multi-line calling on Teams mobile, noting that Learn still lists mobile as coming soon while the roadmap says Launched."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 75 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 73
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "91e536b76acc53faf67c8a376d6168c6"
---

## What's changing

The roadmap item describes Teams Phone users who hold several phone numbers making and receiving calls on any of them from the Teams app on iOS and Android, choosing the line for each call, with one call history across all lines. This extends multi-line (alternate lines), which an administrator sets up by assigning extra numbers to a user; Microsoft Learn documents one primary line and up to nine alternate lines per user, with numbers that can come from different countries and connection types.

The Learn page for multi-line still lists Teams mobile as "Coming soon" at the time of writing (December 2026): on iOS and Android, alternate lines receive inbound calls but cannot be selected for outbound calls, and no multi-line options are shown. On desktop and web, users pick a line from the **Call As** drop-down or a line-specific tab. Call history is unified, with identifiers showing which number was used, and all lines share one voicemail box whose notifications do not show which number the caller dialled. What the mobile experience looks like is known only from the roadmap description.

The roadmap item lists the change as Launched, General Availability, targeted for July CY2026, for Worldwide (Standard Multi-Tenant) on Android and iOS. The roadmap and Learn therefore disagree on whether outbound calling on alternate lines works on mobile today; check a test user's app before telling users.

## Why it matters

For a user with alternate lines, the phone in their pocket becomes a way to place calls that present a different caller ID, possibly a number in another country or on another connection type. Microsoft says the number-level policies on an alternate line must be set on the number and do not fall back to the user's policies, so an alternate line configured with desktop use in mind becomes an outbound route from mobile too.

Nobody gets the capability until an administrator assigns alternate lines. For users who already have them, Microsoft has not stated whether the mobile line picker appears automatically with an app update or needs a further step; plan as if it reaches them without admin action.

## Risk assessment

**Data exposure**
- No change: the feature routes calls on numbers already assigned. Call history from all lines is combined into one list on the device.

**Security & identity**
- Outbound caller ID on an alternate line is governed by the **Calling Line Identity (Caller ID) Policy** assigned to that number. A user-level caller ID policy does not fall back to an alternate line that has none, so check these before mobile users start dialling out.

**Autonomy & actions**
- Dial-out restrictions are set per number with **OnlineDialOutPolicy**, which Learn says cannot be assigned in the Teams admin center and is assigned with Teams PowerShell. A user's dial-out restriction does not fall back to an alternate line.
- Calls to and from Direct Routing alternate numbers fail without an **Online Voice Routing Policy** on the number.

**Change & support**
- Emergency calls: each alternate number needs an emergency location that matches its country. Confirm with Microsoft how location is handled when a mobile user calls on an alternate line from another country.
- Teams Phone Mobile (SIM) first-run experience and native dialler support for an alternate Teams Phone Mobile number are not yet available; Learn says they are to be released with Teams mobile support. Expect helpdesk questions while the roadmap and Learn disagree.
- Learn says multi-line is not supported for users located in India.

## Cost and licensing

**Licence.** Learn's multi-line page says alternate lines have the same licensing requirements as the user's primary phone number, and lists two supported user licence combinations: Teams Phone (Direct Routing, Operator Connect and Teams Phone Mobile numbers) and Teams Phone with Calling Plan (those plus Calling Plan numbers). No separate licence for the mobile experience is published.

**Meters and indirect costs.** No meter is published for this feature. Learn notes that call forwarding on alternate lines follows the primary line, and that depending on licensing this may result in extra cost.

**Admin time.** Reviewing and assigning number-level policies for each alternate line.

## Scope

- **Users:** Teams Phone users with at least one alternate line. A primary line from the user's usage location is required first, and the user must be voice enabled.
- **Limits:** one primary line and up to nine alternate lines per user, and at most one Teams Phone Mobile number.
- **Roles to configure:** Teams Administrator, Teams Communications Administrator or Teams Telephony Administrator.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record. `Set-CsPhoneNumberPolicyAssignment` is documented as available only in commercial cloud instances.
- **Platforms:** Android and iOS, per the roadmap record.
- **Out of scope:** users located in India; alternate numbers cannot be added to call queues or auto attendants; per-line delegation is not yet supported.

## Governance guidance

### Before rollout
- List the users who already have alternate lines (Teams admin center > Voice > Phone Numbers, **Assigned as** column) so you know who will see the mobile line picker.
- Assign a Calling Line Identity policy and, where needed, an OnlineDialOutPolicy to each alternate number with `Set-CsPhoneNumberPolicyAssignment`, since these do not fall back to the user's policies.
- Check that every Direct Routing alternate number has an Online Voice Routing Policy and an Emergency Call Routing Policy at number level.
- Confirm each alternate number's emergency location matches its country.

### At rollout
- Test outbound calling on each alternate line from a pilot user's iOS and Android app, and confirm whether the line picker is present, since Learn still lists mobile as coming soon.
- Tell affected users which caller ID each line presents and that voicemail is shared across lines.

### After rollout
- Re-assign number-level policies whenever an alternate number is changed, because Learn says changing or unassigning it removes all its policies.
- Watch the Teams mobile and Teams Phone Mobile rows of the multi-line Learn page for a change from coming soon.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user has alternate phone lines, and which numbers</strong><br><small>User</small><br><small class="controls__note">Teams Administrator, Teams Communications Administrator or Teams Telephony Administrator. User needs a primary line first. Module 7.6.0 or later.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › Manage users › user › Account › Assigned phone number › Assign alternate phone number <a href="https://learn.microsoft.com/microsoftteams/multi-line" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsPhoneNumberAssignment -Identity &lt;user&gt; -TelephoneNumber &lt;number&gt; -NumberType &lt;type&gt; -AssignmentCategory Alternate</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Caller ID, dial-out restriction, voice routing and emergency policies on each alternate number</strong><br><small class="controls__note">Policies do not fall back to the user's. OnlineDialOutPolicy and Shared Call Routing are PowerShell only. Cmdlet documented for commercial cloud only.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › Manage users › user › Account › Assigned phone number › alternate number › Policies › Assign policy <a href="https://learn.microsoft.com/microsoftteams/multi-line" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsPhoneNumberPolicyAssignment -TelephoneNumber &lt;number&gt; -PolicyType &lt;policy type&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberpolicyassignment" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Inventory of numbers assigned as alternate lines</strong><br><small>Tenant</small><br><small class="controls__note">Monitoring only: shows the assignment category (Primary, Alternate, Private) of each number.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Phone Numbers › Assigned as <a href="https://learn.microsoft.com/microsoftteams/multi-line" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-CsPhoneNumberAssignment -AssignedPstnTargetId &lt;user&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/multi-line" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide or mobile-only switch for multi-line on Teams mobile</strong><br><small>Tenant</small><br><small class="controls__note">Per-user alternate-line assignment is today's control.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Multi-line is configured per user and per number. Microsoft Learn documents no tenant-wide or mobile-only switch for multi-line on Teams mobile, and the Set-CsTeamsCallingPolicy reference lists no parameter for alternate lines, at the time of writing (December 2026). Not assigning alternate lines to a user is today's way to keep them out of scope.

Configuration needs the Teams Administrator, Teams Communications Administrator or Teams Telephony Administrator role. Alternate-line assignment with PowerShell needs Teams PowerShell module 7.6.0 or later. Learn says multi-line management through Microsoft Graph isn't yet available. Removing a user's primary line also removes all alternate lines, and a primary line can be removed by provisioning events such as licence removal or a usage location change.

## Open questions

- Is outbound calling on alternate lines available in the Teams iOS and Android apps, given the roadmap says Launched and the multi-line Learn page still says coming soon? Watch the page's Capabilities and Limitations table.
- Does the mobile line picker appear automatically for users who already have alternate lines, or is a minimum app version or admin step required?
- How is the emergency location determined for an emergency call placed from mobile on an alternate number belonging to another country?
- When will native dialler support for an alternate Teams Phone Mobile number arrive?
- Will Microsoft add a policy to allow or block multi-line on mobile separately from desktop?

<!-- rationale
risk: Medium. Mobile users gain outbound calls on alternate lines, and those lines follow their own number-level policies (caller ID, dial-out restriction, voice routing), which do not fall back to the user's policies.
cost: Low. Alternate lines carry the same Teams Phone licensing as the user's primary number and no mobile-specific charge is published. Expect admin time to review per-number policies.
impact: Low. Only users an administrator has given alternate phone numbers notice the change, in the Teams iOS and Android apps.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: What the mobile experience looks like / absence: What the mobile experience looks like is known only from the roadmap description. | Found: Multi-line Calling on Teams Mobile: This feature enables you to make and receive calls using multiple assigned phone numbers directly from your mobile device - choose the right line for every call, with unified call history and seamless switching across all your lines. | Fix: Replace the sentence with: "The Teams admin release notes for August 12, 2026 repeat the roadmap's high-level mobile description, while the multi-line configuration page still marks mobile support as coming soon." Cite https://learn.microsoft.com/officeupdates/teams-admin#august-12,-2026. | Source: https://learn.microsoft.com/officeupdates/teams-admin#august-12,-2026
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Governance guidance; Open questions; front matter: changes / availability: The multi-line configuration page still lists Teams mobile support as Coming soon, unlike the roadmap. | Found: Teams mobile (iOS/Android) | Coming soon. Mobile app support for alternate lines is planned for a future update. | Fix: After describing the conflict, add: "The Teams admin release notes for August 12, 2026 also announce mobile multi-line calling, while the configuration page still says coming soon." Add https://learn.microsoft.com/officeupdates/teams-admin#august-12,-2026 to sources. | Source: https://learn.microsoft.com/microsoftteams/multi-line
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: Every control the governance checklist asks readers to check has a corresponding controls-table row. | Found: Checklist: "Confirm each alternate number's emergency location matches its country." The table covers line assignment, number-level policies, inventory and the absent mobile switch, not emergency-location configuration. | Fix: Remove the Before rollout bullet "Confirm each alternate number's emergency location matches its country." Keep the supported emergency-location requirement in Risk assessment; do not add a control row.
-->
