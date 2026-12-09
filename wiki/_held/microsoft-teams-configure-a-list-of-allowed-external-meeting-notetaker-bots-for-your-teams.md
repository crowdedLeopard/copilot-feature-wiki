---
title: "Microsoft Teams: allowed list of external meeting notetaker bots"
slug: "microsoft-teams-configure-a-list-of-allowed-external-meeting-notetaker-bots-for-your-teams"
roadmapId: 580451
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams plans a list of external notetaker bots that may join your meetings, with other bots blocked or sent to the lobby. In development, now targeted for March CY2027; Microsoft has not stated a default or any action for admins."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "March CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Each user in the organisation needs a Teams license to use Teams, except for anonymous meeting join (Manage Teams licenses). No licensing requirement specific to the planned allowed-bots list is published."
audiences: ["m365-admin","security","compliance"]
tags: ["teams","meeting-policy","admin-controls","external-meeting-bots","threat-detection","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 580451"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580451"
    kind: "roadmap"
  - title: "Manage external bots and their access to meetings hosted in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-external-bots"
    kind: "learn"
  - title: "Teams Bot Identification Program"
    url: "https://learn.microsoft.com/microsoftteams/teams-bot-identification"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
videos: []
related: ["microsoft-teams-block-all-identified-external-bots-automatically-from-joining-your-meeting","microsoft-teams-identify-bots-joining-your-teams-meetings","microsoft-teams-external-bot-detection-and-activity-reports-in-admin-center","meeting-policy"]
controls:
  - governs: "Allowed list of external meeting notetaker bots, with the choice to block or lobby all others (planned)"
    scope: "other"
    ui: null
    api: null
    note: "Described only on the roadmap item. Microsoft Learn documents no setting or API for it at the time of writing (December 2026); its configuration and assignment scope are not yet documented."
  - governs: "How detected external bots are handled in meetings today (existing meeting policy setting)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting join & lobby > Manage external bots and their access to meetings"
      docs: "https://learn.microsoft.com/microsoftteams/manage-external-bots"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ExternalBotAccessMode RequireApprovalWhenDetected"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Existing setting, not the planned allow list. Options: Do not detect bots, When detected, require approval before joining (default), Block all detected bots."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:19:16"
changes:
  - date: "2026-11-20"
    note: "New briefing: planned allowed list of external notetaker bots for Teams meetings, with the existing external bots meeting policy as today's control."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 51 statements not yet confirmed"
  - date: "2026-11-21"
    note: "Corrected after verification: licensing now records the Teams licence requirement, bot admission and the existing policy options match Learn, a transcript-storage claim was removed and Web was added to the roadmap's platforms."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 62 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after verification: the planned list's control scope is now 'other' with its scope marked not yet documented, and the default is stated as not stated by Microsoft."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 59 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after verification: removed the unsupported claim that the planned list can be piloted with a targeted meeting policy or assigned to users or groups; the configuration and assignment scope are marked not yet documented."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 65 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after verification: the Data exposure bullet now states only the roadmap's wording that an allowed bot is treated like a regular external participant with meeting policies enforced as appropriate."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected after verification: lobby placement and explicit admission now apply only to the approval option, the Block all detected bots behaviour and email verification recovery are stated, and all three existing options are listed."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-12-05"
    note: "Target moved from January to March CY2027; added Learn's registered versus suspected bot lobby sections and the differing PowerShell values on the two Learn pages."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 70 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected after verification: removed the unsupported statement that the target moved from January CY2027, and the Data exposure bullet now uses Learn's wording that external bots may store meeting data outside the organisation's compliance boundaries."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 64 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 8
verification:
  status: "held"
  date: "2026-12-09"
  version: 8
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 58
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "385fb622b06f4c0ac217a3f78b5ddb7f"
---

## What's changing

Microsoft Teams plans to let administrators keep a list of external meeting notetaker bots that are allowed to join meetings hosted in their organisation. The roadmap item says admins can also choose to block all other bots, or let them be enforced into "the currently available high friction lobby experience". Allowed bots are to be treated like a regular external participant, with meeting policies enforced as appropriate.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say how a bot is named on the list, how Teams recognises it, or which existing behaviour it means by the "high friction lobby".

The nearest documented behaviour is the existing meeting policy setting **Manage external bots and their access to meetings**. Learn says Teams detects external bots from signals collected during the join process. Under the default option, **When detected, require approval before joining**, detected bots are placed in the meeting lobby regardless of the meeting's lobby configuration and must be explicitly admitted by organisers (also presenters, depending on the meeting setting). Learn now also describes bots registered through the Teams Bot Identification Program: they appear in the lobby's **Waiting** section, while unverified bots found by detection appear under **Suspected threats**, and registration identifies a bot but doesn't automatically grant it permission to join. Treat this as background, not as a description of the new list.

The roadmap item is In development, with a target of March CY2027, General Availability, for Worldwide (Standard Multi-Tenant) and GCC, on Android, Desktop, iOS, Mac and Web.

## Why it matters

Notetaker bots are the exposure Learn describes: external meeting assistants may record or transcribe meetings without participant awareness and store meeting data in third-party systems outside the organisation's compliance boundaries. Today an admin can choose between three options for detected bots (Do not detect bots, When detected, require approval before joining, and Block all detected bots), none of which approves a named tool. A named allow list would let a security team admit the tools it has vetted instead of leaving each organiser to judge a lobby request.

Microsoft has not stated what happens on arrival, and no source says existing behaviour will change, so this briefing treats the list as a decision for security and Teams owners rather than a deadline. No Message Center post was supplied with the item.

## Risk assessment

**Data exposure**

- Per the roadmap, an allowed bot is treated like a regular external participant, with meeting policies enforced as appropriate. External bots may store meeting data in third-party systems outside the organisation's compliance boundaries, so review each bot's data handling before listing it.
- Learn states that some bots may not be detected and may continue to join meetings according to existing meeting access settings. The roadmap does not say whether the new list depends on detection.

**Security & identity**

- Microsoft has not said how a bot is identified for the list. Ask how entries are matched before relying on the list to keep unvetted tools out.
- The Teams Bot Identification Program, a public preview for software vendors, lets eligible providers include a self-identification marker in join requests. Learn says the preview has reached its current bot provider capacity. It does not say whether the allow list will use registration.

**Autonomy & actions**

- No change documented: the roadmap describes entry control for bots and gives allowed bots the standing of an external participant, nothing more.

**Change & support**

- Choosing to block all other bots could stop tools staff use today. Expect support requests from users whose preferred notetaker is not on the list.
- Learn says detection may incorrectly identify a human participant as a bot. Under the approval option organisers can admit them and use the This is not a bot option; under Block all detected bots they may be prevented from joining, and where supported eligible participants can use email verification recovery. Recovery under the planned list is not yet documented.

## Cost and licensing

Each user in the organisation must have a Teams license before they can use Teams, except for joining meetings anonymously, per [Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access). No licensing requirement specific to the planned allowed-bots list is published: the roadmap item names no licence or meter, and [Manage external bots and their access to meetings hosted in your organization](https://learn.microsoft.com/microsoftteams/manage-external-bots) names none for the existing setting.

The cost the sources show is time: deciding which bots are sanctioned, building and maintaining the list and briefing organisers.

## Scope

The roadmap lists Worldwide (Standard Multi-Tenant) and GCC, with General Availability, on Android, Desktop, iOS, Mac and Web. The target is March CY2027.

The roadmap describes control over bots joining meetings hosted in your organisation, not meetings your users join elsewhere. The existing external bots setting is a meeting policy, set tenant-wide in the default org-wide meeting policy or for specific users or groups in a targeted policy, and it applies to meetings hosted by users assigned the policy. Whether the new list follows the same policy scope is not yet documented.

## Governance guidance

### Before rollout

- Inventory the external notetaker bots staff and partners use, and decide which are sanctioned, so the list is ready when the control appears.
- Ask security and compliance to review where each candidate bot stores meeting data.
- Check which meeting policies set **Manage external bots and their access to meetings** today (second row of the controls table), and note any that use **Do not detect bots**.

### At rollout

- Confirm on Learn and in the Teams admin center that an allowed-bots control exists before planning around it; none is documented at the time of writing (December 2026).
- Confirm the list's configuration and assignment scope before deciding how to pilot it.
- Tell organisers and regular bot users which bots will be allowed, blocked or sent to the lobby.

### After rollout

- Collect reports of wrongly blocked people and of bots that still joined, and report undetected bots through the Feedback option in Teams, as Learn asks.
- Review the allow list on a schedule and remove bots no longer in use.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Allowed list of external meeting notetaker bots, with the choice to block or lobby all others (planned)</strong><br><small class="controls__note">Described only on the roadmap item. Microsoft Learn documents no setting or API for it at the time of writing (December 2026); its configuration and assignment scope are not yet documented.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How detected external bots are handled in meetings today (existing meeting policy setting)</strong><br><small>User</small><br><small class="controls__note">Existing setting, not the planned allow list. Options: Do not detect bots, When detected, require approval before joining (default), Block all detected bots.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting join &amp; lobby › Manage external bots and their access to meetings <a href="https://learn.microsoft.com/microsoftteams/manage-external-bots" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ExternalBotAccessMode RequireApprovalWhenDetected</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

At the time of writing (December 2026), Microsoft Learn documents no admin centre setting or PowerShell parameter for an allowed-bots list, so the first row is empty until Microsoft publishes it. The second row is today's alternative: it decides whether detected bots are held in the lobby, blocked or not detected, and Learn does not say it can approve named bots.

The two Learn pages give different PowerShell values for the "do not detect" option: the external bots guide lists `AllowBots`, while the Set-CsTeamsMeetingPolicy reference lists `AllowAllBots`. The guide's examples also call `Set-CsTeamsEventsPolicy`, although its text names Set-CsTeamsMeetingPolicy, which is the cmdlet whose reference documents `-ExternalBotAccessMode`. Check the reference before scripting the change.

For the approval option, Learn advises configuring meeting lobby settings so that only organisers and co-organisers can admit participants.

## Open questions

- Where will the allowed-bots list live, and how is a bot named on it (by vendor, by app, by registration)? Watch the Learn page on managing external bots and Message center.
- What is the default, and does anything change for existing meetings before an admin configures the list? Watch the roadmap item and Message center.
- Will the list rely on the Teams Bot Identification Program, so that only registered bots can be allowed? Watch the Learn pages on both.
- Can organisers still admit a bot that is neither allowed nor blocked, and is the list assigned through meeting policies? Watch Learn.

<!-- rationale
risk: Low. This is a new control over external bots and Microsoft has not stated its default, so exposure is rated on today's behaviour continuing, where the default meeting policy option holds detected bots in the lobby until they are explicitly admitted.
cost: Low. The only cost the sources show is admin time to vet bots, build the list and brief organisers; no licence or meter for the list is published beyond the Teams licence each user needs.
impact: Low. Teams admins and security teams see the control; organisers and bot users notice only where a policy blocks or admits a bot, and Microsoft has not said whether anything changes before an admin configures it.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui and controls[0].api; Governance controls; Governance guidance: At rollout / absence: Microsoft Learn documents neither an admin setting nor a PowerShell parameter or API for the allowed-bots list. | Found: ### -AllowedExternalBotAppIds Specifies the Microsoft Entra application (client) IDs of external meeting bots to allow in meetings governed by this policy. Other meeting policies and admission requirements still apply. | Fix: Keep controls[0].ui null, but set controls[0].api to powershell, call 'Set-CsTeamsMeetingPolicy -Identity <policy name> -ExternalBotAccessMode RequireApprovalWhenDetected -AllowedExternalBotAppIds <bot application IDs>', with https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps as docs. Replace repeated claims that no API or control is documented with: 'Learn documents -AllowedExternalBotAppIds for organizations where the external bot allowlist feature is enabled. It requires ExternalBotAccessMode to be RequireApprovalWhenDetected or BlockDetectedBots; other meeting policies and admission requirements still apply. An admin-center path for the list is not yet documented.' | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps
- [contradicted, blocker] controls[0].note and scope; Scope; Governance guidance: At rollout; Open questions / absence: The allowlist's configuration and meeting-policy assignment scope are not yet documented. | Found: The Set-CsTeamsMeetingPolicy cmdlet allows administrators to update existing meeting policies that can be assigned to particular users to control Teams features related to meetings. | Fix: Set controls[0].scope to 'user'. Replace the configuration and assignment-scope absence in its note, Scope, the rollout checklist and Open questions with: 'The allowlist is configured on a Teams meeting policy through -AllowedExternalBotAppIds and applies to meetings governed by that policy. Meeting policies can be assigned to particular users. The parameter is available only in organizations where the feature is enabled.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps
- [contradicted, blocker] Security & identity; What's changing; Open questions / absence: Microsoft has not said how a bot is identified or named on the list. | Found: Specifies the Microsoft Entra application (client) IDs of external meeting bots to allow in meetings governed by this policy. | Fix: Replace the identity absence and the question asking whether entries are named by vendor or app with: 'Entries use the bot's Microsoft Entra application (client) ID in GUID format.' In What's changing, replace the obsolete roadmap-only discussion of naming with the same documented fact. Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps
- [contradicted, blocker] Security & identity; Open questions / absence: Whether registration is required for bots on the allowlist remains undocumented. | Found: Each ID is validated against the registered bot catalog when the list is saved. Invalid, duplicate, or unregistered IDs are rejected. | Fix: Replace 'It does not say whether the allow list will use registration' and the question about whether only registered bots can be allowed with: 'The PowerShell reference says entries are validated against the registered bot catalog when saved, and unregistered IDs are rejected.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps
- [contradicted, blocker] What's changing; controls[0].note / absence: Microsoft Learn does not describe this feature yet, so its behavior is known only from the roadmap. | Found: Use **AllowedExternalBotAppIds** to configure an allowlist of registered bots when this parameter is `RequireApprovalWhenDetected` or `BlockDetectedBots`. | Fix: Replace the roadmap-only framing in What's changing and controls[0].note with: 'The roadmap still lists the feature as In development, targeted for March CY2027. Learn now documents an allowlist through Set-CsTeamsMeetingPolicy -AllowedExternalBotAppIds, available only to organizations where the feature is enabled.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps and retain the roadmap attribution for the target. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps
-->
