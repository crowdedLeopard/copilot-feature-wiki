---
title: "Microsoft Teams: several phone numbers per user on Teams Phone Android devices"
slug: "microsoft-teams-teams-phone-device-user-multi-line"
roadmapId: 553590
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Phone Android desk phones can now make and receive calls on a user's alternate (multi-line) numbers. Nothing changes until an administrator assigns alternate lines; applicable policies are assigned per number, without fallback to user policies."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Android"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Multi-line is listed as a Teams Phone feature, and alternate lines have the same licensing requirements as the user's primary number: Teams Phone for Direct Routing, Operator Connect and Teams Phone Mobile numbers; Teams Phone with Calling Plan for Calling Plan numbers."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","teams-phone","multi-line-calling","android","call-routing","emergency-calling","gcc"]
sources:
  - title: "Configure Multi-line in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/multi-line"
    kind: "learn"
  - title: "What's new in Microsoft Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/devices/devices-release-notes"
    kind: "learn"
  - title: "Teams Calling features"
    url: "https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system"
    kind: "learn"
  - title: "Set-CsPhoneNumberAssignment"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment"
    kind: "learn"
  - title: "Set-CsPhoneNumberPolicyAssignment"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberpolicyassignment"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 553590"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=553590"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-teams-phone-user-multi-line","microsoft-teams-multi-line-call-history-tabs-in-the-calls-app","microsoft-teams-line-key-configuration-on-teams-phone-devices-from-teams-admin-center-tac"]
controls:
  - governs: "Whether a user has alternate phone numbers, and which"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Users > Manage users > user > Account tab > Assigned phone number > Assign alternate phone number"
      docs: "https://learn.microsoft.com/microsoftteams/multi-line"
    api:
      kind: "powershell"
      call: "Set-CsPhoneNumberAssignment -Identity <user> -TelephoneNumber <number> -NumberType <DirectRouting|CallingPlan|OperatorConnect> -AssignmentCategory Alternate"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment"
    note: "Teams Administrator, Teams Communications Administrator or Teams Telephony Administrator. The user needs a primary line first. Teams PowerShell module 7.6.0 or later."
  - governs: "Policies applied to an individual alternate number (dial plan, caller ID, voice routing, emergency, dial-out)"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Users > Manage users > user > Account tab > Assigned phone number > alternate number > Policies > Assign policy > Assign policies"
      docs: "https://learn.microsoft.com/microsoftteams/multi-line"
    api:
      kind: "powershell"
      call: "Set-CsPhoneNumberPolicyAssignment -TelephoneNumber <number> -PolicyType <policy type> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberpolicyassignment"
    note: "Does not fall back to user policies. Dial Out Restriction and Shared Call Routing are PowerShell only. The cmdlet reference says it is only available in commercial cloud instances."
  - governs: "Emergency location assigned to an alternate number"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Voice > Phone Numbers > phone number > Edit > Assign/unassign > Emergency location"
      docs: "https://learn.microsoft.com/microsoftteams/multi-line"
    api:
      kind: "powershell"
      call: "Set-CsPhoneNumberAssignment -TelephoneNumber <number> -LocationId <LocationId>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment"
    note: "The location must match the alternate number's country. For Operator Connect numbers, setting the location depends on the operator."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-27T23:15:50"
changes:
  - date: "2026-12-06"
    note: "New briefing: multi-line calling on Teams Phone Android devices, with alternate line assignment, number-level policies and emergency location controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: applicable policies are assigned per number without fallback to user policies, and Emergency Call Routing and Online Voice Routing policies are required for Direct Routing alternate numbers. Removed the alternate number filter checklist step."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 79 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 74 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 73 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 80 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 88 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-16"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 85
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "b228d659f693cf966fe4fcf9ba91b167"
---

## What's changing

Teams Phone Android devices (Teams desk phones) now support multi-line: a user who has been given alternate phone numbers can make and receive calls on any of them from the same device, without switching accounts or hardware. The roadmap item states that administrators can assign up to 10 phone numbers to a single user.

Microsoft Learn's multi-line page describes the service behind it. Alternate lines are additional numbers an administrator assigns to a user who already has a primary line: one primary line plus up to nine alternate lines, and a private line on top, for up to 11 numbers in one Teams account. Numbers can be from different countries and any mix of Calling Plan, Direct Routing, Operator Connect and one Teams Phone Mobile number. On Teams Phone devices users pick the line for an outgoing call with the **Call As** dropdown or line-specific tabs. The Teams devices release notes for May 7, 2026 list the device support for Teams app version 1449/1.0.94.2026088402 (Poly, Yealink, Audiocodes), across the Calls app (dial pad, recents, call on behalf of) and settings, and refer to Message center post MC1261591.

The roadmap item is **Launched**, General Availability, with a target of April CY2026, for Worldwide (Standard Multi-Tenant) and GCC, on Android.

## Why it matters

For telephony owners this turns a desk phone into the place where one person answers for several departments, regions or roles. The work is in the number assignment, not the device: applicable dial plan, caller ID, voice routing and emergency policies are assigned at number level, and these do not inherit from the user. A Direct Routing alternate line with no Online Voice Routing Policy fails to place or receive calls, and an emergency location that does not match the number's country undermines emergency call handling.

If nobody acts, nothing changes: users see extra lines on their phone only after an administrator assigns alternate numbers to them. Expect support questions about shared voicemail and call forwarding, which apply across all of a user's lines.

## Risk assessment

**Data exposure**
- No change to data reach: alternate lines share the user's single call history and voicemail box, so anyone with access to the user's voicemail hears messages left on every line.

**Security & identity**
- Outbound caller ID per line is set by the Calling Line Identity policy on that alternate number; a line with no policy assigned does not take the user's caller ID policy, because number-level policies do not fall back to user policies.
- Restricting outbound dialling per number (Dial Out Restriction) is assignable only with PowerShell, not in the Teams admin center.

**Autonomy & actions**
- Call forwarding set on the primary line also forwards calls to every alternate line, to the same number or delegate; Microsoft notes this may result in extra cost depending on licensing.

**Change & support**
- On SIP desk phones and in the Teams mobile apps, alternate lines receive calls but cannot be selected for outbound calls, so users with mixed hardware get different experiences.
- Removing a user's primary line, including through licence removal, number port-out or a usage location change, also removes all their alternate lines and the policies on them.
- Voicemail notifications do not indicate which number the caller dialled.

## Cost and licensing

Microsoft's Teams calling features page lists multi-line under Microsoft Teams Enterprise licence plus Teams Phone licence, not under Teams Enterprise alone. The multi-line page states that alternate lines have the same licensing requirements as the user's primary number: **Teams Phone** covers Direct Routing, Operator Connect and Teams Phone Mobile numbers, and **Teams Phone with Calling Plan** adds Calling Plan numbers.

Indirect costs are the numbers themselves, from whichever connectivity provider supplies them, and the administrator time to set number-level policies and emergency locations on each alternate line. The multi-line page publishes no separate price for an alternate line, and notes that forwarding the primary line also forwards alternate lines, which may result in extra cost depending on licensing.

## Scope

- **Users:** Teams Phone users who already have a primary line from their usage location and are voice enabled. Microsoft states multi-line is not supported for users located in India.
- **Devices:** Teams Phone Android devices; the May 7, 2026 release notes name Teams app version 1449/1.0.94.2026088402 for Poly, Yealink and Audiocodes. SIP desk phones and Teams mobile receive calls on alternate lines but cannot place calls from them.
- **Roles:** Teams Administrator, Teams Communications Administrator or Teams Telephony Administrator.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, per the roadmap item. The Set-CsPhoneNumberAssignment reference lists commercial, GCC, GCCH and DoD; the Set-CsPhoneNumberPolicyAssignment reference states that cmdlet is only available in commercial cloud instances.
- **Not supported:** alternate numbers in Call Queues and Auto Attendants, per-line delegation and call groups, and Survivable Branch Appliance for alternate numbers.
- **Tooling:** Teams PowerShell module 7.6.0 or later for alternate line assignment; Microsoft Graph does not yet support multi-line management.

## Governance guidance

### Before rollout
- Confirm which users need alternate lines and that each has a primary line from their usage location and the Teams Phone (or Teams Phone with Calling Plan) licence the number type needs.
- Update the Teams PowerShell module to 7.6.0 or later on the machines that assign numbers.
- Prepare the dial plans, caller ID, voice routing and emergency policies each alternate number will need, since number-level policies must exist before assignment.
- Check the target users' Teams Phone Android devices run the Teams app version named in the May 7, 2026 release notes.

### At rollout
- Assign alternate numbers in Teams admin center (Users > Manage users) or with Set-CsPhoneNumberAssignment and -AssignmentCategory Alternate.
- Assign an emergency location matching each alternate number's country, and an Online Voice Routing Policy and Emergency Call Routing Policy to every Direct Routing alternate number.
- Assign Dial Out Restriction and Shared Call Routing policies with Set-CsPhoneNumberPolicyAssignment where needed, as the Teams admin center does not offer them.
- Tell users that voicemail and forwarding are shared across lines and that SIP phones and Teams mobile cannot dial out on alternate lines.

### After rollout
- Check number-level policies with Get-CsPhoneNumberPolicyAssignment after any number change, because changing or unassigning an alternate number removes its policies.
- Re-check alternate lines after licence removals, number ports or usage location changes, which remove the primary line and all alternate lines.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user has alternate phone numbers, and which</strong><br><small>User</small><br><small class="controls__note">Teams Administrator, Teams Communications Administrator or Teams Telephony Administrator. The user needs a primary line first. Teams PowerShell module 7.6.0 or later.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › Manage users › user › Account tab › Assigned phone number › Assign alternate phone number <a href="https://learn.microsoft.com/microsoftteams/multi-line" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsPhoneNumberAssignment -Identity &lt;user&gt; -TelephoneNumber &lt;number&gt; -NumberType &lt;DirectRouting|CallingPlan|OperatorConnect&gt; -AssignmentCategory Alternate</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Policies applied to an individual alternate number (dial plan, caller ID, voice routing, emergency, dial-out)</strong><br><small class="controls__note">Does not fall back to user policies. Dial Out Restriction and Shared Call Routing are PowerShell only. The cmdlet reference says it is only available in commercial cloud instances.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › Manage users › user › Account tab › Assigned phone number › alternate number › Policies › Assign policy › Assign policies <a href="https://learn.microsoft.com/microsoftteams/multi-line" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsPhoneNumberPolicyAssignment -TelephoneNumber &lt;number&gt; -PolicyType &lt;policy type&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberpolicyassignment" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Emergency location assigned to an alternate number</strong><br><small class="controls__note">The location must match the alternate number's country. For Operator Connect numbers, setting the location depends on the operator.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Phone Numbers › phone number › Edit › Assign/unassign › Emergency location <a href="https://learn.microsoft.com/microsoftteams/multi-line" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsPhoneNumberAssignment -TelephoneNumber &lt;number&gt; -LocationId &lt;LocationId&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Assigning an alternate number is what gives a user multi-line on their device. All rows need the Teams Administrator, Teams Communications Administrator or Teams Telephony Administrator role. Number-level policies apply only to alternate numbers; administrators cannot set them on primary or private numbers. Microsoft Graph does not yet support multi-line management, so automation is through Teams PowerShell. For Operator Connect numbers, whether the emergency location can be set or changed depends on the operator. See also [/features/microsoft-teams-teams-phone-user-multi-line/](/features/microsoft-teams-teams-phone-user-multi-line/) for multi-line across Teams clients.

## Open questions

- When will Teams mobile (iOS/Android) let users place calls from alternate lines, and will native dialer support for an alternate Teams Phone Mobile number arrive with it? Watch the multi-line Learn page.
- Can GCC tenants assign number-level policies to alternate lines, given the Set-CsPhoneNumberPolicyAssignment reference lists only commercial cloud? Watch the cmdlet reference and Message center.
- When will multi-line be supported for users located in India?
- Will alternate numbers become assignable to Call Queues and Auto Attendants, or support per-line delegation?
- Which certified Android phone models beyond the Poly, Yealink and Audiocodes app build named in the release notes support multi-line?

<!-- rationale
risk: Low. Users only get extra lines when an administrator assigns them, but number-level policies do not fall back to the user's policies, so Emergency Call Routing Policy and Online Voice Routing Policy are required for Direct Routing alternate numbers.
cost: Low. Alternate lines have the same licensing requirements as the user's primary number (Teams Phone, with Calling Plan for Calling Plan numbers); the cost the sources show is admin time and any numbers you acquire.
impact: Low. Only users an administrator gives alternate lines, and who use a Teams Phone Android device, notice a change.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; Governance controls: first table row; controls[0].note / command: The displayed alternate-assignment command using -TelephoneNumber and -NumberType works with the advertised Teams PowerShell 7.6.0-or-later minimum. | Found: In Microsoft Teams PowerShell 7.5.0 and other releases before the parameter rename, use `-PhoneNumber` instead of `-TelephoneNumber` and `-PhoneNumberType` instead of `-NumberType`. Version 7.9.0 (and 7.8.1-preview) introduced the newer names and kept the earlier names as aliases. | Fix: Preserve the 7.6.0 minimum and replace controls[0].api.call and its rendered-table copy with 'Set-CsPhoneNumberAssignment -Identity <user> -PhoneNumber <number> -PhoneNumberType <DirectRouting|CallingPlan|OperatorConnect> -AssignmentCategory Alternate'. The reference retains these names as aliases in newer releases. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment
- [contradicted, blocker] controls[2].api; Governance controls: third table row; Scope: Tooling / command: The displayed location-update command using -TelephoneNumber works throughout the recommended Teams PowerShell 7.6.0-or-later environment. | Found: In Microsoft Teams PowerShell 7.5.0 and other releases before the parameter rename, use `-PhoneNumber` instead of `-TelephoneNumber` and `-PhoneNumberType` instead of `-NumberType`. Version 7.9.0 (and 7.8.1-preview) introduced the newer names and kept the earlier names as aliases. | Fix: Replace controls[2].api.call and its rendered-table copy with 'Set-CsPhoneNumberAssignment -PhoneNumber <number> -LocationId <LocationId>' so the command also works before the 7.9.0 parameter rename. The current -TelephoneNumber form is valid on newer releases, but not across the briefing's stated minimum. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csphonenumberassignment
- [unsupported, major] Risk assessment: Data exposure / behaviour: Multi-line makes no change to data reach. | Found: Searched: Teams Phone multi-line alternate lines data exposure access unified voicemail call history Graph API management separate price. Opened Microsoft Learn multi-line and here-s-what-you-get-with-phone-system; neither states unchanged data reach. | Fix: Remove 'No change to data reach:' from the Data exposure bullet. Retain the documented shared call-history and voicemail statements.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Tooling; Governance controls / availability: Microsoft Graph does not yet support multi-line management, so automation is through Teams PowerShell. | Found: Multi-line management via Graph API isn't yet available; admins must use PowerShell or TAC to manage alternate phone numbers. | Fix: Replace both categorical Graph statements with: 'The multi-line Learn page says Graph management is not yet supported. However, the Graph v1.0 assignNumber reference documents assignmentCategory, whose enumeration includes alternate; Microsoft documentation therefore disagrees about alternate-number assignment through Graph.' Cite https://learn.microsoft.com/graph/api/teamsadministration-numberassignment-assignnumber?view=graph-rest-1.0 and https://learn.microsoft.com/graph/api/resources/enums-teamsadministration?view=graph-rest-1.0. Do not extend this statement to policy management. | Source: https://learn.microsoft.com/microsoftteams/multi-line
- [supported, minor] Cost and licensing; rationale: cost / cost: Number acquisition through the chosen connectivity provider is a cost consideration alongside administrator time. | Found: Calling Plans are Microsoft licenses that can be tailored to the calling behavior of your user base. ... This option requires a contract with a third-party service provider and a session border controller solution. | Fix: Cite https://learn.microsoft.com/microsoftteams/pstn-connectivity and replace the indirect-cost sentence with: 'Plan for administrator time and review the chosen provider's number costs: Calling Plan requires Microsoft licensing, while Operator Connect, Teams Phone Mobile and Direct Routing require a third-party service agreement.' | Source: https://learn.microsoft.com/microsoftteams/pstn-connectivity
- [supported, minor] Governance guidance: At rollout / admin-path: Users > Manage users is the Teams admin center page named by the checklist for assigning alternate numbers. | Found: From the Teams admin center, go to Users > Manage users. 2. Select a user. 3. From the user's Account tab, under Assigned phone number, select Assign alternate phone number. | Fix: Expand the checklist's parenthetical path to 'Users > Manage users > user > Account tab > Assigned phone number > Assign alternate phone number', matching controls[0].ui. | Source: https://learn.microsoft.com/microsoftteams/multi-line
-->
