---
kind: "concept"
title: "External meeting bots in Teams: which note-taking and transcription bots can join your meetings?"
slug: "external-meeting-bots"
summary: "Teams detects external meeting assistant bots as they join and applies the organiser's meeting policy: admit only with approval, block, or do not detect. Administrators use it to decide whether third-party bots can capture meeting content."
created: "2026-12-09"
updated: "2026-12-09"
version: 1
tags: ["external-meeting-bots","teams","meeting-policy","third-party-apps","privacy","auditing"]
covers: []
sources:
  - title: "Manage external bots and their access to meetings hosted in your organization"
    url: "https://learn.microsoft.com/microsoftteams/manage-external-bots"
    kind: "learn"
  - title: "Teams Bot Identification Program"
    url: "https://learn.microsoft.com/microsoftteams/teams-bot-identification"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Configure Teams meetings with baseline protection"
    url: "https://learn.microsoft.com/microsoftteams/configure-meetings-baseline-protection"
    kind: "learn"
  - title: "IT Admins - Manage lobby options in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/who-can-bypass-meeting-lobby"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
related: ["microsoft-teams-identify-bots-joining-your-teams-meetings","microsoft-teams-block-all-identified-external-bots-automatically-from-joining-your-meeting","microsoft-teams-configure-a-list-of-allowed-external-meeting-notetaker-bots-for-your-teams","microsoft-teams-external-bot-detection-and-activity-reports-in-admin-center","meeting-policy","recording-consent","auditing","external-access"]
controls:
  - governs: "How detected external bots are handled in meetings the user organises: require approval, block, or do not detect"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting join & lobby > Manage external bots and their access to meetings"
      docs: "https://learn.microsoft.com/microsoftteams/manage-external-bots"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ExternalBotAccessMode BlockDetectedBots"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Default is RequireApprovalWhenDetected. Applies to meetings hosted by users assigned the policy."
  - governs: "Allowlist of registered external bots, by Microsoft Entra application (client) ID"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowedExternalBotAppIds <application IDs>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Only where the allowlist feature is enabled. Up to 400 IDs; rejected when ExternalBotAccessMode is AllowAllBots."
  - governs: "Who can admit participants, including detected bots, from the lobby"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting join & lobby > Who can admit from lobby"
      docs: "https://learn.microsoft.com/microsoftteams/configure-meetings-baseline-protection"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -UsersCanAdmitFromLobby <value>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Per-organiser default; organisers can change it in Meeting options."
confidence: "medium"
dependents: 4
changes:
  - date: "2026-12-09"
    note: "New page: how Teams detects external meeting bots, the three meeting policy modes, the registered-bot allowlist and the lobby admission setting."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 70
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "b2b6932c9438179f8cc210a8a8f0ad6a"
---

## What it is

External meeting bots are third-party meeting assistants, such as transcription or note-taking bots, that join a Teams meeting as a participant. Teams identifies them as they try to join and handles them according to a setting in the meeting organiser's [meeting policy](/concepts/meeting-policy/).

### How Teams recognises a bot

Teams uses built-in detection based on infrastructure and behavioural signals collected during the meeting join process. Separately, the **Teams Bot Identification Program**, in public preview, lets bot providers register with Microsoft and add an identification marker to their join requests, so Teams recognises them as known external bots. In the lobby, registered bots appear under **Waiting** and bots found by detection appear under **Suspected threats**. Registration identifies a bot; it does not let it in.

### What the policy does

The setting is **Manage external bots and their access to meetings**, the `ExternalBotAccessMode` parameter, with three values:

| Teams admin center | PowerShell | What happens to a detected bot |
|---|---|---|
| When detected, require approval before joining (default) | `RequireApprovalWhenDetected` | Held in the lobby, whatever the meeting's lobby settings, until someone admits it |
| Block all detected bots | `BlockDetectedBots` | Blocked; organisers cannot admit it |
| Do not detect bots | `AllowAllBots` (reference page) | Not marked; treated like any other external participant under the meeting's lobby settings |

The setting follows the organiser: it applies to meetings hosted by users assigned the policy. An allowlist, `AllowedExternalBotAppIds`, names registered bots by their Microsoft Entra application (client) ID; other meeting policies and admission requirements still apply to them.

## Why it matters

Microsoft names the risk itself: these bots may record or transcribe meetings without participants knowing and store meeting data in third-party systems outside the organisation's compliance boundaries. Microsoft does not document any Teams control over what a bot does with content once it has been admitted, so the decision that matters is whether it gets in. For Teams-native capture, see [meeting transcripts](/concepts/meeting-transcripts/) and [recording consent](/concepts/recording-consent/).

The default, require approval, turns every detected bot into a lobby decision for whoever can admit from the lobby. If that is left at **Organizers and presenters**, any presenter can let a bot in. Blocking removes the decision but also removes the organiser's ability to recover a person wrongly flagged as a bot.

## Cost and licensing

Not yet documented. Microsoft's page for the setting does not name a licence or add-on for bot detection, blocking or the allowlist,. The Bot Identification Program is for bot providers, and its onboarding is not yet published: the public preview has reached its current provider capacity.

## Risks and limits

- **Detection is not complete.** Some bots may not be detected and then join under the meeting's ordinary access settings. **Block all detected bots** does not guarantee that every external bot is blocked.
- **False positives.** Detection may flag a human as a bot. Under require approval, the organiser can admit them and use **This is not a bot**; under block, they may be prevented from joining, with email verification recovery only where supported.
- **The admitter is the control.** Detected bots go to the lobby even where the meeting lets everyone bypass it, so the person who admits decides. Microsoft recommends restricting admission to organisers and co-organisers when you use require approval.
- **Organiser's policy only.** The setting applies to meetings hosted in your organisation by users with the policy. Microsoft does not document a control for meetings your users join in other organisations.
- **Allowlist constraints.** Up to 400 IDs; each must be in the registered bot catalogue or the list is rejected. It cannot be set while the mode is `AllowAllBots`, and the parameter exists only where the allowlist feature is enabled.
- **Inconsistent value names.** The how-to page gives the PowerShell value for **Do not detect bots** as `AllowBots` and shows `Set-CsTeamsEventsPolicy` in its examples; the `Set-CsTeamsMeetingPolicy` reference lists `AllowAllBots`. Check the result with `Get-CsTeamsMeetingPolicy` after scripting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>How detected external bots are handled in meetings the user organises: require approval, block, or do not detect</strong><br><small>User</small><br><small class="controls__note">Default is RequireApprovalWhenDetected. Applies to meetings hosted by users assigned the policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting join &amp; lobby › Manage external bots and their access to meetings <a href="https://learn.microsoft.com/microsoftteams/manage-external-bots" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ExternalBotAccessMode BlockDetectedBots</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Allowlist of registered external bots, by Microsoft Entra application (client) ID</strong><br><small>User</small><br><small class="controls__note">Only where the allowlist feature is enabled. Up to 400 IDs; rejected when ExternalBotAccessMode is AllowAllBots.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowedExternalBotAppIds &lt;application IDs&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can admit participants, including detected bots, from the lobby</strong><br><small>User</small><br><small class="controls__note">Per-organiser default; organisers can change it in Meeting options.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting join &amp; lobby › Who can admit from lobby <a href="https://learn.microsoft.com/microsoftteams/configure-meetings-baseline-protection" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -UsersCanAdmitFromLobby &lt;value&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Managing meeting policies needs the Teams Administrator or Teams Communications Administrator role. All three rows are meeting policy settings, so they reach users through policy assignment like any [meeting policy](/concepts/meeting-policy/). **Who can admit from lobby** is a per-organiser default that organisers can change in **Meeting options**. Microsoft does not document whether organisers can change the bot access mode for a single meeting.

**Watching it.** The **MeetingParticipantDetail** audit activity records meeting participants and when they joined and left; see [auditing](/concepts/auditing/). A bot flag in that record and an external bot activity report in the Teams admin center are not yet documented.

## What to check

- Review the **Manage external bots and their access to meetings** value in the Global (Org-wide default) policy and in each custom meeting policy.
- Set **Who can admit from lobby** to **Organizers and co-organizers** in policies that keep require approval.
- Pilot **Block all detected bots** with a small group before applying it widely, as Microsoft suggests.
- List any bot application IDs your organisation approves, and confirm they are registered before adding them to `AllowedExternalBotAppIds`.
- Run `Get-CsTeamsMeetingPolicy` to confirm each policy's `ExternalBotAccessMode` after any scripted change.
- Tell organisers what **Suspected threats** in the lobby means.

## Open questions

- Will the allowlist get a Teams admin center setting, and when is it enabled for all organisations?
- Which bots are in the registered bot catalogue, and how can an administrator see it?
- Is `AllowBots` or `AllowAllBots` the accepted value for **Do not detect bots**?
- Will audit records or a Teams admin center report show which bots were detected, admitted or blocked?
- Does any licence requirement apply to detection or blocking?

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].api / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -UsersCanAdmitFromLobby <value> controls who can admit participants from the lobby. | Found: ### -UsersCanAdmitFromLobby This policy controls who can admit from the lobby. | Fix: Keep the command. Append to controls[2].note and its rendered note: 'The cmdlet reference documents this parameter; the baseline-protection guide instead says to manage this setting through the Teams admin center.' The conflicting text is 'You must manage this setting through the Teams admin center' at https://learn.microsoft.com/microsoftteams/configure-meetings-baseline-protection. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps
-->
