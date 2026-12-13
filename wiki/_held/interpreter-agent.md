---
kind: "concept"
title: "Interpreter agent in Teams: who can translate speech in meetings and calls, and what it costs"
slug: "interpreter-agent"
summary: "Interpreter is the Teams agent that translates spoken language in meetings, 1:1 calls and Teams Rooms. Administrators use Teams meeting and calling policies, set in PowerShell, to allow it and limit voice simulation, and spending policies to bound its Copilot Credits use."
created: "2026-12-02"
updated: "2026-12-02"
version: 1
tags: ["interpreter-agent","teams","m365-copilot","meeting-policy","copilot-credits","spending-policies","teams-rooms","powershell"]
covers: []
sources:
  - title: "Manage Interpreter agent for your organization"
    url: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Monitor Copilot Credit spending"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-monitor-spending"
    kind: "learn"
  - title: "Create spendingPolicyServiceSetting"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Manage meeting and events policies in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-overview"
    kind: "learn"
related: ["meeting-policy","spending-policies","copilot-credits","microsoft-teams-consecutive-interpretation-in-interpreter","microsoft-teams-interpreter-simultaneous-mode-enhancements","microsoft-teams-interpreter-agent-support-in-teams-rooms-on-android","microsoft-teams-ai-interpreter-for-teams-events"]
controls:
  - governs: "Whether users can use Interpreter, in simultaneous and consecutive modes, in Teams meetings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Default Enabled. Applies to both modes. Microsoft states Interpreter must be managed with PowerShell. Teams Administrator or Teams Communications Administrator."
  - governs: "Whether users can choose voice simulation, and the default voice option, in simultaneous mode"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter VoiceSimulationDisabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled preselects Simulate my voice; Disabled preselects an automated voice but still allows simulation; VoiceSimulationDisabled hides the option."
  - governs: "Whether users can use Interpreter in 1:1 Teams VoIP calls"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Default Enabled. Simultaneous mode only."
  - governs: "Whether a spending policy lets its users consume Copilot Credits for Teams: Consecutive interpretation"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Agents and services"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "The request body sets serviceId and state. Beta API. Consecutive mode is charged to the organiser's applicable billing policy."
confidence: "high"
dependents: 5
changes:
  - date: "2026-12-02"
    note: "New concept page: Interpreter's two modes, their licensing and Copilot Credits billing, and the meeting, calling and spending policy controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 79 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-13"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 76
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "7ec49a8cc3c1befc77112eab8bd64122"
---

## What it is

Interpreter is an agent in Microsoft Teams that translates what people say into another language as they speak, so that participants who speak different languages can hear each other in their own. It has two modes, which are licensed, billed and controlled differently.

| Mode | Where | Who uses it | How it is paid for |
|---|---|---|---|
| Simultaneous | Teams meetings, Teams calls (VoIP only), Teams Rooms | Each participant with a Microsoft Copilot licence, listening in their chosen language | Included with the Microsoft Copilot licence, or Teams Rooms Pro on room devices |
| Consecutive | Teams meetings only | The meeting organiser turns it on, on Teams desktop, for everyone | Copilot Credits, charged to the organiser's applicable billing policy |

In simultaneous mode, participants choose how their voice reaches others: Interpreter can simulate their own voice, or use one of three preset automated voices (Ava, Andrew, Fable Turbo). Consecutive mode is a shared, turn-by-turn conversation in two languages the organiser selects, designed for small groups with a maximum of 50 meeting participants. Once an eligible organiser turns it on, every participant hears the interpreted audio, whether or not they hold a Microsoft Copilot licence.

Interpreter supports nine languages for speaking and listening: Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish. Microsoft describes the processing as real-time speech-to-speech translation using Azure Cognitive Services: speech is recognised into English text, machine-translated, then spoken by text-to-speech, with a bot transmitting meeting audio for cloud-based processing.

Administrators govern Interpreter through two Teams policies set in PowerShell: the [Teams meeting policy](/concepts/meeting-policy/) for meetings (both modes, plus voice simulation) and the Teams calling policy for 1:1 calls. Consecutive mode also depends on a [spending policy](/concepts/spending-policies/) for Copilot Credits.

## Why it matters

Interpreter is available unless an administrator turns it off. Microsoft documents the `-AIInterpreter` parameter as enabled by default in both the meeting policy and the calling policy, so users who meet the licence prerequisites can use it with no admin decision. In meetings that one switch governs both modes; turning Interpreter on through the policy does not replace the licensing and spending policy prerequisites for consecutive mode.

Voice simulation is the setting most organisations will want to decide deliberately. Microsoft states that voice samples and biometric data are never stored, but the feature still produces speech, in a user's own voice, in a language they did not speak. The `-VoiceSimulationInInterpreter` value decides whether that is the default, an option or hidden. Consecutive mode adds a meter: each use draws Copilot Credits against the organiser's billing policy, so whether any spending policy covers it decides who can run it and up to what spend.

## Cost and licensing

**Simultaneous mode.** Microsoft states that the Interpreter agent is available as part of the Microsoft Copilot licence, with 20 hours of interpretation included per user per month; access beyond the included hours is subject to available capacity. Users also need an eligible Microsoft 365 base licence (listed on the Microsoft Copilot licensing page) and an eligible Teams licence. On Teams Rooms devices a Teams Rooms Pro licence is required in place of the Microsoft Copilot licence, also with 20 hours included per user per month.

**Consecutive mode** is a usage-based billing experience that consumes [Copilot Credits](/concepts/copilot-credits/), billed separately from simultaneous mode. The organiser needs Microsoft Copilot (Premium), with Copilot Credits usage-based billing enabled through the applicable spending policy, and the organiser's applicable billing policy is charged. It appears in Microsoft's list of services managed by usage-based billing as **Teams: Consecutive interpretation**. For rates and sizing, the Interpreter page points to Microsoft's Copilot Credits Guide.

## Risks and limits

- **On by default.** `-AIInterpreter` defaults to Enabled in both policies; a tenant that has never touched it lets every licensed user run Interpreter in meetings and 1:1 VoIP calls.
- **The two pages disagree on the voice simulation default.** The Interpreter page says `-VoiceSimulationInInterpreter` is enabled by default (simulated voice preselected); the `Set-CsTeamsMeetingPolicy` reference lists its default value as Disabled. Read the value in your own policies rather than assuming either.
- **`Disabled` does not block voice simulation.** It only makes an automated voice the default; participants can still choose to have their own voice simulated. Only `VoiceSimulationDisabled` hides the **Simulate my voice** option.
- **The meeting switch covers both modes.** Setting `-AIInterpreter Disabled` in a meeting policy stops simultaneous and consecutive interpretation together; consecutive mode additionally needs the organiser covered by a spending policy with usage-based billing.
- **Spending policies can pick up services without review.** **Auto-apply new services** is on by default, adding newly supported Copilot services and agents to a policy automatically.
- **One organiser pays for everyone.** Consecutive interpretation is charged to the organiser's billing policy and heard by all participants, licensed or not.
- **Coverage gaps.** Microsoft lists Interpreter as not supported in 1:1 PSTN calls, Teams events and Microsoft Teams Rooms on Android at the time of writing (December 2026), although [a briefing](/features/microsoft-teams-interpreter-agent-support-in-teams-rooms-on-android/) tracks its rollout to Rooms on Android. The calling policy setting applies to simultaneous mode in 1:1 VoIP calls only.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Interpreter, in simultaneous and consecutive modes, in Teams meetings</strong><br><small>User</small><br><small class="controls__note">Default Enabled. Applies to both modes. Microsoft states Interpreter must be managed with PowerShell. Teams Administrator or Teams Communications Administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can choose voice simulation, and the default voice option, in simultaneous mode</strong><br><small>User</small><br><small class="controls__note">Enabled preselects Simulate my voice; Disabled preselects an automated voice but still allows simulation; VoiceSimulationDisabled hides the option.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -VoiceSimulationInInterpreter VoiceSimulationDisabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use Interpreter in 1:1 Teams VoIP calls</strong><br><small>User</small><br><small class="controls__note">Default Enabled. Simultaneous mode only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a spending policy lets its users consume Copilot Credits for Teams: Consecutive interpretation</strong><br><small>Group</small><br><small class="controls__note">The request body sets serviceId and state. Beta API. Consecutive mode is charged to the organiser's applicable billing policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Agents and services <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft states that Interpreter must be managed with PowerShell; the Teams admin center has no documented Interpreter setting. The Teams Administrator and Teams Communications Administrator roles both manage meeting policies and calling policies. Roles for spending policies are on the [spending policies](/concepts/spending-policies/) page.

The Interpreter page calls these parameters org-wide, but they live in policies: users get the Global policy unless a custom one is assigned, so set the value in the Global policy and in every custom policy. Microsoft does not state whether the meeting setting follows the organiser's policy or each participant's.

Copilot Credits drawn by consecutive interpretation appear in the Cost Management dashboard's **Consumption** tab, which tracks which agents and services drive credit usage. Microsoft Learn documents no Interpreter-specific audit event or usage report at the time of writing (December 2026).

## What to check

- Check the `-AIInterpreter` value in the Global meeting policy and every custom meeting policy, and decide which users should keep Interpreter.
- Check the `-VoiceSimulationInInterpreter` value in each meeting policy, and set `VoiceSimulationDisabled` where simulated voices are not acceptable.
- Check the `-AIInterpreter` value in each Teams calling policy for 1:1 VoIP calls.
- Review which spending policies have **Teams: Consecutive interpretation** selected under **Agents and services**, and which have **Auto-apply new services** on.
- Count Microsoft Copilot and Teams Rooms Pro licence holders to know who can use simultaneous mode today.

## Open questions

- Which default does `-VoiceSimulationInInterpreter` take in a new meeting policy: Enabled, as the Interpreter page says, or Disabled, as the cmdlet reference lists?
- Does the meeting policy's `-AIInterpreter` value apply per organiser, per participant or both?
- What happens to a user's simultaneous interpretation after the 20 included hours when capacity is not available?
- Which `serviceId` identifies Teams: Consecutive interpretation in the Copilot Cost Management API?
- When Interpreter reaches Teams events, will the meeting policy or the events policy govern it?

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: administrator roles / role: Teams Administrators can manage calling policies. | Found: Manage voice, including calling policies, phone number inventory and assignment, and voice application policies.^1,3^ ^3^ Teams administrator account must have a valid Teams license. | Fix: Add immediately after the sentence about both roles managing meeting and calling policies: 'For calling-policy administration, the administrator account must also have a valid Teams licence.' Cite https://learn.microsoft.com/microsoftteams/using-admin-roles. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
- [contradicted, blocker] Governance controls: administrator roles / role: Teams Communications Administrators can manage calling policies. | Found: Manage voice, including calling policies, phone number inventory and assignment, and resource account creation and management.^1,3^ ^3^ Teams administrator account must have a valid Teams license. | Fix: Use the same qualification for both roles: 'For calling-policy administration, the administrator account must also have a valid Teams licence.' Cite https://learn.microsoft.com/microsoftteams/using-admin-roles. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Simultaneous row; Cost and licensing; What to check / licensing: Teams Rooms devices require Teams Rooms Pro in place of the Microsoft Copilot licence. | Found: For Teams Rooms devices, a Teams Rooms Pro license is required in place of the Microsoft Copilot license. | Fix: Attribute this statement to the Interpreter administration page. Add: 'The Interpreter support page instead lists Microsoft Copilot (Premium) for scheduled meetings and Teams Rooms Pro for instant meetings in Rooms.' Cite https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] What it is: consecutive conversation / behaviour: Consecutive interpretation proceeds turn by turn. | Found: With consecutive interpretation turned on, all meeting participants hear the interpreted speech after each speaker finishes their turn. | Fix: Add the Microsoft pages relied on but missing from sources: https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d, https://learn.microsoft.com/officeupdates/teams-admin, and https://learn.microsoft.com/microsoftteams/teams-calling-policy. Cite the support page beside 'turn-by-turn'. | Source: https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d
- [supported, minor] What it is: supported languages / availability: Interpreter supports the nine listed languages for speaking and listening. | Found: Interpreter supports the following languages for speaking and listening: Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese, Spanish. | Fix: Begin the sentence 'The Interpreter administration page lists nine languages for speaking and listening'. Add: 'The Interpreter support page also lists Taiwanese, and the Teams admin release notes state that Traditional Chinese is officially supported.' Cite https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d and https://learn.microsoft.com/officeupdates/teams-admin#may-20,-2026. Do not infer a reconciled total. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] Cost and licensing: Simultaneous mode / cost: The Interpreter administration page includes 20 interpretation hours per user per month with Teams Rooms Pro. | Found: 20 hours of interpretation is included per user per month with a Microsoft Teams Rooms Pro license. | Fix: Attribute '20 hours included per user per month' to the Interpreter administration page. Add: 'The Teams Rooms release notes describe the allowance as 20 hours per room account per month.' Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note#teams-rooms-on-windows-feature-introduction-and-issue-resolution, and add that URL to the missing-source list. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] controls[2].api / command: Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled disables Interpreter in the selected calling policy. | Found: To turn off Interpreter for your entire organization, use the following script: Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled | Fix: Keep the command and its reference link: the reference documents the cmdlet, Identity, AIInterpreter and Disabled. Add to the row note: 'The Interpreter administration page documents this control, but the Set-CsTeamsCallingPolicy reference still says the feature has not been released and enabling or disabling it has no effect.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy#-aiinterpreter. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [contradicted, minor] What to check: spending-policy bullet / consistency: Every control the checklist asks readers to review has a corresponding controls-table row. | Found: Checklist: 'and which have Auto-apply new services on'. The spending-policy table row governs access to Teams: Consecutive interpretation, not automatic inclusion of future services. | Fix: Remove ', and which have **Auto-apply new services** on' from the checklist bullet. Keep the Risks and limits explanation; do not add a control row.
-->
