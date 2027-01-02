---
title: "Microsoft Teams: MeetingAI and TranscriptionWithMeetingAI replace the Copilot meeting policy"
slug: "microsoft-teams-enhanced-copilot-and-ai-controls-for-meetings"
roadmapId: 577399
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans to replace the Teams Copilot meeting policy with MeetingAI and TranscriptionWithMeetingAI and add organiser AI options from late January 2027. Existing values are mapped automatically; scripts that set the Copilot policy need updating."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. No separate requirement for these replacement policy settings is published. Learn lists an add-on Microsoft Copilot licence for intended users as the prerequisite for Copilot in Teams meetings and events."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["teams","copilot","m365-copilot","meeting-policy","powershell","facilitator","intelligent-recap","meeting-transcripts","admin-controls","work-iq"]
sources:
  - title: "Microsoft 365 Roadmap 577399"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577399"
    kind: "roadmap"
  - title: "MC1532253: (Updated) Enhanced Copilot and AI controls for meetings"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1532253"
    kind: "message-center"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage Teams meeting transcription"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Manage intelligent recap for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    kind: "learn"
  - title: "Manage transcript API access for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Admins - Manage transcription and captions for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    kind: "learn"
  - title: "Overview- Recording and transcription for Teams meetings, events, and calls"
    url: "https://learn.microsoft.com/microsoftteams/recording-transcription-overview"
    kind: "learn"
videos: []
related: ["meeting-policy","intelligent-recap","meeting-transcripts","work-iq"]
controls:
  - governs: "Current Copilot meeting policy, which Microsoft says the new policies replace"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Recording & transcription > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot <Enabled|EnabledWithTranscript|EnabledWithTranscriptDefaultOn|Disabled>"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    note: "Today's control. Per MC1532253 it can no longer be updated directly once the new controls are enabled. The cmdlet reference lists only Enabled and EnabledWithTranscript for -Copilot."
  - governs: "Whether users can transcribe meetings (Transcription policy, which remains)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowTranscription $true"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcription-captions"
    note: "MC1532253 says this policy remains and still controls whether transcription is allowed; TranscriptionWithMeetingAI controls whether it starts when meeting AI is turned on."
  - governs: "Whether intelligent recap is on, and whether organisers can change it, for meetings with and without a saved transcript"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Copilot and other AI > Intelligent recap"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -IntelligentRecapForEphemeralMeetings DefaultDisabledUserOverrideEnabled"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    note: "Rolling out; may not be in your tenant yet. Applies to newly created meetings when AllowIntelligentRecap is $true. Use -IntelligentRecapForTranscribedMeetings for meetings with a saved transcript."
  - governs: "Whether intelligent recap is allowed at all in an organiser's meetings (AllowIntelligentRecap)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowIntelligentRecap $false"
      docs: "https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings"
    note: "Takes precedence over the meeting type controls and doesn't turn off Copilot. The reference says the admin center presets don't change AllowIntelligentRecap."
  - governs: "Whether agents and apps receive real-time transcripts through Work IQ"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting settings > Transcript API access > WorkIQ access"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingConfiguration -EnableWorkIQTranscriptAccess $true -Identity Global"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access"
    note: "Adjacent control. Learn says AI must be allowed in the meeting for an app to receive a transcript; Work IQ access is off by default. Requires the latest Teams PowerShell module."
confidence: "medium"
created: "2026-11-16"
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-11-16"
    note: "First briefing: Microsoft's notice MC1532253 replaces the Copilot meeting policy with MeetingAI and TranscriptionWithMeetingAI; rollout moved to December 2026 and January 2027."
  - date: "2026-11-16"
    note: "Corrected after verification: default state is now on (existing values are mapped; Learn gives parameter defaults), added the -AllowIntelligentRecap control and the Learn disagreements, and removed an unsupported claim about attendees."
  - date: "2026-11-17"
    note: "Corrected after verification: the page now states that Learn documents Teams Administrator and Teams Communications Administrator as able to manage meeting policies, replacing the claim that no role was named."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected after verification: removed the MeetingAI and TranscriptionWithMeetingAI table rows; the planned admin UI and the PowerShell parameters are now described in the notes under the table."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-11-19"
    note: "Corrected the roadmap target date to January CY2027, as the roadmap record now gives it; the rest of the page is carried over unchanged."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected after verification: licensing model is now included, citing the Teams service description; noted the Teams PowerShell module requirement for the Work IQ parameter; marked the MeetingAI checklist steps as documented only in the notes under the table."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 79 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected after verification: MC1532253's last update is now given as 19 November 2026; removed three checklist steps that pointed to replacement-policy settings with no controls-table row; cited the Learn page for the Transcription toggle."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 78 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected after verification: the intelligent recap row now gives the Teams admin center path and cites Manage intelligent recap for Teams meetings; turning recap off is now described as applying to newly created meetings, with existing recaps unaffected."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Corrected after verification: the transcription row's admin path now ends at the Transcription toggle (Recording & transcription > Transcription)."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected after verification: the December window is now MC1532253's Public Preview (Worldwide); removed the outdated claim that AllowIntelligentRecap has no effect; dropped checklist clauses with no controls-table row; phases and preview target now match the roadmap record."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Dates now follow the roadmap record and MC1532253's 9 December update (preview and GA from mid-January 2027); added the Teams Premium overview's note that intelligent meeting recap needs support assistance to turn off."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 79 statements confirmed"
  - date: "2026-12-12"
    note: "Dates now follow MC1532253's 11 December update (preview from late January, GA from mid-February 2027) and the roadmap's February CY2027 target; intelligent recap now has separate rows for the admin center presets and AllowIntelligentRecap."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 86 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected after verification: removed the unsupported statement that there is no spend to cap; the page now says only that Microsoft documents no meter for these policy settings at the time of writing."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
version: 13
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 13
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 85
  confirmed: 83
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "b5bcecb1bdb23859ec04fce6585adee7"
---

## What's changing

Microsoft plans to replace the existing Copilot Teams meeting policy with two narrower policies, **MeetingAI** and **TranscriptionWithMeetingAI**. MeetingAI controls whether Copilot, Facilitator, Intelligent Recap and other AI features are available in meetings. TranscriptionWithMeetingAI controls whether transcription starts automatically when meeting AI is turned on. Today's Copilot policy combines the two questions; Microsoft's notice says the new model separates them and adds the ability to enforce Copilot off.

The change arrives without administrator action. Microsoft's notice MC1532253 says a one-time update maps each existing Copilot value to MeetingAI and TranscriptionWithMeetingAI values, preserving the current effective behaviour, and that administrators do not need to recreate policies. The Set-CsTeamsMeetingPolicy reference gives parameter defaults of EnabledAllowOrganizerOverride for -MeetingAI and EnabledNoOverride for -TranscriptionWithMeetingAI; for existing policies, the notice's mapping is what decides the result. The same reference says the feature has not been fully released, so the parameters have no effect yet (December 2026).

The notice says the Teams admin center meeting policy will show the new settings under **Recording and transcription** and **Copilot and other AI**: Allow AI in meetings (On; Off, but organizers can change; Off, and organizers cannot change) and Start transcription when AI is turned on (On, but organizers can change; On, and organizers cannot change; Off). The Transcription policy stays and still controls whether transcription is allowed. Meeting options for organisers change too: **Who can manage AI** replaces the Allow Copilot and Facilitator option (and is set to No one if an admin turns Meeting AI off), and **Who can use AI**, **Start Transcription with AI** and Intelligent Recap controls are added. Microsoft says administrators can also control Start Transcription with AI through the Teams admin center.

Status is In development, with a roadmap preview target of January CY2027 and a target of February CY2027. MC1532253, updated 11 December 2026, gives Public Preview (Worldwide) starting in late January 2027 (previously mid-January) and expected to complete by early February 2027 (previously end of January), and General Availability (Worldwide) starting in mid-February 2027 (previously mid-January) and expected to complete by end of February 2027 (previously end of January). The notice sets no act-by date.

## Why it matters

Anyone who manages Teams meeting policies by script is affected whether or not they choose to be. Microsoft says that once the new controls are enabled, the Copilot policy can no longer be updated directly and attempts return guidance to use the new policies. Automation, runbooks and internal documentation that set the Copilot policy will stop working as written, and the failure appears the next time someone tries to change a policy.

The change also makes AI governance in meetings more precise. This page's view: administrators can state separately whether AI may run, whether organisers may override that, and whether transcription starts with it, which matters for compliance teams that treat a saved transcript as a retained record. Check the mapped values after rollout, because Microsoft describes the two settings as interacting (see the risk assessment).

## Risk assessment

**Data exposure**

- Microsoft's notice says the change does not alter how existing customer data is processed or stored. What changes is who decides whether a transcript starts: where TranscriptionWithMeetingAI lets organisers change the setting, the organiser decides per meeting.
- Real-time transcript access for apps through Work IQ depends on AI being allowed in the meeting: Learn's table shows that with Allow AI in all meetings Off, no transcript is available, whatever the Work IQ access setting is.

**Security & identity**

- No change to identity, permissions or roles is described in the notice. Learn documents Teams Administrator and Teams Communications Administrator as able to manage meetings, including meeting policies.

**Autonomy & actions**

- Start Transcription with AI means transcription can begin as soon as AI is turned on, without a separate action by the organiser. Where recording and transcription consent matters to your organisation, check each policy's mapped value before the settings arrive.
- Who can use AI lets organisers narrow which participants can use Copilot in their meeting. Microsoft's notice names no admin control over that option.

**Change & support**

- Microsoft says that if MeetingAI is set to enforced off, transcription is also turned off, and that if transcription is then turned back on, MeetingAI is no longer enforced off. An administrator who needs Copilot off for a group should re-check the pair after any change to transcription.
- Scripts and tooling that read or update the Copilot policy need updating to MeetingAI and TranscriptionWithMeetingAI. Expect questions from Teams administrators who see two settings where there was one.

## Cost and licensing

Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, according to the Microsoft Teams service description. No separate requirement for these replacement policy settings is published, and neither the roadmap item nor MC1532253 mentions a charge. The Learn page Manage Teams meeting transcription lists an add-on Microsoft Copilot licence for intended users as its prerequisite; that page describes the current Copilot policy. Learn's recording and transcription overview says users with a Teams Premium or Microsoft Copilot licence automatically have access to intelligent recap for meetings.

The known cost is indirect: admin time to update scripts, runbooks and documentation, and to confirm that the mapped values match intent. Microsoft documents no meter for these policy settings at the time of writing (December 2026).

## Scope

The roadmap lists Worldwide (Standard Multi-Tenant) only, on Android, Desktop, iOS, Mac and Web, with General Availability and Preview phases. MC1532253 names Microsoft Teams and Microsoft Copilot (Microsoft 365) as the services. The roadmap does not list GCC, GCC High or DoD; that is not a statement that the change is unavailable there.

The settings sit in Teams meeting policies; Learn says Copilot meeting policies can be applied to groups or individual users. Learn also says Copilot in Teams meetings and events isn't available in end-to-end encrypted meetings. The notice says MeetingAI covers Copilot, Facilitator, Intelligent Recap and other AI features in meetings; the roadmap also mentions post-meeting experiences without detailing them.

## Governance guidance

### Before rollout

- Inventory scripts, runbooks and documentation that run Set-CsTeamsMeetingPolicy with -Copilot.
- Record each meeting policy's current Copilot value (On, On with saved transcript required, On with transcript saved by default, or Off) and its Transcription setting, so the mapped result can be checked afterwards.
- Tell Teams administrators and help-desk staff that existing behaviour will appear as two settings in the Teams admin center.

### At rollout

- Watch Message center for MC1532253 updates; Microsoft has already moved the dates.
- Switch updated scripts over once the controls reach your tenant, because the Copilot policy cannot then be updated directly.

### After rollout

- Compare each policy's mapped values with the Copilot and Transcription values you recorded.
- Check that any app relying on Work IQ real-time transcripts still receives them where AI is allowed.
- Decide whether -AllowIntelligentRecap $false or an Intelligent recap preset is needed for any policy where recap must stay off for newly created meetings.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Current Copilot meeting policy, which Microsoft says the new policies replace</strong><br><small>User</small><br><small class="controls__note">Today's control. Per MC1532253 it can no longer be updated directly once the new controls are enabled. The cmdlet reference lists only Enabled and EnabledWithTranscript for -Copilot.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Recording &amp; transcription › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -Copilot &lt;Enabled|EnabledWithTranscript|EnabledWithTranscriptDefaultOn|Disabled&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe meetings (Transcription policy, which remains)</strong><br><small>User</small><br><small class="controls__note">MC1532253 says this policy remains and still controls whether transcription is allowed; TranscriptionWithMeetingAI controls whether it starts when meeting AI is turned on.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowTranscription $true</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether intelligent recap is on, and whether organisers can change it, for meetings with and without a saved transcript</strong><br><small>User</small><br><small class="controls__note">Rolling out; may not be in your tenant yet. Applies to newly created meetings when AllowIntelligentRecap is $true. Use -IntelligentRecapForTranscribedMeetings for meetings with a saved transcript.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Copilot and other AI › Intelligent recap <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -IntelligentRecapForEphemeralMeetings DefaultDisabledUserOverrideEnabled</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether intelligent recap is allowed at all in an organiser's meetings (AllowIntelligentRecap)</strong><br><small>User</small><br><small class="controls__note">Takes precedence over the meeting type controls and doesn't turn off Copilot. The reference says the admin center presets don't change AllowIntelligentRecap.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowIntelligentRecap $false</code> <a href="https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether agents and apps receive real-time transcripts through Work IQ</strong><br><small>Tenant</small><br><small class="controls__note">Adjacent control. Learn says AI must be allowed in the meeting for an app to receive a transcript; Work IQ access is off by default. Requires the latest Teams PowerShell module.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting settings › Transcript API access › WorkIQ access <a href="https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingConfiguration -EnableWorkIQTranscriptAccess $true -Identity Global</code> <a href="https://learn.microsoft.com/microsoftteams/meeting-transcript-api-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

MC1532253 describes the planned admin UI for the new settings, but Microsoft Learn does not yet give its navigation path (December 2026). The notice says they will appear in the Teams admin center meeting policy under Recording and transcription and Copilot and other AI, and that administrators can also control Start Transcription with AI there.

The [Set-CsTeamsMeetingPolicy reference](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy) lists the two parameters. -MeetingAI takes EnabledAllowOrganizerOverride, DisabledAllowOrganizerOverride or DisabledNoOverride; -TranscriptionWithMeetingAI takes EnabledAllowOrganizerOverride, DisabledAllowOrganizerOverride or EnabledNoOverride. Each must be used together with the other, and the reference says the feature has not been fully released, so the setting has no effect yet (December 2026).

The Copilot row is today's control; Microsoft says it stops being directly updatable once the new controls are enabled. Learn's two pages disagree on the -Copilot values: Manage Teams meeting transcription lists four, while the Set-CsTeamsMeetingPolicy reference lists only Enabled and EnabledWithTranscript.

Intelligent recap has two layers. -AllowIntelligentRecap $false turns recap off for both meeting types, takes precedence over the meeting type controls and doesn't turn off Copilot. The Teams admin center presets set both meeting types together without changing AllowIntelligentRecap, and the meeting type controls are still rolling out. Policy changes apply to newly created meetings; existing recaps from meetings with saved transcripts aren't affected. Organiser options (Who can manage AI, Who can use AI) are set per meeting; Microsoft's notice names Start Transcription with AI as the one organiser option administrators can also control in the Teams admin center.

## Open questions

- What are the Teams admin center path and exact setting labels for MeetingAI and TranscriptionWithMeetingAI once Learn documents them? Watch the Set-CsTeamsMeetingPolicy reference and Manage Teams meeting transcription.
- How will a tenant know the new controls have been enabled, and is the Copilot policy locked per tenant or per policy? Watch MC1532253.
- How do MeetingAI and the intelligent recap settings (AllowIntelligentRecap and the meeting type presets) interact, for example when MeetingAI is enforced off? Watch Manage intelligent recap for Teams meetings.
- Will administrators get a policy over Who can use AI and Who can manage AI beyond the No one value set when Meeting AI is off? Watch MC1532253.
- Does the Public Preview window from late January 2027 apply to every tenant, or only to those that opt in to preview? Watch MC1532253 and the roadmap item.

<!-- rationale
risk: Medium. Existing behaviour is mapped across, but once the new controls are enabled the Copilot policy can no longer be updated directly, so scripts that set it will fail, and organisers gain new AI options.
cost: Low. The only cost the sources show is admin time to update scripts and runbooks; Microsoft has not published a separate licence or meter for the new policies. Copilot in meetings itself needs an add-on Microsoft Copilot licence.
impact: Medium. Teams administrators see two settings where there was one, and organisers get new AI options in meeting options; Microsoft says the one-time mapping preserves each policy's current effective behaviour.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].api; Governance controls; Governance guidance: After rollout / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowIntelligentRecap $false turns off recap for both meeting types. | Found: To turn off intelligent recap for both meeting types, use the Set-CsTeamsMeetingPolicy cmdlet and set -AllowIntelligentRecap to $false. | Fix: Keep the documented command. Add to its explanation: "The Teams Premium overview disagrees: its Intelligent meeting recap row says 'No, contact support for assistance' for administrator on/off control." Cite https://learn.microsoft.com/microsoftteams/enhanced-teams-experience#intelligent-meeting-features in sources. | Source: https://learn.microsoft.com/microsoftteams/manage-intelligent-recap-meetings
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist tells administrators to switch scripts to the replacement policies, but those controls have no controls-table rows. | Found: Switch updated scripts over once the controls reach your tenant ... The Copilot row is today's control | Fix: Remove the At rollout bullet "Switch updated scripts over once the controls reach your tenant, because the Copilot policy cannot then be updated directly." The replacement policies have no controls-table rows; do not add rows.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist asks administrators to compare mapped replacement-policy values, but those controls have no controls-table rows. | Found: Compare each policy's mapped values with the Copilot and Transcription values you recorded. ... The Copilot row is today's control | Fix: Remove the After rollout bullet "Compare each policy's mapped values with the Copilot and Transcription values you recorded." The replacement policies have no controls-table rows; do not add rows.
-->
