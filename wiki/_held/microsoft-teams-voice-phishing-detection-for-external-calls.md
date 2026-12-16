---
title: "Microsoft Teams: voice phishing detection for external calls"
slug: "microsoft-teams-voice-phishing-detection-for-external-calls"
roadmapId: 580443
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams plans AI warnings for suspected social engineering on inbound one-to-one calls from outside your organisation. Microsoft says it is off by default, so admins decide whether to enable it in the calling policy; preview now starts mid-January 2027."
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
  notes: "Each user must have a Teams licence before they can use Teams, per Manage Teams licenses. Microsoft has not published a licence, plan or meter specific to voice phishing detection."
audiences: ["m365-admin","security","change-adoption"]
tags: ["teams","threat-detection","ai","calling-policy","powershell","mobile"]
sources:
  - title: "Microsoft 365 Roadmap 580443"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580443"
    kind: "roadmap"
  - title: "MC1584670: (Updated) Microsoft Teams: AI-based Voice Phishing Detection for external calls can alert you to potential scams"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1584670"
    kind: "message-center"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
  - title: "New-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamscallingpolicy"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "End user reporting for Teams Calling (Preview)"
    url: "https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
videos: []
related: ["calling-policy","microsoft-teams-report-a-suspicious-call-in-microsoft-teams","microsoft-teams-brand-impersonation-protection-for-teams-calling","microsoft-teams-phishing-detection-in-teams-messaging","microsoft-teams-third-party-synthetic-audio-and-video-detection-in-microsoft-teams"]
controls:
  - governs: "Which alert users get for suspected voice phishing on inbound external calls, or none"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -VoicePhishingDetection Banner"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Values: BannerAndAudio, Banner, Audio, None; default None. Learn says the setting has no effect until the feature is fully released. MC1584670 says it is set in the Teams admin center; no path is documented."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-16"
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
  - date: "2026-12-10"
    note: "Corrected the calling policy default: the Set-CsTeamsCallingPolicy and New-CsTeamsCallingPolicy references list None, consistent with MC1584670; removed the open question on it and noted call reporting is in Preview."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-16"
    note: "MC1584670 updated on 16 December 2026: Public Preview moved to mid-January to late January 2027 (was December 2026); General Availability still early to mid February 2027."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 8
verification:
  status: "held"
  date: "2026-12-16"
  version: 8
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "9f63e6a4d730313ae6b3a0491837677d"
---

## What's changing

Teams is adding AI detection of voice phishing (vishing, social engineering by voice) during one-to-one calls with people outside the user's organisation. The roadmap item states that Teams analyses conversations for signs of social engineering and alerts the recipient when it detects suspicious activity. Microsoft's notice MC1584670 adds that this covers inbound one-to-one Teams VoIP calls, that AI evaluates the transcript from the beginning of the call, and that the recipient gets a visual banner, an audio alert or both, depending on how the admin has configured the setting. The notice says the warning is informational only and does not end or restrict the call.

MC1584670 says the feature is off by default and is enabled by configuring the VoicePhishingDetection setting in the Teams admin center; if the setting remains off, inbound one-to-one VoIP calls are not evaluated. Microsoft Learn documents the setting as a parameter of the Teams calling policy: the [Set-CsTeamsCallingPolicy](https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy) reference says it enables AI-based detection of voice phishing attempts during live inbound Microsoft Teams calls, takes BannerAndAudio, Banner, Audio or None, and has a default value of None. The same reference notes that the feature has not been fully released yet, so the setting has no effect. Microsoft Learn has no page describing the feature itself at the time of writing (December 2026).

The notice also says audit records between November 9 and November 13, 2026 may show VoicePhishingDetection changing from BannerAndAudio to None even if no admin changed it, a change Microsoft made to prepare for the opt-in experience.

The roadmap item is In development, targeted for February CY2027, with release phases General Availability and Preview (preview target December CY2026), for Worldwide (Standard Multi-Tenant), on Android, Desktop, iOS, Mac and Mobile. MC1584670, updated on 16 December 2026, now gives Public Preview (Worldwide) from mid-January 2027 to late January 2027 (previously mid-December 2026 to late December 2026), and General Availability (Worldwide) from early February 2027 to mid February 2027. The roadmap's December CY2026 preview target is therefore later in the notice. The notice sets no act-by date. These are Microsoft's targets.

## Why it matters

Nothing is checked until an administrator turns the setting on: MC1584670 says the feature is off by default and that, if the setting remains off, inbound one-to-one VoIP calls will not be evaluated. The decision for a service owner is whether, and for which users, to enable it, and which warning mode to use.

For a security team the value is a warning at the moment of the call, aimed at the person being targeted. The price is a new in-call interruption that helpdesks and staff who regularly take calls from partners and customers should expect once it is enabled, and a data question Microsoft has not yet answered: where call transcripts are analysed and what is kept.

## Risk assessment

**Data exposure**

- Once enabled, AI evaluates the transcript of inbound one-to-one external calls, according to MC1584670. Microsoft has not published where that analysis happens or what is retained, so privacy and works council reviews cannot yet be completed from Microsoft's text.

**Security & identity**

- This is a detection and alerting feature, and MC1584670 says the warning does not end or restrict the call. Detection can miss an attack or flag a legitimate caller, so it supports rather than replaces user training.
- Separate user reporting of calls exists. The [End user reporting for Teams Calling (Preview)](https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling) page says that in organisations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR, admins can decide whether users can report suspicious calls, using **Report call** in a calling policy (Voice > Calling policies), and that reporting must also be on in the Microsoft Defender portal for reported calls to show up correctly. The same page says users can report a call incorrectly flagged as "Scam Suspected" as not a security concern. Microsoft has not stated whether voice phishing detection produces that flag.

**Autonomy & actions**

- No autonomous action is described. MC1584670 says the recipient decides whether to continue the conversation or end the call.

**Change & support**

- Once enabled, users may see a banner, hear an audio alert or both during live calls, depending on the value chosen. Expect questions from staff on calls with suppliers or customers, and from users who find the audio alert disruptive; Banner is the documented way to give a visual alert only.
- Preview has moved from December 2026 to mid-January 2027 in MC1584670, so pilot plans built on the earlier date need to move.

## Cost and licensing

Each user in the organisation must have a Teams licence before they can use Teams, apart from joining meetings anonymously, according to [Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access). Microsoft has not published a licence, plan or meter specific to voice phishing detection: the roadmap item and MC1584670 name none, and the Set-CsTeamsCallingPolicy reference, which documents the VoicePhishingDetection parameter, states none.

The cost the sources show is indirect: admin time to set calling policies and user communication before the General Availability window MC1584670 gives (early to mid February 2027). User reporting of calls, described above, is a separate capability with its own Defender requirement.

## Scope

- **Users:** users who receive inbound one-to-one Teams VoIP calls from people outside their organisation, when an admin has enabled the feature, per MC1584670.
- **Policy:** the setting is a parameter of the Teams calling policy, which controls which calling and call forwarding features are available to users. Learn says a calling policy can be assigned directly to users or to a group they are members of.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). That is a record fact, not a statement that other clouds are excluded.
- **Platforms:** Android, Desktop, iOS, Mac and Mobile, per the roadmap record.
- **Rollout:** Public Preview from mid-January 2027 and General Availability from early February 2027, per MC1584670. Until then the Learn reference says the setting has no effect.

## Governance guidance

### Before rollout

- Decide which user groups should get warnings and which value each gets (BannerAndAudio, Banner or Audio), and record why, for example Banner for open-plan or customer-facing roles.
- Ask your privacy or compliance lead to review AI evaluation of external call transcripts, noting that Microsoft has not yet published where transcripts are processed or what is retained.
- Treat any VoicePhishingDetection change from BannerAndAudio to None in audit records between November 9 and November 13, 2026 as the Microsoft change MC1584670 describes, not an admin action.
- Move any pilot planned for December 2026 to the mid-January 2027 preview window.

### At rollout

- Set VoicePhishingDetection to BannerAndAudio, Banner or Audio with Set-CsTeamsCallingPolicy in the calling policies assigned to the users who should get warnings.
- Tell staff who take external calls that Teams may show or play a warning during a call, and that the warning is advice, not a block.
- Where Report call is on, remind users how to report a suspicious call and a wrongly flagged "Scam Suspected" call, as the End user reporting for Teams Calling page describes.

### After rollout

- Collect helpdesk reports of false alerts and missed scams, and compare them with the value set for those users.
- Watch Message center and the Set-CsTeamsCallingPolicy reference for release, an admin centre path and any licence or data handling statement.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which alert users get for suspected voice phishing on inbound external calls, or none</strong><br><small>User</small><br><small class="controls__note">Values: BannerAndAudio, Banner, Audio, None; default None. Learn says the setting has no effect until the feature is fully released. MC1584670 says it is set in the Teams admin center; no path is documented.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -VoicePhishingDetection Banner</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The documented control is the VoicePhishingDetection parameter of the Teams calling policy; New-CsTeamsCallingPolicy takes the same parameter, also with default None. MC1584670 says the setting is configured in the Teams admin center, but Microsoft Learn gives no admin centre path for it at the time of writing (December 2026), and the Calling policies section of the Teams settings and policies reference does not list it. The Learn reference says the setting has no effect until the feature is fully released, so changing it today changes nothing users see.

Microsoft Learn describes no tenant-wide switch for the feature apart from the calling policy. Report call, in the same policy, governs user reporting of calls, not detection.

## Open questions

- Does a licence, plan or meter apply to voice phishing detection at General Availability? Watch the roadmap item and Message center.
- Where is the call transcript analysed, is anything retained, and is a detection visible to administrators or in audit logs? Watch Message center and Microsoft Learn.
- Where in the Teams admin center will the VoicePhishingDetection setting appear? Watch the Calling policies in Teams page.
- Does a detection mark the call as "Scam Suspected" in call history, so users can report it as not a security concern? Watch the End user reporting for Teams Calling page.

<!-- rationale
risk: Low. Microsoft's notice MC1584670 says the feature is off by default and the warning does not end or restrict the call; once enabled, Microsoft has not described where call transcripts are processed.
cost: Low. Users need the Teams licence they already need for Teams; the only other cost the sources show is admin time and user communication, and no licence or meter specific to this feature is published.
impact: Medium. Once an admin enables it, users who take inbound one-to-one Teams VoIP calls from outside the organisation may see or hear warnings during the call.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance guidance: Before rollout, audit-record bullet / behaviour: Any VoicePhishingDetection change from BannerAndAudio to None recorded between November 9 and November 13, 2026 should be attributed to Microsoft, not an administrator. | Found: Searched: VoicePhishingDetection audit BannerAndAudio None November 2026. Read MC1584670: records 'may show' this change 'even if no admin' changed it. It does not establish that every matching record excludes an actual administrator action. | Fix: Replace the bullet with: 'MC1584670 says audit records between November 9 and November 13, 2026 may show VoicePhishingDetection changing from BannerAndAudio to None even if no administrator changed it. Microsoft made this change to prepare for the opt-in experience and says no action is needed for that Microsoft change.' Do not instruct readers to attribute every matching record to Microsoft.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity; Cost and licensing / licensing: The cited calling-reporting page describes reporting for organisations with Defender for Office 365 Plan 2 or Defender XDR. | Found: In organizations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR, admins can decide whether users can report malicious or suspicious calls in Microsoft Teams. | Fix: After the attributed requirement, add: 'The User reported settings in Microsoft Teams page also lists Microsoft Defender for Office 365 Plan 1 for call reporting.' Cite https://learn.microsoft.com/defender-office-365/submissions-teams and add it to sources; that page lists Plan 1 or Plan 2, or Defender XDR. | Source: https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling
- [supported, minor] Risk assessment: Security & identity / admin-path: The cited calling-reporting page places Report call in a Teams admin center calling policy reached through Voice > Calling policies. | Found: In the left navigation of the Teams Admin Center, go to Voice > Calling policies. Select a policy. Turn on the setting: Report call. | Fix: Keep the attributed calling-policy route and add: 'The User reported settings page instead documents Calling settings > General > Report a call in the Teams admin center, at https://admin.teams.microsoft.com/one-policy/settings/calling.' Cite https://learn.microsoft.com/defender-office-365/submissions-teams and add it to sources so both documented routes are reported. | Source: https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling
- [supported, minor] Scope: Policy / behaviour: A calling policy can be assigned to a group of which the users are members. | Found: This cmdlet allows admins to grant user level policies to individual users, to members of a group, or to set the Global policy instance. | Fix: Add https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy to sources and cite it for group assignment. It explicitly confirms calling-policy group assignment, whereas the currently cited overview qualifies group assignment with 'if supported for the policy type'. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy?view=teams-ps
-->
