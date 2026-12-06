---
title: "Microsoft Teams: consult a phone caller through a keypad menu, then merge them into the meeting"
slug: "microsoft-teams-consult-and-merge-a-pstn-caller-through-dtmf"
roadmapId: 518218
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams meeting organisers can call a phone number, use a dial pad to get past auto attendant menus, talk privately, then merge the caller into the meeting. On by default; no admin action is required, but dial-out limits and billing apply."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Learn makes meeting dial-out depend on the organiser having Audio Conferencing (part of E5, an add-on for Business Standard, E1 and E3) or Calling Plans or Direct Routing; dial-out beyond the minute pool uses Communications Credits. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["teams","pstn","audio-conferencing","communications-credits","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 518218"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518218"
    kind: "roadmap"
  - title: "MC1183611: (Updated) Consult and merge into a meeting or group call via Dual-Tone Multi-Frequency (DTMF)"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1183611"
    kind: "message-center"
  - title: "Dialing out from a Microsoft Teams meeting so other people can join it"
    url: "https://learn.microsoft.com/microsoftteams/dialing-out-from-a-teams-meeting-so-other-people-can-join-it"
    kind: "learn"
  - title: "Outbound calling restriction policies for Audio Conferencing and user PSTN calls"
    url: "https://learn.microsoft.com/microsoftteams/outbound-calling-restriction-policies"
    kind: "learn"
  - title: "Grant-CsDialoutPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csdialoutpolicy"
    kind: "learn"
  - title: "Audio Conferencing subscription \"Dial-Out\"/\"Call Me At\" minutes benefit"
    url: "https://learn.microsoft.com/microsoftteams/audio-conferencing-subscription-dial-out"
    kind: "learn"
  - title: "Microsoft Teams add-on licenses"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing"
    kind: "learn"
  - title: "Plan Audio Conferencing for Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/audio-conferencing-in-office-365"
    kind: "learn"
  - title: "On-network Conferencing for Audio Conferencing"
    url: "https://learn.microsoft.com/microsoftteams/audio-conferencing-on-network"
    kind: "learn"
  - title: "Set up meeting dial-out confirmation for your users in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-meeting-dial-out-confirmation"
    kind: "learn"
  - title: "Set up the Call me feature for your users"
    url: "https://learn.microsoft.com/microsoftteams/set-up-the-call-me-feature-for-your-users"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether an organiser's meetings can dial out to phone numbers, and to which destinations"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Users > Manage users > user > Audio Conferencing > Edit > Dial-out from meetings"
      docs: "https://learn.microsoft.com/microsoftteams/outbound-calling-restriction-policies"
    api:
      kind: "powershell"
      call: "Grant-CsDialoutPolicy -Identity <username> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csdialoutpolicy"
    note: "Learn names this policy a dial-out prerequisite. Microsoft has not said whether the consult leg counts as a meeting dial-out or an end-user PSTN call; each policy instance sets both."
  - governs: "Separate switch for consult and merge through DTMF"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1183611 says the feature is enabled by default with no change to existing administrator policies."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-03T23:00:57"
changes:
  - date: "2026-12-06"
    note: "New briefing: consult and merge of phone callers through DTMF, with dial-out licensing, minute pool billing and the dial-out restriction policy."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 63 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 57
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "cfec1c7783b58a5c5e519cea1576ca1c"
---

## What's changing

Meeting organisers in Microsoft Teams can call a phone number from an active meeting, talk to that person privately, use a dial pad to work through an auto attendant or interactive voice response (IVR) menu by sending Dual-Tone Multi-Frequency (DTMF) keypad tones, and then merge the caller into the meeting. The roadmap's example is consulting a subject matter expert reached through an audio conference dial-in before adding them to the group discussion.

Microsoft's notice MC1183611 says users can consult with PSTN (public switched telephone network) or VoIP participants from the Participants panel, that a new interface gives them a dial pad for IVR systems and auto attendants, and that once the external party is reached they can merge them into the ongoing meeting. It states that the feature is enabled by default and that existing administrator policies do not change. The notice's title also mentions group calls; the roadmap item mentions meetings only. Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's and the notice's description.

The roadmap item is Launched, with a target of April CY2026, for General Availability and Targeted Release on Desktop and Mac. MC1183611 gives Targeted Release as rolling out early April 2026 and completing by mid-April 2026, and General Availability as rolling out mid-April 2026 and completing by mid-June 2026. The notice sets no act-by date and says no administrator action is required for this rollout.

## Why it matters

This is a usability change on top of something organisers could already do: dial a phone number and add someone to a meeting. What is new is reaching people who sit behind a switchboard or conference bridge menu, and speaking to them before they hear the meeting. Because Microsoft says it is on by default, organisers who can already dial out from meetings get it with no admin action, so the work for administrators is knowing who can dial out, to where, and how those minutes are paid for.

The open point is billing and policy for the consult leg. Learn describes meeting dial-out calls as calls from within a meeting to PSTN numbers, including calls to bring new participants to a meeting, and those fall under the organiser's Audio Conferencing allowance and dial-out restriction. Microsoft has not said whether the consult call, before the merge, is placed as a meeting dial-out or as the user's own PSTN call. Time spent navigating menus is call time either way, so expect consult calls to run longer than a direct dial-out.

## Risk assessment

**Data exposure**
- A merged caller hears the meeting like any phone participant; the organiser decides whom to call and whether to merge. The dial-out restriction limits where calls can go (any destination, same country or region, Zone A only, or none), not who is called.

**Security & identity**
- No change described: MC1183611 lists no compliance considerations and no change to existing administrator policies.

**Autonomy & actions**
- No change: the consult, the keypad tones and the merge are each a user action in the Participants panel, as the notice describes them.

**Change & support**
- Organisers get a new dial pad and consult step in the Participants panel. Expect helpdesk questions from organisers whose dial-out is restricted or who lack an Audio Conferencing licence, Calling Plan or Direct Routing, which Learn lists as dial-out prerequisites, and about dial-outs that fail once the tenant's Zone A minute pool is used up and Communications Credits are not set up.

## Cost and licensing

**Licence.** Learn's dial-out page says the meeting organiser either has audio conferencing enabled or uses online calling plans or Direct Routing to make PSTN calls, and has been granted a dial-out policy that enables dial out from conferencing. The Plan Audio Conferencing page says Audio Conferencing licences are part of a Microsoft 365 or Office 365 E5 plan and are available as an add-on for Microsoft 365 Business Standard, E1 or E3. Microsoft has published no licence or price specific to consult and merge at the time of writing (December 2026).

**Meter.** Each standard Audio Conferencing subscription includes 60 minutes per user per month for dial-out calls to non-premium numbers in Zone A countries and regions, pooled across the tenant. Dial-out calls beyond the pool, or to destinations outside Zone A, are billed per minute at published rates through Communications Credits, provided Communications Credits are set up and the licence is assigned to the meeting organiser. Microsoft's add-on licensing page says that once the 60 minutes have been used, Audio Conferencing users won't be able to dial out from meetings; Communications Credits is the route by which they carry on.

**Watching spend.** Teams admin center > Analytics & reports > Usage reports > PSTN minute pools shows use against the Zone A pool, and Microsoft emails administrators, including Billing Administrator and Teams Administrator, at 80 and 100 percent of the pool.

**Not yet published.** Whether the consult leg before the merge counts against the Audio Conferencing pool or against the user's own calling plan.

## Scope

- **Users:** MC1183611 names all Teams users who initiate or manage meetings with PSTN participants; the roadmap item names meeting organisers. Learn's dial-out page says you can dial out only if you join a meeting using Teams, and that dial-out is only available to some countries and regions.
- **Prerequisites:** the organiser's Audio Conferencing, Calling Plan or Direct Routing, and a dial-out policy that allows dial out from conferencing (see Cost and licensing).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Desktop and Mac, as the roadmap record lists them.
- **Rollout:** Targeted Release early April to mid-April 2026, then General Availability mid-April to mid-June 2026, per MC1183611.

## Governance guidance

### Before rollout
- Check which meeting organisers hold an Audio Conferencing licence, a Calling Plan or Direct Routing, since Learn lists these as dial-out prerequisites.
- Review each organiser's Dial-out from meetings restriction in the Teams admin center and the tenant global dial-out policy; by default both outbound controls allow international and domestic calls.
- Decide whether to set up Communications Credits for organisers who dial out beyond the Zone A pool or to non-Zone A destinations; without them those dial-outs stop when the pool is used.

### At rollout
- Update helpdesk and training material to show the dial pad and consult step in the Participants panel, as MC1183611 suggests.
- Tell organisers that a consulted caller joins the meeting only when they merge them.

### After rollout
- Watch the PSTN minute pools report and the 80 and 100 percent pool notifications for a rise in dial-out minutes.
- Check MC1183611 and the dial-out Learn page for the documentation Microsoft said it would add, in particular how the consult leg is billed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an organiser's meetings can dial out to phone numbers, and to which destinations</strong><br><small>User</small><br><small class="controls__note">Learn names this policy a dial-out prerequisite. Microsoft has not said whether the consult leg counts as a meeting dial-out or an end-user PSTN call; each policy instance sets both.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › Manage users › user › Audio Conferencing › Edit › Dial-out from meetings <a href="https://learn.microsoft.com/microsoftteams/outbound-calling-restriction-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsDialoutPolicy -Identity &lt;username&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csdialoutpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for consult and merge through DTMF</strong><br><small>Tenant</small><br><small class="controls__note">MC1183611 says the feature is enabled by default with no change to existing administrator policies.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Teams admin center path sets the restriction one user at a time. For the whole tenant, `Grant-CsDialoutPolicy -PolicyName <policy name> -Global` sets the global policy, which users without their own dial-out policy receive. Group policy assignment is not supported for this policy, and the cmdlet is not supported for Teams resource accounts. The policy instances are predefined and cannot be customised; each combines an Audio Conferencing PSTN calls setting with an End-user PSTN calls setting, and they apply to Calling Plan, Direct Routing and Operator Connect. Because Microsoft has not said which of the two settings governs the consult leg, choose an instance that sets both the way you intend.

## Open questions

- Is the consult call, before the merge, placed as a meeting dial-out (Audio Conferencing PSTN calls setting, Zone A pool) or as the user's own PSTN call (End-user PSTN calls setting, calling plan minutes)? Watch MC1183611 and the dial-out Learn page.
- Does the tenant's dial-out join confirmation (`EnableDialOutJoinConfirmation`) apply to a caller who is consulted and then merged?
- Does the consult and dial pad option appear in group calls, as the notice's title says, and on platforms other than Desktop and Mac?
- Will Microsoft document a separate setting to turn consult and merge off without removing dial-out from meetings?

<!-- rationale
risk: Low. It extends the existing ability to dial a phone number into a meeting; each consult, keypress and merge is a user action, and Microsoft says existing administrator policies do not change.
cost: Variable. Meeting dial-out draws on the tenant's Audio Conferencing pool of 60 Zone A minutes per licensed user a month, and calls beyond it or outside Zone A are billed per minute through Communications Credits. No price specific to this feature is published.
impact: Medium. Meeting organisers who bring phone participants into meetings see a new consult and dial pad option in the Participants panel; other users notice nothing.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] summary; What's changing; Why it matters / behaviour: The organiser talks privately with the consulted caller before the caller can hear the meeting. | Found: Searched: Teams consult merge PSTN private conversation meeting DTMF billed duration IVR. Read roadmap, MC1183611, meeting dial-out and Teams Calling features; none states audio isolation. Dynamics voice-channel consult results concern a different product. | Fix: Replace 'talk privately' in the summary and 'talk to that person privately' in What's changing with 'consult with the caller'. Replace 'speaking to them before they hear the meeting' in Why it matters with 'consulting with them before adding them to the group discussion'.
- [unsupported, blocker] Why it matters / cost: Time spent navigating menus is counted as call time regardless of which billing route the consult leg uses. | Found: Searched: Teams consult merge PSTN private conversation meeting DTMF billed duration IVR. Read dial-out minutes benefit, Teams add-on licenses and Communication Credits pages; none specifies the billable start or menu-time treatment of this consult leg. | Fix: Replace 'Time spent navigating menus is call time either way, so expect consult calls to run longer than a direct dial-out.' with 'Expect consult calls to run longer than a direct dial-out; confirm how the consult leg and time spent navigating menus are billed.'
- [contradicted, blocker] Risk assessment: Change & support; Cost and licensing: Meter; Governance guidance: Before rollout / cost: Dial-outs stop when the pool is exhausted unless Communications Credits are set up. | Found: Microsoft Customer Agreement (MCA) customers don't need to purchase Communication Credits. Instead, MCA customers need to turn off Communication Credits automatic recharge. | Fix: Remove the blanket stop-without-credits claim from Change & support. Replace the Meter paragraph's last sentence with 'The add-on licensing page describes exhausted allowances and additional payment options; Microsoft Customer Agreement customers do not need to purchase Communications Credits and instead use post-usage billing.' Replace the Before rollout credits bullet with 'Confirm how dial-out overages are funded under your subscription: Communications Credits or, for Microsoft Customer Agreement customers, post-usage billing.' Cite https://learn.microsoft.com/microsoftteams/set-up-communications-credits-for-your-organization and https://learn.microsoft.com/microsoftteams/turn-off-communication-credits-auto-recharge-mca-customers. | Source: https://learn.microsoft.com/microsoftteams/set-up-communications-credits-for-your-organization
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing: Meter; rationale: cost / cost: The cited dial-out benefit page bills calls beyond the pool or outside Zone A per minute through Communications Credits. | Found: All dial-out calls exceeding 6,900 minutes per calendar month are billed per minute using Communications Credits at our published rates to that destination. | Fix: Qualify the Communications Credits statements in licensing.notes, the Meter paragraph and the cost rationale with 'for subscriptions using Communications Credits; Microsoft Customer Agreement customers instead use post-usage billing'. Cite https://learn.microsoft.com/microsoftteams/turn-off-communication-credits-auto-recharge-mca-customers, which documents the different billing route. | Source: https://learn.microsoft.com/microsoftteams/audio-conferencing-subscription-dial-out
- [supported, minor] Open questions: dial-out join confirmation / command: Learn documents a tenant dial-out join-confirmation setting named EnableDialOutJoinConfirmation. | Found: To enable this policy for all meetings in your organization, set the -EnableDialOutJoinConfirmation parameter of the Set-CsOnlineDialInConferencingTenantSettings cmdlet to true. | Fix: Replace the join-confirmation question with 'Does dial-out join confirmation apply after a consult and merge? Learn's setup guide documents EnableDialOutJoinConfirmation for Teams, but the cmdlet reference lists that parameter as not applicable to Teams.' Add https://learn.microsoft.com/powershell/module/microsoftteams/set-csonlinedialinconferencingtenantsettings, whose Description says 'The following parameters are not applicable to Teams: EnableDialOutJoinConfirmation'. | Source: https://learn.microsoft.com/microsoftteams/set-up-meeting-dial-out-confirmation
- [unsupported, minor] rationale: impact / behaviour: Users other than the meeting organisers who bring phone participants into meetings notice nothing. | Found: Searched: Microsoft Teams consult merge PSTN DTMF dialpad meeting Participants policy license billing. Read MC1183611 and Plan Audio Conferencing; the notice includes all users initiating or managing PSTN meetings, and Learn says attendees can also dial out. | Fix: Remove '; other users notice nothing' from the impact rationale.
- [contradicted, minor] Governance guidance: Before rollout and After rollout; Governance controls table / consistency: Every control the governance checklist asks readers to configure or monitor is represented in the controls table. | Found: Checklist: 'Decide whether to set up Communications Credits' and 'Watch the PSTN minute pools report'. Table rows: dial-out destination restriction and separate consult-and-merge switch only. | Fix: The Communications Credits decision and PSTN minute pools monitoring step have no corresponding table rows. To resolve without adding unverified rows, remove the credits setup decision from Before rollout and the minute-pool monitoring bullet from After rollout; retain the existing Cost and licensing explanation.
- [contradicted, minor] front matter: action / consistency: The prepare action rating fits a launched, on-by-default change rated variable cost with an existing dial-out control and billing decisions to take. | Found: action: prepare; status: launched; defaultState: on; cost: variable. The action scale assigns act-now to launched changes reaching users or spend automatically with a control or decision and medium-or-higher risk or cost. | Fix: Set action to 'act-now': the page reports a launched automatic rollout, metered cost and existing dial-out restrictions and billing decisions.
-->
