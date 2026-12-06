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
updated: "2026-12-06"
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
version: 2
verification:
  status: "held"
  date: "2026-12-06"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "708e5ebcf662cc6740f8a1316984a34b"
---

## What's changing

Copilot can write a short briefing on a Teams call for the colleague the call is being transferred to. The roadmap item states that when a call is forwarded or transferred, users can prompt Copilot to summarise the context and open questions of the call for the receiving colleague. The roadmap lists Teams on Desktop and Mac.

Microsoft Learn documents the same capability on Teams phone devices ([Manage Microsoft Copilot for Teams phones](https://learn.microsoft.com/microsoftteams/phones/copilot-teams-phones)). There, the user turns on the **Generate call summary** option before completing the transfer (on the phone: **Transfer**, then **Generate and send call summary with transfer**, then **Transfer now**). The summary includes the caller's name, the reason for the call, actions already taken and suggested next steps. The recipient sees the call topic on the incoming call screen and the summary in the call window after answering. Microsoft states that Copilot doesn't generate a summary if transcription or recording isn't turned on. Microsoft Learn does not describe the desktop and Mac version at the time of writing (December 2026), so what this page says about desktop rests on the roadmap description and the phone documentation, and the two may differ.

The roadmap record shows the item as Rolling out, with a target of June CY2025, for General Availability and Targeted Release, in Worldwide (Standard Multi-Tenant) and GCC. Microsoft's Teams admin release notes for June 13, 2025 list Copilot generated summaries for call transfers on Teams Phone devices.

## Why it matters

This is a new route for call content: a summary of what a caller said, including an external caller on a phone line, goes to a colleague who was not on the call. For reception, service desk and HR lines that is the point of the feature, and also the thing to decide on. Expect the summary to be only as complete as the transcript behind it: Microsoft warns that starting transcription late in a call might lose early details.

If nobody acts, each licensed user decides at each transfer whether to send a summary, within whatever the Copilot, transcription and recording settings in their calling policy allow. On Teams phones, transcription and cloud recording for calls are off by default in calling policies, so a phone summary needs an admin to turn one of them on. Whether the desktop version has the same dependency is not documented.

## Risk assessment

**Data exposure**
- The summary carries call content (caller's name, reason for the call, actions taken) to the transferee. The user chooses whether to send it; the Copilot setting in the calling policy decides whether Copilot is available in that user's calls at all.
- Transfer summaries on Teams phones depend on transcription or recording, and turning those on keeps a transcript or recording after the call, available "depending on your organization's retention settings". Where the summary itself is kept is not documented.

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

- Does the desktop and Mac transfer summary need transcription or recording, as on Teams phones, or does it work with the **Copilot** setting at **On** and no saved transcript? Watch the Manage Microsoft Copilot in Teams calls page.
- Where is the transfer summary stored after the call, and is it covered by retention and eDiscovery? Watch the Teams phones Copilot page and Message center.
- Does the receiving colleague need a Microsoft Copilot licence to see the summary, and what happens when the call goes to an external number?
- Will Microsoft add a calling policy setting for transfer summaries separate from the **Copilot** setting?

<!-- rationale
risk: Medium. The summary passes what was said on a call to a colleague who was not on it; the Copilot setting in Teams calling policies governs it, but Microsoft documents no setting for transfer summaries alone.
cost: Low. It uses the add-on Microsoft Copilot licence that Copilot in Teams calls already needs; no separate charge for transfer summaries is published. The cost is admin time on calling policies and user guidance.
impact: Medium. Noticed by licensed users who transfer calls, such as receptionists and service desk staff, and by the colleagues who receive those calls.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: desktop dependency; Open questions: first question / absence: Whether the desktop transfer summary requires transcription or recording is not documented. | Found: When a transcribed or recorded call is forwarded/transferred to another colleague, you can prompt Copilot to automatically create AI notes for the call as a briefing for the receiving colleague. | Fix: Replace 'Whether the desktop version has the same dependency is not documented' with 'Microsoft Support documents transfer summaries for transcribed or recorded calls.' Cite https://support.microsoft.com/office/97c55ffb-1499-4b0a-8caa-980ebb4b697b. Remove the first Open questions bullet, which asks whether that documented experience works without either. Keep any platform-specific uncertainty narrowly about explicit Mac coverage, not the documented call prerequisite. | Source: https://support.microsoft.com/office/97c55ffb-1499-4b0a-8caa-980ebb4b697b
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; controls[1].governs; controls[2].governs; Risk assessment; Governance guidance / behaviour: Phone transfer summaries require transcription or recording to be turned on. | Found: Copilot doesn't generate a summary if transcription or recording isn't turned on. | Fix: Add this qualification to the phone prerequisite paragraph and cite https://learn.microsoft.com/microsoftteams/devices/devices-release-notes#may-26,-2025: 'The Teams device release notes additionally say that transcription must be enabled in calling policies for both the transferor and transferee.' This preserves the cited phone page's transcription-or-recording wording while reporting the other Microsoft page's stricter prerequisite. | Source: https://learn.microsoft.com/microsoftteams/phones/copilot-teams-phones
- [supported, minor] What's changing: desktop documentation caveat / absence: Microsoft Learn does not describe the desktop and Mac transfer-summary experience at the time of writing. | Found: Searched: Teams Copilot transfer summary desktop Mac transcription recording; Copilot transfer summary desktop. Read phones/copilot-teams-phones, copilot-teams-calling-transcription and previous-year-release-notes. Found non-device instructions on Microsoft Support, not Learn. | Fix: Replace the caveat with 'Microsoft Learn provides phone-device instructions; Microsoft Support also documents transferring a transcribed or recorded call with Copilot notes, including reviewing and modifying the draft before selecting Keep it.' Cite https://support.microsoft.com/office/97c55ffb-1499-4b0a-8caa-980ebb4b697b. Do not say desktop behaviour rests only on the roadmap and phone-device documentation.
- [supported, minor] front matter: licensing.model; licensing.notes; summary; Cost and licensing; Scope; rationale: cost / licensing: Copilot in Teams calls requires an add-on Microsoft Copilot licence, and phone transfer summaries require a Microsoft Copilot licence. | Found: For 1:1 Teams calls, assign an add-on Microsoft Copilot license for your intended users. | Fix: Keep the cited Teams calling prerequisite, but add 'The current Microsoft Copilot licensing page also lists Microsoft 365 E7 as including Microsoft Copilot, rather than requiring a separately purchased add-on.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options. This reports the broader licensing page's alternative without removing the supported Teams-specific wording. | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription
-->
