---
title: "Microsoft Teams Rooms on Windows: Interpreter agent for real-time meeting translation"
slug: "microsoft-teams-interpreter-agent-support-in-teams-rooms-on-windows"
roadmapId: 516571
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Interpreter, Teams' real-time speech translation agent, is available in Teams Rooms on Windows with a Teams Rooms Pro licence. It is controlled by the Teams meeting policy, through PowerShell only, and is enabled by default."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Learn says a Teams Rooms Pro licence is required for Teams Rooms devices in place of the Microsoft Copilot licence, and includes 20 hours of interpretation a month; access beyond the included hours is subject to available capacity."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["teams","teams-rooms","interpreter-agent","meeting-policy","ai"]
sources:
  - title: "Microsoft 365 Roadmap 516571"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516571"
    kind: "roadmap"
  - title: "Manage Interpreter agent for your organization"
    url: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
videos: []
related: ["interpreter-agent","microsoft-teams-interpreter-agent-support-in-teams-rooms-on-android","meeting-policy","microsoft-teams-consecutive-interpretation-in-interpreter","microsoft-teams-interpreter-simultaneous-mode-enhancements"]
controls:
  - governs: "Whether users can use Interpreter (simultaneous and consecutive) in meetings"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled by default; Enabled turns it back on. The release notes say Interpreter in Teams Rooms on Windows is controlled with the Teams meeting policy."
  - governs: "Whether users can choose voice simulation, and the default voice option"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceSimulationInInterpreter VoiceSimulationDisabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "VoiceSimulationDisabled hides Simulate my voice; Enabled (default) and Disabled set the default voice choice. Simultaneous interpretation only."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-02"
    note: "New briefing: Interpreter agent in Teams Rooms on Windows with Teams Rooms Pro, including the differing wording of the 20-hour allowance on two Microsoft pages."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 54
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "d2117e2731731c128f11e41f6ddcd58c"
---

## What's changing

Interpreter, the agent that translates speech in Teams meetings in real time, now works on Teams Rooms on Windows devices that hold a Teams Rooms Pro licence. Participants listen to the meeting in their chosen language, and Interpreter speaks their words to others in the listener's language.

The Teams Rooms release notes list it in version 5.5.129.0 (1/28/2026): Interpreter offers real-time interpretation "in up to nine languages", meeting participants can opt in to have it simulate their personal voice, and it "is controlled using the Teams Meeting Policy". The Interpreter admin page lists the languages as Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish, and lists Teams Rooms on Windows among supported clients for simultaneous interpretation. It lists "Using personal peripherals with Microsoft Teams Rooms" and Teams events as not supported.

The meeting policy setting that governs Interpreter, `-AIInterpreter`, is enabled by default, so a Pro-licensed room on that app version can use Interpreter unless an administrator has turned it off. The roadmap item is Launched, General Availability, with a January CY2026 target, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

A room device is a shared account, so Interpreter in a room is a new route for meeting speech to be sent for AI processing from spaces where nobody signed in individually. Microsoft describes the processing: a bot transmits meeting audio for cloud-based processing, and voice samples are not stored. Tenants that left every meeting policy at the default have Interpreter available in Pro-licensed rooms today; tenants that turned it off for some policies should confirm which policy reaches their rooms.

Voice simulation is the part most likely to draw questions. The default value of `-VoiceSimulationInInterpreter` sets "Simulate my voice" as the starting choice, so expect works councils, privacy teams and room users to ask how a shared room microphone handles several speakers' voices. Microsoft has not described that case for rooms.

## Risk assessment

**Data exposure**
- Interpreter uses Azure Cognitive Services for speech-to-speech translation, and a bot transmits meeting audio for cloud-based processing. The `-AIInterpreter` meeting policy setting is the documented switch.
- Learn says voice samples or biometric data are never stored when voice simulation is used.

**Security & identity**
- The room's Teams Rooms Pro licence stands in for the Microsoft Copilot licence that users need elsewhere. Microsoft does not state which meeting policy (the room resource account's or the organiser's) decides whether Interpreter is available in a room; see Open questions.

**Autonomy & actions**
- Interpreter translates and speaks; Learn describes no other actions. No change beyond producing translated audio.

**Change & support**
- Room users may meet translated or simulated voices without briefing. `-VoiceSimulationInInterpreter VoiceSimulationDisabled` hides the Simulate my voice option.
- Rooms using personal peripherals are listed as not supported, which can produce help-desk calls from rooms that work that way.

## Cost and licensing

**Licence.** The Interpreter admin page says that for Teams Rooms devices a Teams Rooms Pro licence is required in place of the Microsoft Copilot licence. The Teams Rooms licences page says a feature that is not available for a licence can't be used on devices assigned that licence, so rooms on Teams Rooms Basic do not get Interpreter.

**Included hours.** The two Microsoft pages word the allowance differently. The Interpreter admin page says 20 hours of interpretation is included "per user per month" with a Teams Rooms Pro licence; the Teams Rooms release notes say "per room account per month". Both say access beyond the included hours is subject to available capacity.

**Meter.** Consecutive interpretation, a separate Interpreter mode, consumes Copilot Credits and is charged to the meeting organiser's billing policy (see [/features/microsoft-teams-consecutive-interpretation-in-interpreter/](/features/microsoft-teams-consecutive-interpretation-in-interpreter/)). Its documented listening clients are Teams desktop and mobile; Teams Rooms is not named.

**Indirect costs.** Admin time to set meeting policy in PowerShell and to brief room users.

## Scope

- **Devices:** Teams Rooms on Windows with a Teams Rooms Pro licence, from app version 5.5.129.0 (release notes dated 1/28/2026). Teams Rooms on Android is covered by a separate roadmap item: [/features/microsoft-teams-interpreter-agent-support-in-teams-rooms-on-android/](/features/microsoft-teams-interpreter-agent-support-in-teams-rooms-on-android/).
- **Meetings:** Teams meetings; Teams events are listed as not supported.
- **Not supported:** using personal peripherals with Microsoft Teams Rooms.
- **Languages:** nine, as listed on the Interpreter admin page.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Configuration:** Teams meeting policy through Teams PowerShell; Learn says PowerShell must be used to manage Interpreter for the organisation.

## Governance guidance

### Before rollout
- Check the `-AIInterpreter` value of each Teams meeting policy with the MicrosoftTeams PowerShell module, since the default is Enabled.
- Decide whether voice simulation suits shared rooms, and set `-VoiceSimulationInInterpreter` on the meeting policy accordingly.
- List which Teams Rooms on Windows devices hold Teams Rooms Pro rather than Basic, so you know where Interpreter can appear.

### At rollout
- Confirm rooms run Teams Rooms app version 5.5.129.0 or later.
- Brief room users that Interpreter supports nine languages and that rooms using personal peripherals are not supported.
- Test Interpreter in one Pro-licensed room under the policy you intend to use before announcing it.

### After rollout
- Watch for reports that the 20 included hours run out, given the per-user and per-room-account wording on Microsoft's two pages.
- Re-check the Interpreter admin page for changes to the room licensing wording and supported clients.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Interpreter (simultaneous and consecutive) in meetings</strong><br><small>User</small><br><small class="controls__note">Enabled by default; Enabled turns it back on. The release notes say Interpreter in Teams Rooms on Windows is controlled with the Teams meeting policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can choose voice simulation, and the default voice option</strong><br><small>User</small><br><small class="controls__note">VoiceSimulationDisabled hides Simulate my voice; Enabled (default) and Disabled set the default voice choice. Simultaneous interpretation only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -VoiceSimulationInInterpreter VoiceSimulationDisabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Learn says Interpreter is managed for the organisation through PowerShell, and documents no Teams admin center setting for it at the time of writing (December 2026). The `-AIInterpreter` setting covers both simultaneous and consecutive interpretation; `-VoiceSimulationInInterpreter` applies to simultaneous interpretation only. Turning Interpreter on in policy does not replace the licensing prerequisites. For how meeting policies are assigned, see [/concepts/meeting-policy/](/concepts/meeting-policy/); for Interpreter across Teams, see [/concepts/interpreter-agent/](/concepts/interpreter-agent/).

## Open questions

- Which meeting policy governs Interpreter in a room: the one assigned to the room resource account, or the meeting organiser's? Watch the Interpreter admin page.
- Is the 20-hour allowance counted per room account or per user in the room, given the two pages' different wording?
- How does voice simulation behave when several people speak through one room microphone?
- Can participants in a Teams Room listen to consecutive interpretation, whose documented listening clients are Teams desktop and mobile?
- Where can administrators see how many interpretation hours a room has used?

<!-- rationale
risk: Medium. Learn says a bot sends meeting audio for cloud processing and the meeting policy setting is enabled by default, so Pro-licensed rooms can use Interpreter without an admin deciding; existing meeting policy covers it.
cost: Low. Learn says Teams Rooms Pro includes 20 hours of interpretation a month; the cost is admin time and, for rooms on Teams Rooms Basic, a Pro licence if those rooms need it.
impact: Medium. People in meeting rooms with Pro-licensed Teams Rooms on Windows devices notice it; other users and clients are unaffected by this change.
-->

<!-- verifier-findings (2027-01-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Autonomy & actions / behaviour: Interpreter makes no change beyond producing translated audio. | Found: When you turn on Interpreter, multilingual speech recognition will also be turned on automatically, allowing participants to set their spoken and translated languages. | Fix: In Autonomy & actions, retain 'Interpreter translates and speaks' and remove 'Learn describes no other actions. No change beyond producing translated audio.' The absolute no-other-change statement is contradicted by Microsoft's documented automatic enabling of multilingual speech recognition. | Source: https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Languages; Governance guidance: At rollout / behaviour: The Interpreter admin page lists nine languages: Mandarin Chinese, English, French, German, Italian, Japanese, Korean, Portuguese and Spanish. | Found: Interpreter supports the following languages for speaking and listening: Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese, Spanish. | Fix: Qualify the language statements with: 'The Interpreter admin page lists nine languages; the May 20, 2026 Teams admin release notes also say Traditional Chinese is now officially supported.' Add https://learn.microsoft.com/officeupdates/teams-admin#may-20,-2026 to sources. Do not infer a revised count. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] front matter: licensing.notes; Risk assessment: Security & identity; Cost and licensing: Licence / licensing: The Interpreter admin page requires Teams Rooms Pro in place of the Microsoft Copilot license for Teams Rooms devices. | Found: For Teams Rooms devices, a Teams Rooms Pro license is required in place of the Microsoft Copilot license. | Fix: Keep the attribution to the Interpreter admin page and add to the Licence paragraph: 'The Microsoft Support comparison table instead says simultaneous interpretation requires Microsoft Copilot (Premium) for scheduled meetings or Teams Rooms Pro for instant meetings in Rooms.' Add https://support.microsoft.com/office/interpreter-in-microsoft-teams-meetings-c7efe2bb-535d-42ab-a5c4-d2d91619b46d to sources; do not silently choose between the pages. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] Why it matters: shared-account premise / behaviour: A Teams Room uses a shared room resource account rather than requiring every participant to sign in individually. | Found: Each physical meeting room needs its own Teams Rooms resource account. Teams devices dedicated for that space can share the same resource account | Fix: Add https://learn.microsoft.com/microsoftteams/rooms/rooms-deploy#creating-resource-accounts-for-your-microsoft-teams-rooms to sources for the room resource-account premise. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-deploy
- [supported, minor] controls[1].note; Why it matters: voice simulation; Governance controls / default: VoiceSimulationInInterpreter defaults to Enabled, making Simulate my voice the starting choice. | Found: By default, this parameter is set to enabled. Enabled: Sets the default value for Choose your voice when interpreted to Simulate my voice. | Fix: Retain attribution to the Interpreter admin page and add: 'The Set-CsTeamsMeetingPolicy reference lists Enabled as the default in its possible-values list but Disabled in its parameter-properties table. Verify the effective policy value rather than assuming either default.' Cite https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [contradicted, minor] Governance guidance: Before rollout; controls / consistency: The checklist asks administrators to take stock of room licensing without a corresponding controls-table row. | Found: List which Teams Rooms on Windows devices hold Teams Rooms Pro rather than Basic, so you know where Interpreter can appear. The controls table contains only Interpreter availability and voice simulation. | Fix: Remove the Before rollout bullet beginning 'List which Teams Rooms on Windows devices hold Teams Rooms Pro rather than Basic' to align the checklist with the existing controls table. Do not add a new control row.
-->
