---
title: "Microsoft Teams: voice phishing detection for external calls"
slug: "microsoft-teams-voice-phishing-detection-for-external-calls"
roadmapId: 580443
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams plans AI warnings for suspected social engineering on inbound one-to-one calls from outside your organisation. Microsoft says it is off by default, so admins decide whether to enable it in the calling policy before the February 2027 rollout."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Mobile"]
targetDate: "February CY2027"
previewDate: "December CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Users need a Microsoft Teams license to use Teams. Microsoft has not published an additional licence requirement specific to voice phishing detection."
audiences: ["m365-admin","security","change-adoption"]
tags: ["teams","threat-detection","ai","calling-policy","powershell","mobile"]
sources:
  - title: "Microsoft 365 Roadmap 580443"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580443"
    kind: "roadmap"
  - title: "MC1584670: Microsoft Teams: AI-based Voice Phishing Detection for external calls can alert you to potential scams"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1584670"
    kind: "message-center"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
  - title: "New-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamscallingpolicy"
    kind: "learn"
  - title: "Report suspicious Teams Calls"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling"
    kind: "learn"
  - title: "User reported settings in Microsoft Teams"
    url: "https://learn.microsoft.com/defender-office-365/submissions-teams"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Teams calling overview"
    url: "https://learn.microsoft.com/microsoftteams/cloud-voice-landing-page"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
videos: []
related: ["microsoft-teams-phishing-detection-in-teams-messaging","calling-policy","microsoft-teams-third-party-synthetic-audio-and-video-detection-in-microsoft-teams"]
controls:
  - governs: "Which alert mode users get for suspected voice phishing on calls"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -VoicePhishingDetection Banner"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Values: BannerAndAudio, Banner, Audio, None. Reference default BannerAndAudio; MC1584670 says off by default. No effect until release, per Learn. New-CsTeamsCallingPolicy has the same parameter."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-11-20"
    note: "First briefing for this item: December CY2026 target, plus the VoicePhishingDetection calling policy parameter, which Learn says has no effect until release."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 41 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected after the independent check: default state is now Not stated, call reporting carries its Defender qualification, licensing cites the Teams licence requirement, and the calling policy inventory step is removed."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-11-21"
    note: "Target date updated to January CY2027 to match the roadmap record; added that the User reported settings page also covers Defender for Office 365 Plan 1 for call reporting."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected the last open question: it now asks only whether the Defender portal receives anything automatically when a detection alert is raised, since Learn documents Submissions metadata and default alerts for user-reported calls."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Added the call reporting qualifications from the User reported settings page, and updated the release phases and preview target to match the roadmap record."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Default is now admin opt-in (off by default, per MC1584670), target moved to February CY2027 and action to Review; call reporting statements now cite the page each comes from."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 6
verification:
  status: "held"
  date: "2026-12-10"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "277a2dcdbbdf5ec3fa54e43f4a78357a"
---

## What's changing

Teams is adding AI detection of voice phishing (vishing) during one-to-one calls with people outside the user's organisation. The roadmap item states that Teams analyses conversations for signs of social engineering and alerts the recipient when it detects suspicious activity, so the recipient can decide how to proceed. Microsoft's notice MC1584670 adds that this covers inbound one-to-one Teams VoIP calls, that AI evaluates the transcript from the beginning of the call, and that the warning is a visual banner, an audio alert or both, depending on how the admin has configured the setting. The notice says the warning is informational only and does not end or restrict the call.

MC1584670 says the feature is off by default, and that admins enable it by configuring the VoicePhishingDetection setting in the Teams admin center; if the setting remains off, inbound one-to-one VoIP calls are not evaluated. Microsoft Learn documents the same setting as a calling policy parameter. The Set-CsTeamsCallingPolicy reference says the Voice Phishing Detection policy enables AI-based detection of voice phishing attempts during live inbound Microsoft Teams calls. The parameter takes BannerAndAudio (visual and voice alerts), Banner (visual alert only), Audio (voice alert only) or None (no alerts). The reference still lists BannerAndAudio as the parameter's default value, and notes that the feature has not been fully released yet, so the setting has no effect. The notice and the reference therefore disagree on the default. The notice also says audit records between November 9 and November 13, 2026 may show the setting changing from BannerAndAudio to None even if no admin changed it, a change Microsoft made to prepare for the opt-in experience.

The roadmap item is In development, with a target of February CY2027, release phases General Availability and Preview (preview target December CY2026), Worldwide (Standard Multi-Tenant) only, on Android, Desktop, iOS, Mac and Mobile. MC1584670 gives Targeted Release (Worldwide) rolling out from mid December 2026 to late December 2026, and General Availability (Worldwide) from early February 2027 to mid February 2027; it sets no act-by date. These are Microsoft's targets, not commitments. Microsoft Learn has no dedicated page describing the feature.

## Why it matters

Nothing is checked until an administrator turns the setting on: MC1584670 says the feature is off by default and that, if the setting remains off, inbound one-to-one VoIP calls will not be evaluated. The decision for a service owner is whether, and for whom, to enable it, and which warning mode to use.

For a security team the value is a warning at the moment of the call, aimed at the person being targeted. The cost is a new kind of in-call interruption that helpdesk and staff who regularly take calls from partners and customers should expect once it is enabled, and a processing question that Microsoft has not yet answered: where call transcripts are analysed and what is retained.

## Risk assessment

**Data exposure**

- Once enabled, AI evaluates the transcript of inbound one-to-one external calls, according to MC1584670. Microsoft has not published where that analysis happens, what is stored or whether results are logged, so privacy and works-council reviews cannot yet be completed from Microsoft's text.

**Security & identity**

- This is a detection and alerting feature. MC1584670 says the warning does not end or restrict the call. Detection can still miss an attack or flag a legitimate caller, so it supports, rather than replaces, user training.
- Learn documents separate user reporting of calls. In organisations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR, users can report suspicious calls when Report call is enabled in the Teams calling policy. The [User reported settings in Microsoft Teams](https://learn.microsoft.com/defender-office-365/submissions-teams) page instead gives Calling settings > General > Report a call; the [Report suspicious Teams Calls](https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling) page describes Report call in a calling policy. Microsoft's User reported settings in Microsoft Teams page also includes Defender for Office 365 Plan 1 for call reporting. Reporting must also be enabled in the Defender portal for reported calls to show up correctly. The User reported settings page documents call reporting on the Teams desktop client and Web App, and requires users to have an online Teams mailbox. This qualifies the separate reporting capability, not voice phishing detection. The [Report suspicious Teams Calls](https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling) page says users can report a call incorrectly flagged as "Scam Suspected" as not a security concern. Whether voice phishing detection produces that "Scam Suspected" flag is not stated.

**Autonomy & actions**

- No autonomous action is described. MC1584670 says the recipient decides whether to continue the conversation or end the call.

**Change & support**

- Once enabled, users may see a banner, hear an audio alert or both during live calls, depending on the mode chosen. Expect questions from users on calls with external suppliers or customers, and from users who find the audio alert disruptive. The BannerAndAudio, Banner, Audio and None values of the calling policy parameter are the documented ways to choose what users get.
- MC1584670 says audit records between November 9 and November 13, 2026 may show VoicePhishingDetection changing from BannerAndAudio to None even if no admin changed it, and that this is expected.

## Cost and licensing

Users need a Microsoft Teams license to use Teams. Microsoft has not published an additional licence requirement specific to voice phishing detection. The roadmap item and MC1584670 name no licence, and the Set-CsTeamsCallingPolicy reference, which documents the VoicePhishingDetection parameter, states none.

The cost the sources show is indirect: admin time to review calling policies, and user communication before the General Availability target of February CY2027. A price or meter for this feature is not yet published.

## Scope

- **Users:** users who receive inbound one-to-one Teams VoIP calls from people outside their organisation, when an admin has enabled the feature, per MC1584670. The roadmap item says one-to-one calls with people outside their organisation; the notice and the Learn parameter description both say inbound.
- **Policy:** the setting is a parameter of the Teams calling policy (Set-CsTeamsCallingPolicy and New-CsTeamsCallingPolicy), so it is set per policy. Learn says the Teams Calling Policy controls which calling and call forwarding features are available to users.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant) only. That is a record fact, not a statement that other clouds are excluded.
- **Platforms:** Android, Desktop, iOS, Mac and Mobile, per the roadmap record.
- **Rollout:** In development, targeted for February CY2027. MC1584670 gives Targeted Release from mid December 2026 and General Availability from early February 2027. The Learn reference notes the feature has not been fully released and the setting has no effect yet.

## Governance guidance

### Before rollout

- Decide per user group whether to enable voice phishing detection and with which mode (BannerAndAudio, Banner or Audio), and record the reason, for example quiet-office roles that may prefer Banner.
- Ask your privacy or compliance lead to review AI evaluation of external call transcripts and note that Microsoft has not yet published where transcripts are processed or what is retained.
- Record any VoicePhishingDetection change from BannerAndAudio to None in audit records between November 9 and November 13, 2026 as the Microsoft change MC1584670 describes, not an admin action.

### At rollout

- Tell staff who take external calls that Teams may show or play a warning during a call, and that the warning is advice and not a block.
- Set VoicePhishingDetection to BannerAndAudio, Banner or Audio in the calling policies assigned to the users who should get warnings.
- Where call reporting is enabled, remind users how to report suspicious calls and how to report a wrongly flagged call, as described on the Report suspicious Teams Calls page.

### After rollout

- Collect helpdesk reports of false alerts and missed scams, and compare them with the policy mode in use for those users.
- Watch Message center and the Set-CsTeamsCallingPolicy reference for the release and for any admin centre path, licence or data handling statement.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which alert mode users get for suspected voice phishing on calls</strong><br><small>User</small><br><small class="controls__note">Values: BannerAndAudio, Banner, Audio, None. Reference default BannerAndAudio; MC1584670 says off by default. No effect until release, per Learn. New-CsTeamsCallingPolicy has the same parameter.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -VoicePhishingDetection Banner</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The documented control is the VoicePhishingDetection parameter on the Teams calling policy. MC1584670 says the setting is configured in the Teams admin center, but Microsoft Learn gives no admin centre path for it at the time of writing (December 2026), so the table shows the admin centre side as Not yet documented. Microsoft Learn also says the setting has no effect until the feature is fully released, so changing it today changes nothing observable.

Learn says calling policies can be applied at a global, group and user level; the parameter's own page does not say how a group-level assignment interacts with it. No separate tenant-wide switch for the feature is described apart from the calling policy.

## Open questions

- Does a licence, plan or meter apply to voice phishing detection? Watch the roadmap item and the Teams calling policy reference.
- Where is the call transcript analysed, is anything retained, and is the result visible to administrators or in audit logs? Watch Message center and Microsoft Learn.
- Will the Set-CsTeamsCallingPolicy reference change the parameter's listed default from BannerAndAudio to match the off-by-default statement in MC1584670?
- Where in the Teams admin center will the VoicePhishingDetection setting appear, and will it be in Voice > Calling policies?
- Does the Defender portal receive anything automatically when a voice phishing detection alert is raised?

<!-- rationale
risk: Low. Microsoft's notice MC1584670 says the feature is off by default, so no call transcript is checked until an admin enables it; once enabled, Microsoft has not described where transcripts are processed.
cost: Low. The only cost the sources show is admin time and user communication; a licence or meter for this feature is not yet published.
impact: Medium. Once an admin enables it, users who take inbound one-to-one calls from outside the organisation would see or hear warnings when Teams detects a suspected social-engineering attempt.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; What's changing; Governance controls table; Open questions / default: The calling-policy reference still lists BannerAndAudio as the default and therefore disagrees with MC1584670. | Found: ### -VoicePhishingDetection | Default value: | None | | Fix: In What's changing replace the listed-default sentence with 'The Set-CsTeamsCallingPolicy and New-CsTeamsCallingPolicy references now list None as the parameter default, consistent with the off-by-default statement in MC1584670.' Remove 'The notice and the reference therefore disagree on the default.' In controls[0].note and the rendered table replace 'Reference default BannerAndAudio; MC1584670 says off by default.' with 'Reference default None, consistent with MC1584670 saying off by default.' Remove the Open questions bullet asking whether the reference will change its default from BannerAndAudio. Both current references state None: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy and https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamscallingpolicy. Retain the separately sourced historical BannerAndAudio-to-None audit change. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / licensing: The Report suspicious Teams Calls page describes user reporting for organisations with Defender for Office 365 Plan 2 or Defender XDR. | Found: End user reporting for Teams Calling (Preview) In organizations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR, admins can decide whether users can report malicious or suspicious calls in Microsoft Teams. | Fix: After 'Learn documents separate user reporting of calls', add: 'The Report suspicious Teams Calls page labels this separate reporting capability Preview.' Retain the statement that the other cited page also includes Plan 1. | Source: https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling
-->
