---
title: "Microsoft Teams: explicit consent for phone (PSTN) participants extends to Copilot"
slug: "microsoft-teams-explicit-consent-now-covers-copilot-for-phone-participants-pstn"
roadmapId: 582700
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans for Teams explicit consent to cover Copilot as well as recording and transcription for people who join meetings and 1:1 calls by phone. It applies where the consent policy is on; the setting is Off by default."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Copilot in Teams meetings and calls needs an add-on Microsoft Copilot licence for intended users; Copilot in PSTN calls also needs Teams Phone and a calling plan. Dial-in needs an Audio Conferencing add-on for organisers, not attendees. No licence specific to consent is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["teams","recording-consent","pstn","m365-copilot","meeting-policy","calling-policy","privacy","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 582700"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582700"
    kind: "roadmap"
  - title: "Explicit recording and transcription consent for Audio Conferencing"
    url: "https://learn.microsoft.com/microsoftteams/conferencing-recording-consent"
    kind: "learn"
  - title: "Manage participant agreement for recording and transcription"
    url: "https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription"
    kind: "learn"
  - title: "Configure call recording, transcription, and captions in Teams"
    url: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    kind: "learn"
  - title: "Manage Teams meeting transcription"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    kind: "learn"
  - title: "Manage Microsoft Copilot in Teams calls"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    kind: "learn"
  - title: "Plan Audio Conferencing for Microsoft Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/audio-conferencing-in-office-365"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "docs"
  - title: "Whether meetings of organisers with this policy require participants, including dial-in callers, to consent (PowerShell)"
    url: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    kind: "learn"
  - title: "Whether 1:1 VoIP and PSTN calls require consent before recording (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Whether 1:1 VoIP and PSTN calls require consent before recording (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-explicit-consent-for-recording-and-transcription-in-one-to-one-pstn-calls","microsoft-teams-explicit-recording-and-transcription-consent-for-pstn-participants-now-ava","microsoft-teams-new-policy-setting-to-require-explicit-consent-for-recording-and-transcrip","meeting-policy","meeting-transcripts"]
controls:
  - governs: "Whether meetings of organisers with this policy require participants, including dial-in callers, to consent"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting Policies > policy > Recording & Transcription > Require participant agreement for recording and transcription"
      docs: "https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -ExplicitRecordingConsent Enabled"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-recording"
    note: "Off (Disabled) by default. The parameter also manages consent for Audio Conferencing. Copilot coverage is per the roadmap only."
  - governs: "Whether 1:1 VoIP and PSTN calls require consent before recording"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Require participant agreement for recording and transcription"
      docs: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -ExplicitRecordingConsent Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Default Disabled. The cmdlet reference says the feature has not been released yet and the setting has no effect."
  - governs: "Copilot in meetings and events, and whether it can run without a saved transcript"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Recording & transcription > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    note: "Default On with saved transcript required (EnabledWithTranscript). Enabled lets organisers choose Only during the meeting."
  - governs: "Copilot in 1:1 and PSTN calls, and whether it needs transcription"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -Copilot Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    note: "Default On (Enabled): Copilot works with or without transcription during calls."
  - governs: "Separate setting for whether consent covers Copilot"
    scope: "user"
    ui: null
    api: null
    note: "Learn documents no Copilot-specific consent setting at the time of writing (December 2026); the roadmap ties Copilot coverage to the existing policy."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:09:31"
changes:
  - date: "2026-12-05"
    note: "New briefing: roadmap plan for explicit consent to cover Copilot for phone participants, with the meeting and calling policy consent and Copilot controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 65 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 56
  unconfirmed: 4
  contradicted: 5
  attempts: 1
  hash: "cec57181dc281fc5e7b3d66a8310a0da"
---

## What's changing

Microsoft plans to extend Teams explicit consent so that people who join meetings and one-on-one calls by phone (PSTN, the public telephone network) are asked for consent when Copilot is on, not only when recording or transcription starts. The roadmap item states that when the policy is applied, one decision covers recording, transcription and Copilot, so a phone participant is not asked again if another of the three starts later in the same meeting or call. Phone participants press 1 to consent and speak, or 2 to decline and stay muted.

The keypad controls already exist for recording and transcription. The [Audio Conferencing consent page](https://learn.microsoft.com/microsoftteams/conferencing-recording-consent) says that with the policy enabled all participants are muted once recording or transcription starts, and that 1 gives consent and unmutes while 2 denies and remains muted. Microsoft Learn does not yet describe Copilot as a trigger for the prompt (December 2026), so what follows about Copilot coverage is the roadmap's description.

The consent setting is Off by default: with it off, participants are not asked for consent. So the new behaviour reaches only meetings and calls of users whose policy an administrator has turned on.

The item is **In development**, targeted for **January CY2027**, for General Availability in Worldwide, GCC High and DoD, with Android and iOS listed as platforms. Learn currently lists PSTN endpoints in 1:1 calls as auto-consented for recording and transcription, while the roadmap describes one-on-one phone callers being prompted; the calling-policy cmdlet reference also marks its consent parameter as not yet released.

## Why it matters

Copilot in Teams can run without a saved transcript: in meetings the **Only during the meeting** option relies on speech-to-text audio processing that is not saved afterwards, and in calls the default Copilot setting works with or without transcription. A consent prompt tied only to recording and transcription therefore leaves a phone participant's speech processed by Copilot without being asked. For organisations that turned consent on to meet a legal or works-council requirement, this change closes that gap for dial-in and PSTN callers.

If nobody acts, tenants with the consent setting at its default Off see no change. Tenants that already require consent should expect phone participants to be prompted more often, and muted until they press 1, in meetings where Copilot is used. Microsoft has not stated whether existing enabled policies pick up Copilot coverage without further action; plan the help-desk and organiser briefing on the assumption that they do.

## Risk assessment

**Data exposure**
- No new data access: the change adds a prompt. Where consent is off, Copilot continues to process phone participants' speech in meetings and calls where it is on, as today.
- Copilot prompts and responses during meetings might be retained under Microsoft Purview retention policies even with recording and transcription off, according to Learn; consent does not alter that.

**Security & identity**
- No change described: the roadmap item describes a keypad prompt, not a change to sign-in, roles or permissions.

**Autonomy & actions**
- No change: Copilot gains no new action. The prompt mutes a phone participant until they press 1.

**Change & support**
- Phone participants who press 2 stay muted; organisers may report callers who cannot speak. Brief organisers that a caller who declined can press *6 to unmute and is then prompted again.
- Sources disagree on 1:1 PSTN calls: Learn lists them as auto-consented and marks the calling-policy consent parameter as not yet released, while the roadmap describes keypad consent for one-on-one calls. Test before telling users what to expect.

## Cost and licensing

The [participant agreement page](https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription) names no licence for the consent setting, and Microsoft publishes no separate licence or charge for this change.

The prompt only matters where Copilot runs. [Copilot in Teams meetings](https://learn.microsoft.com/microsoftteams/copilot-teams-transcription) needs an add-on Microsoft Copilot licence for intended users. [Copilot in Teams calls](https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription) needs the Copilot add-on for 1:1 Teams calls and, for PSTN calls, a Teams Phone licence and a calling plan. For dial-in meetings, [Audio Conferencing](https://learn.microsoft.com/microsoftteams/audio-conferencing-in-office-365) needs an add-on licence for each person who schedules or hosts them; attendees who dial in need no extra licence.

Indirect costs are admin time to review policy assignments and support time for muted callers.

## Scope

- **Who is affected:** phone participants in Teams meetings (Audio Conferencing dial-in) and, per the roadmap, one-on-one PSTN calls, where the organiser's or user's policy requires consent.
- **Policies:** the Teams meeting policy covers meetings and Audio Conferencing; the Teams calling policy covers 1:1 VoIP and PSTN calls.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Android and iOS, as the record lists them.
- **Release:** General Availability, In development, target January CY2027.
- **Not covered:** Learn states explicit consent is not supported for call queue calls.

## Governance guidance

### Before rollout
- List which meeting policies have **Require participant agreement for recording and transcription** on and which users and groups they are assigned to.
- Check each calling policy's consent setting and record that the cmdlet reference marks its parameter as not yet released.
- Check the **Copilot** setting in meeting and calling policies, so you know where Copilot runs without a saved transcript for users whose policy requires consent.
- Confirm with legal or privacy owners whether consent to Copilot is required for phone participants in your jurisdictions.

### At rollout
- Test a dial-in meeting organised by a user with consent on: start Copilot only, and confirm the phone participant is muted and prompted, and that pressing 1 also covers a later recording.
- Test a one-on-one PSTN call with Copilot under a calling policy with consent on, given the conflicting Learn statement on 1:1 auto-consent.
- Brief organisers and the service desk on the keypad: 1 consent, 2 decline and stay muted, *6 to unmute again.

### After rollout
- Review consent data in Purview audit with the **Added information about meeting participants** filter and confirm Copilot-triggered consent is recorded.
- Watch Message center and the participant agreement page for the documented Copilot behaviour, and revise user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether meetings of organisers with this policy require participants, including dial-in callers, to consent</strong><br><small>User</small><br><small class="controls__note">Off (Disabled) by default. The parameter also manages consent for Audio Conferencing. Copilot coverage is per the roadmap only.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting Policies › policy › Recording &amp; Transcription › Require participant agreement for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/participant-agreement-recording-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -ExplicitRecordingConsent Enabled</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-recording" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether 1:1 VoIP and PSTN calls require consent before recording</strong><br><small>User</small><br><small class="controls__note">Default Disabled. The cmdlet reference says the feature has not been released yet and the setting has no effect.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Require participant agreement for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/teams-calling-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -ExplicitRecordingConsent Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot in meetings and events, and whether it can run without a saved transcript</strong><br><small>User</small><br><small class="controls__note">Default On with saved transcript required (EnabledWithTranscript). Enabled lets organisers choose Only during the meeting.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -Copilot Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot in 1:1 and PSTN calls, and whether it needs transcription</strong><br><small>User</small><br><small class="controls__note">Default On (Enabled): Copilot works with or without transcription during calls.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -Copilot Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate setting for whether consent covers Copilot</strong><br><small>User</small><br><small class="controls__note">Learn documents no Copilot-specific consent setting at the time of writing (December 2026); the roadmap ties Copilot coverage to the existing policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Consent in meetings is set on the organiser's meeting policy; the participant agreement page says the same `-ExplicitRecordingConsent` parameter also manages consent for Audio Conferencing. The Audio Conferencing page says PowerShell must be used for dial-in consent, while the participant agreement page describes the Teams admin center toggle: the two pages differ, so check the result with a test dial-in.

Consent in 1:1 calls is set on the calling policy. The Set-CsTeamsCallingPolicy reference marks `-ExplicitRecordingConsent` as not yet released at the time of writing (December 2026).

The Copilot settings decide whether Copilot can run without a transcript. When organisers turn Copilot off for a meeting, recording and transcription are also turned off. Microsoft Learn documents no setting that applies consent to Copilot separately from recording and transcription.

## Open questions

- Will meeting and calling policies that already require consent cover Copilot automatically, or does an admin need to change a setting? Watch Message center.
- Does Copilot coverage apply to Copilot running **Only during the meeting** (no saved transcript) as well as with a transcript?
- Will PSTN endpoints in 1:1 calls stop being auto-consented, and when will the calling-policy consent parameter be released? Watch the participant agreement page.
- How is a consent decision triggered by Copilot recorded in the Purview audit log and the attendance report?
- Why does the roadmap record list only Android and iOS for a phone-keypad feature?

<!-- rationale
risk: Low. This extends a privacy control. At the default (Require participant agreement Off) phone participants are not asked for consent, so today's behaviour continues until an admin turns the policy on.
cost: Low. Microsoft publishes no separate licence or charge for the consent prompt. Copilot itself needs the add-on Microsoft Copilot licence, and dial-in needs Audio Conferencing for organisers; the new cost is admin and communication time.
impact: Low. Only phone participants in meetings and calls of users whose meeting or calling policy requires consent notice the prompt; in a tenant that has not turned consent on, nobody does.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls: row 2 / admin-path: Calling consent is at Teams admin center > Voice > Calling policies > policy > Require participant agreement for recording and transcription. | Found: In the left navigation of the Microsoft Teams admin center, select Voice > Calling policies. Select the policy or policies that you want to modify, and then select Edit. | Fix: Replace controls[1].ui.path and its rendered table path with 'Voice > Calling policies > policy > Edit > Require participant agreement for recording and transcription', as documented at https://learn.microsoft.com/microsoftteams/teams-calling-policy. | Source: https://learn.microsoft.com/microsoftteams/teams-calling-policy
- [contradicted, blocker] What's changing: Learn coverage; controls[0].note; controls[4].note / absence: Learn does not describe Copilot as covered by explicit consent, so Copilot coverage is known only from the roadmap. | Found: -ExplicitRecordingConsent: Set participant agreement and notification for Recording, Transcript, Copilot in Teams meetings. ... Enabled: Explicit consent, requires participant agreement. | Fix: Replace the Learn-coverage sentence with: 'The Set-CsTeamsMeetingPolicy reference already describes ExplicitRecordingConsent as setting participant agreement and notification for Recording, Transcript and Copilot in Teams meetings; the January CY2027 roadmap plan specifically concerns phone participants.' Replace controls[0].note's 'Copilot coverage is per the roadmap only' with 'The meeting-policy reference also names Copilot; the PSTN extension is described by the roadmap.' Narrow controls[4].note to 'No separate Copilot-specific consent setting is documented; the existing meeting ExplicitRecordingConsent parameter names Copilot.' Use the same wording in the rendered rows. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
- [unsupported, major] Why it matters: consent gap / behaviour: Existing recording-and-transcription consent leaves phone participants' speech processed by Copilot without asking them. | Found: Searched: 'Teams Copilot PSTN audio explicit consent speech processing recording transcription consent retention'; read meeting/calling Copilot and consent pages and both policy references. None states this existing PSTN mechanism; the meeting reference already names Copilot consent. | Fix: Replace the two sentences beginning 'A consent prompt tied only' and 'For organisations' with: 'The roadmap plans one consent decision covering Copilot, recording and transcription for phone participants; validate that experience against your consent requirements.'
- [unsupported, blocker] Risk assessment: Data exposure, retention bullet / applicability: Consent does not alter retention of meeting Copilot prompts and responses. | Found: Searched: 'Teams Copilot explicit consent new data access permissions actions retention policies consent change'; read meeting Copilot, participant agreement and policy reference. Retention is documented, but no passage states how this consent change affects it. | Fix: Remove '; consent does not alter that' from the retention bullet. Keep the documented statement about possible Purview retention.
- [contradicted, blocker] Risk assessment: Change & support; Governance guidance: At rollout / behaviour: A caller who declined can press *6 and be prompted again before speaking, without a qualification. | Found: If the user previously declined consent ... they can press *6 to unmute. They are prompted to provide consent before they can speak. ... If you use a policy to mute all participants upon joining a meeting, participants must press *5 to raise hand before providing consent again. | Fix: Add after the *6 guidance in Risk assessment and Governance guidance: 'If a policy mutes all participants on joining, participants must press *5 to raise their hand before providing consent again.' Attribute this keypad guidance to Audio Conferencing recording/transcription consent; do not present *6 behaviour for the planned Copilot trigger as already documented. | Source: https://learn.microsoft.com/microsoftteams/conferencing-recording-consent
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: Dial-in meetings require an Audio Conferencing add-on licence for every organiser, without stating included-plan coverage. | Found: Audio Conferencing licenses are available as part of a Microsoft 365 or Office 365 E5 plan. Audio conferencing licenses are also available as an add-on service for a Microsoft 365 Business Standard, E1, or E3 subscription. | Fix: Replace the organiser Audio Conferencing licensing statement in licensing.notes, Cost and licensing and the cost rationale with: 'Audio Conferencing licensing is required for each organiser or host; it is included in Microsoft 365 or Office 365 E5 and is available as an add-on for Microsoft 365 Business Standard, E1 or E3.' Keep the attendee statement separately. Cite https://learn.microsoft.com/microsoftteams/audio-conferencing-in-office-365. | Source: https://learn.microsoft.com/microsoftteams/audio-conferencing-in-office-365
- [unsupported, major] Risk assessment: Data exposure / behaviour: The change introduces no new data access. | Found: Searched: 'Teams Copilot explicit consent new data access permissions actions retention policies consent change'; read roadmap, consent pages, Copilot pages and policy references. The sources describe consent and audio processing, not a guarantee of unchanged data access. | Fix: Replace 'No new data access: the change adds a prompt' with 'The roadmap describes an added consent prompt, not a new data-access capability.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Copilot gains no new action. | Found: Searched: 'Teams Copilot explicit consent new data access permissions actions retention policies consent change'; read roadmap and Copilot management pages. They describe a consent extension but do not state that Copilot gains no new action. | Fix: Replace 'No change: Copilot gains no new action' with 'The roadmap describes a consent extension, not a new Copilot action.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].api; Governance controls: row 3 / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot Disabled sets the organiser's default meeting Copilot option to Off. | Found: To set the organizer's default Copilot option to Off and allow them to change it ... Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot Disabled | Fix: Add to controls[2].note: 'Disabled sets the organiser default to Off but organisers can change it. The Set-CsTeamsMeetingPolicy reference lists only Enabled and EnabledWithTranscript, whereas the meeting Copilot article also documents Disabled.' Keep both existing cited sources. | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-transcription
- [supported, minor] controls[3].note; Why it matters; Governance controls: row 4 / default: Call Copilot defaults to On (Enabled). | Found: On | Enabled | This is the default value. Call participants can use Copilot with or without transcription during calls. | Fix: Add to controls[3].note: 'The Teams settings and policies reference instead lists On with saved transcript required as the calling-policy default; check assigned policy values.' Cite https://learn.microsoft.com/microsoftteams/settings-policies-reference#voice in sources. | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The governance checklist names a Purview consent-audit control with no corresponding controls-table row. | Found: Review consent data in Purview audit with the Added information about meeting participants filter ... Controls table: meeting consent, calling consent, meeting Copilot, calling Copilot, separate Copilot consent setting. | Fix: The After rollout consent-audit step has no controls-table row. Remove that checklist bullet to align the checklist with the existing table; retain no claim that Copilot-triggered audit logging has been documented.
-->
