---
title: "Microsoft Teams: Copilot summary for the colleague who receives a transferred call"
slug: "microsoft-teams-copilot-summary-for-transferred-calls"
roadmapId: 484123
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Teams"]
summary: "Users with a Microsoft Copilot licence can have Copilot summarise a Teams call for the colleague they transfer it to. Admins should review Copilot calling policies; Teams phone summaries also depend on transcription or recording."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop","Mac"]
targetDate: "June CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Copilot in Teams calls needs an add-on Microsoft Copilot licence on top of a Microsoft 365 subscription that includes Teams; PSTN calls also need a Teams Phone licence and a calling plan. No separate charge for transfer summaries is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","m365-copilot","calling-policy","teams-phone","transcripts","gcc"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Copilot summary for transferred calls"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=484123"
    kind: "roadmap"
  - title: "Manage Microsoft Copilot for Teams phones"
    url: "https://learn.microsoft.com/microsoftteams/phones/copilot-teams-phones"
    kind: "learn"
  - title: "Manage Microsoft Copilot in Teams calls"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    kind: "learn"
  - title: "Configure call recording, transcription, and captions in Teams"
    url: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Get started with Microsoft Copilot in Teams Phone"
    url: "https://support.microsoft.com/office/97c55ffb-1499-4b0a-8caa-980ebb4b697b"
    kind: "docs"
  - title: "Data protection and auditing for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing"
    kind: "learn"
videos: []
related: ["microsoft-teams-copilot-chat-for-teams-chats-channels-calling-and-meetings","meeting-transcripts","intelligent-recap","microsoft-teams-intelligent-call-recaps-in-queues-app","licensing"]
controls:
  - governs: "Whether and how Copilot is available in users' Teams calls (On, On with saved transcript required, Off)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -Copilot Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    note: "Covers Copilot in one-to-one and group calls, not only transfer summaries. Valid values: Enabled, EnabledWithTranscript, Disabled."
  - governs: "Whether users can transcribe calls, which transfer summaries on Teams phones depend on"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity Global -AllowTranscriptionForCalling $true"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "Off by default. A transcript is available to users after the call ends."
  - governs: "Whether users can record calls to the cloud, the other setting phone transfer summaries can rely on"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Cloud recording for calling"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity Global -AllowCloudRecordingForCalls $true"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "Listed as Off by default in the Teams settings and policies reference."
  - governs: "A setting for Copilot call transfer summaries separate from Copilot in calls"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026); use the Copilot calling policy setting."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-26"
roadmapModified: "2025-06-05T23:00:34"
changes:
  - date: "2026-12-06"
    note: "New briefing: Copilot summaries for transferred Teams calls, with the calling policy Copilot, transcription and recording controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the summary so the transcription or recording dependency is stated for Teams phones only, and set the action to review, since sending a transfer summary is each user's choice."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the desktop caveat: Microsoft Support documents Copilot transfer notes for transcribed or recorded calls, with a draft the user reviews before selecting Keep it; removed the open question on whether desktop needs transcription."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-26"
    note: "Corrected the storage statement: Microsoft documents mailbox storage, eDiscovery and retention for Copilot prompts and responses generally, but not where the summary copy delivered to the receiving colleague is stored; narrowed the open question to match."
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 66
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "775c68a59688a9d88309963f596f13e8"
---

## What's changing

Copilot can write a short briefing on a Teams call for the colleague the call is being transferred to. The roadmap item states that when a call is forwarded or transferred, users can prompt Copilot to summarise the context and open questions of the call for the receiving colleague. The roadmap lists Teams on Desktop and Mac.

Microsoft Learn documents the same capability on Teams phone devices ([Manage Microsoft Copilot for Teams phones](https://learn.microsoft.com/microsoftteams/phones/copilot-teams-phones)). There, the user turns on the **Generate call summary** option before completing the transfer (on the phone: **Transfer**, then **Generate and send call summary with transfer**, then **Transfer now**). The summary includes the caller's name, the reason for the call, actions already taken and suggested next steps. The recipient sees the call topic on the incoming call screen and the summary in the call window after answering. Microsoft states that Copilot doesn't generate a summary if transcription or recording isn't turned on. Microsoft Learn provides phone-device instructions; Microsoft Support also documents transferring a transcribed or recorded call with Copilot notes, including reviewing and modifying the draft before selecting **Keep it** ([Get started with Microsoft Copilot in Teams Phone](https://support.microsoft.com/office/97c55ffb-1499-4b0a-8caa-980ebb4b697b)).

The roadmap record shows the item as Rolling out, with a target of June CY2025, for General Availability and Targeted Release, in Worldwide (Standard Multi-Tenant) and GCC. Microsoft's Teams admin release notes for June 13, 2025 list Copilot generated summaries for call transfers on Teams Phone devices.

## Why it matters

This is a new route for call content: a summary of what a caller said, including an external caller on a phone line, goes to a colleague who was not on the call. For reception, service desk and HR lines that is the point of the feature, and also the thing to decide on. Expect the summary to be only as complete as the transcript behind it: Microsoft warns that starting transcription late in a call might lose early details.

If nobody acts, each licensed user decides at each transfer whether to send a summary, within whatever the Copilot, transcription and recording settings in their calling policy allow. On Teams phones, transcription and cloud recording for calls are off by default in calling policies, so a phone summary needs an admin to turn one of them on. Microsoft Support documents transfer summaries for transcribed or recorded calls ([Get started with Microsoft Copilot in Teams Phone](https://support.microsoft.com/office/97c55ffb-1499-4b0a-8caa-980ebb4b697b)).

## Risk assessment

**Data exposure**
- The summary carries call content (caller's name, reason for the call, actions taken) to the transferee. The user chooses whether to send it; the Copilot setting in the calling policy decides whether Copilot is available in that user's calls at all.
- Transfer summaries on Teams phones depend on transcription or recording, and turning those on keeps a transcript or recording after the call, available "depending on your organization's retention settings". Microsoft documents Exchange Online mailbox storage, eDiscovery and retention for Copilot prompts and responses generally ([Data protection and auditing for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/architecture-data-protection-auditing)); the Teams phones documentation does not identify where the summary copy delivered to the receiving colleague is stored.

**Security & identity**
- Microsoft Copilot in Teams calls isn't available in end-to-end encrypted calls, so calls protected that way get no Copilot summary.
- Each user who uses Copilot in calls needs a Microsoft Copilot licence; calling policies can be assigned to groups or individual users to narrow who has it.

**Autonomy & actions**
- Copilot writes the summary; the user decides, transfer by transfer, whether to send it. The recipient acts on AI-generated text, so a wrong or incomplete summary can mislead the next conversation with the caller.

**Change & support**
- Expect support questions on Teams phones where transcription and recording are off: Microsoft states that no summary is generated then.
- Microsoft's pages disagree on the default value of the calling policy Copilot setting (see the notes under the controls table), so check what your policies actually hold.

## Cost and licensing

**Licence.** [Manage Microsoft Copilot in Teams calls](https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription) lists a Microsoft 365 subscription that includes Teams (or a Microsoft 365 (no Teams) subscription with a separate Teams licence), an add-on Microsoft Copilot licence for 1:1 Teams calls, and, for PSTN (public switched telephone network) calls, a Teams Phone licence and a calling plan. [Manage Microsoft Copilot for Teams phones](https://learn.microsoft.com/microsoftteams/phones/copilot-teams-phones) lists the same three for Copilot features on Teams phones, which include call transfer summaries.

**Meter.** Neither page publishes a separate charge or meter for transfer summaries at the time of writing (December 2026).

**Indirect costs.** Admin time to review calling policies, and user guidance on starting transcription or recording early in calls they may transfer.

## Scope

- **Users:** people with a Microsoft Copilot licence; PSTN calls also need Teams Phone and a calling plan. The receiving colleague's licence requirement is not stated.
- **Policy:** Teams calling policies, which Microsoft says control Copilot in one-to-one and group calls, assigned to groups or individual users in the Teams admin center.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platforms:** Desktop and Mac on the roadmap record. Microsoft Learn documents the capability on Teams phone devices, and the 2025 Microsoft 365 Copilot release notes list it for Android Teams phone devices.
- **Release phase:** General Availability and Targeted Release.
- **Out of scope:** end-to-end encrypted calls, where Copilot in Teams calls isn't available.

## Governance guidance

### Before rollout
- List the people who transfer calls (reception, service desk, assistants) and check which of them hold a Microsoft Copilot licence.
- Check the **Copilot** value in each calling policy assigned to them (Teams admin center > Voice > Calling policies), including the Global policy, because Microsoft's pages give different defaults.
- Decide whether those users may transcribe or record calls, knowing that phone summaries need one of them and that both keep content after the call.
- Assign a calling policy with **Copilot** set to **Off** to groups whose calls should not be summarised for others, such as HR or legal lines.

### At rollout
- Tell users who transfer calls to start transcription or recording at the beginning of the call, as Microsoft recommends, and to read the summary before sending it.
- Tell receiving colleagues that the summary is AI-generated and to confirm key details with the caller.

### After rollout
- Test a transfer from Teams on desktop with transcription off and on, to see whether a summary is offered in each case.
- Watch the two Learn pages linked above and Message center for desktop documentation and any setting specific to transfer summaries.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether and how Copilot is available in users' Teams calls (On, On with saved transcript required, Off)</strong><br><small>User</small><br><small class="controls__note">Covers Copilot in one-to-one and group calls, not only transfer summaries. Valid values: Enabled, EnabledWithTranscript, Disabled.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -Copilot Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe calls, which transfer summaries on Teams phones depend on</strong><br><small>User</small><br><small class="controls__note">Off by default. A transcript is available to users after the call ends.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity Global -AllowTranscriptionForCalling $true</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can record calls to the cloud, the other setting phone transfer summaries can rely on</strong><br><small>User</small><br><small class="controls__note">Listed as Off by default in the Teams settings and policies reference.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Cloud recording for calling <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity Global -AllowCloudRecordingForCalls $true</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A setting for Copilot call transfer summaries separate from Copilot in calls</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026); use the Copilot calling policy setting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The calling policy **Copilot** setting is the documented control: Microsoft says Teams calling policies control Copilot in one-to-one and group calls, while meeting policies control scheduled meetings and Meet now. Setting it to **Off** removes in-call Copilot as well as transfer summaries. The calling policy reference documents no parameter for transfer summaries alone at the time of writing (December 2026).

The default is reported two ways. [Manage Microsoft Copilot in Teams calls](https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription) and the [Set-CsTeamsCallingPolicy reference](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy?view=teams-ps) give **On** (Enabled) as the default; the [Teams settings and policies reference](https://learn.microsoft.com/microsoftteams/settings-policies-reference) gives **On with saved transcript required**. On Teams phones, users can use Copilot only when **Copilot** is set to Enabled with Transcript or **Cloud recording for calling** is on. Transcription and cloud recording for calls are listed as off by default.

## Open questions

- Where is the summary copy delivered to the receiving colleague stored after the call? Watch the Teams phones Copilot page and Message center.
- Does the receiving colleague need a Microsoft Copilot licence to see the summary, and what happens when the call goes to an external number?
- Will Microsoft add a calling policy setting for transfer summaries separate from the **Copilot** setting?

<!-- rationale
risk: Medium. The summary passes what was said on a call to a colleague who was not on it; the Copilot setting in Teams calling policies governs it, but Microsoft documents no setting for transfer summaries alone.
cost: Low. It uses the add-on Microsoft Copilot licence that Copilot in Teams calls already needs; no separate charge for transfer summaries is published. The cost is admin time on calling policies and user guidance.
impact: Medium. Noticed by licensed users who transfer calls, such as receptionists and service desk staff, and by the colleagues who receive those calls.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Risk assessment; controls[1-2].governs; Governance guidance / behaviour: Teams phone transfer summaries depend on transcription or recording being turned on. | Found: Copilot doesn't generate a summary if transcription or recording isn't turned on. | Fix: After the dependency sentence in What's changing, add: "However, the Teams device release notes for May 26, 2025 state: 'Transcription needs to be enabled in Calling policies for both transferor and transferee.'" Cite https://learn.microsoft.com/microsoftteams/devices/devices-release-notes#may-26,-2025 and add that page to sources. Preserve the cited Teams phones page's transcription-or-recording statement. | Source: https://learn.microsoft.com/microsoftteams/phones/copilot-teams-phones
- [supported, minor] Governance guidance: Before rollout, second bullet / admin-path: Teams admin center > Voice > Calling policies reaches the policies containing the Copilot value the checklist asks administrators to check. | Found: Under Voice, select Calling policies. Either select an existing policy or create a new one. From the dropdown for the Copilot setting, select On, On with saved transcript required, or Off. | Fix: In the second Before rollout bullet, replace the parenthetical path with "Teams admin center > Voice > Calling policies > policy > Copilot". | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription
-->
