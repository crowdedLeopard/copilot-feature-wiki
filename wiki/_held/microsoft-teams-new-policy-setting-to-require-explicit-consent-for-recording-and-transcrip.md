---
title: "Microsoft Teams: calling policy setting to require consent for recording and transcription in 1:1 calls"
slug: "microsoft-teams-new-policy-setting-to-require-explicit-consent-for-recording-and-transcrip"
roadmapId: 503295
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "A new Teams calling policy setting makes the other person in a 1:1 call agree before being included in a recording or transcript. It defaults to Disabled, so nothing is enforced until an admin turns it on in a calling policy."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "A setting in the Teams calling policy. Microsoft's recording introduction describes the person who starts a convenience recording as a \"Licensed Teams user, enabled with meeting / calling policy\"; Microsoft Learn names no separate licence or meter for the consent setting."
audiences: ["m365-admin","compliance","service-owner","change-adoption"]
tags: ["teams","recording-consent","calling-policy","meeting-policy","pstn","transcripts","auditing","powershell","privacy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 503295"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503295"
    kind: "roadmap"
  - title: "Configure call recording, transcription, and captions in Teams"
    url: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "docs"
  - title: "Manage participant agreement for recording and transcription"
    url: "https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription"
    kind: "learn"
  - title: "Introduction to Teams recording"
    url: "https://learn.microsoft.com/microsoftteams/teams-recording-policy"
    kind: "learn"
  - title: "Whether meetings, group calls and audio conferencing require participant consent (existing meeting policy control) (PowerShell)"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
videos: []
related: ["microsoft-teams-explicit-consent-for-recording-and-transcription-in-one-to-one-pstn-calls","microsoft-teams-ability-for-it-admins-to-customize-the-user-notification-strings-for-recor","microsoft-teams-audio-announcement-for-recording-and-transcription","meeting-policy","auditing"]
controls:
  - governs: "Whether 1:1 calls require the other participant's consent before recording or transcription"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Edit > Require participant agreement for recording and transcription"
      docs: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -ExplicitRecordingConsent Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Default Disabled. Covers 1:1 VoIP and PSTN calls, not call queue calls. The cmdlet reference marks the parameter as not yet released (December 2026)."
  - governs: "Whether users can record 1:1 and PSTN calls (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Cloud recording for calling"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowCloudRecordingForCalls $false"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "Stops recording of calls altogether for users with the policy, rather than requiring consent."
  - governs: "Whether users can transcribe 1:1 and PSTN calls (existing control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowTranscriptionForCalling $false"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "Learn states call transcription is off by default."
  - governs: "Whether meetings, group calls and audio conferencing require participant consent (existing meeting policy control)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting Policies > policy > Recording & Transcription > Require participant agreement for recording and transcription"
      docs: "https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ExplicitRecordingConsent Enabled"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    note: "Applies to meetings created by organisers with the policy; does not govern 1:1 calls."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-01-14T00:00:47"
changes:
  - date: "2026-12-03"
    note: "New briefing: the calling policy consent setting for 1:1 calls, its PowerShell parameter and default, and the cmdlet reference's note that it is not yet released."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 48
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "5f66412f1702169823c14913107b3e28"
---

## What's changing

Teams calling policies gain a setting, **Require participant agreement for recording and transcription**, that makes the other person in a 1:1 call agree before they are included in a recording or transcript. The roadmap item describes this as extending explicit consent, which Teams meeting policies already offer for meetings, to 1:1 calls.

Microsoft Learn describes the behaviour: once a user starts recording, transcription or both, the other participant is muted, with camera and content sharing turned off. The person who started the recording is treated as having consented and stays unmuted. When the other participant tries to unmute, turn on their camera or share, they are asked to answer **Yes** or **No**; a participant who answers No has a view-only experience for the call and cannot unmute or turn on their camera. The consent choice is visible to admins and included in the Purview audit log for the call. Learn states that explicit consent is not supported for call queue calls. On Learn's list of supported endpoints, PSTN (telephone) endpoints in 1:1 calls are auto-consented: they get a notification and their consent is logged as "not applicable" or "auto consent" (see the related item on [keypad consent for one-to-one PSTN calls](/features/microsoft-teams-explicit-consent-for-recording-and-transcription-in-one-to-one-pstn-calls/)).

The `Set-CsTeamsCallingPolicy` reference gives the `-ExplicitRecordingConsent` parameter a default value of Disabled, meaning users are not required to obtain consent before recording starts. Nothing is enforced until an admin sets it to Enabled in a calling policy.

The roadmap item is **Rolling out**, with a target of January CY2026, for General Availability and Targeted Release, on Desktop and Mac, in Worldwide, GCC, GCC High and DoD. At the time of writing (December 2026) the `Set-CsTeamsCallingPolicy` reference still carries a note on this parameter: "This feature has not been released yet and will have no changes if it is enabled or disabled." The roadmap and the cmdlet reference disagree on whether the setting is live.

## Why it matters

For organisations that must obtain consent before recording conversations, this gives a policy-enforced consent step for 1:1 Teams and PSTN calls. Learn states that the calling policy parameter covers 1:1 VoIP and PSTN calls, while audio conferencing and group calls are governed by the meeting policy's own consent setting. An organisation that wants consent everywhere has to set both policies, and Microsoft recommends checking meeting recording settings alongside call settings because differences confuse users.

If nobody acts, the setting stays at its documented default of Disabled and 1:1 call recording continues as now. When it is enabled, expect helpdesk calls from people who find themselves muted mid-call, and from participants who answered No and can no longer speak. One limit to plan around: Learn states that when a user in a trusted organisation starts recording an unscheduled 1:1 call, the recording follows the calling policy in that organisation's tenant, so whether your users are asked for consent then depends on the other tenant's setting.

## Risk assessment

**Data exposure**
- No new data is collected; the setting gates who is captured in recordings and transcripts that users can already create under **Cloud recording for calling** and **Transcription**.
- Consent choices are written to the Purview audit log for the call, which gives compliance teams a record of who agreed.

**Security & identity**
- The requirement follows the policy of the user who starts recording (the roadmap says "a user with the policy"); a recording started by a trusted-organisation user follows that tenant's calling policy, per Learn, so your setting does not decide consent in that case.

**Autonomy & actions**
- No change: the feature takes no action beyond muting the other participant and prompting them.

**Change & support**
- Participants who answer No get a view-only experience and cannot unmute or turn on their camera for the rest of the call, which may surprise callers.
- Explicit consent is not supported for call queue calls, so queue agents' recordings are outside this setting.
- Learn states that Teams Phone devices must run the latest application version for 1:1 calls (MC1216032), and that in meetings requiring consent, users on unsupported endpoints such as Teams Displays and CarPlay have the view-only experience.
- The cmdlet reference marks the parameter as not yet released while the roadmap says Rolling out; test before relying on it.

## Cost and licensing

- **Licence:** Microsoft's [Introduction to Teams recording](https://learn.microsoft.com/microsoftteams/teams-recording-policy) describes the recording initiator for convenience recording as a "Licensed Teams user, enabled with meeting / calling policy". The consent setting is listed among the standard settings on the [Calling policies in Teams](https://learn.microsoft.com/microsoftteams/teams-calling-policy) page, which names no separate licence for it.
- **Meter:** Microsoft Learn documents no meter or charge for this setting at the time of writing.
- **Indirect costs:** admin time to set and assign policies, user communication, and helpdesk time for muted or view-only participants.
- **Not yet published:** nothing further specific to this setting.

## Scope

- **Who:** users assigned a calling policy with the setting turned on; the roadmap says the requirement applies when a user with the policy starts recording, transcription or both.
- **Calls covered:** 1:1 VoIP and PSTN calls, per Learn. Group calls and audio conferencing follow the Teams meeting policy. Call queue calls are not supported.
- **Assignment:** calling policies can be assigned to users individually, in batches, or to groups (where the policy type supports it).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap lists them.
- **Platforms:** the roadmap lists Desktop and Mac.
- **Prerequisites:** Teams Phone devices need the latest application version for 1:1 calls (MC1216032).

## Governance guidance

### Before rollout
- Decide with legal and compliance whether 1:1 calls need recorded consent, and for which users: everyone through the Global calling policy, or a custom calling policy for roles such as HR.
- Check the **Cloud recording for calling** and **Transcription** settings in each calling policy, and the meeting policy's **Require participant agreement for recording and transcription** setting, so that calls and meetings behave the same way.
- Update Teams Phone devices used for 1:1 calls to the latest application version, as Learn requires.
- Brief the helpdesk on the mute, the Yes or No prompt, and the view-only state that follows a No.

### At rollout
- Turn on **Require participant agreement for recording and transcription** in a custom calling policy and assign it to a pilot group.
- Test a 1:1 Teams call and a 1:1 PSTN call from Desktop and Mac to confirm the setting enforces, given the cmdlet reference's note that it is not yet released.
- Extend the setting to the Global policy or further custom policies once the pilot behaves as expected.

### After rollout
- Review consent choices in the Purview audit log with the **Added information about call participants** filter.
- Identify call queue agents whose recordings need consent handled another way, since explicit consent is not supported for call queue calls.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether 1:1 calls require the other participant's consent before recording or transcription</strong><br><small>User</small><br><small class="controls__note">Default Disabled. Covers 1:1 VoIP and PSTN calls, not call queue calls. The cmdlet reference marks the parameter as not yet released (December 2026).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Edit › Require participant agreement for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/teams-calling-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -ExplicitRecordingConsent Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can record 1:1 and PSTN calls (existing control)</strong><br><small>User</small><br><small class="controls__note">Stops recording of calls altogether for users with the policy, rather than requiring consent.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Cloud recording for calling <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowCloudRecordingForCalls $false</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe 1:1 and PSTN calls (existing control)</strong><br><small>User</small><br><small class="controls__note">Learn states call transcription is off by default.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowTranscriptionForCalling $false</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether meetings, group calls and audio conferencing require participant consent (existing meeting policy control)</strong><br><small>User</small><br><small class="controls__note">Applies to meetings created by organisers with the policy; does not govern 1:1 calls.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting Policies › policy › Recording &amp; Transcription › Require participant agreement for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ExplicitRecordingConsent Enabled</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The calling policy setting covers 1:1 VoIP and PSTN calls; group calls and audio conferencing are governed by the meeting policy row, so both need setting for consistent behaviour. Turning off **Cloud recording for calling** or **Transcription** stops users with that policy from recording or transcribing calls at all, which is a stronger control than consent. Calling policies are assigned to users directly, in batches or through groups. At the time of writing (December 2026) the `Set-CsTeamsCallingPolicy` reference marks `-ExplicitRecordingConsent` as not yet released.

## Open questions

- When will the `Set-CsTeamsCallingPolicy` reference drop its "not been released yet" note, and does the setting enforce today in tenants where the roadmap shows Rolling out? Watch the cmdlet reference and Message center.
- Will PSTN participants in 1:1 calls stay auto-consented, or move to keypad consent? Watch the participant agreement page.
- Is the consent prompt enforced in 1:1 calls on mobile and web clients, given the roadmap lists only Desktop and Mac?
- The cmdlet reference says both parties receive a notification before recording starts, while the Learn call page describes muting the other participant; which describes the shipped behaviour?

<!-- rationale
risk: Low. The setting is a new control whose documented default is Disabled, so 1:1 call recording and transcription carry on as today until an admin turns it on.
cost: Low. It is a Teams calling policy setting; Microsoft Learn names no add-on licence or meter for it. The cost is admin time, user communication and helpdesk questions.
impact: Low. Nobody notices until an admin enables it; then people called by users with that policy are muted until they agree when recording or transcription starts.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / behaviour: No new data is collected by the consent setting. | Found: The consent choice for each participant is visible by the admin and is included in the Purview audit log for the call. | Fix: Remove 'No new data is collected;' and retain the narrower statement: 'The setting gates who is captured in recordings and transcripts that users can already create under Cloud recording for calling and Transcription.' The following bullet already explains the consent data collected. | Source: https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence / licensing: The licence explanation for recording, including the PSTN calls in scope, gives only the generic requirement of a licensed Teams user enabled by meeting or calling policy. | Found: In convenience recording, policy scope for calls includes Teams PSTN calls, if the user has one of the following licenses: Microsoft 365 E5, Office 365 E5, or Microsoft/Office 365 E3 with Teams Phone Add-on license. | Fix: Keep licensing.model as included. Add to licensing.notes and the Licence bullet: 'For PSTN convenience recording, Introduction to Teams recording specifies Microsoft 365 E5, Office 365 E5, or Microsoft/Office 365 E3 with Teams Phone Add-on license.' Cite https://learn.microsoft.com/microsoftteams/teams-recording-policy. This qualifies the underlying recording entitlement, not a separate consent-setting licence. | Source: https://learn.microsoft.com/microsoftteams/teams-recording-policy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist's instruction to review consent choices in Purview has a corresponding control row. | Found: Review consent choices in the Purview audit log with the Added information about call participants filter. The controls table has only calling consent, recording, transcription and meeting consent rows. | Fix: Remove the After rollout checklist bullet 'Review consent choices in the Purview audit log with the Added information about call participants filter.' Keep the existing explanatory prose about consent choices in audit logs; no new row is required.
-->
