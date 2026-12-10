---
title: "Microsoft Teams: Interpreter real-time speech translation in 1:1 Teams calls"
slug: "microsoft-teams-interpreter-in-microsoft-teams-calls"
roadmapId: 526777
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Interpreter speech translation, with optional voice simulation, now works in 1:1 Teams VoIP calls for Microsoft Copilot licence holders. It is on by default; the documented switch is a PowerShell calling-policy setting."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "none"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Included with the Microsoft Copilot licence, alongside an eligible Microsoft 365 base licence and Teams licence, with 20 hours of interpretation per user per month; Microsoft Learn says access beyond those hours is subject to available capacity."
audiences: ["m365-admin","service-owner","security","end-user"]
tags: ["teams","interpreter-agent","calling-policy","translation","powershell","licensing","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 526777"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526777"
    kind: "roadmap"
  - title: "Manage Interpreter agent for your organization"
    url: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy (MicrosoftTeams)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that Interpreter in calls requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["interpreter-agent","calling-policy","microsoft-teams-interpreter-simultaneous-mode-enhancements","microsoft-teams-consecutive-interpretation-in-interpreter","licensing"]
controls:
  - governs: "Whether users can use Interpreter in 1:1 Teams VoIP calls"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled by default. Applies to users assigned the policy. The cmdlet reference notes the feature has not been released yet and the setting has no effect."
  - governs: "Whether users can use voice simulation when interpreted in calls"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -VoiceSimulationInInterpreter Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Reference lists Disabled and Enabled, default Disabled, and notes the feature has not been released yet and the setting has no effect."
  - governs: "Which users hold the Microsoft Copilot licence that Interpreter in calls requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Requires at least the License or User Administrator role."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-07"
    note: "New briefing: Interpreter in 1:1 Teams VoIP calls, its calling-policy PowerShell switches and the Microsoft Copilot licence it needs."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected the open question on where call audio is processed: it now says only that the Interpreter admin page names no processing region, and no longer says Learn is silent on the EU Data Boundary."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-10"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 66
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "ef071bfe4a99cf795a3474f86e323f22"
---

## What's changing

Interpreter, the Teams agent that translates speech in real time, now works in Teams calls as well as meetings. The roadmap item states that users can speak and listen in up to nine supported languages, and can opt to have Interpreter simulate their personal voice. Microsoft Learn lists the languages as Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish.

In calls, Learn documents simultaneous interpretation for 1:1 Teams-to-Teams VoIP calls; 1:1 PSTN (telephone network) calls are listed as not supported. Consecutive interpretation, the mode billed in Copilot Credits, is supported in meetings only, not calls. The calling-policy setting `-AIInterpreter` controls whether users with a Microsoft Copilot licence can use Interpreter in 1:1 VoIP calls, and Learn says it is enabled by default. Learn describes each participant choosing whether Interpreter represents their voice with a simulation or a preset automated voice (Ava, Andrew or Fable Turbo).

The roadmap item is **Launched**, with a target of January CY2026, for General Availability and Targeted Release, Worldwide (Standard Multi-Tenant) cloud, Desktop platform. Microsoft's Teams admin release notes list "Interpreter in Microsoft Teams calls" under January 28, 2026. The Learn page's general list of supported clients for simultaneous interpretation also names Teams mobile, Teams web and VDI, which is wider than the roadmap's Desktop platform.

The sources disagree on one point: the `Set-CsTeamsCallingPolicy` reference (updated October 2026) carries a note on `-AIInterpreter` and `-VoiceSimulationInInterpreter` that "This feature has not been released yet and will have no changes if it is enabled or disabled", while the roadmap says Launched and the Interpreter admin page documents the calling-policy switch as the way to turn Interpreter off in calls.

## Why it matters

Interpreter in calls reaches every Copilot-licensed user in 1:1 VoIP calls without an administrator doing anything, because the calling-policy switch is enabled by default. Learn documents a separate parameter in the calling policy for 1:1 VoIP calls, so a meeting-policy setting that switched Interpreter off for meetings should not be assumed to cover calls.

The exposure is in the audio and the voice. Interpreter translates speech through cloud processing and can produce speech in a simulation of the user's own voice. Microsoft states that voice samples are not stored, but organisations with rules on synthetic voice, or on translated speech being attributed to a person, need to decide whether voice simulation fits. There is no Teams admin center switch for any of this: Learn says PowerShell is required.

## Risk assessment

**Data exposure**
- Learn says Interpreter uses Azure Cognitive Services for speech recognition, machine translation and text-to-speech, and that a bot transmits meeting audio for cloud-based processing. It does not describe the call case separately, and does not say where that processing takes place.
- Microsoft states that when users allow voice simulation, their voice sample is not stored, and that voice samples or biometric data are never stored.

**Security & identity**
- Voice simulation produces translated speech in a speaker's own voice. The other party hears something that sounds like the speaker but is machine translation, so a mistranslation can be attributed to the speaker. For meetings, `-VoiceSimulationInInterpreter VoiceSimulationDisabled` hides the option; for calls, the reference lists only Disabled and Enabled for this parameter and marks it as not yet released.

**Autonomy & actions**
- No change: Learn describes Interpreter as producing translated speech and documents no other actions.

**Change & support**
- Expect support questions from users whose calls do not offer Interpreter: it needs a Microsoft Copilot licence and is not supported in 1:1 PSTN calls. Learn also lists Teams events and Microsoft Teams free as not supported.
- Because the cmdlet reference says the calling-policy parameters have no effect yet, test that `-AIInterpreter Disabled` actually removes Interpreter from calls before relying on it.

## Cost and licensing

**Licence.** The Interpreter admin page says Interpreter is available as part of the Microsoft Copilot licence. For calls (VoIP only) and meetings, users need an eligible Microsoft 365 base licence, an eligible Microsoft Teams licence and a Microsoft Copilot licence. It says the existing licensing and billing model for simultaneous interpretation remains unchanged for both calls and meetings.

**Allowance.** 20 hours of interpretation is included per user per month with a Microsoft Copilot licence, and access beyond the hours included is subject to available capacity. Learn does not describe this allowance as a hard stop, and does not describe what users experience when capacity is unavailable.

**Meters.** The page documents Copilot Credits billing only for consecutive interpretation, which it supports in Teams meetings only, not calls.

**Indirect costs.** Admin time to set calling policies in PowerShell, and user communication about voice simulation.

## Scope

- **Users:** users with an eligible Microsoft 365 base licence, an eligible Teams licence and a Microsoft Copilot licence (Interpreter admin page).
- **Calls:** 1:1 Teams-to-Teams VoIP calls. 1:1 PSTN calls are not supported.
- **Languages:** Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese, Spanish.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Platforms:** the roadmap lists Desktop. Learn's list of supported clients for simultaneous interpretation names Teams desktop (Windows and Mac), Teams mobile (iOS and Android), Teams web and VDI, without separating calls from meetings.
- **Configuration:** through `Set-CsTeamsCallingPolicy` in the Teams PowerShell module; calling policies apply through the Global (Org-wide default) policy or custom policies assigned to users or, where supported, groups.

## Governance guidance

### Before rollout
- Decide whether Interpreter in 1:1 calls is acceptable for your organisation, and whether that decision matches the one taken for meetings through `Set-CsTeamsMeetingPolicy -AIInterpreter`.
- Check the current calling policies with PowerShell and note which users hold a Microsoft Copilot licence, since those are the users who get Interpreter in calls.
- Agree a position on voice simulation with privacy and legal colleagues, given that translated speech can sound like the speaker.

### At rollout
- Set `-AIInterpreter Disabled` in the Global calling policy, or in a custom calling policy assigned to the users concerned, if Interpreter is not wanted in calls.
- Test the setting in a 1:1 VoIP call with a Copilot-licensed test user, since the cmdlet reference says the parameter has no effect yet.
- Tell Copilot-licensed users that Interpreter works in 1:1 Teams VoIP calls, not PSTN calls, and how voice simulation represents them.

### After rollout
- Recheck the `Set-CsTeamsCallingPolicy` reference for removal of the "not been released yet" note on `-AIInterpreter` and `-VoiceSimulationInInterpreter`.
- Review Microsoft Copilot licence assignments when people change roles, since the licence decides who can use Interpreter in calls.
- Track support tickets about Interpreter being unavailable in calls, to separate licence, call-type and policy causes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Interpreter in 1:1 Teams VoIP calls</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Applies to users assigned the policy. The cmdlet reference notes the feature has not been released yet and the setting has no effect.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use voice simulation when interpreted in calls</strong><br><small>User</small><br><small class="controls__note">Reference lists Disabled and Enabled, default Disabled, and notes the feature has not been released yet and the setting has no effect.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -VoiceSimulationInInterpreter Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that Interpreter in calls requires</strong><br><small>User</small><br><small class="controls__note">Requires at least the License or User Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Learn says PowerShell must be used to manage Interpreter for the whole organisation; it documents no Teams admin center setting for Interpreter in calls or meetings at the time of writing (December 2026). The calling-policy parameters govern 1:1 VoIP calls only; Interpreter in meetings is governed separately by `Set-CsTeamsMeetingPolicy -AIInterpreter`, so set both where Interpreter is unwanted. Both calling-policy parameters carry a note in the cmdlet reference that the feature has not been released yet and changes have no effect. The reference gives `-VoiceSimulationInInterpreter` in the calling policy a default of Disabled and the values Disabled and Enabled, while in the meeting policy Learn gives Enabled as the default and adds VoiceSimulationDisabled. Licence assignment needs at least the License or User Administrator role.

## Open questions

- Does `Set-CsTeamsCallingPolicy -AIInterpreter Disabled` take effect now, given the cmdlet reference's note that the feature has not been released yet? Watch the cmdlet reference and Message center.
- In a 1:1 call, does the other party need a Microsoft Copilot licence to hear the interpretation, or only the user who turns it on? Watch the Interpreter admin page.
- Does Interpreter in calls cover 1:1 calls with external (federated) or guest users, and group calls? Learn lists only 1:1 Teams-to-Teams VoIP calls.
- What can an administrator do about voice simulation in calls, given the calling-policy reference lists only Disabled and Enabled and no option to hide it?
- Where is call audio processed for interpretation? The Interpreter admin page does not specify a processing region.

<!-- rationale
risk: Medium. Interpreter processes speech in the cloud and users can have Interpreter simulate their voice; the documented controls are calling-policy parameters set in PowerShell, one of which the cmdlet reference marks as not yet released.
cost: None. Microsoft Learn says Interpreter is available as part of the Microsoft Copilot licence, with 20 hours of interpretation included per user per month; the billing model for simultaneous interpretation is unchanged for calls.
impact: Medium. Users with a Microsoft Copilot licence notice it in 1:1 Teams VoIP calls; 1:1 PSTN calls are not supported.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: source disagreement paragraph / date: The current Set-CsTeamsCallingPolicy reference was updated in October 2026. | Found: updated_at: 2026-12-09T22:39:00.0000000Z | Fix: Remove '(updated October 2026)' from the source-disagreement paragraph. The reference's current update metadata is December 9, 2026; its unreleased-feature notes remain present. | Source: https://learn.microsoft.com/en-us/powershell/module/microsoftteams/set-csteamscallingpolicy?view=teams-ps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Languages / availability: Learn lists Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish. | Found: Interpreter supports the following languages for speaking and listening: Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese, Spanish. | Fix: After the language list in What's changing, add: 'The Teams admin release notes for May 20, 2026 also say Traditional Chinese is officially supported, which the Interpreter admin page does not separately list.' Cite https://learn.microsoft.com/officeupdates/teams-admin#may-20-2026. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] Risk assessment: Security & identity; Governance controls / command: In meetings, VoiceSimulationInInterpreter VoiceSimulationDisabled hides the voice simulation option. | Found: **VoiceSimulationDisabled**: Hides the **Simulate my voice** option in **Interpreter settings** so users can't select voice simulation. | Fix: After the meeting-policy comparison, add: 'The Set-CsTeamsMeetingPolicy reference lists only Disabled and Enabled as possible values, whereas the Interpreter admin page also documents VoiceSimulationDisabled.' Cite and add https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy to sources. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] summary; Cost and licensing: Licence; Scope: Users; controls[2].governs / licensing: The Interpreter admin page requires a Microsoft Copilot licence for ordinary users in calls and meetings. | Found: A *Microsoft Copilot*license. | Fix: After the Licence paragraph add: 'Microsoft's meetings-and-events comparison table instead lists Interpreter agent in meetings as "Premium or Microsoft Copilot"; that table does not address calls.' Cite and add https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison to sources. Keep the call-specific Copilot requirement. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [supported, minor] Governance controls / default: The Interpreter admin page gives the meeting-policy VoiceSimulationInInterpreter parameter a default of Enabled. | Found: The org-wide **`-VoiceSimulationInInterpreter`** parameter controls whether users can select voice simulation and the default value for **Choose your voice when interpreted** in **Interpreter settings**. **By default, this parameter is set to enabled.** | Fix: After the meeting-policy default comparison, add: 'The Set-CsTeamsMeetingPolicy reference instead lists Disabled as the default for VoiceSimulationInInterpreter.' Cite and add https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy to sources. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks readers to review and set the meeting Interpreter policy without a corresponding controls-table row. | Found: 'whether that decision matches the one taken for meetings through Set-CsTeamsMeetingPolicy -AIInterpreter'; 'so set both where Interpreter is unwanted.' The controls table has only call Interpreter, call voice simulation and licence assignment. | Fix: Replace the first Before rollout bullet with 'Decide whether Interpreter in 1:1 calls is acceptable for your organisation.' In Governance controls remove ', so set both where Interpreter is unwanted'. Keep the factual explanation of separate meeting and calling policies; do not add a row.
-->
