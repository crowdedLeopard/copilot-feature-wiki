---
title: "Microsoft Teams: consult a phone caller through a keypad menu, then merge them into the meeting"
slug: "microsoft-teams-consult-and-merge-a-pstn-caller-through-dtmf"
roadmapId: 518218
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams meeting organisers can call a phone number, use a dial pad to get past auto attendant menus, consult with the caller, then merge the caller into the meeting. On by default; no admin action is required, but dial-out limits and billing apply."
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
action: "act-now"
licensing:
  model: "mixed"
  notes: "Learn makes meeting dial-out depend on the organiser having Audio Conferencing (part of E5, an add-on for Business Standard, E1 and E3) or Calling Plans or Direct Routing; dial-out beyond the minute pool uses Communications Credits for subscriptions using Communications Credits; Microsoft Customer Agreement customers instead use post-usage billing. Nothing specific to this feature is published."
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
  - title: "Set up Communication Credits for your organization"
    url: "https://learn.microsoft.com/microsoftteams/set-up-communications-credits-for-your-organization"
    kind: "learn"
  - title: "Turn off Communication Credits auto recharge for Microsoft Customer Agreement (MCA) customers"
    url: "https://learn.microsoft.com/microsoftteams/turn-off-communication-credits-auto-recharge-mca-customers"
    kind: "learn"
  - title: "Set-CsOnlineDialInConferencingTenantSettings"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csonlinedialinconferencingtenantsettings"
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
  - date: "2026-12-06"
    note: "Corrected: consult wording no longer claims a private conversation; removed unsupported menu-time billing and pool-exhaustion claims; added Microsoft Customer Agreement post-usage billing; reworded the join-confirmation question; action set to act-now."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-06"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 66
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "195dad1f70e59ca437b41170285332e4"
---

## What's changing

Meeting organisers in Microsoft Teams can call a phone number from an active meeting, consult with the caller, use a dial pad to work through an auto attendant or interactive voice response (IVR) menu by sending Dual-Tone Multi-Frequency (DTMF) keypad tones, and then merge the caller into the meeting. The roadmap's example is consulting a subject matter expert reached through an audio conference dial-in before adding them to the group discussion.

Microsoft's notice MC1183611 says users can consult with PSTN (public switched telephone network) or VoIP participants from the Participants panel, that a new interface gives them a dial pad for IVR systems and auto attendants, and that once the external party is reached they can merge them into the ongoing meeting. It states that the feature is enabled by default and that existing administrator policies do not change. The notice's title also mentions group calls; the roadmap item mentions meetings only. Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's and the notice's description.

The roadmap item is Launched, with a target of April CY2026, for General Availability and Targeted Release on Desktop and Mac. MC1183611 gives Targeted Release as rolling out early April 2026 and completing by mid-April 2026, and General Availability as rolling out mid-April 2026 and completing by mid-June 2026. The notice sets no act-by date and says no administrator action is required for this rollout.

## Why it matters

This is a usability change on top of something organisers could already do: dial a phone number and add someone to a meeting. What is new is reaching people who sit behind a switchboard or conference bridge menu, and consulting with them before adding them to the group discussion. Because Microsoft says it is on by default, organisers who can already dial out from meetings get it with no admin action, so the work for administrators is knowing who can dial out, to where, and how those minutes are paid for.

The open point is billing and policy for the consult leg. Learn describes meeting dial-out calls as calls from within a meeting to PSTN numbers, including calls to bring new participants to a meeting, and those fall under the organiser's Audio Conferencing allowance and dial-out restriction. Microsoft has not said whether the consult call, before the merge, is placed as a meeting dial-out or as the user's own PSTN call. Expect consult calls to run longer than a direct dial-out; confirm how the consult leg and time spent navigating menus are billed.

## Risk assessment

**Data exposure**
- A merged caller hears the meeting like any phone participant; the organiser decides whom to call and whether to merge. The dial-out restriction limits where calls can go (any destination, same country or region, Zone A only, or none), not who is called.

**Security & identity**
- No change described: MC1183611 lists no compliance considerations and no change to existing administrator policies.

**Autonomy & actions**
- No change: the consult, the keypad tones and the merge are each a user action in the Participants panel, as the notice describes them.

**Change & support**
- Organisers get a new dial pad and consult step in the Participants panel. Expect helpdesk questions from organisers whose dial-out is restricted or who lack an Audio Conferencing licence, Calling Plan or Direct Routing, which Learn lists as dial-out prerequisites.

## Cost and licensing

**Licence.** Learn's dial-out page says the meeting organiser either has audio conferencing enabled or uses online calling plans or Direct Routing to make PSTN calls, and has been granted a dial-out policy that enables dial out from conferencing. The Plan Audio Conferencing page says Audio Conferencing licences are part of a Microsoft 365 or Office 365 E5 plan and are available as an add-on for Microsoft 365 Business Standard, E1 or E3. Microsoft has published no licence or price specific to consult and merge at the time of writing (December 2026).

**Meter.** Each standard Audio Conferencing subscription includes 60 minutes per user per month for dial-out calls to non-premium numbers in Zone A countries and regions, pooled across the tenant. Dial-out calls beyond the pool, or to destinations outside Zone A, are billed per minute at published rates through Communications Credits, provided Communications Credits are set up and the licence is assigned to the meeting organiser, for subscriptions using Communications Credits; Microsoft Customer Agreement customers instead use post-usage billing. The add-on licensing page describes exhausted allowances and additional payment options; Microsoft Customer Agreement customers do not need to purchase Communications Credits and instead use post-usage billing.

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

### At rollout
- Update helpdesk and training material to show the dial pad and consult step in the Participants panel, as MC1183611 suggests.
- Tell organisers that a consulted caller joins the meeting only when they merge them.

### After rollout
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
- Does dial-out join confirmation apply after a consult and merge? Learn's setup guide documents EnableDialOutJoinConfirmation for Teams, but the cmdlet reference lists that parameter as not applicable to Teams.
- Does the consult and dial pad option appear in group calls, as the notice's title says, and on platforms other than Desktop and Mac?
- Will Microsoft document a separate setting to turn consult and merge off without removing dial-out from meetings?

<!-- rationale
risk: Low. It extends the existing ability to dial a phone number into a meeting; each consult, keypress and merge is a user action, and Microsoft says existing administrator policies do not change.
cost: Variable. Meeting dial-out draws on the tenant's Audio Conferencing pool of 60 Zone A minutes per licensed user a month, and calls beyond it or outside Zone A are billed per minute through Communications Credits, for subscriptions using Communications Credits; Microsoft Customer Agreement customers instead use post-usage billing. No price specific to this feature is published.
impact: Medium. Meeting organisers who bring phone participants into meetings see a new consult and dial pad option in the Participants panel.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Meter; licensing.notes; rationale: cost / cost: Microsoft Customer Agreement customers instead use post-usage billing, without any transition qualification. | Found: When switching to an MCA, you need to disable this ATU option. Otherwise, the Communication Credit balance indefinitely refills itself, and the commerce system doesn't switch to the post-usage mechanism under an MCA. | Fix: Qualify the MCA billing statement in Cost and licensing, licensing.notes and the cost rationale: 'Microsoft Customer Agreement customers use post-usage billing after existing Communication Credits are consumed; customers moving to an MCA must turn off automatic recharge or the billing system will not switch.' Cite https://learn.microsoft.com/microsoftteams/turn-off-communication-credits-auto-recharge-mca-customers. | Source: https://learn.microsoft.com/microsoftteams/turn-off-communication-credits-auto-recharge-mca-customers
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout; controls / consistency: The checklist asks readers to review the tenant global dial-out policy, but the controls table only lists its user-scoped assignment. | Found: Review each organiser's Dial-out from meetings restriction in the Teams admin center and the tenant global dial-out policy; controls[0] scope: user; controls[1]: Separate switch for consult and merge through DTMF. | Fix: Remove 'and the tenant global dial-out policy' from the Before rollout checklist bullet, since that checklist control has no corresponding table row. Keep the verified global-policy explanation in Governance controls.
-->
