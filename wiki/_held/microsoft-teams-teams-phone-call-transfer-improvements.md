---
title: "Microsoft Teams: fewer steps and transfer suggestions when transferring calls on desktop"
slug: "microsoft-teams-teams-phone-call-transfer-improvements"
roadmapId: 561028
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on Windows and Mac gets a shorter call transfer workflow with suggested transfer targets. Launched; no admin setting for it is documented, so the work is updating user and help desk guidance."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Teams Calling features page lists call transfer, including consultative transfer, with the Microsoft Teams Enterprise licence, and says users need a Teams Phone licence to transfer to PSTN numbers. Nothing specific to the new workflow is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","teams-phone","user-experience","pstn","calling-policy","macos"]
sources:
  - title: "Microsoft 365 Roadmap item 561028"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561028"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Teams Calling features"
    url: "https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "docs"
  - title: "Which users hold a Teams Phone licence, which transfers to PSTN numbers require (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Teams Phone licence, which transfers to PSTN numbers require (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-improvements-in-call-transfer-experience-on-teams-phone-devices","microsoft-teams-copilot-summary-for-transferred-calls","calling-policy"]
controls:
  - governs: "Whether the new desktop transfer workflow and transfer suggestions are available, per tenant or per user"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this at the time of writing (December 2026); the calling policy settings include none for call transfer."
  - governs: "Which users hold a Teams Phone licence, which transfers to PSTN numbers require"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs PSTN transfer entitlement, not the new workflow. Receiving a transferred call needs no Teams Phone licence, per the Teams Calling features page."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-18T23:00:06"
changes:
  - date: "2026-12-10"
    note: "New briefing: shorter call transfer workflow with transfer suggestions in Teams on Windows and Mac, launched; no admin setting is documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 32 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 32
  confirmed: 28
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "57b6c37fabef84bb5596e29328d28831"
---

## What's changing

Microsoft Teams on desktop (Windows and Mac) gets a reworked call transfer workflow. The roadmap item states that the changes "reduce the number of steps to initiate a transfer and introduce transfer suggestions to help users find the right transfer target more quickly".

Microsoft Learn does not describe this feature beyond that text, so what follows about its behaviour is the roadmap's description. The Release notes for Microsoft Teams admin features repeat it word for word under July 01, 2026. Microsoft has not published the new steps, said what transfer suggestions are based on, or stated whether the new workflow replaces the old one for everyone on arrival.

The roadmap item is **Launched**, with a target of June CY2026, in General Availability and Targeted Release, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Mac. A separate change to the transfer flow on Teams phone devices has [its own briefing](/features/microsoft-teams-improvements-in-call-transfer-experience-on-teams-phone-devices/).

## Why it matters

Call transfer is a daily task for receptionists, front desk staff and anyone who answers calls for a team, and a changed workflow lands on exactly the people least able to pause a live call to work it out. The practical effect for a service owner is support load: help desk scripts, quick reference cards and training material that describe the old steps are now out of date for desktop users.

Microsoft has not stated what happens on arrival, but the item is launched and Microsoft documents no setting to keep the earlier workflow. Plan on the assumption that desktop users who transfer calls already see, or will soon see, the new steps, and confirm in a test client.

## Risk assessment

**Data exposure**
- Transfer suggestions show users possible transfer targets. Microsoft has not documented what they are drawn from (contacts, recent calls, the directory) or whether they can show people a user would not otherwise find; confirm this in a test client before briefing users.

**Security & identity**
- No change described: Microsoft describes no sign-in, identity or permission change for this item.

**Autonomy & actions**
- No change described: suggestions help the user pick a target, and the roadmap describes no transfer that happens without the user choosing it.

**Change & support**
- Fewer steps make transfers quicker but also easier to send to the wrong person if a user picks a suggestion without checking it; cover this in user guidance.
- Transfers to PSTN numbers need a Teams Phone licence, per the Teams Calling features page. Expect tickets from users without one who try to transfer to an outside number.

## Cost and licensing

- **Licence:** the [Teams Calling features](https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system) page lists "Transfer a call, including consultative transfer to another user" with the Microsoft Teams Enterprise licence. It says users "do not need a Teams Phone license to receive any transferred calls from another user, but they do need a Teams Phone license if they require transferring to PSTN numbers".
- **Meter:** Microsoft documents no meter for this feature.
- **Indirect cost:** updating help desk scripts and training for desktop users who transfer calls.
- **Not yet published:** any licensing specific to the new workflow or to transfer suggestions.

## Scope

- **Who:** Teams desktop users on Windows and Mac who transfer calls. Transfers to PSTN numbers need a Teams Phone licence; receiving a transferred call does not, per the Teams Calling features page.
- **Platforms:** Desktop and Mac, as the roadmap record lists them. Teams phone devices are covered in a separate briefing.
- **Clouds:** Worldwide (Standard Multi-Tenant) only, as listed on the roadmap item.
- **Rollout:** General Availability and Targeted Release; status Launched, target June CY2026.
- **Configuration:** no admin role or setting for the workflow is documented.

## Governance guidance

### Before rollout
- Rewrite help desk scripts and quick reference cards for desktop call transfer on Windows and Mac, using a launched client to capture the new steps.
- Confirm in a test client what transfer suggestions show and where they come from, before describing them to users.
- Check which reception and support staff transfer calls to outside numbers, and confirm they hold a Teams Phone licence (Microsoft 365 admin center > Billing > Licenses).

### At rollout
- Tell reception, front desk and support teams that the transfer steps on desktop have changed, and point them to the updated guidance.
- Brief help desk staff that Microsoft documents no admin setting to restore the earlier workflow, so tickets asking to switch back go to training rather than configuration.

### After rollout
- Review transfer-related help desk tickets for misdirected transfers or confusion over suggestions, and adjust guidance.
- Watch the Release notes for Microsoft Teams admin features and Message center for any setting or documentation on transfer suggestions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the new desktop transfer workflow and transfer suggestions are available, per tenant or per user</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this at the time of writing (December 2026); the calling policy settings include none for call transfer.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Teams Phone licence, which transfers to PSTN numbers require</strong><br><small>User</small><br><small class="controls__note">Governs PSTN transfer entitlement, not the new workflow. Receiving a transferred call needs no Teams Phone licence, per the Teams Calling features page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for the new transfer workflow or for transfer suggestions at the time of writing (December 2026): the Teams calling policy settings and the Set-CsTeamsCallingPolicy parameters include none for call transfer. The licence row governs who can transfer to PSTN numbers, not the workflow itself.

## Open questions

- What are transfer suggestions based on (contacts, recent calls, the organisation's directory), and can they surface people outside a user's usual address book? Watch the Release notes for Microsoft Teams admin features.
- Does the new workflow replace the earlier one for every desktop user, or can users or admins keep the earlier steps?
- Will Microsoft add a calling policy setting to turn transfer suggestions off for sensitive roles?
- Are there plans for the same workflow in Teams on the web or in other clouds, which the roadmap item does not list?

<!-- rationale
risk: Low. The change redesigns how users start a transfer they can already make; Microsoft describes no new data access or automatic action, though it has not said how transfer suggestions are chosen.
cost: Low. Call transfer is listed with the Microsoft Teams Enterprise licence and transfers to PSTN numbers need Teams Phone; the only new cost is updating guidance. Nothing specific to the new flow is published.
impact: Medium. People who transfer calls from Teams on Windows and Mac, such as reception and support staff, see a different workflow; other users are not affected.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / absence: Microsoft has not published the new desktop transfer steps. | Found: When you're in a call, select **Transfer** in your call controls. 2. Select a suggested contact that you frequently call or start typing the name of the person you want to reach and select them when they appear. | Fix: Replace 'Microsoft has not published the new steps' with 'Microsoft Support publishes the desktop transfer steps in Transfer a call in Microsoft Teams' and cite https://support.microsoft.com/office/transfer-a-call-in-microsoft-teams-b7f40f14-e083-46b9-b739-68038c8f73a0. | Source: https://support.microsoft.com/office/transfer-a-call-in-microsoft-teams-b7f40f14-e083-46b9-b739-68038c8f73a0
- [contradicted, blocker] What's changing; Risk assessment: Data exposure; Open questions; rationale: risk / absence: Microsoft has not said what transfer suggestions are based on. | Found: Select a suggested contact that you frequently call or start typing the name of the person you want to reach and select them when they appear. | Fix: Replace assertions that the basis of suggestions is unpublished with 'Microsoft Support describes the suggestions as contacts the user frequently calls.' Cite https://support.microsoft.com/office/transfer-a-call-in-microsoft-teams-b7f40f14-e083-46b9-b739-68038c8f73a0. Remove the corresponding question about whether suggestions come from contacts, recent calls or the directory; retain the narrower question about directory visibility. | Source: https://support.microsoft.com/office/transfer-a-call-in-microsoft-teams-b7f40f14-e083-46b9-b739-68038c8f73a0
- [unsupported, blocker] rationale: cost / cost: Updating guidance is the only new cost. | Found: Searched: Teams "call transfer improvements" licensing pricing meter suggestions; "Teams Phone Call Transfer Improvements" "license". Read Teams Calling features, Teams Phone licensing and teams-admin; none states that this improvement has no additional direct cost. | Fix: Replace 'the only new cost is updating guidance' with 'the known indirect cost is updating guidance'. Keep the existing statement that nothing specific to the new flow is published and retain cost low under the standard's known-cost rule.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout, licence-check bullet / admin-path: Billing > Licenses is where an administrator starts checking which staff hold the relevant licence. | Found: Select a product. Direct user assignments If a license is assigned directly to a user, the user appears individually in the list of assignments for that product. | Fix: Extend the parenthetical route to 'Microsoft 365 admin center > Billing > Licenses > product' so the reader reaches the product's assignment list. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
- [unsupported, minor] rationale: impact / behaviour: Other users are not affected. | Found: Searched: Teams desktop "transfer suggestions" settings policy disable default workflow; "Teams" "transfer suggestions". Read the roadmap, teams-admin and Microsoft's desktop transfer instructions; they describe transfer users but do not establish that all other users are unaffected. | Fix: Remove '; other users are not affected' from the impact rationale.
-->
