---
title: "Microsoft Teams: Interpreter simultaneous mode adds distinct speaker voices and a setting to hide voice simulation"
slug: "microsoft-teams-interpreter-simultaneous-mode-enhancements"
roadmapId: 562035
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Interpreter's simultaneous mode in Teams gives each speaker a distinct voice and adds a PowerShell value that hides voice simulation. It has launched; admins should decide whether users may have their own voice simulated."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "July CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's Interpreter page says Interpreter is available as part of the Microsoft Copilot licence, with 20 hours of interpretation per user per month included, and that the simultaneous licensing model is unchanged. Teams Rooms devices need Teams Rooms Pro instead."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["teams","interpreter-agent","meeting-policy","powershell"]
sources:
  - title: "Manage Interpreter agent for your organization"
    url: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Plan for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/plan-meetings"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Interpreter - Simultaneous mode enhancements"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=562035"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-consecutive-interpretation-in-interpreter","microsoft-teams-ai-interpreter-for-teams-events","microsoft-teams-interpreter-agent-support-in-teams-rooms-on-android","meeting-policy"]
controls:
  - governs: "Whether users can select voice simulation in Interpreter in meetings, and the default voice"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter VoiceSimulationDisabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "VoiceSimulationDisabled hides Simulate my voice; Disabled makes Automated voice the default; Enabled makes Simulate my voice the default. Simultaneous mode only."
  - governs: "Whether users can use Interpreter in Teams meetings (both modes)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled by default per the Interpreter page. Not documented for Teams events, where Interpreter is not supported."
  - governs: "Whether users can use Interpreter in 1:1 Teams VoIP calls"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled by default per the Interpreter page. Calls support simultaneous interpretation only."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-05T22:47:32"
changes:
  - date: "2026-11-29"
    note: "New briefing: Interpreter simultaneous mode enhancements, including the VoiceSimulationDisabled meeting policy value that hides voice simulation."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 71 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 76 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-13"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 74
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "f565cb32375824aa1359c1c132262a8b"
---

## What's changing

Interpreter's simultaneous mode in Teams meetings and calls gets a set of enhancements, including a way for admins to remove voice simulation completely. The roadmap item states that admins can fully disable voice simulation through PowerShell, that each speaker is automatically assigned a distinct voice, that shimmer effects are shown only to Interpreter users, that audio notifications confirm activation, and that users get in-product feedback. Microsoft's Teams admin release notes for July 29, 2026 describe the same release as making interpreter audio and live captions use the same selected language, letting admins fully disable voice simulation, and giving users more voice options with dynamic voice assignments.

The admin control is documented. On the [Interpreter admin page](https://learn.microsoft.com/microsoftteams/interpreter-agent-teams), the `-VoiceSimulationInInterpreter` meeting policy parameter takes three values: **Enabled** sets **Choose your voice when interpreted** to **Simulate my voice**; **Disabled** sets it to **Automated voice** (Ava by default); and **VoiceSimulationDisabled** hides the **Simulate my voice** option so users can't select voice simulation. The preset automated voices are Ava (female), Andrew (male) and Fable Turbo (neutral). The speaker-voice assignment, shimmer effects, audio notifications and feedback are described only in the roadmap item and release notes; the Interpreter admin page does not cover them at the time of writing (November 2026).

The roadmap item is **Launched**, with a target of July CY2026, for General Availability and Targeted Release in Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS and Mac.

## Why it matters

Voice simulation makes the translated speech other participants hear sound like the speaker. With the **VoiceSimulationDisabled** value, which Microsoft's release notes describe as letting admins fully disable voice simulation, an organisation that does not want employees' voices simulated can take the option away. The Interpreter page says the parameter is enabled by default, which means Copilot-licensed users who turn on Interpreter have their voice simulated unless they choose an automated voice. If nobody acts, that stays the case, and users also get the new distinct voices, activation sounds and feedback prompts.

There is a documentation conflict worth knowing before scripting: the Interpreter admin page says `-VoiceSimulationInInterpreter` is enabled by default, while the `Set-CsTeamsMeetingPolicy` reference lists its default value as Disabled. Check the value on your own policies rather than assuming either.

## Risk assessment

**Data exposure**
- Interpreter sends meeting audio to the cloud for translation: Microsoft's page says a bot transmits meeting audio for cloud-based processing, using Azure Cognitive Services. The **AIInterpreter** meeting and calling policy parameters decide whether users can use it at all.
- For voice simulation, Microsoft states that voice samples or biometric data are never stored. Organisations whose works council or privacy policy treats voice likeness as personal data can now remove the option with **VoiceSimulationDisabled**.

**Security & identity**
- A simulated voice lets listeners hear a translation in something close to the speaker's own voice. Where staff could mistake interpreted audio for the person speaking directly, hiding voice simulation removes that ambiguity; the new audio notification on activation is the roadmap's user-side cue.

**Autonomy & actions**
- No change: the roadmap item describes no new actions. Automatic voice assignment per speaker is a presentation change described by the roadmap item.

**Change & support**
- Users who turn on Interpreter will hear different automated voices for different speakers and new activation sounds, which may prompt helpdesk questions.
- The in-product feedback is new; what it sends to Microsoft is not described on the Interpreter admin page.

## Cost and licensing

- **Licence:** the [Interpreter admin page](https://learn.microsoft.com/microsoftteams/interpreter-agent-teams) says Interpreter is available as part of the Microsoft Copilot licence, alongside an eligible Microsoft 365 base licence and an eligible Teams licence. For Teams Rooms devices, a Teams Rooms Pro licence is required in place of the Microsoft Copilot licence.
- **Allowance:** 20 hours of interpretation are included per user per month with a Microsoft Copilot licence; the page says access beyond the hours included is subject to available capacity.
- **This change:** the page states that the existing licensing and billing model for simultaneous interpretation remains unchanged for both calls and meetings. Consecutive interpretation is a separate mode billed in Copilot Credits and is not part of this item; see [/features/microsoft-teams-consecutive-interpretation-in-interpreter/](/features/microsoft-teams-consecutive-interpretation-in-interpreter/).
- **Indirect cost:** admin time to set the meeting policy value and communications to Interpreter users.

## Scope

- **Users:** people who turn on Interpreter's simultaneous mode, which needs a Microsoft Copilot licence (Teams Rooms Pro on Rooms devices).
- **Where:** simultaneous interpretation is supported in Teams calls (VoIP only), Teams meetings and Teams Rooms. Microsoft lists Teams events, 1:1 PSTN calls, Teams Rooms on Android and Microsoft Teams free as not supported.
- **Languages:** Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish.
- **Platforms in the record:** Android, Desktop, iOS and Mac. The Learn page also lists Teams web, Teams Rooms on Windows and VDI for Interpreter generally.
- **Cloud in the record:** Worldwide (Standard Multi-Tenant).
- **Organisers:** the Plan for Teams meetings page lists no control for organisers; users choose the language they hear and how their voice is represented.

## Governance guidance

### Before rollout
- Decide whether your organisation allows voice simulation, involving privacy and works council leads where voice likeness is treated as personal data.
- Check the current `-VoiceSimulationInInterpreter` value on each Teams meeting policy, because Microsoft's Interpreter page and cmdlet reference give different defaults.
- Decide whether Interpreter should be available at all in meetings (`-AIInterpreter` on the meeting policy) and in 1:1 VoIP calls (`-AIInterpreter` on the calling policy).

### At rollout
- Run `Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter VoiceSimulationDisabled` on the policies where voice simulation should be hidden, or `Disabled` to make an automated voice the default while letting users opt in.
- Tell Interpreter users that each speaker may now get a distinct automated voice, that an audio notification confirms activation, and where **Choose your voice when interpreted** sits in **Interpreter settings**.

### After rollout
- Join a test meeting with a Copilot-licensed account under each policy and confirm that **Simulate my voice** is shown or hidden as intended.
- Track helpdesk questions about the new voices and activation sounds, and share the in-product feedback route with pilot users.
- Watch the Interpreter admin page for a calling policy equivalent of **VoiceSimulationDisabled** and for a description of the feedback data.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can select voice simulation in Interpreter in meetings, and the default voice</strong><br><small>Tenant</small><br><small class="controls__note">VoiceSimulationDisabled hides Simulate my voice; Disabled makes Automated voice the default; Enabled makes Simulate my voice the default. Simultaneous mode only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -VoiceSimulationInInterpreter VoiceSimulationDisabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use Interpreter in Teams meetings (both modes)</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default per the Interpreter page. Not documented for Teams events, where Interpreter is not supported.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use Interpreter in 1:1 Teams VoIP calls</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default per the Interpreter page. Calls support simultaneous interpretation only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's Interpreter page states that PowerShell must be used to manage Interpreter for the whole organisation, so every row here is a Teams PowerShell setting with no Teams admin center equivalent documented. The meeting policy `-AIInterpreter` switch applies to both simultaneous and consecutive modes; the voice simulation setting applies to simultaneous interpretation only. Setting `-AIInterpreter` to Disabled stops users using Interpreter in meetings altogether; **VoiceSimulationDisabled** is the narrower control. The page shows the three voice simulation values for the meeting policy only; it lists the parameter for the calling policy as well but gives no example there. Interpreter is not supported in Teams events.

## Open questions

- Does `Set-CsTeamsCallingPolicy -VoiceSimulationInInterpreter VoiceSimulationDisabled` hide voice simulation in 1:1 VoIP calls, as the meeting policy value does in meetings? Watch the Interpreter admin page.
- Which default applies to `-VoiceSimulationInInterpreter` on a new meeting policy: Enabled, as the Interpreter page says, or Disabled, as the cmdlet reference lists?
- What does the new in-product Interpreter feedback send to Microsoft, and does the tenant's Teams feedback policy govern it? Watch the Interpreter admin page and Message center.
- Can admins turn off the automatic per-speaker voice assignment or the activation sounds, or are they fixed behaviour? Watch the Interpreter admin page.

<!-- rationale
risk: Medium. Voice simulation stays available and, per the Interpreter page, is the default voice choice until an admin sets the meeting policy; the new VoiceSimulationDisabled value is the control that removes it.
cost: Low. Interpreter comes with the Microsoft Copilot licence and Microsoft says the simultaneous licensing model is unchanged; the cost is admin time to choose a policy value and tell users.
impact: Medium. Users who turn on Interpreter in multilingual meetings and calls notice the new voices, cues and feedback prompts; other users see no change.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph / absence: In-product Interpreter feedback is described only in the roadmap item and release notes. | Found: To provide feedback, select the Interpreter indicator in your meeting window. Select either the thumbs up or down button. ... Add your feedback and select **Submit** to send your comments directly to Microsoft. | Fix: Replace the sentence beginning 'The speaker-voice assignment' with 'The Interpreter admin page does not cover the speaker-voice assignment, shimmer effects, audio notifications or feedback at the time of writing (November 2026).' This removes the false claim that no other Microsoft page describes feedback. | Source: https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d
- [unsupported, major] Risk assessment: Change & support; Governance guidance: At rollout / behaviour: The new distinct-speaker voice assignments give different speakers different automated voices. | Found: Searched: Teams Interpreter simultaneous automatically assigned distinct automated preset voices shimmer audio notifications in-product feedback. Read interpreter-agent-teams, July 29 teams-admin and Support Interpreter; none identifies distinct assignments as automated presets. | Fix: Replace 'different automated voices for different speakers' with 'distinct voices for different speakers' in Risk assessment, and replace 'a distinct automated voice' with 'a distinct voice' in Governance guidance.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; Scope; rationale: cost / licensing: Interpreter is included as part of the Microsoft Copilot licence. | Found: Interpreter agent is available as part of the Microsoft Copilot license. | Fix: Keep the admin page's licensing statement and add: 'Microsoft Support specifies Microsoft Copilot (Premium) for simultaneous interpretation in scheduled meetings, or Teams Rooms Pro for instant meetings in Rooms.' Cite https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d, whose comparison table states 'Requires Microsoft Copilot (Premium) for scheduled meetings or Teams Rooms Pro for instant meetings in Rooms.' | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] Scope: Languages / availability: The admin page lists Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish. | Found: Interpreter supports the following languages for speaking and listening: Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese, Spanish. | Fix: Replace the Languages bullet with 'Languages: the Interpreter admin page lists Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish; Microsoft Support also lists Taiwanese.' Cite https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d, whose Supported languages section includes Taiwanese. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] controls[2].api; Governance controls; Risk assessment; Governance guidance / command: Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled turns off Interpreter in 1:1 Teams VoIP calls. | Found: To turn off Interpreter for your entire organization, use the following script: Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled | Fix: Keep the call and add to its note: 'The Interpreter admin page documents this calling control, but the Set-CsTeamsCallingPolicy reference says AIInterpreter has not been released and enabling or disabling it has no effect.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy#-aiinterpreter, which states 'This feature has not been released yet and will have no changes if it is enabled or disabled.' | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
-->
