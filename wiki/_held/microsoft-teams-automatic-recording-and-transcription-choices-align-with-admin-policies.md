---
title: "Microsoft Teams: automatic recording and transcription options follow meeting policies"
slug: "microsoft-teams-automatic-recording-and-transcription-choices-align-with-admin-policies"
roadmapId: 570468
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams organisers now see only the automatic recording and transcription choices their meeting policies allow, plus a new Record only choice. Microsoft says no admin action is required; tell organisers."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Teams users need a Teams license; Microsoft has not published a licence requirement specific to this menu change. Separately, Learn says Microsoft 365 Education A1 customers don't have the option to record and transcribe meetings automatically."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["teams","meeting-policy","meeting-transcripts","policy","user-experience","powershell","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap 570468"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570468"
    kind: "roadmap"
  - title: "MC1508234: (Updated) Microsoft Teams: Automatic recording and transcription options align with admin policies"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1508234"
    kind: "message-center"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin#december-16-2026"
    kind: "learn"
  - title: "Manage Teams meeting auto recording"
    url: "https://learn.microsoft.com/microsoftteams/manage-teams-auto-recording"
    kind: "learn"
  - title: "Manage Teams recording policies for meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Manage Microsoft Teams meeting recording and transcription options for sensitive meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-recording-options"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Manage participant agreement for recording and transcription"
    url: "https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription"
    kind: "learn"
videos: []
related: ["meeting-policy","meeting-transcripts","recording-consent"]
controls:
  - governs: "Whether organisers have the Record and transcribe automatically setting at all"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AutoRecording Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/manage-teams-auto-recording"
    note: "Learn says PowerShell or a meeting template (Teams Premium) is required to manage this setting. Not confirmed to interact with the new options."
  - governs: "Whether users can record meetings, which gates Record only and Record and transcribe"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting recording"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowCloudRecording $true | $false"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    note: "Existing policy. Microsoft has not named this as the recording policy the notice refers to."
  - governs: "Whether users can transcribe meetings, which gates Transcribe only and Record and transcribe"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true | $false"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "Existing policy. Microsoft has not named this as the transcription policy the notice refers to."
  - governs: "Tenant-wide switch to turn off the policy-aligned options or Record only"
    scope: "tenant"
    ui: null
    api: null
    note: "None documented at the time of writing (December 2026); Microsoft's notice says the feature is enabled automatically."
confidence: "medium"
created: "2026-11-16"
updated: "2026-12-23"
roadmapModified: "2026-12-23T00:14:11"
changes:
  - date: "2026-11-16"
    note: "First briefing for this item, using the roadmap record, MC1508234 (updated 10 November 2026) and the Teams recording, transcription and auto recording pages on Learn."
  - date: "2026-11-16"
    note: "Added the documented Microsoft 365 Education A1 exclusion and the sensitivity label and template enforcement routes for automatic recording; narrowed the licensing question to this change."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 77 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Correction: licensing now starts from the Teams licence requirement; Edu A1 auto-record limit and Teams Premium requirement for label and template enforcement stated as Learn gives them; removed the policy-assignment checklist item."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 87 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Correction: replaced the unsupported claim that Microsoft has not said how explicit recording consent interacts with auto-recording with what Learn documents; removed an unsupported Record only template statement."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 90 statements confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 91 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 101 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-20"
    note: "Correction: What's changing no longer says Learn does not describe the change; it now cites the Teams admin release notes of 16 December 2026, which describe the policy-aligned choices and Record only."
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 100 statements confirmed"
  - date: "2026-12-23"
    note: "Status moved from Rolling out to Launched; Learn pages re-checked in December 2026; the Education A1 manual-recording detail and the redundant template-licence question were dropped."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 94 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 6
verification:
  status: "held"
  date: "2027-01-01"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 94
  confirmed: 93
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "37ae429bbe4636f4d959cdc2780ff2e1"
---

## What's changing

Teams is changing the **Record and transcribe automatically** setting in Meeting options so that organisers see only the automatic choices their assigned Teams meeting policies permit. A new **Record only** choice starts recording automatically without starting transcription. Depending on the policies, the choices can be Record and transcribe, Transcribe only, Record only and Off. When both recording and transcription are disabled by policy, the automatic setting is not shown.

Microsoft's notice MC1508234 gives the combinations. Recording allowed and transcription allowed: Record and transcribe, Transcribe only, Record only, Off. Recording allowed and transcription blocked: Record only, Off. Recording blocked and transcription allowed: Transcribe only, Off. Both blocked: no automatic setting. The notice says policy evaluation respects policies assigned directly to a user, inherited through group assignment, or applied through the global policy. It says the feature is enabled automatically as part of the service update and that no admin action is required.

The roadmap item is now Launched, with a target of November CY2026, in Targeted Release and General Availability, on Android, Desktop, iOS and Mac. The notice (last updated 10 November 2026) gives the schedule Microsoft sent tenants: Targeted Release from mid-November 2026, expected to complete by end of November 2026, and General Availability (Worldwide) from early December 2026, expected to complete by mid-December 2026. It sets no act-by date; its end date is 2027-01-15. It lists Teams desktop, web and mobile clients that support Meeting options.

Microsoft Learn describes the policy-aligned choices and Record only in the [Teams admin release notes](https://learn.microsoft.com/officeupdates/teams-admin#december-16-2026) dated 16 December 2026. At the time of writing (December 2026) the auto recording page does not mention Record only or Transcribe only, and it states that its setting "doesn't apply to transcripts". What follows about the new behaviour is the roadmap's, the notice's and the release notes' description.

## Why it matters

This moves the decision about what organisers can start automatically onto the meeting policies you already manage. If you block recording or transcription for a group, its organisers should no longer be offered an automatic choice that conflicts with that policy. If nobody acts, organisers still get the new menu and Record only, and the first sign of trouble will be a support call asking why a choice has gone or why the setting is missing.

Record only is a content decision as well as a menu change. Learn says that when recording is on and transcription is off, the recording has no transcript file stored next to it, so any search or review that relies on transcripts will not see those meetings. Teams administrators and compliance owners should decide whether that suits their retention expectations.

## Risk assessment

**Data exposure**
- Record only produces a recording without a transcript. Learn says that when recording is turned on but transcription is turned off, the recording has no transcript file stored next to it, and captions can't be turned on in Stream playback.
- Recordings go to the organiser's OneDrive (private meetings) or SharePoint (channel meetings), as for any recording. The sources add no new storage location for this change.

**Security & identity**
- The effective meeting policy now decides which automatic options appear, including policies inherited through groups or the global policy. An organiser with several assignments sees the result of the effective policy, so check assignments before relying on a block.
- Explicit recording consent is a separate meeting policy setting (`-ExplicitRecordingConsent`) that Learn says requires participants to give consent to be recorded or transcribed in any meeting that organisers with the policy create. Learn documents consent behaviour for auto-recorded meetings: when the recording agreement policy is on, everyone who joins is muted with their cameras off.

**Autonomy & actions**
- Once an organiser chooses an automatic option, recording or transcription starts without anyone in the meeting pressing a button. Record only extends that to recording alone. Learn says that when the auto recording policy is on, the meeting option is Off by default and organisers must turn it on for each meeting, and that for webinars and town halls it is On by default.

**Change & support**
- Options disappear for some organisers, and the whole setting disappears when both policies block. Brief the service desk and organisers. Microsoft recommends telling organisers about Record only and that their assigned meeting policies now determine the options.

## Cost and licensing

Teams users need a Teams license; Microsoft has not published a licence requirement specific to this menu change. Microsoft has not published a price or meter for it either at the time of writing (December 2026). Neither the roadmap item nor MC1508234 names one, and the Learn pages on auto recording and recording policies name no licence for the setting. The Teams licensing statement is on [Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access).

Two documented limits sit beside it. On the auto recording page, Learn says only organisers with a Teams Premium license can use assigned meeting templates, which are one way to manage the setting. On the page about recording options for sensitive meetings, Learn says customers with a Microsoft 365 Education A1 subscription don't have the option to record and transcribe meetings automatically. Microsoft has not said how the aligned menu presents for Education A1 users.

The cost the sources show is indirect: communication to organisers and support time. Learn notes that `-AllowCloudRecording` doesn't configure or validate recording storage, so confirm OneDrive and SharePoint capacity as you would for any recording.

## Scope

Affected: Teams administrators who manage recording and transcription policies, and meeting organisers who set automatic recording or transcription in Meeting options (MC1508234). Cloud on the roadmap item: Worldwide (Standard Multi-Tenant); no other cloud is listed. Platforms on the roadmap item: Android, Desktop, iOS, Mac; the notice lists desktop, web and mobile clients that support Meeting options.

Rollout is Targeted Release then General Availability, with the dates in What's changing. Learn says organisers' access to **Record and transcribe automatically** is controlled in meeting options, webinars and town halls; whether the new alignment and Record only apply to webinars and town halls is Not yet documented. The notice names no prerequisite or role. Learn says transcription is a per-organiser and per-user setting: the organiser and the user who starts the transcript must both have it turned on.

## Governance guidance

### Before rollout
- Inventory the meeting policies in the Teams admin center (Meetings > Meeting policies) and note which have **Meeting recording** or **Transcription** switched off, because those are the existing settings most likely to decide which options organisers see.
- Check which policies set `-AutoRecording Disabled`, since Learn says organisers with that setting don't see **Record and transcribe automatically** in meeting options.
- Send organisers a short notice covering the new Record only option and the fact that the options now follow their policies.

### At rollout
- Test with one organiser in each policy combination from the notice (both allowed, recording only, transcription only, both blocked) and compare what Meeting options shows.
- Brief the service desk that a missing automatic setting normally means both recording and transcription are blocked for that organiser, or that auto recording is disabled.

### After rollout
- Re-run the policy combinations now that General Availability has rolled out and confirm no organiser group is offered an option your policy blocks.
- Decide whether Record only is acceptable for sensitive meetings, given that a recording made without transcription has no transcript file stored beside it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers have the Record and transcribe automatically setting at all</strong><br><small>User</small><br><small class="controls__note">Learn says PowerShell or a meeting template (Teams Premium) is required to manage this setting. Not confirmed to interact with the new options.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AutoRecording Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/manage-teams-auto-recording" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can record meetings, which gates Record only and Record and transcribe</strong><br><small>User</small><br><small class="controls__note">Existing policy. Microsoft has not named this as the recording policy the notice refers to.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting recording <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowCloudRecording $true | $false</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings, which gates Transcribe only and Record and transcribe</strong><br><small>User</small><br><small class="controls__note">Existing policy. Microsoft has not named this as the transcription policy the notice refers to.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true | $false</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn off the policy-aligned options or Record only</strong><br><small>Tenant</small><br><small class="controls__note">None documented at the time of writing (December 2026); Microsoft's notice says the feature is enabled automatically.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No separate switch for this change is documented: Microsoft's notice says it is enabled automatically. The recording and transcription rows are existing meeting policy settings; Microsoft's notice and release notes refer to the organiser's meeting policies without naming the policy parameters, so mapping `-AllowCloudRecording` and `-AllowTranscription` to the notice's recording and transcription policies is the wiki's reading of Learn.

Learn says there isn't an admin policy for **Record and transcribe automatically** itself; the auto recording policy in PowerShell controls whether organisers have the setting. Learn also says automatic recording can be enforced with a meeting template or a sensitivity label, and that only organisers with a Teams Premium license can use assigned meeting templates. Those enforcement routes are named here and not tabled because their paths were not part of this change, and Microsoft has not said how they interact with the new options. Meeting policies are assigned to users or groups in the Teams admin center.

## Open questions

- Does `-AutoRecording Disabled` still hide the whole automatic setting after this change, or do the recording and transcription policies alone now decide? Watch the Teams auto recording page on Microsoft Learn.
- Which exact policy settings does Microsoft mean by the notice's recording policy and transcription policy: `-AllowCloudRecording` and `-AllowTranscription`, or others?
- Do the new options, including Record only, apply to webinars and town halls as well as meetings?
- How does the aligned menu present for Microsoft 365 Education A1 users, who Learn says don't have the option to record and transcribe automatically?
- Will meeting templates or sensitivity labels that enforce automatic recording keep working unchanged alongside the policy-aligned menu?

<!-- rationale
risk: Low. The change narrows the automatic choices organisers see to those their meeting policies allow; the only new choice, Record only, appears only where recording is permitted by policy.
cost: Low. The only cost the sources show is admin and communication time; Microsoft has not published a licence requirement or meter specific to this change at the time of writing (December 2026).
impact: Medium. Meeting organisers see a changed Record and transcribe automatically menu, and the setting disappears where both policies block it. It arrives without admin action.
-->

<!-- verifier-findings (2027-01-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: enforcement routes / licensing: Automatic recording can be enforced with a meeting template or sensitivity label, with the Teams Premium qualification stated only for templates. | Found: With a Teams Premium license, you can use Meeting templates or Sensitivity labels to enforce a value for this setting. | Fix: Replace 'Learn also says automatic recording can be enforced with a meeting template or a sensitivity label' with 'With a Teams Premium license, automatic recording can be enforced with a meeting template or a sensitivity label'. Cite https://learn.microsoft.com/microsoftteams/recording-transcription-overview for this qualification. Keep the existing sentence about organisers needing Teams Premium to use assigned templates. | Source: https://learn.microsoft.com/microsoftteams/recording-transcription-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls table / applicability: The documented visibility policy is caveated as not confirmed to interact with the new options. | Found: You can control whether organizers have access to the Record and transcribe automatically setting in meeting options, webinars, and town halls. | Fix: Replace 'Not confirmed to interact with the new options.' in controls[0].note and the rendered table note with 'Controls whether organisers have access to Record and transcribe automatically in Meeting options.' Retain the narrower question about how the individual new choices interact with the policy. | Source: https://learn.microsoft.com/microsoftteams/manage-teams-auto-recording
-->
